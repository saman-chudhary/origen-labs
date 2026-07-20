"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/lib/cart-context";
import { getProduct } from "@/lib/products";

export default function CartPage() {
  const { lines, setQuantity, removeItem, subtotal, clear } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleCheckout() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lines }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Checkout failed");
      if (data.url) window.location.href = data.url;
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "Something went wrong starting checkout."
      );
      setLoading(false);
    }
  }

  if (lines.length === 0) {
    return (
      <section className="mx-auto max-w-3xl px-6 py-24 text-center lg:px-10">
        <span className="eyebrow">Cart</span>
        <h1 className="mt-4 font-display text-3xl text-forest-900">Your cart is empty.</h1>
        <p className="mt-3 text-forest-700/70">Add a product to start your routine.</p>
        <Link href="/shop" className="btn-primary mt-8 inline-flex">Continue Shopping</Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-5xl px-6 py-20 lg:px-10">
      <span className="eyebrow">Cart</span>
      <h1 className="mt-4 font-display text-4xl text-forest-900">Your Cart</h1>

      <div className="mt-10 divide-y divide-forest-900/10 border-y border-forest-900/10">
        {lines.map((line) => {
          const product = getProduct(line.slug);
          if (!product) return null;
          return (
            <div key={line.slug} className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <Link href={`/shop/${product.slug}`} className="font-display text-lg text-forest-900 hover:text-gold-600">
                  {product.name}
                </Link>
                <p className="mt-1 font-mono text-sm text-forest-700/60">${product.price} each</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center rounded-full border border-forest-900/20">
                  <button
                    aria-label="Decrease quantity"
                    className="px-3 py-1.5 text-forest-900"
                    onClick={() => setQuantity(line.slug, line.quantity - 1)}
                  >
                    −
                  </button>
                  <span className="w-8 text-center font-mono text-sm">{line.quantity}</span>
                  <button
                    aria-label="Increase quantity"
                    className="px-3 py-1.5 text-forest-900"
                    onClick={() => setQuantity(line.slug, line.quantity + 1)}
                  >
                    +
                  </button>
                </div>
                <span className="w-16 text-right font-mono text-sm text-forest-900">
                  ${(product.price * line.quantity).toFixed(2)}
                </span>
                <button
                  aria-label={`Remove ${product.name}`}
                  className="text-xs uppercase tracking-widest2 text-forest-700/50 hover:text-forest-900"
                  onClick={() => removeItem(line.slug)}
                >
                  Remove
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 flex flex-col items-end gap-2">
        <div className="flex w-full max-w-xs items-center justify-between text-base">
          <span className="text-forest-700/70">Subtotal</span>
          <span className="font-mono text-forest-900">${subtotal.toFixed(2)}</span>
        </div>
        <p className="max-w-xs text-right text-xs text-forest-700/50">
          Shipping and taxes calculated at checkout.
        </p>
      </div>

      {error && (
        <p className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
      )}

      <div className="mt-8 flex flex-col-reverse items-center gap-4 sm:flex-row sm:justify-end">
        <button onClick={clear} className="text-xs uppercase tracking-widest2 text-forest-700/50 hover:text-forest-900">
          Clear Cart
        </button>
        <button onClick={handleCheckout} disabled={loading} className="btn-primary w-full sm:w-auto">
          {loading ? "Redirecting…" : "Checkout"}
        </button>
      </div>
    </section>
  );
}
