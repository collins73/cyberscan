// Base44 Payments checkout — base44/functions/create-checkout/entry.ts
//
// Provided by the platform. Edit only the two regions marked `// ===== APP-SPECIFIC =====`: resolve,
// SERVER-SIDE, what the buyer is purchasing and its price (NEVER take an amount from the browser), and
// save the pending purchase record for `checkout.checkout_id` once the checkout exists.
// PUBLIC by design: storefront buyers often have no account, so never 401 here.

import { createClientFromRequest } from "npm:@base44/sdk@0.8.54";
import { TIERS } from "../../shared/subscriptions.ts";

Deno.serve(async (req: Request) => {
  if (req.method !== "POST") {
    return Response.json({ error: "Method not allowed" }, { status: 405 });
  }
  const base44 = createClientFromRequest(req);
  const body = await req.json().catch(() => ({}));

  // ===== APP-SPECIFIC =====
  // Amounts are in minor units (2500 = $25.00). Validate the RAW quantity is a positive integer;
  // for a fixed-entitlement product hard-code 1. Add `recurring` to an item to sell a subscription.
  // `success_path` must be a real, publicly reachable route: `/ThankYou`, not `/thank-you`.
  const productId = String(body.productId ?? "");
  const tier = TIERS[productId];
  if (!tier) return Response.json({ error: "Unknown plan" }, { status: 400 });
  const items = [{ name: tier.name, amount: tier.amount, quantity: 1, recurring: { frequency: "month" } }];
  const success_path = "/ThankYou";
  const user = await base44.auth.me().catch(() => null);
  // ===== END APP-SPECIFIC =====

  try {
    const checkout = await base44.asServiceRole.payments.createCheckout({ items, success_path });

    // ===== APP-SPECIFIC =====
    await base44.asServiceRole.entities.Subscription.create({
      tier: productId,
      checkout_id: checkout.checkout_id,
      status: "pending",
      user_id: user?.id || null,
      user_email: user?.email || null,
    });
    // ===== END APP-SPECIFIC =====

    return Response.json({ redirectUrl: checkout.redirect_url });
  } catch (err) {
    console.error("create-checkout: createCheckout failed", productId, err);
    return Response.json({ error: "Could not start checkout" }, { status: 502 });
  }
});