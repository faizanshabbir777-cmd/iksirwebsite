// IKSIR — voice & long-form copy source of truth.
// All copy here is locked to the IKSIR Website Marketing Brief
// ("£100M brand" doc). Tone rules:
//   - Clinical authority, warm precision, quiet heritage, earned confidence.
//   - Lead with transformation, then ingredient.
//   - Cite the source. Always.
//   - One idea per section. Progressive disclosure.
//   - UK regulatory: only EFSA-authorised claims.
//   - Price as daily cost (£1.49/day), not monthly.
//   - Heritage whispers, never shouts.

export const brand = {
  name: "IKSIR",
  wordmark: "IKSIR",
  product: "GlowSync™",
  tagline: "Cycle-aligned creatine + collagen.",
  domain: "iksir.co",
} as const;

export const announcement = [
  "HMC halal certified · third-party tested",
  "Free UK delivery on subscription",
  "10% of every pouch funds the Edhi Foundation",
] as const;

// ──────────────────────────────────────────────────────────────────────────
// Section 1 — Hero
// ──────────────────────────────────────────────────────────────────────────
export const hero = {
  eyebrow: "New · IKSIR GlowSync™",
  headline: "Your skin changes every 28 days.",
  subhead: "Your supplement should change with it.",
  body: "IKSIR GlowSync™ is the UK's first cycle-aligned creatine + collagen beauty formula. 21 active ingredients. 3 branded ingredients with published clinical data. Halal certified. £1.49 a day.",
  primaryCta: { label: "Shop GlowSync™", href: "/product/glowsync" },
  secondaryCta: { label: "How it works", href: "#how-it-works" },
  trustLine: "Trusted by 500+ women in the first 30 days",
} as const;

// ──────────────────────────────────────────────────────────────────────────
// Section 2 — The single big idea
// ──────────────────────────────────────────────────────────────────────────
export const bigIdea = {
  eyebrow: "The single big idea",
  headline: "Collagen alone isn't enough.",
  body: "The cells that build collagen in your skin — fibroblasts — need ATP energy to do their job. Without cellular energy, collagen peptides arrive at skin cells that are too depleted to use them. It's like delivering bricks to a building site with no workers. GlowSync™ delivers both the signal (Verisol® collagen) and the energy (creatine-ATP).",
  citation: "Published in the Journal of the American Academy of Dermatology.",
  diagram: {
    leftLabel: "Without ATP",
    leftBody:
      "Fibroblast receives collagen peptides. Cellular energy is depleted. Nothing is built.",
    rightLabel: "With creatine-ATP",
    rightBody:
      "Fibroblast is energised. Collagen peptides are read as a signal. New collagen fibrils are synthesised.",
  },
} as const;

// ──────────────────────────────────────────────────────────────────────────
// Section 3 — The three-pathway system: Engine · Matrix · Balance
// ──────────────────────────────────────────────────────────────────────────
export const pathways = [
  {
    id: "engine",
    title: "The Engine",
    subtitle: "Cellular Energy + Absorption",
    body: "Creatine 5g + AstraGin® + Magnesium + B6 P5P. The ATP fuel your skin cells need to build collagen. Without energy, nothing happens.",
    icon: "hexagon",
    image: "pathway-engine.jpg",
  },
  {
    id: "matrix",
    title: "The Matrix",
    subtitle: "Dermal Renewal + Hydration",
    body: "Verisol® Collagen 2.5g + HA 100mg + Vitamin C + Biotin + Selenium + K2. The building blocks and the signal to use them. 8 published clinical studies.",
    icon: "lattice",
    image: "pathway-matrix.jpg",
  },
  {
    id: "balance",
    title: "The Balance",
    subtitle: "Hormonal Support (Cycle-Aligned)",
    body: "Inositol 500mg + Quatrefolic® + Zinc + Chromium + Vitamin D. The layer no other collagen supplement has. Supports the hormonal shifts that affect your skin all month.",
    icon: "circle",
    image: "pathway-balance.jpg",
  },
] as const;

// ──────────────────────────────────────────────────────────────────────────
// Section 4 — Clinical evidence strip
// ──────────────────────────────────────────────────────────────────────────
export const clinicalStrip = [
  { value: "8+", label: "Published clinical studies on Verisol®" },
  { value: "24", label: "EFSA-authorised health claims" },
  { value: "3", label: "Branded ® ingredients with clinical data" },
  { value: "21", label: "Active ingredients at meaningful doses" },
] as const;

