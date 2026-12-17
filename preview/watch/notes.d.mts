export const NOTE_LIMIT: number;
export function noteKey(viewerId: string, teachingId: string): string;
export function readNote(key: string): {text: string; saved: boolean};
export function saveNote(key: string, text: string): boolean;
export function stamp(seconds: number): string;
export function noteTimes(text: string): number[];
