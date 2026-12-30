import { withProductionBackend } from '../lib/deployment-safety.mjs';
import { json, requireSession, sessionCookies } from '../lib/lockliel-core.mjs';
import { resolvePreview } from '../lib/private-stream.mjs';

export function createPreviewPlayer({sessionFor = requireSession, env = process.env} = {}) {
  return async request => {
    if (request.method !== 'GET') return json({error: 'Method not allowed'}, 405);
    const session = await sessionFor(request);
    if (!session.user?.id || !session.access) return json({error: 'Sign in required.'}, 401);
    const ref = new URL(request.url).searchParams.get('ref');
    const result = resolvePreview(session.user.id, ref, env);
    const response = json(result || {error: 'Video unavailable.'}, result ? 200 : 404,
      session.refreshed ? sessionCookies(session.refreshed) : []);
    response.headers.set('Cache-Control', 'private, no-store');
    response.headers.set('Referrer-Policy', 'no-referrer');
    return response;
  };
}

export default withProductionBackend(createPreviewPlayer());

export const config = {path: '/api/lockliel/preview-player'};
