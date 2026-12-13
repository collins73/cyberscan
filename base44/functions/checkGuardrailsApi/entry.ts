import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';
import { canUseAI, TRIAL_DAYS } from '../../shared/subscriptions.ts';
import { THREAT_CATEGORIES, ownerGuardrails } from '../../shared/aiThreats.ts';
import { parseCheckInput, runGuardrailCheck, findingRows } from '../../shared/aiCheck.ts';
import { API_CORS, apiError, authenticateApiKey, dailyLimitResponse, recordApiUsage } from '../../shared/apiKeys.ts';

const ACTION_FOR = { blocked: 'block', flagged: 'flag', allowed: 'allow' };

// Public API: check an AI input (and optional model output) against the guardrails of the API key's account.
// Same detection and guardrail logic as the AI Guard Analyze tab; the check is saved for the key's owner.
export default async function (req) {
  if (req.method === 'OPTIONS') return new Response(null, { headers: API_CORS });
  if (req.method !== 'POST') return apiError(405, 'METHOD_NOT_ALLOWED', 'Use POST');

  try {
    const base44 = createClientFromRequest(req);

    const keyRecord = await authenticateApiKey(base44, req);
    if (!keyRecord) return apiError(401, 'UNAUTHORIZED', 'Missing, invalid or deactivated API key');

    const owners = await base44.asServiceRole.entities.User.filter({ email: keyRecord.owner_email });
    const owner = owners?.[0];
    if (!owner) return apiError(401, 'UNAUTHORIZED', 'The account for this API key no longer exists');
    if (!(await canUseAI(base44, owner))) {
      return apiError(403, 'TRIAL_ENDED', `The ${TRIAL_DAYS}-day free trial for this account has ended. Upgrade to keep using AI Guard.`);
    }

    const limited = await dailyLimitResponse(base44, keyRecord);
    if (limited) return limited;

    const parsed = parseCheckInput(await req.json().catch(() => ({})));
    if (parsed.error) return apiError(400, 'BAD_REQUEST', parsed.error);

    const guardrails = await ownerGuardrails(base44, owner);
    const { record, findings } = await runGuardrailCheck(base44, { ...parsed, guardrails });

    const check = await base44.asServiceRole.entities.AICheck.create({
      ...record, origin: 'api', api_owner_id: owner.id, api_key_id: keyRecord.id,
    });
    if (findings.length) {
      await base44.asServiceRole.entities.AIFinding.bulkCreate(findingRows(check.id, findings, { api_owner_id: owner.id }));
    }
    await recordApiUsage(base44, keyRecord, check.id, '/functions/checkGuardrailsApi');

    return Response.json({
      check_id: check.id,
      action: ACTION_FOR[record.verdict],
      highest_severity: record.highest_severity,
      finding_count: findings.length,
      findings: findings.map((f) => ({
        owasp_id: f.owasp_id,
        category: THREAT_CATEGORIES[f.owasp_id]?.name || f.owasp_id,
        title: f.title,
        severity: f.severity,
        location: f.location,
        evidence: f.evidence,
        guardrail_name: f.guardrail_name,
        action: f.action,
      })),
      checked_at: check.created_date,
    }, { headers: API_CORS });
  } catch (error) {
    return apiError(500, 'SERVER_ERROR', error.message);
  }
}