// API key authentication, daily limits and usage logging shared by the public API functions.

export const API_CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  'Content-Type': 'application/json',
};

export const apiError = (status, error_code, message, extra = {}, headers = {}) =>
  Response.json({ error_code, message, ...extra }, { status, headers: { ...API_CORS, ...headers } });

// Returns the active ApiKey record for the request's Bearer token, or null.
export async function authenticateApiKey(base44, req) {
  const apiKey = (req.headers.get('Authorization') || '').replace('Bearer ', '').trim();
  if (!apiKey) return null;
  const hashBuffer = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(apiKey));
  const keyHash = Array.from(new Uint8Array(hashBuffer)).map((b) => b.toString(16).padStart(2, '0')).join('');
  const keys = await base44.asServiceRole.entities.ApiKey.filter({ key_hash: keyHash });
  return keys?.[0]?.is_active ? keys[0] : null;
}

// Returns a 429 response when the key's tier daily limit is reached, otherwise null.
export async function dailyLimitResponse(base44, keyRecord) {
  const tiers = await base44.asServiceRole.entities.PricingTier.filter({ name: keyRecord.tier });
  const tier = tiers && tiers.length > 0 ? tiers[0] : { scan_limit_daily: 10 };
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const logs = await base44.asServiceRole.entities.UsageLog.filter({ api_key_id: keyRecord.id });
  const todayCount = (logs || []).filter((l) => new Date(l.created_date) >= today).length;
  if (todayCount < tier.scan_limit_daily) return null;
  return apiError(429, 'RATE_LIMITED', `Daily scan limit (${tier.scan_limit_daily}) exceeded`, { details: 'Upgrade your tier for more scans' }, { 'Retry-After': '86400' });
}

// Logs a successful call against the key and updates its last-used time.
export async function recordApiUsage(base44, keyRecord, scanId, endpoint) {
  await base44.asServiceRole.entities.UsageLog.create({ api_key_id: keyRecord.id, scan_id: scanId, endpoint, response_status: 200 });
  await base44.asServiceRole.entities.ApiKey.update(keyRecord.id, { last_used_at: new Date().toISOString() });
}