export type Ingredient = {
  name: string;
  dose: string;
  note: string;
};

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  price: number;
  compareAt?: number;
  format: "Capsules" | "Gummies" | "Bundle";
  servings: string;
  description: string;
  bullets: string[];
  ingredients: Ingredient[];
};

export const PRODUCTS: Product[] = [
  {
    slug: "originad-capsules",
    name: "OriGen™ NAD Capsules",
    tagline: "Liposomal NAD+ renewal, 30 servings",
    price: 68,
    compareAt: 82,
    format: "Capsules",
    servings: "30 servings / 1 per day",
    description:
      "Our foundational formula pairs Nicotinamide Riboside with Urolithin A in a liposomal capsule, built for daily cellular energy and mitochondrial renewal.",
    bullets: [
      "Multi-pathway NAD+ and mitophagy support",
      "Liposomal delivery for improved absorption",
      "Third-party tested, non-GMO, no fillers",
      "One capsule, once daily",
    ],
    ingredients: [
      { name: "Nicotinamide Riboside", dose: "500 mg", note: "NAD+ precursor, cellular energy" },
      { name: "Urolithin A", dose: "500 mg", note: "Mitophagy, mitochondrial renewal" },
      { name: "Trimethylglycine", dose: "350 mg", note: "Methylation support" },
      { name: "Trans-Resveratrol", dose: "100 mg", note: "Antioxidant, healthy aging pathways" },
      { name: "PQQ", dose: "10 mg", note: "Mitochondrial biogenesis" },
      { name: "Apigenin", dose: "20 mg", note: "Cellular stress response" },
      { name: "Spermidine", dose: "10 mg", note: "Autophagy, cellular renewal" },
      { name: "Astaxanthin", dose: "10 mg", note: "Cellular protection" },
    ],
  },
  {
    slug: "originad-gummies",
    name: "OriGen™ NAD Gummies",
    tagline: "Liposomal NAD+ renewal, 30 servings",
    price: 68,
    compareAt: 82,
    format: "Gummies",
    servings: "30 servings / 2 gummies per day",
    description:
      "The same clinically dosed OriGen formula, in a liposomal gummy built for people who would rather chew than swallow a capsule.",
    bullets: [
      "Same multi-pathway formula as our capsules",
      "Liposomal delivery for improved absorption",
      "No artificial colors, non-GMO",
      "Two gummies, once daily",
    ],
    ingredients: [
      { name: "Nicotinamide Riboside", dose: "500 mg", note: "NAD+ precursor, cellular energy" },
      { name: "Urolithin A", dose: "500 mg", note: "Mitophagy, mitochondrial renewal" },
      { name: "Trimethylglycine", dose: "350 mg", note: "Methylation support" },
      { name: "Trans-Resveratrol", dose: "100 mg", note: "Antioxidant, healthy aging pathways" },
      { name: "PQQ", dose: "10 mg", note: "Mitochondrial biogenesis" },
      { name: "Apigenin", dose: "20 mg", note: "Cellular stress response" },
      { name: "Spermidine", dose: "10 mg", note: "Autophagy, cellular renewal" },
      { name: "Astaxanthin", dose: "10 mg", note: "Cellular protection" },
    ],
  },
  {
    slug: "renewal-bundle",
    name: "The Renewal Bundle",
    tagline: "Capsules + Gummies, 60-day supply",
    price: 122,
    compareAt: 164,
    format: "Bundle",
    servings: "One bottle of each, 30 servings",
    description:
      "One bottle of OriGen Capsules and one of OriGen Gummies, at our best per-serving price, for households who mix formats or want a two-month runway.",
    bullets: [
      "Best value per serving",
      "One of each format",
      "Free shipping included",
      "Ideal for a 60-day commitment to a new routine",
    ],
    ingredients: [
      { name: "Nicotinamide Riboside", dose: "500 mg", note: "NAD+ precursor, cellular energy" },
      { name: "Urolithin A", dose: "500 mg", note: "Mitophagy, mitochondrial renewal" },
      { name: "Trimethylglycine", dose: "350 mg", note: "Methylation support" },
      { name: "Trans-Resveratrol", dose: "100 mg", note: "Antioxidant, healthy aging pathways" },
      { name: "PQQ", dose: "10 mg", note: "Mitochondrial biogenesis" },
      { name: "Apigenin", dose: "20 mg", note: "Cellular stress response" },
      { name: "Spermidine", dose: "10 mg", note: "Autophagy, cellular renewal" },
      { name: "Astaxanthin", dose: "10 mg", note: "Cellular protection" },
    ],
  },
];

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
