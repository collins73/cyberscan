// Shared subscription logic used by confirmSubscription and syncSubscriptions.

export const TIERS = {
  Premium: { name: "DDC-AI-Cybersecurity Premium (monthly)", amount: 1900 },
  Pro: { name: "DDC-AI-Cybersecurity Pro (monthly)", amount: 4900 },
  Enterprise: { name: "DDC-AI-Cybersecurity Enterprise (monthly)", amount: 9900 },
};

export const TRIAL_DAYS = 60;

// True while the user's free trial (counted from sign-up) is still running.
export function inFreeTrial(user) {
  const start = new Date(user.created_date).getTime();
  return Date.now() < start + TRIAL_DAYS * 24 * 60 * 60 * 1000;
}

// The user's active paid tier (Premium/Pro/Enterprise), or null.
export async function activePlan(base44, user) {
  const subs = await base44.asServiceRole.entities.Subscription.filter({
    status: "active",
    $or: [{ user_id: user.id }, { user_email: user.email }],
  });
  return subs?.[0]?.tier || null;
}

// True when the user may use paid AI features: admin, active trial, or active paid plan.
export async function canUseAI(base44, user) {
  if (user.role === "admin" || inFreeTrial(user)) return true;
  return !!(await activePlan(base44, user));
}

// Activates a pending subscription only when the provider confirms its purchase is paid.
// Idempotent: records that are not pending are returned unchanged.
export async function activateIfPaid(base44, record) {
  if (record.status !== "pending") return record;
  const res = await base44.asServiceRole.payments.listPurchases({ checkout_id: record.checkout_id });
  const purchase = res?.items?.[0];
  if (!purchase || purchase.status !== "paid") return record;
  return await base44.asServiceRole.entities.Subscription.update(record.id, {
    status: "active",
    subscription_id: purchase.subscription_id || null,
    paid_until: purchase.paid_until || null,
    user_email: record.user_email || purchase.buyer_email || null,
  });
}