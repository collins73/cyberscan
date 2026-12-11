import { createClientFromRequest } from "npm:@base44/sdk@0.8.54";

// Stops renewal for the caller's subscription; it stays active until the paid period ends.
export default async function (req: Request): Promise<Response> {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me().catch((e) => (e.status === 401 ? null : Promise.reject(e)));
    if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });

    const { id } = await req.json().catch(() => ({}));
    if (!id) return Response.json({ error: "id is required" }, { status: 400 });
    const record = await base44.asServiceRole.entities.Subscription.get(id).catch((e) => (e.status === 404 ? null : Promise.reject(e)));
    if (!record) return Response.json({ error: "Not found" }, { status: 404 });

    const isOwner = record.user_id === user.id || record.user_email === user.email;
    if (!isOwner && user.role !== "admin") return Response.json({ error: "Forbidden" }, { status: 403 });
    if (record.status !== "active" || !record.subscription_id) {
      return Response.json({ error: "Subscription is not active" }, { status: 400 });
    }

    await base44.asServiceRole.payments.cancelSubscription(record.subscription_id, { at_period_end: true });
    const updated = await base44.asServiceRole.entities.Subscription.update(record.id, { cancel_at_period_end: true });
    return Response.json({ subscription: updated });
  } catch (error) {
    console.error("cancelSubscription failed", error);
    return Response.json({ error: error.message }, { status: 500 });
  }
}