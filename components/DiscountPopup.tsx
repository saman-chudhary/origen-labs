"use client";

import { useEffect, useState } from "react";
import CellMotif from "./CellMotif";

const STORAGE_KEY = "origen-discount-popup-v1";
const DELAY_MS = 6000;

export default function DiscountPopup() {
  const [visible, setVisible] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    let seen = "";
    try {
      seen = window.localStorage.getItem(STORAGE_KEY) || "";
    } catch {
      // ignore
    }
    if (seen) return;

    const timer = setTimeout(() => setVisible(true), DELAY_MS);
    return () => clearTimeout(timer);
  }, []);

  function dismiss() {
    setVisible(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, "dismissed");
    } catch {
      // ignore
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Wire this up to your email provider (Klaviyo, Mailchimp, etc.)
    setSubmitted(true);
    try {
      window.localStorage.setItem(STORAGE_KEY, "subscribed");
    } catch {
      // ignore
    }
    setTimeout(dismiss, 2200);
  }

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-forest-950/70 px-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="discount-popup-heading"
    >
      <div className="relative w-full max-w-md overflow-hidden rounded-2xl bg-forest-900 text-parchment shadow-2xl">
        <div className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 opacity-30">
          <CellMotif />
        </div>

        <button
          onClick={dismiss}
          aria-label="Close"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-parchment/20 text-parchment/70 hover:border-parchment/50 hover:text-parchment"
        >
          ✕
        </button>

        <div className="relative px-8 py-10">
          {submitted ? (
            <>
              <span className="eyebrow text-gold-400">You&rsquo;re In</span>
              <h2 className="mt-3 font-display text-2xl">Welcome to Origen Labs.</h2>
              <p className="mt-3 text-sm leading-relaxed text-parchment/70">
                Check your inbox for your 10% code — it&rsquo;s valid on your first order.
              </p>
            </>
          ) : (
            <>
              <span className="eyebrow text-gold-400">First Order</span>
              <h2
                id="discount-popup-heading"
                className="mt-3 font-display text-2xl leading-tight sm:text-3xl"
              >
                Take 10% off your first OriGen™ order.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-parchment/70">
                Join the list for formulation updates, longevity research notes,
                and early access to new products.
              </p>
              <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row">
                <label htmlFor="popup-email" className="sr-only">Email address</label>
                <input
                  id="popup-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  className="flex-1 rounded-full border border-parchment/20 bg-parchment/5 px-5 py-3 text-sm text-parchment placeholder:text-parchment/40 outline-none focus:border-gold-400"
                />
                <button type="submit" className="btn-gold whitespace-nowrap">Get My Code</button>
              </form>
              <button
                onClick={dismiss}
                className="mt-4 text-xs uppercase tracking-widest2 text-parchment/40 hover:text-parchment/70"
              >
                No thanks
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
