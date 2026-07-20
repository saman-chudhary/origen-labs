import Link from "next/link";

export default function CheckoutCancelPage() {
  return (
    <section className="mx-auto max-w-2xl px-6 py-32 text-center lg:px-10">
      <span className="eyebrow">Checkout Canceled</span>
      <h1 className="mt-4 font-display text-4xl text-forest-900">No charge was made.</h1>
      <p className="mt-4 text-base leading-relaxed text-forest-700/70">
        Your cart is still saved. Head back whenever you&rsquo;re ready to
        complete your order.
      </p>
      <Link href="/cart" className="btn-primary mt-9 inline-flex">Return to Cart</Link>
    </section>
  );
}
