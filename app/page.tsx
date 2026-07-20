import Link from "next/link";
import CellMotif from "@/components/CellMotif";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS } from "@/lib/products";

const PATHWAY_ROWS = [
  { label: "Single-pathway supplements", value: "Address one mechanism at a time" },
  { label: "Cellular repair", value: "Slows measurably with age" },
  { label: "Energy production", value: "Declines as NAD+ falls" },
  { label: "Multi-pathway support", value: "Compounds resilience across systems" },
];

const INGREDIENTS = [
  { name: "OriGen™ NR Complex", dose: "500 mg", note: "Supports NAD+ production and cellular energy." },
  { name: "OriGen™ Urolithin A", dose: "500 mg", note: "Supports mitophagy and mitochondrial renewal." },
  { name: "Trimethylglycine", dose: "350 mg", note: "Supports methylation and energy metabolism." },
  { name: "Trans-Resveratrol", dose: "100 mg", note: "Antioxidant support for healthy aging pathways." },
  { name: "PQQ", dose: "10 mg", note: "Supports mitochondrial biogenesis." },
  { name: "Apigenin", dose: "20 mg", note: "Supports cellular stress response." },
  { name: "Spermidine", dose: "10 mg", note: "Supports autophagy and cellular renewal." },
  { name: "Astaxanthin", dose: "10 mg", note: "Powerful antioxidant for cellular protection." },
];

const TESTIMONIALS = [
  { name: "Sarah M.", quote: "Easy to fold into my morning routine — I like that the dosing is fully transparent on the label." },
  { name: "Michael T.", quote: "Three months in, the formulation feels premium and the science behind it holds up." },
  { name: "Jennifer L.", quote: "Clean formulation, clear dosing. This is exactly the kind of label I look for." },
  { name: "David K.", quote: "A supplement I feel confident taking daily, backed by ingredients I recognize." },
  { name: "Lisa R.", quote: "Consistent quality, easy to take, and I appreciate the manufacturing transparency." },
  { name: "Robert H.", quote: "The formulation and ingredient transparency are what sold me on switching." },
];

