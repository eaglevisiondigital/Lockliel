import assert from 'node:assert/strict';
import test from 'node:test';
import { cueAt, lastCueAt, validateMap } from '../preview/watch/timeline.mjs';

const first = { start: 0.25, end: 2, reference: 'John 3:16' };
const second = { start: 2, end: 4, reference: 'Romans 8:1-2' };
const third = { start: 8.5, end: 10, reference: first.reference };
const map = { version: 1, videoId: 'test', cues: [first, second, third] };

test('teaching holds the last passage while a short only shows its card in [start, end)', () => {
  assert.equal(validateMap(map), map);
  for (const [seconds, teaching, card] of [
    [0, null, null], [0.25, first, first], [1.999, first, first],
    [2, second, second], [4, second, null], [8.499, second, null],
    [8.5, third, third], [10, third, null], [90, third, null],
    [3, second, second], [3, second, second], [0.249, null, null],
  ]) {
    assert.equal(lastCueAt(map.cues, seconds), teaching);
    assert.equal(cueAt(map.cues, seconds), card);
  }
});

test('empty maps, pre-roll and unavailable timestamps have no active cue', () => {
  const fromStart = [{ ...first, start: 0 }];
  assert.equal(cueAt(fromStart, 0), fromStart[0]);
  for (const lookup of [cueAt, lastCueAt]) {
    assert.equal(lookup(validateMap({ ...map, cues: [] }).cues, 5), null);
    for (const time of [-1, NaN, Infinity, null, undefined, '1']) {
      assert.equal(lookup(fromStart, time), null);
    }
  }
});

test('maps reject malformed, unsorted or conflicting cue windows', () => {
  for (const invalid of [null, {}, { ...map, version: 2 }, { ...map, videoId: ' ' },
    { ...map, cues: null }, { ...map, cues: [second, first] }, { ...map, cues: [first, first] }]) {
    assert.throws(() => validateMap(invalid), TypeError);
  }
  for (const invalid of [null, {}, { start: -1 }, { start: 2 }, { start: NaN }, { start: '0' },
    { end: Infinity }, { end: 0 }, { end: null }, { reference: ' ' }, { reference: 16 }]) {
    const cue = invalid && Object.keys(invalid).length ? { ...first, ...invalid } : invalid;
    assert.throws(() => validateMap({ ...map, cues: [cue] }), TypeError);
  }
});

test('the open Bible shows each verse once and lands on the requested spread', async t => {
  const { createServer } = await import('vite');
  const { createElement } = await import('react');
  const { renderToStaticMarkup } = await import('react-dom/server');
  const { default: source } = await import('kjv/json/verses-1769.json', { with: { type: 'json' } });
  const { indexKjv } = await import('../preview/watch/scripture.mjs');
  const vite = await createServer({
    appType: 'custom',
    configFile: false,
    optimizeDeps: { noDiscovery: true },
    server: { middlewareMode: true, hmr: false, ws: false, watch: null },
  });
  t.after(() => vite.close());
  const { Bible } = await vite.ssrLoadModule('/preview/watch/Bible.tsx');
  const { chapters, lookup } = indexKjv(source);
  for (const reference of ['Psalms 117:1', 'Psalms 119:1', 'John 3:1']) {
    const chapter = chapters[lookup(reference).index];
    let next = 1;
    while (next <= chapter.verses.length) {
      const html = renderToStaticMarkup(createElement(Bible, {
        chapter, verse: next, endVerse: next, following: true,
      }));
      assert.match(html, new RegExp(`<mark><sup>${next}</sup>`));
      assert.equal(html.match(/<article/g).length, 2);
      const visible = [...html.matchAll(/<sup>(\d+)<\/sup>/g)].map(match => Number(match[1]));
      assert.equal(visible[0], next);
      for (const verse of visible) assert.equal(verse, next++);
    }
    assert.equal(next, chapter.verses.length + 1);
  }
});
