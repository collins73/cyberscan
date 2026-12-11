import { createClientFromRequest } from "npm:@base44/sdk@0.8.54";
import { activateIfPaid } from "../../shared/subscriptions.ts";

// Called by the Thank You page: checks the signed-in user's pending subscriptions with the provider.
export default async function (req: Request): Promise<Response> {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me().catch((e) => (e.status === 401 ? null : Promise.reject(e)));
    if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });

    const pending = await base44.asServiceRole.entities.Subscription.filter({
      status: "pending",
      $or: [{ user_id: user.id }, { user_email: user.email }],
    });
    const results = await Promise.all(pending.slice(0, 6).map((r) => activateIfPaid(base44, r)));
    const active = results.find((r) => r.status === "active");
    return Response.json({ status: active ? "active" : pending.length ? "processing" : "none", tier: active?.tier || null });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}