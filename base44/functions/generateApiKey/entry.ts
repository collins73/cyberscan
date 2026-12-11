import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';
import { inFreeTrial, TRIAL_DAYS } from '../../shared/subscriptions.ts';

// Signed-in users only. The key's owner is the caller and its tier comes from
// the caller's active subscription, never from the request.
Deno.serve(async (req) => {
  if (req.method !== 'POST') {
    return Response.json({ error_code: 'METHOD_NOT_ALLOWED', message: 'Use POST', details: '' }, { status: 405 });
  }

  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me().catch((e) => (e.status === 401 ? null : Promise.reject(e)));
    if (!user) return Response.json({ error_code: 'UNAUTHORIZED', message: 'Sign in to generate an API key', details: '' }, { status: 401 });

    const { name } = await req.json().catch(() => ({}));
    if (!name || !String(name).trim()) {
      return Response.json({ error_code: 'BAD_REQUEST', message: 'name is required', details: '' }, { status: 400 });
    }

    // Entitled tier: Enterprise plan → Enterprise API tier, Premium/Pro → Pro, otherwise Free (trial only)
    const subs = await base44.asServiceRole.entities.Subscription.filter({
      status: 'active',
      $or: [{ user_id: user.id }, { user_email: user.email }]
    });
    const plan = subs?.[0]?.tier;
    const tier = plan === 'Enterprise' ? 'Enterprise' : plan ? 'Pro' : 'Free';
    if (tier === 'Free' && !inFreeTrial(user)) {
      return Response.json({ error_code: 'TRIAL_ENDED', message: `Your ${TRIAL_DAYS}-day free trial has ended. Upgrade to a paid plan to create API keys.`, details: '' }, { status: 403 });
    }

    const array = new Uint8Array(32);
    crypto.getRandomValues(array);
    const plaintext_key = 'cg_' + Array.from(array).map(b => b.toString(16).padStart(2, '0')).join('');
    const hashBuffer = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(plaintext_key));
    const key_hash = Array.from(new Uint8Array(hashBuffer)).map(b => b.toString(16).padStart(2, '0')).join('');

    const record = await base44.asServiceRole.entities.ApiKey.create({
      key_hash,
      name: String(name).trim().slice(0, 100),
      owner_email: user.email,
      tier,
      is_active: true,
      last_used_at: new Date().toISOString()
    });

    return Response.json({
      api_key: plaintext_key,
      key_id: record.id,
      name: record.name,
      tier,
      warning: 'Store this key securely. It cannot be retrieved again.'
    });
  } catch (e) {
    return Response.json({ error_code: 'SERVER_ERROR', message: String(e), details: '' }, { status: 500 });
  }
});