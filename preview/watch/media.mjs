// Use only the configured public pull zone and a Stream video GUID. No API
// key, user-supplied URLs or library management calls belong in the player.
export function streamUrl(host, videoId) {
  if (typeof host !== 'string' || !/^vz-[a-z0-9-]{1,60}\.b-cdn\.net$/.test(host)
    || typeof videoId !== 'string' || !/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(videoId)) return;
  return `https://${host}/${videoId}/play_720p.mp4`;
}
