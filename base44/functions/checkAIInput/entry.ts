import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';
import { canUseAI, TRIAL_DAYS } from '../../shared/subscriptions.ts';
import { ensureGuardrails } from '../../shared/aiThreats.ts';
import { parseCheckInput, runGuardrailCheck, findingRows } from '../../shared/aiCheck.ts';

// Runtime check from the AI Guard Analyze tab: an AI input (and optional model output) against the caller's enabled guardrails.
export default async function (req) {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me().catch((e) => (e.status === 401 ? null : Promise.reject(e)));
    if (!user) return Response.json({ error: 'Sign in to run a check' }, { status: 401 });
    if (!(await canUseAI(base44, user))) {
      return Response.json({ error: `Your ${TRIAL_DAYS}-day free trial has ended. Upgrade to keep using AI Guard.` }, { status: 403 });
    }

    const parsed = parseCheckInput(await req.json().catch(() => ({})));
    if (parsed.error) return Response.json({ error: parsed.error }, { status: 400 });

    const guardrails = await ensureGuardrails(base44, user);
    const { record, findings } = await runGuardrailCheck(base44, { ...parsed, guardrails });

    const check = await base44.entities.AICheck.create({ ...record, origin: 'app' });
    if (findings.length) await base44.entities.AIFinding.bulkCreate(findingRows(check.id, findings));

    return Response.json({ check });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}