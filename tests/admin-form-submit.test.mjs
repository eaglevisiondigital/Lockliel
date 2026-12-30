import {test} from 'node:test';
import assert from 'node:assert/strict';
import {submitAdminForm} from '../app/my-lockliel/admin/submit-admin-form.mjs';

function fixture(overrides = {}) {
  const events = [];
  const form = {reset: () => events.push('reset')};
  const submit = () => {
    const event = {currentTarget: form, preventDefault: () => events.push('prevent')};
    const result = submitAdminForm(event, {
      setWorking: value => events.push(value ? 'busy' : 'idle'),
      setMessage: message => events.push(message),
      send: async () => {events.push('send'); return Response.json({ok: true});},
      load: async () => {events.push('load'); return true;},
      success: 'Saved.',
      failure: 'Rejected.',
      ...overrides,
    });
    // React releases the reference before the network response arrives.
    event.currentTarget = null;
    return result;
  };
  return {events, submit};
}

test('retains the form through the response, clears it once, then refreshes before unlocking', async () => {
  const {events, submit} = fixture({afterReset: () => events.push('clear selection')});
  await submit();
  assert.deepEqual(events, ['prevent', 'busy', '', 'send', 'reset', 'clear selection', 'Saved.', 'load', 'idle']);
});

test('ignores repeat submits while a save or its refresh is pending', async () => {
  const reading = Promise.withResolvers();
  const done = Promise.withResolvers();
  const {events, submit} = fixture({load: () => {reading.resolve(); return done.promise;}});
  const first = submit();
  const second = submit();
  await reading.promise;
  await submit();
  assert.equal(events.filter(item => item === 'send').length, 1);
  assert.equal(events.filter(item => item === 'reset').length, 1);
  assert.ok(!events.includes('idle'));
  done.resolve(true);
  await Promise.all([first, second]);
  assert.equal(events.at(-1), 'idle');
});

test('preserves input on rejection and permits an explicit retry', async () => {
  let tries = 0;
  const {events, submit} = fixture({
    send: async () => ++tries === 1 ? Response.json({error: 'Check the selection.'}, {status: 422}) : Response.json({ok: true})
  });
  await submit();
  assert.deepEqual(events, ['prevent', 'busy', '', 'Check the selection.', 'idle']);
  await submit();
  assert.deepEqual(events.slice(-4), ['reset', 'Saved.', 'load', 'idle']);
  assert.equal(tries, 2);
});

test('preserves the existing conflict message without clearing a duplicate grant', async () => {
  const {events, submit} = fixture({
    conflict: 'Already granted.',
    send: async () => Response.json({error: 'Conflict'}, {status: 409})
  });
  await submit();
  assert.deepEqual(events, ['prevent', 'busy', '', 'Already granted.', 'idle']);
});

test('unconfirmed submissions preserve input and never retry automatically', async () => {
  for (const send of [
    async () => { throw new Error('offline'); },
    async () => new Response('Unexpected HTML'),
    async () => Response.json({ok: false}),
  ]) {
    const {events, submit} = fixture({send});
    await submit();
    assert.equal(events.at(-1), 'idle');
    assert.match(events.at(-2), /Check the record/);
    assert.ok(!events.includes('load') && !events.includes('reset'));
  }
});

test('failed refresh after saved record advises a reload without repeating the submission', async () => {
  for (const load of [async () => false, async () => { throw new Error('offline'); }]) {
    const {events, submit} = fixture({load});
    await submit();
    assert.equal(events.filter(item => item === 'send').length, 1);
    assert.equal(events.filter(item => item === 'reset').length, 1);
    assert.match(events.at(-2), /^Saved\. .*Do not submit it again/);
    assert.equal(events.at(-1), 'idle');
  }
});
