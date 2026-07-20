import { notFound } from "next/navigation";
import { PRODUCTS, getProduct } from "@/lib/products";
import AddToCartButton from "@/components/AddToCartButton";
import ProductIllustration from "@/components/ProductIllustration";
import ProductCard from "@/components/ProductCard";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const product = getProduct(params.slug);
  return { title: product ? `${product.name} | Origen Labs` : "Origen Labs" };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProduct(params.slug);
  if (!product) notFound();

  const related = PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 2);

  return (
    <>
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-start">
          <div className="relative flex aspect-square items-center justify-center rounded-2xl bg-forest-900 bg-cell-grid [background-size:18px_18px]">
            <ProductIllustration format={product.format} className="h-2/3 w-2/3" />
          </div>

          <div>
            <span className="eyebrow">{product.servings}</span>
            <h1 className="mt-3 font-display text-4xl leading-tight text-forest-900">
              {product.name}
            </h1>
            <p className="mt-3 text-base text-forest-700/70">{product.tagline}</p>

            <div className="mt-6 flex items-center gap-3">
              <span className="font-mono text-2xl text-forest-900">${product.price}</span>
              {product.compareAt && (
                <span className="font-mono text-base text-forest-700/40 line-through">
                  ${product.compareAt}
                </span>
              )}
            </div>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-forest-700/80">
              {product.description}
            </p>

            <ul className="mt-6 space-y-2">
              {product.bullets.map((b) => (
                <li key={b} className="flex items-start gap-3 text-sm text-forest-900">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gold-500" />
                  {b}
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <AddToCartButton slug={product.slug} />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-forest-50 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <span className="eyebrow">Per Serving</span>
          <h2 className="mt-3 font-display text-3xl text-forest-900">Full Ingredient Panel</h2>
          <div className="mt-8 overflow-hidden rounded-2xl border border-forest-900/10">
            <table className="w-full text-left text-sm">
              <thead className="bg-forest-900 text-parchment">
                <tr>
                  <th className="px-6 py-4 font-mono text-xs uppercase tracking-widest2">Ingredient</th>
                  <th className="px-6 py-4 font-mono text-xs uppercase tracking-widest2">Dose</th>
                  <th className="hidden px-6 py-4 font-mono text-xs uppercase tracking-widest2 sm:table-cell">Function</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-forest-900/10 bg-white/70">
                {product.ingredients.map((ing) => (
                  <tr key={ing.name}>
                    <td className="px-6 py-4 text-forest-900">{ing.name}</td>
                    <td className="px-6 py-4 font-mono text-forest-700/70">{ing.dose}</td>
                    <td className="hidden px-6 py-4 text-forest-700/70 sm:table-cell">{ing.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <span className="eyebrow">You Might Also Like</span>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
