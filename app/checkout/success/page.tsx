"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCart } from "@/lib/cart-context";

function SuccessContent() {
  const { clear } = useCart();
  const searchParams = useSearchParams();
  const [isDemo, setIsDemo] = useState(false);

  useEffect(() => {
    setIsDemo(searchParams.get("demo") === "1");
    clear();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section className="mx-auto max-w-2xl px-6 py-32 text-center lg:px-10">
      {isDemo && (
        <div className="mb-8 rounded-lg bg-gold-50 px-5 py-4 text-left text-sm text-gold-800">
          <strong className="font-semibold">Demo mode:</strong> no Stripe key is
          configured, so no payment was actually processed. Add{" "}
          <code className="rounded bg-gold-100 px-1.5 py-0.5 font-mono text-xs">
            STRIPE_SECRET_KEY
          </code>{" "}
          to <code className="rounded bg-gold-100 px-1.5 py-0.5 font-mono text-xs">.env.local</code>{" "}
          to enable real checkout.
        </div>
      )}
      <span className="eyebrow">Order Confirmed</span>
      <h1 className="mt-4 font-display text-4xl text-forest-900">Welcome to the routine.</h1>
      <p className="mt-4 text-base leading-relaxed text-forest-700/70">
        Thank you for your order. A confirmation email is on its way, and your
        OriGen™ shipment will follow shortly.
      </p>
      <Link href="/shop" className="btn-primary mt-9 inline-flex">Continue Shopping</Link>
    </section>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={null}>
      <SuccessContent />
    </Suspense>
  );
}
