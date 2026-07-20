import ProductCard from "@/components/ProductCard";
import { PRODUCTS } from "@/lib/products";

export const metadata = {
  title: "Shop | Origen Labs",
};

export default function ShopPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
      <span className="eyebrow">Shop</span>
      <h1 className="mt-4 font-display text-4xl leading-tight text-forest-900 sm:text-5xl">
        Choose your OriGen™ format.
      </h1>
      <p className="mt-4 max-w-xl text-base text-forest-700/70">
        Same clinically dosed formula, in the format that fits your routine.
      </p>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {PRODUCTS.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </section>
  );
}
