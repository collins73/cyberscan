import { createClientFromRequest } from "npm:@base44/sdk@0.8.54";
import { activateIfPaid } from "../../shared/subscriptions.ts";

// Called by the payment workflow. Activates paid pending subscriptions; marks canceled ones.
export default async function (req: Request): Promise<Response> {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me().catch((e) => (e.status === 401 ? null : Promise.reject(e)));
    if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });
    if (user.role !== "admin") return Response.json({ error: "Forbidden" }, { status: 403 });

    const { event_type, subscription_id } = await req.json().catch(() => ({}));
    const Sub = base44.asServiceRole.entities.Subscription;

    if (event_type === "subscription_canceled") {
      if (!subscription_id) return Response.json({ error: "subscription_id is required" }, { status: 400 });
      const matches = await Sub.filter({ subscription_id, status: { $ne: "canceled" } });
      await Promise.all(matches.map((r) => Sub.update(r.id, { status: "canceled" })));
      return Response.json({ canceled: matches.length });
    }

    const pending = await Sub.filter({ status: "pending" }, "-created_date", 60);
    let activated = 0;
    for (let i = 0; i < pending.length; i += 6) {
      const batch = await Promise.allSettled(pending.slice(i, i + 6).map((r) => activateIfPaid(base44, r)));
      activated += batch.filter((b) => b.status === "fulfilled" && b.value.status === "active").length;
    }
    return Response.json({ checked: pending.length, activated });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}