const SUPPORT_AREAS = [
  { title: "Cellular Energy", copy: "Supports energy production at the cellular level." },
  { title: "Mitochondria", copy: "Supports mitochondrial renewal and efficiency." },
  { title: "Autophagy", copy: "Supports cellular maintenance and recycling pathways." },
  { title: "Healthy Aging", copy: "Supports pathways linked to long-term healthy aging." },
  { title: "Muscle & Metabolism", copy: "Supports muscle function and metabolic resilience." },
  { title: "Cognitive Support", copy: "Supports brain function and stress response." },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-forest-900 text-parchment">
        <div className="pointer-events-none absolute -right-32 -top-32 h-[560px] w-[560px] opacity-70">
          <CellMotif animated />
        </div>
        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-2 lg:items-center lg:px-10 lg:py-32">
          <div className="animate-rise">
            <span className="eyebrow text-gold-400">Activate Cellular Renewal</span>
            <h1 className="mt-5 font-display text-4xl leading-[1.08] sm:text-5xl lg:text-6xl">
              Advanced NAD+, engineered at the{" "}
              <span className="italic text-gold-400">cellular source.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-parchment/70">
              Most longevity supplements chase one mechanism. OriGen™ pairs
              Nicotinamide Riboside with Urolithin A in a single liposomal
              formula — built for the level where aging actually starts, not
              the level marketing usually stops.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/shop" className="btn-gold">Shop OriGen</Link>
              <Link href="/about" className="btn-secondary border-parchment/30 text-parchment hover:border-parchment hover:bg-parchment/10">
                Our Science
              </Link>
            </div>
          </div>
          <div className="relative mx-auto flex h-72 w-72 items-center justify-center sm:h-96 sm:w-96">
            <CellMotif animated className="h-full w-full" />
            <div className="absolute flex h-24 w-24 items-center justify-center rounded-full bg-gold-500 text-center font-display text-sm text-forest-950 sm:h-32 sm:w-32">
              UroNAD+<br/>Complex
            </div>
          </div>
        </div>
      </section>

      {/* AGING STARTS AT CELLULAR LEVEL */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-end">
          <div>
            <span className="eyebrow">The Premise</span>
            <h2 className="mt-4 font-display text-3xl leading-tight text-forest-900 sm:text-4xl">
              Aging starts at the cellular level.
            </h2>
          </div>
          <p className="text-base leading-relaxed text-forest-700/80">
            Long before it shows up as fatigue or slower recovery, aging shows up
            in how efficiently your cells produce energy and clear out damage.
            OriGen™ is formulated around that biology directly — not around a
            single trending ingredient.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {PRODUCTS.slice(0, 2).map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* WHAT MAKES IT DIFFERENT */}
      <section className="bg-forest-50 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="eyebrow">What Makes OriGen™ Different</span>
              <h2 className="mt-4 font-display text-3xl leading-tight text-forest-900 sm:text-4xl">
                One formula, two longevity pathways.
              </h2>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-forest-700/80">
                Most longevity supplements chase a single mechanism. OriGen™ combines
                NAD+ support with mitochondrial renewal in one clinically dosed formula —
                plus six supporting ingredients chosen for a reason, never a proprietary
                blend.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="card">
                <span className="font-mono text-xs uppercase tracking-widest2 text-gold-600">Pathway I</span>
                <h3 className="mt-3 font-display text-xl text-forest-900">NAD+ Boost</h3>
                <p className="mt-2 text-sm text-forest-700/70">Nicotinamide Riboside helps energize cells.</p>
              </div>
              <div className="card mt-8">
                <span className="font-mono text-xs uppercase tracking-widest2 text-gold-600">Pathway II</span>
                <h3 className="mt-3 font-display text-xl text-forest-900">Mitochondrial Renewal</h3>
                <p className="mt-2 text-sm text-forest-700/70">Urolithin A clears dysfunctional mitochondria.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY IT MATTERS TABLE */}
      <section className="mx-auto max-w-4xl px-6 py-24 lg:px-10">
        <span className="eyebrow">Why It Matters</span>
        <h2 className="mt-4 font-display text-3xl leading-tight text-forest-900 sm:text-4xl">
          Single-pathway support has a ceiling.
        </h2>
        <dl className="mt-10 divide-y divide-forest-900/10 border-t border-forest-900/10 font-mono text-sm">
          {PATHWAY_ROWS.map((row) => (
            <div key={row.label} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between">
              <dt className="text-forest-900">{row.label}</dt>
              <dd className="text-forest-700/60">{row.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-forest-900 py-24 text-parchment">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <span className="eyebrow text-gold-400">What Our Customers Say</span>
          <h2 className="mt-4 font-display text-3xl leading-tight sm:text-4xl">
            Trusted by people rebuilding their routine.
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="rounded-2xl border border-parchment/10 bg-parchment/5 p-6">
                <p className="text-sm leading-relaxed text-parchment/80">&ldquo;{t.quote}&rdquo;</p>
                <p className="mt-4 font-mono text-xs uppercase tracking-widest2 text-gold-400">
                  {t.name} · Verified Customer
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INGREDIENT TRANSPARENCY */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <span className="eyebrow">Full Ingredient Transparency</span>
        <h2 className="mt-4 font-display text-3xl leading-tight text-forest-900 sm:text-4xl">
          What&rsquo;s inside OriGen™, per serving.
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
              {INGREDIENTS.map((ing) => (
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

      {/* SUPPORT AREAS */}
      <section className="bg-forest-50 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <span className="eyebrow">Designed to Support</span>
          <h2 className="mt-4 font-display text-3xl leading-tight text-forest-900 sm:text-4xl">
            Cumulative benefits, built for long-term use.
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SUPPORT_AREAS.map((area) => (
              <div key={area.title} className="card">
                <h3 className="font-display text-lg text-forest-900">{area.title}</h3>
                <p className="mt-2 text-sm text-forest-700/70">{area.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-forest-900 py-24 text-parchment">
        <div className="pointer-events-none absolute -left-24 -bottom-24 h-96 w-96 opacity-40">
          <CellMotif />
        </div>
        <div className="relative mx-auto max-w-3xl px-6 text-center lg:px-10">
          <span className="eyebrow text-gold-400">Longevity. Engineered.</span>
          <h2 className="mt-4 font-display text-3xl leading-tight sm:text-4xl">
            Support your cells. Power your future.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-parchment/70">
            OriGen™ blends NAD+ and Urolithin A with six supporting longevity
            ingredients in one clinically dosed formula.
          </p>
          <div className="mt-9 flex justify-center">
            <Link href="/shop" className="btn-gold">Shop Origen Labs</Link>
          </div>
        </div>
      </section>
    </>
  );
}
