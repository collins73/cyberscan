// Shared subscription logic used by confirmSubscription and syncSubscriptions.

export const TIERS = {
  Pro: { name: "CodeGuard Pro (monthly)", amount: 1900 },
  Team: { name: "CodeGuard Team (monthly)", amount: 4900 },
};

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