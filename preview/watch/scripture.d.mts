import type { Cue } from './timeline.mjs';

export type Passage = { index: number; verse: number; endVerse: number };
export type Reading = Cue & { passage: Passage };
export type Scripture = {
  chapters: { book: string; chapter: number; verses: string[] }[];
  lookup: (reference: string) => Passage | null;
  bindMap: (map: unknown, videoId: string) => Reading[];
};
export function indexKjv(source: Record<string, string>): Scripture;
