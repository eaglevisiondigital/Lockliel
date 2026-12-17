import { parseReference } from './lookup.mjs';
import { validateMap } from './timeline.mjs';

// The pinned 1769 KJV uses # for paragraphs and brackets for italics.
// Preserve the supplied words and punctuation. No text comes from the map.
export function indexKjv(source) {
  const books = new Set();
  const chapters = [];
  const byName = new Map();
  let count = 0;
  for (const [key, raw] of Object.entries(source)) {
    const match = /^(.+) (\d+):(\d+)$/.exec(key);
    if (!match || typeof raw !== 'string') throw new Error('Invalid KJV record');
    const book = match[1] === "Solomon's Song" ? 'Song of Solomon' : match[1];
    const chapter = Number(match[2]);
    const id = book + ' ' + chapter;
    if (!byName.has(id)) {
      books.add(book);
      byName.set(id, chapters.length);
      chapters.push({ book, chapter, verses: [] });
    }
    const verses = chapters[byName.get(id)].verses;
    const text = raw.replace(/[#\[\]]/g, '').trim();
    if (!text || Number(match[3]) !== verses.length + 1) throw new Error('Missing KJV verse');
    verses.push(text);
    count++;
  }
  if (books.size !== 66 || chapters.length !== 1189 || count !== 31102) {
    throw new Error('Incomplete KJV');
  }

  const names = [...books];
  function lookup(reference) {
    const parsed = parseReference(reference, names);
    if (!parsed) return null;
    const { book, chapter, verse, endVerse } = parsed;
    const index = byName.get(book + ' ' + chapter);
    if (index === undefined || endVerse > chapters[index].verses.length) return null;
    return { index, verse, endVerse };
  }

  function bindMap(map, videoId) {
    const validated = validateMap(map);
    if (validated.videoId !== videoId || !validated.cues.length) throw new Error('Missing map for this video');
    return validated.cues.map(({ start, end, reference }) => {
      const passage = lookup(reference);
      if (!passage) throw new Error('Unknown KJV reference');
      return { start, end, reference, passage };
    });
  }

  return { chapters, lookup, bindMap };
}
