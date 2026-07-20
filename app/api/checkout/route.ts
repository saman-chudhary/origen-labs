import { NextRequest, NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";
import { getProduct } from "@/lib/products";
import type { CartLine } from "@/lib/cart-context";

export async function POST(req: NextRequest) {
  try {
    const { lines } = (await req.json()) as { lines: CartLine[] };

    if (!lines || lines.length === 0) {
      return NextResponse.json({ error: "Cart is empty." }, { status: 400 });
    }

    const origin = req.headers.get("origin") || process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

    // Demo mode: no Stripe key configured yet. Skip real payment and go
    // straight to the success page so the flow can still be reviewed end
    // to end. Remove this block once STRIPE_SECRET_KEY is set.
    if (!process.env.STRIPE_SECRET_KEY) {
      return NextResponse.json({ url: `${origin}/checkout/success?demo=1` });
    }

    const stripe = getStripe();

    const line_items = lines.map((line) => {
      const product = getProduct(line.slug);
      if (!product) throw new Error(`Unknown product: ${line.slug}`);
      return {
        quantity: line.quantity,
        price_data: {
          currency: "usd",
          unit_amount: Math.round(product.price * 100),
          product_data: {
            name: product.name,
            description: product.tagline,
          },
        },
      };
    });

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items,
      success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/checkout/cancel`,
      shipping_address_collection: { allowed_countries: ["US", "CA", "GB", "AU"] },
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unable to start checkout.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