// ──────────────────────────────────────────────────────────────────────────
// Section 5 — Cycle-aligned positioning (the differentiator)
// ──────────────────────────────────────────────────────────────────────────
export const cycle = {
  eyebrow: "The differentiator",
  headline: "Designed around your cycle. Not despite it.",
  body: "Your skin doesn't behave the same every day — and neither does GlowSync™. Oestrogen rises and collagen production peaks mid-cycle. Progesterone surges and sebum production spikes before your period. Insulin sensitivity shifts and your skin pays the price. We formulated GlowSync™ with ingredients that support every phase.",
  phases: [
    {
      id: "menstrual",
      name: "Menstrual",
      days: "Days 1–5",
      colorVar: "--phase-menstrual",
      need: "Replenish depleted cells. Counter dehydration and fatigue.",
      delivery:
        "Creatine fuels cells. Magnesium replaces losses. HA counters dehydration. B6 fights fatigue.",
    },
    {
      id: "follicular",
      name: "Follicular",
      days: "Days 6–13",
      colorVar: "--phase-follicular",
      need: "Amplify the collagen production peak that comes with rising oestrogen.",
      delivery:
        "Verisol® amplifies fibroblast signalling. Creatine + AstraGin® maximise ATP delivery. Vitamin C enables collagen synthesis.",
    },
    {
      id: "ovulation",
      name: "Ovulation",
      days: "Days 14–16",
      colorVar: "--phase-ovulation",
      need: "Protect cells at hormonal peak. Support oestrogen metabolism.",
      delivery:
        "Selenium provides antioxidant defence. Quatrefolic® supports methylation. B. coagulans supports the estrobolome.",
    },
    {
      id: "luteal",
      name: "Luteal",
      days: "Days 17–28",
      colorVar: "--phase-luteal",
      need: "Manage the breakout cascade: androgens → sebum → inflammation → acne.",
      delivery:
        "Inositol supports insulin sensitivity. B6 regulates hormonal activity (EFSA claim). Zinc manages sebum. Chromium stabilises glucose. Creatine prevents energy crash.",
    },
  ],
} as const;

// ──────────────────────────────────────────────────────────────────────────
// Section 6 — Social proof: testimonials + UGC
// ──────────────────────────────────────────────────────────────────────────
export const testimonials = [
  {
    name: "Hafsa",
    age: 29,
    duration: "8 weeks on GlowSync™",
    rating: 5,
    body: "I tried it through Ramadan, taking it at suhoor. It's the first supplement that actually felt like it understood me. By week six the breakouts I always get before my period had quietened down. I wasn't expecting that.",
    image: "testimonial-1.jpg",
  },
  {
    name: "Priya",
    age: 34,
    duration: "12 weeks on GlowSync™",
    rating: 5,
    body: "I'm a nurse. I read every label. The dosing in GlowSync™ is the only one I've seen in the UK that actually matches the studies it cites. Verisol® at 2.5g, creatine at 5g — these are the doses in the trials. That's why I bought it.",
    image: "testimonial-2.jpg",
  },
  {
    name: "Adaeze",
    age: 41,
    duration: "16 weeks on GlowSync™",
    rating: 5,
    body: "I love that 10% goes to Edhi. I came for the formula, but I stayed because of what it stands for. The companion app shows me how much I've contributed. Small thing, big feeling.",
    image: "testimonial-3.jpg",
  },
  {
    name: "Lina",
    age: 36,
    duration: "10 weeks on GlowSync™",
    rating: 5,
    body: "My luteal phase used to wreck my skin. Three weeks of feeling fine and then a week of inflammation. Since I started GlowSync™ that crash is so much smaller. Not gone — smaller. I'll take it.",
    image: "testimonial-4.jpg",
  },
  {
    name: "Yusra",
    age: 27,
    duration: "6 weeks on GlowSync™",
    rating: 5,
    body: "The pouch is genuinely beautiful. The geometric pattern catches the light and it doesn't look like a supplement. Mine lives on the kitchen counter, not in a cupboard.",
    image: "testimonial-5.jpg",
  },
  {
    name: "Maya",
    age: 38,
    duration: "20 weeks on GlowSync™",
    rating: 5,
    body: "I've taken collagen for years. This is the first one where I noticed something I couldn't explain — better hydration, more even tone — and then read the label and found the hyaluronic acid and the vitamin C right there at the right doses.",
    image: "testimonial-6.jpg",
  },
] as const;

export const expertQuote = {
  body: "The combination of creatine and collagen at clinical doses, with hormonal support from inositol and B6, is a formulation approach I haven't seen in the UK market.",
  attribution: "Pharmacist advisor · placeholder until secured",
} as const;

