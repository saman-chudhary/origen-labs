import Link from "next/link";
import NewsletterForm from "./NewsletterForm";

export default function Footer() {
  return (
    <footer className="border-t border-forest-900/10 bg-forest-900 text-parchment/80">
      <div className="mx-auto max-w-7xl px-6 pt-16 lg:px-10">
        <div className="flex flex-col gap-6 rounded-2xl border border-parchment/10 bg-parchment/5 px-8 py-10 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="eyebrow text-gold-400">Stay Informed</span>
            <h3 className="mt-2 font-display text-2xl text-parchment">
              Get 10% off, plus longevity research notes.
            </h3>
          </div>
          <NewsletterForm />
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <span className="font-display text-xl text-parchment">
              Origen <span className="text-gold-400">Labs</span>
            </span>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-parchment/60">
              Longevity, engineered at the cellular source.
            </p>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest2 text-gold-400">Quick Links</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/" className="hover:text-parchment">Home</Link></li>
              <li><Link href="/about" className="hover:text-parchment">About</Link></li>
              <li><Link href="/ingredients" className="hover:text-parchment">Ingredients</Link></li>
              <li><Link href="/contact" className="hover:text-parchment">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest2 text-gold-400">Shop</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/shop" className="hover:text-parchment">All Products</Link></li>
              <li><Link href="/shop/originad-capsules" className="hover:text-parchment">OriGen Capsules</Link></li>
              <li><Link href="/shop/originad-gummies" className="hover:text-parchment">OriGen Gummies</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest2 text-gold-400">Follow</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li><a href="#" className="hover:text-parchment">Instagram</a></li>
              <li><a href="#" className="hover:text-parchment">TikTok</a></li>
              <li><a href="#" className="hover:text-parchment">Facebook</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-parchment/10 pt-6 text-xs text-parchment/50 md:flex-row md:items-center">
          <p>&copy; {new Date().getFullYear()} Origen Labs Inc. All rights reserved.</p>
          <p>These statements have not been evaluated by the FDA. Not intended to diagnose, treat, cure, or prevent any disease.</p>
        </div>
      </div>
    </footer>
  );
}
