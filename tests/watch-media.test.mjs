import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import source from 'kjv/json/verses-1769.json' with { type: 'json' };
import teaching from '../preview/watch/test-teaching.json' with { type: 'json' };
import short from '../preview/watch/test-short.json' with { type: 'json' };
import { indexKjv } from '../preview/watch/scripture.mjs';
import { streamUrl } from '../preview/watch/media.mjs';

const { chapters, lookup, bindMap } = indexKjv(source);
function words({ index, verse, endVerse }) {
  return chapters[index].verses.slice(verse - 1, endVerse).join(' ');
}

test('all 66 KJV books in order, with chapter and verse bounds', () => {
  assert.equal(chapters.length, 1189);
  assert.equal(new Set(chapters.map(c => c.book)).size, 66);
  assert.equal(chapters.flatMap(c => c.verses).length, 31102);
  assert.equal(lookup('Genesis 1:1').index, 0);
  assert.equal(lookup('Revelation 22:21').index, chapters.length - 1);
  assert.equal(words(lookup('Psalm 23:1')), 'The LORD is my shepherd; I shall not want.');
  assert.equal(words(lookup('John 3:16')), 'For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.');
  assert.equal(words(lookup('Song of Solomon 1:1')), "The song of songs, which is Solomon's.");
  assert.match(words(lookup('Psalms 119:174-176')), /I have gone astray/);
  for (const ref of ['John 22:1', 'John 3:36-37', 'Psalms 119:177', 'Jude 2:1']) {
    assert.equal(lookup(ref), null);
  }
  assert.throws(() => indexKjv({}), /Incomplete/);
});

test('each cut has an independent map and captions quote only its KJV verses', async () => {
  const captions = await readFile(new URL('../preview/watch/media/test-teaching.vtt', import.meta.url), 'utf8');
  const lines = captions.split('\n').filter(line => line && line !== 'WEBVTT' && !line.includes('-->'));
  for (const [map, id] of [[teaching, 'test-teaching'], [short, 'test-short']]) {
    const cues = bindMap(map, id);
    assert.equal(cues.length, 12);
    assert.ok(cues.at(-1).end <= 120);
    assert.equal(lines.join(' '), cues.map(cue => cue.reference + ' ' + words(cue.passage)).join(' '));
  }
  assert.notEqual(teaching.cues[0].start, short.cues[0].start);
  assert.throws(() => bindMap(teaching, short.videoId));
  const cue = { ...teaching.cues[0], text: 'Ignored' };
  const [bound] = bindMap({ ...teaching, cues: [cue] }, teaching.videoId);
  assert.equal(bound.text, undefined);
  assert.throws(() => bindMap({ ...teaching, cues: [{ ...cue, reference: 'John 3:37' }] }, teaching.videoId));
});

test('only configured Bunny Stream hostnames and video GUIDs produce a media URL', () => {
  const id = '00000000-0000-4000-8000-000000000000';
  const host = 'vz-synthetic.b-cdn.net';
  assert.equal(streamUrl(host, id), 'https://' + host + '/' + id + '/play_720p.mp4');
  for (const invalid of [null, '', 'example.org', host + '.example.org', host + '/path', 'https://' + host]) {
    assert.equal(streamUrl(invalid, id), undefined);
  }
  for (const invalid of [null, '../', id + '#other', id + '?a=b', 'test-short']) {
    assert.equal(streamUrl(host, invalid), undefined);
  }
});
