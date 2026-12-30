import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash, randomUUID } from 'node:crypto';
import { resolvePreview } from '../netlify/lib/private-stream.mjs';
import { createPreviewPlayer } from '../netlify/functions/lockliel-preview-player.mjs';

const member = randomUUID();
const video = randomUUID();
const item = {ref:'clip', label:'Test clip', video, viewers:[member]};
const env = {
  STREAM_LIBRARY_ID: '123', STREAM_PRIVATE_PLAYBACK: 'verified', STREAM_EMBED_SIGNING_KEY: randomUUID(),
  STREAM_PREVIEW_CATALOG: JSON.stringify({library:'123', items:[item]})
};
const read = (who, ref, opts = env) => resolvePreview(who, ref, opts, 1000000);

test('catalog only discloses display fields to an approved viewer', () => {
  assert.deepEqual(read(member, null), {items:[{ref:'clip',label:'Test clip'}]});
  assert.deepEqual(read(randomUUID(), null), {items:[]});
  assert.equal(read(randomUUID(), 'clip'), null);
  assert.equal(read(member, video), null);
  assert.equal(read(member, 'https://example.invalid/'), null);
});

test('incomplete protection, mixed libraries or duplicate references fail closed', () => {
  for (const changes of [
    {STREAM_PRIVATE_PLAYBACK:''}, {STREAM_EMBED_SIGNING_KEY:''},
    {STREAM_LIBRARY_ID:'456'}, {STREAM_PREVIEW_CATALOG:'invalid'},
    {STREAM_PREVIEW_CATALOG:JSON.stringify({library:'123',items:[item,item]})}
  ]) assert.equal(read(member, 'clip', {...env, ...changes}), null);
});

test('private embed signs the selected video and a five minute expiry', () => {
  const token = createHash('sha256').update(env.STREAM_EMBED_SIGNING_KEY + video + '1300').digest('hex');
  assert.equal(read(member, 'clip').src,
    'https://iframe.mediadelivery.net/embed/123/' + video + '?token=' + token + '&expires=1300&autoplay=false');
});

test('player requires a session on both list and playback requests', async () => {
  let session = {};
  const serve = createPreviewPlayer({sessionFor:async () => session, env});
  const get = (query = '') => serve(new Request('https://example.invalid/preview' + query));
  assert.equal((await get()).status, 401);
  assert.equal((await get('?ref=clip')).status, 401);
  session = {user:{id: randomUUID()},access:'test'};
  assert.equal((await get('?ref=clip')).status, 404);
  session = {user:{id:member},access:'test'};
  assert.deepEqual(await (await get()).json(), read(member, null));
  const result = await get('?ref=clip');
  assert.equal(result.status, 200);
  assert.equal(result.headers.get('cache-control'), 'private, no-store');
  const {src} = await result.json();
  assert.equal(new URL(src).pathname, '/embed/123/' + video);
  assert.equal(src.includes(env.STREAM_EMBED_SIGNING_KEY), false);
  session = {};
  assert.equal((await get('?ref=clip')).status, 401);
});
