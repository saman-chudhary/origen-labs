import Link from "next/link";
import CellMotif from "@/components/CellMotif";

const VALUES = [
  { title: "Purposeful Formulation", copy: "Every ingredient earns its place at a clinically studied dose. No proprietary blends, no filler." },
  { title: "Radical Transparency", copy: "Full dosing disclosed on every label, and third-party testing behind every batch." },
  { title: "Multi-Pathway Science", copy: "We build for how cells actually age — across several mechanisms at once, not one in isolation." },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-forest-900 py-24 text-parchment">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 opacity-50">
          <CellMotif />
        </div>
        <div className="relative mx-auto max-w-4xl px-6 lg:px-10">
          <span className="eyebrow text-gold-400">About Origen Labs</span>
          <h1 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
            We build longevity science around the cell, not the trend.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-parchment/70">
            Origen Labs was founded on a simple observation: most longevity
            supplements optimize for a single ingredient story. We set out to build
            a formula around the biology instead — a multi-pathway system that
            supports cellular energy and mitochondrial renewal together.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="eyebrow">Our Origin</span>
            <h2 className="mt-4 font-display text-3xl leading-tight text-forest-900 sm:text-4xl">
              Named for where renewal begins.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-forest-700/80">
              &ldquo;Origen&rdquo; is a nod to origin — the idea that lasting change
              starts at the source, at the cellular level, long before it shows up
              anywhere else. Our formulation team works from that premise outward:
              identify the pathways that matter most as cells age, then dose each
              ingredient at levels reflected in the research, not the minimum
              needed for a label claim.
            </p>
          </div>
          <div className="grid gap-4">
            {VALUES.map((v) => (
              <div key={v.title} className="card">
                <h3 className="font-display text-lg text-forest-900">{v.title}</h3>
                <p className="mt-2 text-sm text-forest-700/70">{v.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-forest-50 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <span className="eyebrow">Manufacturing Standards</span>
          <h2 className="mt-4 font-display text-3xl leading-tight text-forest-900 sm:text-4xl">
            Held to a clinical standard, not a marketing one.
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {[
              "GMP-certified facility",
              "FDA-registered facility",
              "Third-party tested",
              "Non-GMO ingredients",
              "No unnecessary fillers",
            ].map((item) => (
              <div key={item} className="card text-center">
                <p className="font-mono text-sm text-forest-900">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-24 text-center lg:px-10">
        <h2 className="font-display text-3xl text-forest-900 sm:text-4xl">
          See the formula for yourself.
        </h2>
        <p className="mt-4 text-base text-forest-700/70">
          Every ingredient, every dose, laid out plainly.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link href="/ingredients" className="btn-primary">View Ingredients</Link>
          <Link href="/shop" className="btn-secondary">Shop Now</Link>
        </div>
      </section>
    </>
  );
}
