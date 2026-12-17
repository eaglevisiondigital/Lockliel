import test from "node:test";
import assert from "node:assert/strict";
import { parseReference } from "../preview/watch/lookup.mjs";
import { NOTE_LIMIT, noteKey, readNote, saveNote, stamp, noteTimes } from "../preview/watch/notes.mjs";

const books = ["John", "1 John", "1 Corinthians", "Psalms", "Song of Solomon", "Romans"];

test("typed and spoken lookups resolve to the same catalog reference", () => {
  for (const input of ["John 3:16", "john3:16", "John 3 16", "Turn to John three sixteen.", "Go to JOHN chapter 3, verse sixteen"]) {
    assert.deepEqual(parseReference(input, books), {book: "John", chapter: 3, verse: 16, endVerse: 16});
  }
  for (const input of ["1Corinthians 13:4–7", "First Corinthians thirteen four through seven",
    "Please open to I Corinthians chapter 13 verses 4 to 7", "1st Corinthians 13:4-7"]) {
    assert.deepEqual(parseReference(input, books), {book: "1 Corinthians", chapter: 13, verse: 4, endVerse: 7});
  }
  assert.deepEqual(parseReference("1 John 4:8", books), {book: "1 John", chapter: 4, verse: 8, endVerse: 8});
  assert.deepEqual(parseReference("Psalm twenty three", books), {book: "Psalms", chapter: 23, verse: 1, endVerse: 1});
  assert.deepEqual(parseReference("Ps. 119:176", books), {book: "Psalms", chapter: 119, verse: 176, endVerse: 176});
  assert.deepEqual(parseReference("Psalms one hundred and nineteen verse one hundred seventy-six", books),
    {book: "Psalms", chapter: 119, verse: 176, endVerse: 176});
  assert.deepEqual(parseReference("The book of Song of Songs 2:4", books), {book: "Song of Solomon", chapter: 2, verse: 4, endVerse: 4});
  assert.equal(parseReference("Song of Solomon 2:4", ["Solomon's Song"]).book, "Solomon's Song");
});

test("reject absent books, missing components, reversed and cross-chapter ranges", () => {
  for (const input of [null, "", "John", "James 1:2", "John 0:1", "John 1:0", "John 2:", "John -1:2",
    "John 1:3-1", "John 2:3-5:1", "John 3:16-17-18", "John 3:16 extra", "John 3:16" + " ".repeat(200)]) {
    assert.equal(parseReference(input, books), null, String(input));
  }
});

test("preview notes round-trip as plain text for one viewer and teaching only", () => {
  const storage = new Map();
  globalThis.window = { localStorage: {
    getItem: key => storage.get(key) ?? null,
    setItem: (key, value) => storage.set(key, value),
    removeItem: key => storage.delete(key),
  } };
  try {
    const key = noteKey("one", "series:a");
    const text = "<b>Test</b>\n[1:02] Read again";
    assert.equal(saveNote(key, text), true);
    assert.deepEqual(readNote(key), {text, saved: true});
    assert.deepEqual(readNote(noteKey("two", "series:a")), {text: "", saved: true});
    assert.deepEqual(readNote(noteKey("one", "series:b")), {text: "", saved: true});
    assert.notEqual(noteKey("one:series", "a"), key);
    assert.throws(() => noteKey("", "a"));
    assert.throws(() => noteKey("one", null));
    assert.equal(saveNote(key, "!".repeat(NOTE_LIMIT + 1)), false);
    assert.equal(readNote(key).text, text);
    assert.equal(saveNote(key, ""), true);
    assert.equal(storage.size, 0);
  } finally {
    delete globalThis.window;
  }
});

test("blocked storage or a full quota never reports saved", () => {
  globalThis.window = { get localStorage() { throw new Error("blocked"); } };
  try {
    assert.deepEqual(readNote("key"), {text: "", saved: false});
    assert.equal(saveNote("key", "sample"), false);
    globalThis.window = {localStorage: {setItem() { throw new Error("quota"); }}};
    assert.equal(saveNote("key", "sample"), false);
  } finally {
    delete globalThis.window;
  }
});

test("note links use only explicit valid timestamps and retain first-mentioned order", () => {
  assert.equal(stamp(62.99), "1:02");
  assert.equal(stamp(NaN), "0:00");
  assert.deepEqual(noteTimes("John 3:16 [0:22] [0:22] [0:09] [3:60] [1:9] [120:57]"), [22, 9, 7257]);
});
