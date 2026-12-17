export type Cue = { start: number; end: number; reference: string };
export type CueMap = { version: 1; videoId: string; cues: Cue[] };

export function validateMap(map: unknown): CueMap;
export function lastCueAt<T extends Cue>(cues: readonly T[], seconds: number): T | null;
export function cueAt<T extends Cue>(cues: readonly T[], seconds: number): T | null;
