export const NOTE_LIMIT = 5000;

export function noteKey(viewerId, teachingId) {
  if (![viewerId, teachingId].every(id => typeof id === "string" && id.trim())) {
    throw new Error("Preview viewer and teaching required");
  }
  return "lockliel:watch:notes:v1:" + JSON.stringify([viewerId, teachingId]);
}

// The storage getter itself can throw when site data is disabled.
export function readNote(key) {
  try {
    const text = window.localStorage.getItem(key) ?? "";
    if (text.length <= NOTE_LIMIT) return { text, saved: true };
  } catch {
    // Keep the editor usable in memory.
  }
  return { text: "", saved: false };
}

export function saveNote(key, text) {
  if (typeof text !== "string" || text.length > NOTE_LIMIT) return false;
  try {
    if (text) window.localStorage.setItem(key, text);
    else window.localStorage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}

export function stamp(seconds) {
  const time = Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0;
  return Math.floor(time / 60) + ":" + String(time % 60).padStart(2, "0");
}

export function noteTimes(text) {
  const times = new Set();
  for (const match of text.matchAll(/\[(\d{1,4}):([0-5]\d)\]/g)) {
    times.add(Number(match[1]) * 60 + Number(match[2]));
  }
  return Array.from(times);
}
