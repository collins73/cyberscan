import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';

// Admin-only. Delivers the stored results of a scan (never caller-supplied data)
// to the https webhooks registered for the API key that ran that scan.
function isAllowedUrl(raw) {
  let u;
  try { u = new URL(raw); } catch { return false; }
  if (u.protocol !== 'https:') return false;
  const host = u.hostname.toLowerCase();
  if (host === 'localhost' || host.endsWith('.local') || host.endsWith('.internal')) return false;
  if (/^\d+\.\d+\.\d+\.\d+$/.test(host) || host.includes(':') || host.startsWith('[')) return false; // no raw IPs
  return true;
}

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me().catch((e) => (e.status === 401 ? null : Promise.reject(e)));
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });
    if (user.role !== 'admin') return Response.json({ error: 'Forbidden' }, { status: 403 });

    const { scan_id } = await req.json().catch(() => ({}));
    if (!scan_id) return Response.json({ error: 'scan_id required' }, { status: 400 });

    const scans = await base44.asServiceRole.entities.ScanRecord.filter({ scan_id });
    const scan = scans?.[0];
    if (!scan || !scan.api_key_id) return Response.json({ error: 'Scan not found' }, { status: 404 });

    const webhooks = await base44.asServiceRole.entities.WebhookConfig.filter({ api_key_id: scan.api_key_id, is_active: true });
    if (!webhooks || webhooks.length === 0) return Response.json({ delivered: 0, message: 'No active webhooks configured' });

    let results = null;
    try { results = scan.summary ? JSON.parse(scan.summary) : null; } catch { results = null; }
    const payload = JSON.stringify({ event: 'scan.completed', scan_id, status: scan.status, results, timestamp: new Date().toISOString() });

    const outcomes = await Promise.allSettled(webhooks.map(async (webhook) => {
      if (!webhook.secret_token || !isAllowedUrl(webhook.callback_url)) return false;
      const encoder = new TextEncoder();
      const key = await crypto.subtle.importKey('raw', encoder.encode(webhook.secret_token), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
      const signature = await crypto.subtle.sign('HMAC', key, encoder.encode(payload));
      const sigHex = Array.from(new Uint8Array(signature)).map(b => b.toString(16).padStart(2, '0')).join('');
      const resp = await fetch(webhook.callback_url, {
        method: 'POST',
        redirect: 'manual',
        signal: AbortSignal.timeout(10000),
        headers: { 'Content-Type': 'application/json', 'X-CodeGuard-Signature': `sha256=${sigHex}`, 'X-CodeGuard-Event': 'scan.completed' },
        body: payload
      });
      return resp.ok;
    }));

    const delivered = outcomes.filter(o => o.status === 'fulfilled' && o.value).length;
    return Response.json({ delivered, total: webhooks.length });
  } catch (e) {
    return Response.json({ error: 'Webhook delivery failed' }, { status: 500 });
  }
});