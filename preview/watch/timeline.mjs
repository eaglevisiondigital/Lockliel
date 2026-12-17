// Version 1 uses seconds on the media's own clock. Validate once when loading a map.
export function validateMap(map) {
  if (map?.version !== 1 || !isLabel(map.videoId) || !Array.isArray(map.cues)) {
    throw new TypeError('Expected a version 1 map with a videoId and cues array.');
  }
  let previousEnd = 0;
  for (const [index, cue] of map.cues.entries()) {
    if (!Number.isFinite(cue?.start) || !Number.isFinite(cue.end)
        || cue.start < previousEnd || cue.end <= cue.start || !isLabel(cue.reference)) {
      throw new TypeError(`Invalid cue ${index}. Provide a reference and ordered, non-overlapping times.`);
    }
    previousEnd = cue.end;
  }
  return map;
}

function isLabel(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

// A direct lookup makes pauses, rewinds, skipped frames and rate changes equivalent
// to uninterrupted playback. The teaching reader stays open between references.
export function lastCueAt(cues, seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return null;
  let low = 0;
  let high = cues.length;
  while (low < high) {
    const middle = Math.floor((low + high) / 2);
    if (cues[middle].start <= seconds) low = middle + 1;
    else high = middle;
  }
  return cues[low - 1] ?? null;
}

// Cards disappear at their exclusive end, including during a seek.
export function cueAt(cues, seconds) {
  const cue = lastCueAt(cues, seconds);
  return cue && seconds < cue.end ? cue : null;
}
