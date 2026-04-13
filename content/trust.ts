// IKSIR — trust signals source of truth (GlowSync™ brief).

export const press = [
  { name: "Vogue" },
  { name: "Forbes" },
  { name: "Cosmopolitan" },
  { name: "FoodNavigator" },
  { name: "Stylist" },
  { name: "Women's Health UK" },
] as const;

export const certifications = [
  {
    id: "hmc",
    name: "HMC Halal Certified",
    body: "Every batch independently certified by the Halal Monitoring Committee (HMC UK).",
  },
  {
    id: "efsa",
    name: "24 EFSA-authorised claims",
    body: "Every claim on GlowSync™ is backed by an EFSA-authorised health claim.",
  },
  {
    id: "thirdparty",
    name: "Third-party tested",
    body: "Heavy metals, microbes and active assay verified by an ISO 17025 lab. Results linked from your pouch QR.",
  },
  {
    id: "gmp",
    name: "GMP manufactured",
    body: "Made in a UK facility audited to Good Manufacturing Practice standards.",
  },
] as const;

export const trustBadges = [
  "HMC Halal Certified",
  "24 EFSA Health Claims",
  "10% to Edhi Foundation",
  "Free UK Delivery",
  "30-Day Satisfaction Guarantee",
] as const;

export const stats = [
  { value: "8+", label: "Published clinical studies on Verisol®" },
  { value: "24", label: "EFSA-authorised health claims" },
  { value: "3", label: "Branded ® ingredients with clinical data" },
  { value: "21", label: "Active ingredients at meaningful doses" },
] as const;

export const guarantee = {
  title: "30-day satisfaction guarantee",
  body: "Try GlowSync™ for 30 days. If it isn't right for you, send the empty pouch back and we'll refund you in full.",
} as const;

export const paymentMethods = [
  "Visa",
  "Mastercard",
  "Amex",
  "Apple Pay",
  "Google Pay",
  "Klarna",
  "Clearpay",
] as const;
