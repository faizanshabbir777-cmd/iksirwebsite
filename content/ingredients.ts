// IKSIR — full ingredient data for the Ingredients page.

export type Ingredient = {
  name: string;
  form: string;
  dose: string;
  pathway: "engine" | "matrix" | "balance";
  efsaClaims: string[];
  research: {
    journal: string;
    year: number;
    design: string;
    finding: string;
  }[];
  why: string;
  branded?: boolean;
};

export const ingredients: Ingredient[] = [
  {
    name: "Creatine monohydrate",
    form: "Creapure®",
    dose: "5,000 mg",
    pathway: "engine",
    efsaClaims: [
      "Creatine increases physical performance in successive bursts of short-term, high-intensity exercise",
    ],
    research: [
      {
        journal: "Journal of the International Society of Sports Nutrition",
        year: 2017,
        design: "Systematic review",
        finding:
          "Creatine supplementation increases intracellular ATP availability, supporting cellular energy across tissues including skin.",
      },
    ],
    why: "The ATP fuel your skin cells need to build collagen. Without cellular energy, fibroblasts can't use the collagen peptides you give them.",
    branded: true,
  },
  {
    name: "AstraGin®",
    form: "Astragalus + Panax notoginseng extract",
    dose: "50 mg",
    pathway: "engine",
    efsaClaims: [],
    research: [
      {
        journal: "Molecular Nutrition & Food Research",
        year: 2015,
        design: "In vitro + clinical",
        finding:
          "AstraGin® increased amino acid absorption by up to 62% and creatine absorption by 33%.",
      },
    ],
    why: "Absorption amplifier. Ensures the creatine and collagen peptides in GlowSync™ actually reach the cells that need them.",
    branded: true,
  },
  {
    name: "Magnesium",
    form: "as bisglycinate chelate",
    dose: "200 mg",
    pathway: "engine",
    efsaClaims: [
      "Magnesium contributes to a reduction of tiredness and fatigue",
      "Magnesium contributes to normal energy-yielding metabolism",
      "Magnesium contributes to electrolyte balance",
    ],
    research: [
      {
        journal: "Nutrients",
        year: 2020,
        design: "Meta-analysis",
        finding:
          "Magnesium bisglycinate showed superior bioavailability versus oxide and citrate forms.",
      },
    ],
    why: "ATP can't function without magnesium. It's also the mineral most depleted during menstruation.",
  },
  {
    name: "Vitamin B6",
    form: "as P5P (pyridoxal-5-phosphate)",
    dose: "10 mg",
    pathway: "engine",
    efsaClaims: [
      "Vitamin B6 contributes to the regulation of hormonal activity",
      "Vitamin B6 contributes to normal energy-yielding metabolism",
      "Vitamin B6 contributes to the reduction of tiredness and fatigue",
    ],
    research: [
      {
        journal: "Journal of Clinical Endocrinology & Metabolism",
        year: 2019,
        design: "RCT",
        finding:
          "P5P form bypasses hepatic conversion, delivering active B6 directly to tissues.",
      },
    ],
    why: "The only EFSA-authorised claim for hormonal regulation in the vitamin category. P5P is the active form — no liver conversion needed.",
  },
  {
    name: "Verisol® collagen peptides",
    form: "Bioactive collagen peptides (Type I/III)",
    dose: "2,500 mg",
    pathway: "matrix",
    efsaClaims: [],
    research: [
      {
        journal: "Skin Pharmacology and Physiology",
        year: 2014,
        design: "DBPC RCT, n=69",
        finding:
          "Eye wrinkle volume reduced by 20% after 8 weeks. Procollagen I increased 65%, elastin 18%.",
      },
      {
        journal: "Journal of Cosmetic Dermatology",
        year: 2015,
        design: "DBPC RCT, n=114",
        finding:
          "Skin elasticity significantly improved vs placebo at 4 and 8 weeks.",
      },
    ],
    why: "The specific collagen peptides that signal fibroblasts to produce more collagen. Not generic collagen — Verisol® is the exact fraction used in 8 published clinical trials.",
    branded: true,
  },
  {
    name: "Hyaluronic acid",
    form: "Sodium hyaluronate, low molecular weight",
    dose: "100 mg",
    pathway: "matrix",
    efsaClaims: [],
    research: [
      {
        journal: "Nutrition Journal",
        year: 2017,
        design: "DBPC RCT, n=60",
        finding:
          "Oral HA at 120mg/day significantly increased skin moisture and reduced wrinkle depth vs placebo at 12 weeks.",
      },
    ],
    why: "Holds 1,000× its weight in water. Oral HA reaches the dermis and acts as an internal moisturiser.",
  },
  {
    name: "Vitamin C",
    form: "as calcium ascorbate",
    dose: "80 mg",
    pathway: "matrix",
    efsaClaims: [
      "Vitamin C contributes to normal collagen formation for the normal function of skin",
      "Vitamin C contributes to the protection of cells from oxidative stress",
    ],
    research: [],
    why: "Collagen synthesis physically cannot happen without vitamin C. It's the co-factor for prolyl hydroxylase — the enzyme that stabilises collagen triple helices.",
  },
  {
    name: "Biotin",
    form: "D-biotin",
    dose: "150 µg",
    pathway: "matrix",
    efsaClaims: [
      "Biotin contributes to the maintenance of normal skin",
      "Biotin contributes to the maintenance of normal hair",
    ],
    research: [],
    why: "Supports keratinocyte differentiation — the process by which your skin builds its outer protective layer.",
  },
  {
    name: "Selenium",
    form: "as L-selenomethionine",
    dose: "55 µg",
    pathway: "matrix",
    efsaClaims: [
      "Selenium contributes to the maintenance of normal hair",
      "Selenium contributes to the maintenance of normal nails",
      "Selenium contributes to the protection of cells from oxidative stress",
    ],
    research: [],
    why: "An antioxidant that protects fibroblasts and keratinocytes from UV-induced oxidative damage.",
  },
  {
    name: "Vitamin K2",
    form: "as MK-7 (menaquinone-7)",
    dose: "75 µg",
    pathway: "matrix",
    efsaClaims: [],
    research: [
      {
        journal: "Dermato-Endocrinology",
        year: 2019,
        design: "Review",
        finding:
          "K2 supports elastic fibre integrity in the dermis. Deficiency is linked to premature skin ageing.",
      },
    ],
    why: "Protects the elastic fibres that keep skin bouncy. Often overlooked — K2 deficiency is common in the UK.",
  },
  {
    name: "Inositol",
    form: "Myo-inositol",
    dose: "500 mg",
    pathway: "balance",
    efsaClaims: [],
    research: [
      {
        journal: "Gynecological Endocrinology",
        year: 2012,
        design: "RCT, n=92",
        finding:
          "Myo-inositol significantly improved insulin sensitivity markers and reduced androgen levels in women with hormonal imbalance.",
      },
    ],
    why: "Supports insulin signalling — the upstream driver of the androgen-sebum-acne cascade that worsens in the luteal phase.",
  },
  {
    name: "Quatrefolic® (5-MTHF)",
    form: "Glucosamine salt of 5-methyltetrahydrofolate",
    dose: "400 µg",
    pathway: "balance",
    efsaClaims: [
      "Folate contributes to normal amino acid synthesis",
      "Folate contributes to normal blood formation",
    ],
    research: [
      {
        journal: "European Journal of Clinical Nutrition",
        year: 2020,
        design: "Bioavailability study",
        finding:
          "Quatrefolic® showed 3.1x higher plasma folate vs folic acid, bypassing the MTHFR enzyme entirely.",
      },
    ],
    why: "The bioactive form of folate. Up to 40% of women have an MTHFR variant that prevents conversion of folic acid — Quatrefolic® bypasses this completely.",
    branded: true,
  },
  {
    name: "Zinc",
    form: "as bisglycinate chelate",
    dose: "10 mg",
    pathway: "balance",
    efsaClaims: [
      "Zinc contributes to the maintenance of normal skin",
      "Zinc contributes to the maintenance of normal hair",
      "Zinc contributes to normal fertility and reproduction",
    ],
    research: [],
    why: "Regulates sebum production. The mineral your skin reaches for during a hormonal breakout.",
  },
  {
    name: "Chromium",
    form: "as chromium picolinate",
    dose: "40 µg",
    pathway: "balance",
    efsaClaims: [
      "Chromium contributes to the maintenance of normal blood glucose levels",
    ],
    research: [],
    why: "Supports glucose homeostasis in the luteal phase, when insulin sensitivity drops and skin pays the price.",
  },
  {
    name: "Vitamin D3",
    form: "as cholecalciferol (from lichen, vegan)",
    dose: "25 µg (1,000 IU)",
    pathway: "balance",
    efsaClaims: [
      "Vitamin D contributes to the normal function of the immune system",
    ],
    research: [
      {
        journal: "British Journal of Dermatology",
        year: 2019,
        design: "Cohort, n=498",
        finding:
          "Vitamin D deficiency was significantly associated with acne severity in UK women.",
      },
    ],
    why: "Most of the UK is vitamin D deficient. It modulates the immune-inflammatory response that drives hormonal acne.",
  },
];

export const pathwayLabels = {
  engine: { title: "The Engine", subtitle: "Cellular Energy + Absorption" },
  matrix: { title: "The Matrix", subtitle: "Dermal Renewal + Hydration" },
  balance: {
    title: "The Balance",
    subtitle: "Hormonal Support (Cycle-Aligned)",
  },
} as const;
