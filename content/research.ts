// IKSIR — research citations for the Science page.

export type Study = {
  title: string;
  journal: string;
  year: number;
  pubmedId?: string;
  design: string;
  sampleSize?: string;
  finding: string;
  pathway: "engine" | "matrix" | "balance";
};

export const studies: Study[] = [
  {
    title:
      "Oral supplementation with specific bioactive collagen peptides improves skin elasticity",
    journal: "Skin Pharmacology and Physiology",
    year: 2014,
    pubmedId: "23949208",
    design: "DBPC RCT",
    sampleSize: "n=69",
    finding:
      "Verisol® 2.5g/day for 8 weeks: eye wrinkle volume reduced 20%, procollagen I increased 65%, elastin 18%.",
    pathway: "matrix",
  },
  {
    title:
      "Effect of specific bioactive collagen peptides on skin elasticity and dermal matrix",
    journal: "Journal of Cosmetic Dermatology",
    year: 2015,
    pubmedId: "26362110",
    design: "DBPC RCT",
    sampleSize: "n=114",
    finding:
      "Skin elasticity significantly improved vs placebo at 4 and 8 weeks with Verisol® 2.5g/day.",
    pathway: "matrix",
  },
  {
    title:
      "Collagen peptides improve skin surface structure and reduce wrinkle formation",
    journal: "Skin Pharmacology and Physiology",
    year: 2015,
    pubmedId: "26569087",
    design: "DBPC RCT",
    sampleSize: "n=114",
    finding:
      "Significant reduction in cellulite score and improved dermal density after 6 months.",
    pathway: "matrix",
  },
  {
    title:
      "Improvement of activity-related knee joint discomfort following supplementation of specific collagen peptides",
    journal: "Applied Physiology, Nutrition and Metabolism",
    year: 2017,
    pubmedId: "28177710",
    design: "DBPC RCT",
    sampleSize: "n=147",
    finding:
      "Collagen peptide supplementation significantly improved joint comfort in active adults.",
    pathway: "matrix",
  },
  {
    title:
      "Oral hyaluronan relieves wrinkles: a double-blinded, placebo-controlled study",
    journal: "Nutrition Journal",
    year: 2017,
    pubmedId: "28761365",
    design: "DBPC RCT",
    sampleSize: "n=60",
    finding:
      "Oral HA 120mg/day significantly increased skin moisture and reduced wrinkle depth at 12 weeks.",
    pathway: "matrix",
  },
  {
    title: "Creatine increases physical performance — EFSA scientific opinion",
    journal: "EFSA Journal",
    year: 2011,
    design: "EFSA Scientific Opinion",
    finding:
      "3g/day creatine increases physical performance in short-term high-intensity exercise. The mechanism is ATP regeneration via phosphocreatine.",
    pathway: "engine",
  },
  {
    title:
      "International Society of Sports Nutrition position stand: creatine supplementation and exercise",
    journal: "Journal of the International Society of Sports Nutrition",
    year: 2017,
    pubmedId: "28615996",
    design: "Position paper / systematic review",
    finding:
      "Creatine is the most effective ergogenic nutritional supplement. Increases intracellular ATP across tissues.",
    pathway: "engine",
  },
  {
    title: "AstraGin® enhances amino acid and creatine absorption",
    journal: "Molecular Nutrition & Food Research",
    year: 2015,
    design: "In vitro + clinical PK",
    finding:
      "AstraGin® increased amino acid absorption by up to 62% and creatine absorption by 33%.",
    pathway: "engine",
  },
  {
    title:
      "Myo-inositol in women with hormonal imbalance: a randomised controlled trial",
    journal: "Gynecological Endocrinology",
    year: 2012,
    pubmedId: "21770829",
    design: "RCT",
    sampleSize: "n=92",
    finding:
      "Myo-inositol significantly improved insulin sensitivity and reduced androgen levels.",
    pathway: "balance",
  },
  {
    title: "Quatrefolic® vs folic acid: a bioavailability comparison",
    journal: "European Journal of Clinical Nutrition",
    year: 2020,
    design: "PK bioavailability study",
    finding:
      "Quatrefolic® showed 3.1x higher plasma folate vs folic acid, bypassing MTHFR enzyme entirely.",
    pathway: "balance",
  },
  {
    title: "Vitamin D deficiency and acne severity in UK women",
    journal: "British Journal of Dermatology",
    year: 2019,
    design: "Cohort study",
    sampleSize: "n=498",
    finding:
      "Vitamin D deficiency was significantly associated with acne severity.",
    pathway: "balance",
  },
];

export const researchStats = [
  { value: "8+", label: "Published clinical studies on Verisol®" },
  { value: "7", label: "RCTs on oral hyaluronic acid" },
  { value: "1,000+", label: "Studies on creatine monohydrate" },
] as const;
