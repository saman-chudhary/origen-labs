"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { useCart } from "@/lib/cart-context";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/ingredients", label: "Ingredients" },
  { href: "/shop", label: "Shop" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const { count } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-forest-700/10 bg-parchment/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-gold-500/60">
            <span className="h-2.5 w-2.5 rounded-full bg-gold-500" />
          </span>
          <span className="font-display text-xl tracking-tight text-forest-900">
            Origen <span className="text-gold-600">Labs</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm uppercase tracking-widest2 transition-colors ${
                pathname === item.href
                  ? "text-forest-900"
                  : "text-forest-700/60 hover:text-forest-900"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link
            href="/cart"
            className="relative flex items-center gap-2 text-sm uppercase tracking-widest2 text-forest-900"
          >
            Cart
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-forest-900 px-1 text-xs text-parchment">
              {count}
            </span>
          </Link>
          <button
            aria-label="Toggle menu"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-forest-900/20 md:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Menu</span>
            <div className="space-y-1">
              <span className="block h-px w-4 bg-forest-900" />
              <span className="block h-px w-4 bg-forest-900" />
            </div>
          </button>
        </div>
      </div>

      {open && (
        <nav className="flex flex-col gap-4 border-t border-forest-900/10 bg-parchment px-6 py-6 md:hidden">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="text-sm uppercase tracking-widest2 text-forest-900"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
