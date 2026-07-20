"use client";

import { useState } from "react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Wire this up to your email provider (Klaviyo, Mailchimp, etc.)
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <p className="font-mono text-sm text-gold-400">
        You&rsquo;re on the list — check your inbox for your code.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-sm flex-col gap-3 sm:flex-row">
      <label htmlFor="footer-email" className="sr-only">Email address</label>
      <input
        id="footer-email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@email.com"
        className="flex-1 rounded-full border border-parchment/20 bg-parchment/5 px-5 py-3 text-sm text-parchment placeholder:text-parchment/40 outline-none focus:border-gold-400"
      />
      <button type="submit" className="btn-gold whitespace-nowrap">Subscribe</button>
    </form>
  );
}
