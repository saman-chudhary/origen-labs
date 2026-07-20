import Link from "next/link";
import type { Product } from "@/lib/products";
import ProductIllustration from "./ProductIllustration";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/shop/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-forest-900/10 bg-white/70 transition-shadow hover:shadow-lg"
    >
      <div className="relative flex aspect-square items-center justify-center bg-forest-900 bg-cell-grid [background-size:16px_16px]">
        <ProductIllustration
          format={product.format}
          className="h-2/3 w-2/3 transition-transform duration-500 group-hover:scale-105"
        />
        {product.compareAt && (
          <span className="absolute right-4 top-4 rounded-full bg-gold-500 px-3 py-1 text-[10px] uppercase tracking-widest2 text-forest-950">
            Save {Math.round(100 - (product.price / product.compareAt) * 100)}%
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-6">
        <span className="eyebrow">{product.servings}</span>
        <h3 className="font-display text-xl text-forest-900">{product.name}</h3>
        <p className="text-sm text-forest-700/70">{product.tagline}</p>
        <div className="mt-auto flex items-center gap-2 pt-4">
          <span className="font-mono text-lg text-forest-900">${product.price}</span>
          {product.compareAt && (
            <span className="font-mono text-sm text-forest-700/40 line-through">
              ${product.compareAt}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
