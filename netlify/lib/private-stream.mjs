import { createHash } from 'node:crypto';

const guid = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i;
const alias = /^[a-z][a-z0-9_-]{0,39}$/;

function previewItems(memberId, env) {
  if (typeof memberId !== 'string' || !guid.test(memberId) || env.STREAM_PRIVATE_PLAYBACK !== 'verified' ||
      !/^[1-9][0-9]{0,11}$/.test(env.STREAM_LIBRARY_ID || '') ||
      !env.STREAM_EMBED_SIGNING_KEY?.trim()) return [];
  let catalog;
  try { catalog = JSON.parse(env.STREAM_PREVIEW_CATALOG || '[]'); } catch { return []; }
  // A catalog from another library must never be signed with this library's key.
  if (catalog?.library !== env.STREAM_LIBRARY_ID ||
      !Array.isArray(catalog?.items) || catalog.items.length > 100) return [];
  const items = [];
  const seen = new Set();
  for (const item of catalog.items) {
    if (!item || typeof item.ref !== 'string' || !alias.test(item.ref) || seen.has(item.ref) ||
        typeof item.video !== 'string' || !guid.test(item.video) || !Array.isArray(item.viewers) ||
        typeof item.label !== 'string' || !item.label.trim() || item.label.length > 100) return [];
    seen.add(item.ref);
    if (item.viewers.includes(memberId)) items.push({ref: item.ref, video: item.video, label: item.label});
  }
  return items;
}

export function resolvePreview(memberId, reference, env, now = Date.now()) {
  const entries = previewItems(memberId, env);
  if (reference === null) return {items: entries.map(({ref, label}) => ({ref, label}))};
  const item = entries.find(entry => entry.ref === reference);
  if (!item) return null;
  const expires = Math.floor(now / 1000) + 300;
  const token = createHash('sha256').update(env.STREAM_EMBED_SIGNING_KEY + item.video + expires, 'utf8').digest('hex');
  const path = env.STREAM_LIBRARY_ID + '/' + item.video;
  return {src: 'https://iframe.mediadelivery.net/embed/' + path +
    '?token=' + token + '&expires=' + expires + '&autoplay=false'};
}
