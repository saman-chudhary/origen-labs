import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { getStripe } from "@/lib/stripe";
import { sendOrderConfirmation } from "@/lib/email";

// Stripe webhooks need the raw request body to verify the signature, so
// this route must not run through any body-parsing middleware.
export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!webhookSecret) {
    console.error("[webhook] STRIPE_WEBHOOK_SECRET is not set — rejecting event.");
    return NextResponse.json({ error: "Webhook not configured." }, { status: 500 });
  }

  const signature = req.headers.get("stripe-signature");
  const rawBody = await req.text();

  let event: Stripe.Event;
  try {
    const stripe = getStripe();
    event = stripe.webhooks.constructEvent(rawBody, signature ?? "", webhookSecret);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Invalid signature";
    console.error("[webhook] Signature verification failed:", message);
    return NextResponse.json({ error: `Webhook Error: ${message}` }, { status: 400 });
  }

  // This is the event you'll almost always care about for order fulfillment.
  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;

    try {
      const stripe = getStripe();
      const lineItems = await stripe.checkout.sessions.listLineItems(session.id, {
        limit: 100,
      });

      const orderNumber = session.id.replace("cs_", "").slice(0, 10).toUpperCase();
      const customerEmail = session.customer_details?.email;

      // Order log — replace this with a write to your database / order
      // management system (Shopify, Airtable, Postgres, etc.).
      console.log("[webhook] Order completed:", {
        orderNumber,
        email: customerEmail,
        amountTotal: session.amount_total,
        currency: session.currency,
        items: lineItems.data.map((li) => ({
          name: li.description,
          quantity: li.quantity,
          amount: li.amount_total,
        })),
      });

      if (customerEmail) {
        await sendOrderConfirmation({
          to: customerEmail,
          orderNumber,
          lines: lineItems.data.map((li) => ({
            name: li.description || "Item",
            quantity: li.quantity || 1,
            amount: li.amount_total || 0,
          })),
          total: session.amount_total || 0,
        });
      }
    } catch (err) {
      // Don't fail the webhook response for a logging/email error — Stripe
      // will retry on non-2xx responses, which we don't want for a
      // notification-only failure.
      console.error("[webhook] Error processing checkout.session.completed:", err);
    }
  }

  return NextResponse.json({ received: true });
}
