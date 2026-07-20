import Link from "next/link";
import { PRODUCTS } from "@/lib/products";

const COMPONENTS = [
  {
    tag: "OriGen™ Component I",
    name: "Nicotinamide Riboside",
    heading: "Maintain Cellular Energy",
    copy: "NR is a direct precursor to NAD+, a coenzyme involved in cellular energy production, DNA repair, metabolic health, and mitochondrial function. NAD+ levels naturally decline with age — the NR component of OriGen™ supports healthy NAD+ levels to help maintain cellular energy and resilience.",
    bullets: ["Cellular energy production", "DNA repair", "Metabolic health", "Mitochondrial function"],
  },
  {
    tag: "OriGen™ Component II",
    name: "Urolithin A",
    heading: "Cellular Cleanup",
    copy: "Urolithin A is a gut metabolite-derived compound that supports mitochondrial health — helping muscle strength, exercise endurance, and inflammation response. It supports cellular rejuvenation, aiding the fight against age-related muscle decline.",
    bullets: [
      "Enhanced muscle function & strength",
      "Mitochondrial renewal (mitophagy)",
      "Reduced inflammation & anti-aging",
      "Improved immune function",
      "Potential metabolic benefits",
    ],
  },
];

const SUPPORTING = [
  { name: "Trimethylglycine", dose: "350 mg", note: "Supports methylation and energy metabolism." },
  { name: "Trans-Resveratrol", dose: "100 mg", note: "Antioxidant support for healthy aging pathways." },
  { name: "PQQ", dose: "10 mg", note: "Supports mitochondrial biogenesis." },
  { name: "Apigenin", dose: "20 mg", note: "Supports cellular stress response." },
  { name: "Spermidine", dose: "10 mg", note: "Supports autophagy and cellular renewal." },
  { name: "Astaxanthin", dose: "10 mg", note: "Powerful antioxidant for cellular protection." },
];

export default function IngredientsPage() {
  return (
    <>
      <section className="bg-forest-900 py-24 text-parchment">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <span className="eyebrow text-gold-400">The OriGen™ Complex</span>
          <h1 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
            A multi-pathway approach to cellular aging.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-parchment/70">
            Nicotinamide Riboside and Urolithin A work in parallel to support more
            efficient, resilient cellular function — clinically studied amounts,
            fully disclosed.
          </p>
        </div>
      </section>

      {COMPONENTS.map((c, i) => (
        <section
          key={c.name}
          className={`mx-auto max-w-7xl px-6 py-20 lg:px-10 ${i % 2 === 1 ? "bg-forest-50" : ""}`}
        >
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className={i % 2 === 1 ? "lg:order-2" : ""}>
              <span className="eyebrow">{c.tag}</span>
              <h2 className="mt-3 font-display text-3xl text-forest-900 sm:text-4xl">{c.name}</h2>
              <p className="mt-2 font-mono text-sm text-gold-600">{c.heading}</p>
              <p className="mt-6 text-base leading-relaxed text-forest-700/80">{c.copy}</p>
              <Link href="/shop" className="btn-primary mt-8 inline-flex">Shop Now</Link>
            </div>
            <ul className={`grid gap-3 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
              {c.bullets.map((b) => (
                <li key={b} className="card flex items-center gap-3 py-4">
                  <span className="h-2 w-2 flex-shrink-0 rounded-full bg-gold-500" />
                  <span className="text-sm text-forest-900">{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <span className="eyebrow">Supporting Ingredients</span>
        <h2 className="mt-4 font-display text-3xl leading-tight text-forest-900 sm:text-4xl">
          Six more ingredients, each chosen for a reason.
        </h2>
        <div className="mt-10 overflow-hidden rounded-2xl border border-forest-900/10">
          <table className="w-full text-left text-sm">
            <thead className="bg-forest-900 text-parchment">
              <tr>
                <th className="px-6 py-4 font-mono text-xs uppercase tracking-widest2">Ingredient</th>
                <th className="px-6 py-4 font-mono text-xs uppercase tracking-widest2">Dose</th>
                <th className="hidden px-6 py-4 font-mono text-xs uppercase tracking-widest2 sm:table-cell">Function</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-forest-900/10 bg-white/60">
              {SUPPORTING.map((ing) => (
                <tr key={ing.name}>
                  <td className="px-6 py-4 text-forest-900">{ing.name}</td>
                  <td className="px-6 py-4 font-mono text-forest-700/70">{ing.dose}</td>
                  <td className="hidden px-6 py-4 text-forest-700/70 sm:table-cell">{ing.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-forest-50 py-24">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-10">
          <span className="eyebrow">Why Liposomal Absorption</span>
          <h2 className="mt-4 font-display text-3xl leading-tight text-forest-900 sm:text-4xl">
            Delivery matters as much as dose.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-forest-700/80">
            Many longevity compounds are sensitive and poorly absorbed. OriGen™
            uses a liposomal delivery system designed to help protect ingredients
            during digestion and support improved bioavailability, so more of what
            you take can be put to use.
          </p>
          <Link href="/shop" className="btn-primary mt-8 inline-flex">
            Shop {PRODUCTS[0].name}
          </Link>
        </div>
      </section>
    </>
  );
}