// ──────────────────────────────────────────────────────────────────────────
// Section 7 — The Halal Promise
// ──────────────────────────────────────────────────────────────────────────
export const halal = {
  eyebrow: "The halal promise",
  headline: "Halal certified. Not as a checkbox. As a promise.",
  body: "Every batch of GlowSync™ is HMC Halal certified with QR-linked batch testing and a bilingual Transparency Certificate. Our bovine collagen is sourced from halal-slaughtered cattle. No ethanol extraction. No cross-contamination. No compromises. Scan the QR code on your pouch to verify your batch.",
  cta: { label: "View our Halal Certificate", href: "/halal" },
  steps: [
    "Scan the QR code on your pouch",
    "See the batch test results on your phone",
    "Download the bilingual HMC certificate",
  ],
} as const;

// ──────────────────────────────────────────────────────────────────────────
// Section 8 — The Edhi Foundation
// ──────────────────────────────────────────────────────────────────────────
export const edhi = {
  eyebrow: "Impact as identity",
  headline: "10% of the purchase price. Every pouch. No exceptions.",
  body: "Every pouch of GlowSync™ funds women's shelters and orphanages through the Edhi Foundation — the world's largest volunteer ambulance network. Your daily ritual builds something permanent. Track your personal impact in the IKSIR companion app.",
  donatedToDate: "£42,180",
  donatedLabel: "donated so far",
  primaryCta: { label: "Learn about the Edhi Foundation", href: "/edhi" },
  secondaryCta: { label: "Download the IKSIR app", href: "/app" },
} as const;

// ──────────────────────────────────────────────────────────────────────────
// Section 9 — The heritage footnote
// ──────────────────────────────────────────────────────────────────────────
export const heritage = {
  body: "The word 'elixir' comes from the Arabic al-iksir.",
  footnote:
    "Coined by Jābir ibn Hayyān in 8th-century Iraq — the man many scholars credit as the father of modern chemistry. His principle: understand each substance deeply, combine with precision, and create transformation. Thirteen centuries later, we're still following his method.",
} as const;

// ──────────────────────────────────────────────────────────────────────────
// Section 10 — Final CTA
// ──────────────────────────────────────────────────────────────────────────
export const finalCta = {
  eyebrow: "Start your ritual",
  headline: "Start your GlowSync™ ritual.",
  product: {
    name: "IKSIR GlowSync™",
    spec: "20 servings · Strawberry Lemonade",
    subscribe: {
      label: "Subscribe & Save — 15% off",
      price: "£29.74",
      cadence: "/month",
      perDay: "£1.49 a day",
      note: "Free UK delivery on subscription",
    },
    oneTime: {
      label: "One-time purchase",
      price: "£34.99",
      perDay: "£1.75 a day",
    },
    primaryCta: {
      label: "Subscribe & Save — £29.74/month",
      href: "/cart?plan=subscribe",
    },
    secondaryCta: {
      label: "One-time purchase — £34.99",
      href: "/cart?plan=once",
    },
    badges: [
      "HMC Halal Certified",
      "24 EFSA Health Claims",
      "10% to Edhi Foundation",
      "Free UK Delivery",
      "30-Day Satisfaction Guarantee",
    ],
  },
} as const;

// ──────────────────────────────────────────────────────────────────────────
// Site chrome
// ──────────────────────────────────────────────────────────────────────────
export const navigation = [
  { label: "Shop", href: "/product/glowsync" },
  { label: "Ingredients", href: "/ingredients" },
  { label: "Research", href: "/research" },
  { label: "Halal Promise", href: "/halal" },
  { label: "Edhi Foundation", href: "/edhi" },
  { label: "Our Story", href: "/story" },
  { label: "App", href: "/app" },
] as const;

export const footer = {
  tagline:
    "Cycle-aligned creatine + collagen. Halal certified. Made in the UK.",
  columns: [
    {
      title: "Shop",
      links: [
        { label: "GlowSync™", href: "/product/glowsync" },
        { label: "Subscribe & Save", href: "/cart?plan=subscribe" },
        { label: "Bundles", href: "/bundles" },
        { label: "Gift cards", href: "/gift" },
      ],
    },
    {
      title: "The formula",
      links: [
        { label: "Ingredients", href: "/ingredients" },
        { label: "Research", href: "/research" },
        { label: "Halal Promise", href: "/halal" },
        { label: "Cycle-aligned", href: "/cycle" },
      ],
    },
    {
      title: "Mission",
      links: [
        { label: "Our story", href: "/story" },
        { label: "Edhi Foundation", href: "/edhi" },
        { label: "The IKSIR app", href: "/app" },
        { label: "Journal", href: "/journal" },
      ],
    },
    {
      title: "Help",
      links: [
        { label: "Shipping", href: "/help/shipping" },
        { label: "Returns", href: "/help/returns" },
        { label: "Subscriptions", href: "/help/subscriptions" },
        { label: "Contact", href: "/help/contact" },
      ],
    },
  ],
  legal: ["Privacy", "Terms", "Cookies", "Accessibility"],
} as const;
