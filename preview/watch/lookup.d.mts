export function parseReference(input: string, books: readonly string[]): {
  book: string;
  chapter: number;
  verse: number;
  endVerse: number;
} | null;
