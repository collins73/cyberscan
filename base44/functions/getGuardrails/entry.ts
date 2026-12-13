import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';
import { ensureGuardrails } from '../../shared/aiThreats.ts';

// Returns the caller's guardrails, creating the default set on first use.
export default async function (req) {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me().catch((e) => (e.status === 401 ? null : Promise.reject(e)));
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });
    const guardrails = await ensureGuardrails(base44, user);
    return Response.json({ guardrails });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}