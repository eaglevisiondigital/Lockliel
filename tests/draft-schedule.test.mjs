import test from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { centralInstant, loadDraft, saveDraft } from '../netlify/lib/draft-schedule.mjs';
import { createScheduleHandler } from '../netlify/functions/lockliel-admin-schedule.mjs';

const sample = {
  day: '2030-01-15', version: null,
  slots: ['08:15', '12:00', '20:30'].map((time,i) => ({title: 'Sample ' + i, time, media: 'sample-' + i})),
};

test('a draft can be reopened and edited, with stale revisions rejected', async t => {
  const dir = await mkdtemp(join(tmpdir(), 'schedule-test-'));
  t.after(() => rm(dir, {force: true, recursive: true}));
  const file = join(dir, 'draft.json');
  function open() {
    return {
      async getWithMetadata() {
        try { return JSON.parse(await readFile(file, 'utf8')); }
        catch (error) { if (error.code === 'ENOENT') return null; throw error; }
      },
      async setJSON(key, data, condition) {
        const current = await this.getWithMetadata();
        if (current ? current.etag !== condition.onlyIfMatch : !condition.onlyIfNew) return {modified:false};
        const etag = '"' + randomUUID() + '"';
        await writeFile(file, JSON.stringify({data, etag}));
        return {modified:true, etag};
      }
    };
  }
  assert.equal((await loadDraft(open())).draft, null);
  const saved = await saveDraft(open(), {...sample, status:'active'});
  assert.equal(saved.draft.status, 'draft');
  assert.deepEqual(await loadDraft(open()), saved);
  assert.deepEqual(saved.draft.slots.map(s=>s.media), ['sample-0','sample-1','sample-2']);
  assert.equal(saved.draft.slots[2].startsAt, '2030-01-16T02:30:00.000Z');
  assert.equal(await saveDraft(open(), sample), null);
  const edit = {...sample, day:'2030-07-15', version:saved.version};
  const next = await saveDraft(open(), edit);
  assert.equal(next.draft.slots[0].startsAt, '2030-07-15T13:15:00.000Z');
  assert.equal(await saveDraft(open(), edit), null);
  assert.deepEqual(await loadDraft(open()), next);
});

test('invalid, nonexistent and repeated times fail before storage', async () => {
  for (const args of [['2025-03-09','02:30'],['2025-11-02','01:30'],['2030-02-29','08:00'],['2030-01-01','24:00']]) {
    assert.throws(() => centralInstant(...args), RangeError);
  }
  for (const slots of [[], Array(3).fill(sample.slots[0]),
    sample.slots.map(row => ({...row, media:'https://example.invalid'}))]) {
    await assert.rejects(() => saveDraft({}, {...sample, slots}), RangeError);
  }
});

test('draft storage requires a signed-in, verified content role and same-origin saves', async () => {
  let session = {};
  let role = 'support';
  let opens = 0;
  const handler = createScheduleHandler({
    sessionFor: async () => session,
    rolesFor: async () => Response.json([{role}]),
    openStore: () => {
      opens++;
      return {getWithMetadata:async () => null};
    },
  });
  const origin = 'https://example.invalid';
  const get = (init = {}) => handler(new Request(origin + '/draft', init));
  assert.equal((await get()).status, 401);
  const staff = aal => ({
    user:{id: randomUUID()},
    access:'fixture.' + Buffer.from(JSON.stringify({aal})).toString('base64url') + '.fixture'
  });
  session = staff('aal1');
  assert.equal((await (await get()).json()).code, 'mfa_required');
  assert.equal((await get()).status, 403);
  session = staff('aal2');
  assert.equal((await get()).status, 403);
  role = 'content_admin';
  assert.equal((await get({method:'POST', headers:{origin:'https://other.invalid','Content-Type':'application/json'}})).status,403);
  assert.equal(opens, 0);
  assert.deepEqual(await (await get()).json(), {draft:null,version:null});
  assert.equal(opens, 1);
});

test('a missing response revision requires stable list evidence on both sides of the read', async () => {
  let rev = 'one';
  const store = {
    getWithMetadata: async () => ({data:sample}),
    list: async ({prefix}) => ({blobs:[{key:prefix, etag:rev}]})
  };
  assert.equal((await loadDraft(store)).version, 'one');
  let reads = 0;
  store.getWithMetadata = async () => {
    if (++reads === 2) rev = 'two';
    return {data:sample};
  };
  await assert.rejects(() => loadDraft(store), /changed/);
  rev = '';
  await assert.rejects(() => loadDraft(store), /Missing revision/);
});
