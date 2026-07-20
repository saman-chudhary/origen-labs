"use client";

import { useState } from "react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Wire this up to your email provider or a Vercel serverless function.
    setSubmitted(true);
  }

  return (
    <section className="mx-auto max-w-3xl px-6 py-24 lg:px-10">
      <span className="eyebrow">Contact</span>
      <h1 className="mt-4 font-display text-4xl text-forest-900">Talk to Origen Labs.</h1>
      <p className="mt-4 max-w-xl text-base text-forest-700/70">
        Questions about the formula, an order, or partnership — send a note and
        we&rsquo;ll get back to you within one business day.
      </p>

      {submitted ? (
        <div className="card mt-10">
          <p className="font-display text-lg text-forest-900">Message sent.</p>
          <p className="mt-2 text-sm text-forest-700/70">
            Thanks for reaching out — we&rsquo;ll reply soon.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-10 grid gap-6">
          <div className="grid gap-2">
            <label htmlFor="name" className="text-xs uppercase tracking-widest2 text-forest-700/60">Name</label>
            <input id="name" required className="rounded-lg border border-forest-900/20 bg-white/60 px-4 py-3 text-sm outline-none focus:border-forest-900" />
          </div>
          <div className="grid gap-2">
            <label htmlFor="email" className="text-xs uppercase tracking-widest2 text-forest-700/60">Email</label>
            <input id="email" type="email" required className="rounded-lg border border-forest-900/20 bg-white/60 px-4 py-3 text-sm outline-none focus:border-forest-900" />
          </div>
          <div className="grid gap-2">
            <label htmlFor="message" className="text-xs uppercase tracking-widest2 text-forest-700/60">Message</label>
            <textarea id="message" required rows={5} className="rounded-lg border border-forest-900/20 bg-white/60 px-4 py-3 text-sm outline-none focus:border-forest-900" />
          </div>
          <button type="submit" className="btn-primary w-full sm:w-auto">Send Message</button>
        </form>
      )}
    </section>
  );
}
