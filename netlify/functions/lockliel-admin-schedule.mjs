import { getStore } from '@netlify/blobs';
import { withProductionBackend } from '../lib/deployment-safety.mjs';
import { SUPABASE_URL, dbHeaders, requireSession, json, sessionAal, sessionCookies } from '../lib/lockliel-core.mjs';
import { loadDraft, saveDraft } from '../lib/draft-schedule.mjs';

export function createScheduleHandler({
  sessionFor = requireSession,
  rolesFor = session => fetch(SUPABASE_URL + '/rest/v1/staff_roles?select=role&profile_id=eq.' +
    encodeURIComponent(session.user.id), {headers: dbHeaders(session.access)}),
  openStore = () => getStore({name: 'staff-draft-schedule', consistency: 'strong'}),
} = {}) {
  return async request => {
    if (!['GET', 'POST'].includes(request.method)) return json({error: 'Method not allowed'}, 405);
    if (request.method === 'POST' && (
      request.headers.get('origin') !== new URL(request.url).origin ||
      request.headers.get('content-type')?.split(';')[0] !== 'application/json'
    )) return json({error: 'Invalid submission.'}, 403);
    const session = await sessionFor(request);
    if (!session.user?.id || !session.access) return json({error: 'Sign in required.'}, 401);
    const reply = (body, status = 200) => json(body, status,
      session.refreshed ? sessionCookies(session.refreshed) : []);
    if (sessionAal(session.access) !== 'aal2') return reply({error: 'Staff verification required.', code: 'mfa_required'}, 403);
    try {
      const roles = await rolesFor(session);
      if (!roles.ok) return reply({error: 'Unable to check access.'}, 503);
      if (!(await roles.json()).some(row => ['super_admin','admin','content_admin','discipleship_admin'].includes(row.role))) {
        return reply({error: 'Content administration required.'}, 403);
      }
      const store = openStore();
      if (request.method === 'GET') return reply(await loadDraft(store));
      const raw = await request.text();
      if (raw.length > 4096) return reply({error: 'Draft too large.'}, 413);
      let body;
      try { body = JSON.parse(raw); } catch { return reply({error: 'Invalid submission.'}, 400); }
      const saved = await saveDraft(store, body);
      if (!saved) return reply({error: 'The draft changed. Reload before saving again.'}, 409);
      return reply(saved);
    } catch (err) {
      if (err instanceof RangeError) return reply({error: err.message}, 400);
      return reply({error: 'Unable to confirm the draft. Reload to check its status.'}, 503);
    }
  };
}

export default withProductionBackend(createScheduleHandler());

export const config = {path: '/api/lockliel/admin/schedule'};
