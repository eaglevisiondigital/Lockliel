// A single working copy. No dispatch, activation or public feed.
const zone = 'America/Chicago';
const format = new Intl.DateTimeFormat('en-CA', {
  timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit',
  hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
});
function localTime(ms) {
  const p = Object.fromEntries(format.formatToParts(ms).map(({type, value}) => [type, value]));
  return p.year + '-' + p.month + '-' + p.day + 'T' + p.hour + ':' + p.minute;
}

export function centralInstant(day, time) {
  if (typeof day !== 'string' || !/^20\d\d-\d\d-\d\d$/.test(day) ||
      typeof time !== 'string' || !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time)) {
    throw new RangeError('Enter a date and time for each slot.');
  }
  const local = day + 'T' + time;
  const epoch = Date.parse(local + ':00Z');
  const matches = Number.isFinite(epoch)
    ? [5, 6].map(offset => epoch + offset * 3600000).filter(value => localTime(value) === local)
    : [];
  if (matches.length !== 1) throw new RangeError('Choose an unambiguous Central date and time.');
  return new Date(matches[0]).toISOString();
}

export function makeDraft(data) {
  if (!Array.isArray(data?.slots) || data.slots.length !== 3) throw new RangeError('Three slots required.');
  const slots = data.slots.map((slot, index) => {
    const title = typeof slot?.title === 'string' ? slot.title.trim() : '';
    if (!title || title.length > 80 || /[\u0000-\u001f\u007f]/u.test(title)) {
      throw new RangeError('Use a short label for each slot.');
    }
    if (typeof slot.media !== 'string' || !/^[a-z][a-z0-9_-]{0,39}$/.test(slot.media)) {
      throw new RangeError('Choose a valid media reference.');
    }
    const startsAt = centralInstant(data.day, slot.time);
    return {number: index + 1, title, time: slot.time, startsAt, media: slot.media};
  });
  if (new Set(slots.map(s => s.startsAt)).size !== slots.length) {
    throw new RangeError('Choose different start times.');
  }
  return {status: 'draft', zone, day: data.day, slots};
}

const key = 'working-copy/v1';
export async function loadDraft(store) {
  const record = await store.getWithMetadata(key, {type: 'json', consistency: 'strong'});
  if (!record) return {draft: null, version: null};
  if (record.etag) return {draft: makeDraft(record.data), version: record.etag};

  // The local Blobs server returns a revision on LIST but omits it on GET.
  // Require the same revision on both sides of a fresh read before using it.
  const revision = async () => (await store.list({prefix:key})).blobs.find(b => b.key === key)?.etag;
  const before = await revision();
  if (!before) throw new Error('Missing revision');
  const current = await store.getWithMetadata(key, {type:'json', consistency:'strong'});
  if (!current || await revision() !== before) throw new Error('Draft changed while reading');
  return {draft: makeDraft(current.data), version: before};
}

export async function saveDraft(store, body) {
  const draft = makeDraft(body);
  const version = body.version;
  if (version !== null && (typeof version !== 'string' || !version || version.length > 512)) {
    throw new RangeError('Reload the schedule before saving.');
  }
  const current = await loadDraft(store);
  if (version !== current.version) return null;
  const condition = version === null ? {onlyIfNew: true} : {onlyIfMatch: current.version};
  const result = await store.setJSON(key, draft, condition);
  if (!result.modified) return null;
  const readback = await loadDraft(store);
  if (JSON.stringify(readback.draft) !== JSON.stringify(draft)) return null;
  return readback;
}
