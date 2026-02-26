export type FeatureValue = boolean | string;
export type CategoryId = "ai" | "sustainability" | "platform";

export interface Feature {
  label: string;
  description?: string;
  category: CategoryId;
  carlos: FeatureValue;
  carlosCaveat?: string;
  inspectorio: FeatureValue;
  inspectorioCaveat?: string;
  tradebeyond: FeatureValue;
  tradebeyondCaveat?: string;
  qima: FeatureValue;
  qimaCaveat?: string;
}

export const CATEGORIES = [
  { id: "all", label: "All Features" },
  { id: "ai", label: "AI & ML" },
  { id: "sustainability", label: "Sustainability" },
  { id: "platform", label: "Core Platform" },
] as const;

export const NEGATIVE_VALUES = [
  "No AI", "N/A", "Not published", "Black-box AI", "No AI confidence scoring",
  "No full reasoning chains", "Operational AI only — no reasoning transparency",
  "Adjacent capability only (Chain of Custody)", "No DPP product",
];

export const PARTIAL_VALUES = [
  "Architecture built", "Architecture ready", "Recommends actions", "Limited", "Partial",
  "Basic reporting", "Multi-tier CoC", "Single point estimates only",
  "Scope 1–3 framework designed", "Digital intelligence layer", "Scope 1 only",
  "ESG data collection", "Basic compliance tracking", "Contributing factors shown",
  "Risk factors visible", "Field mobile tools",
];

export const FEATURES: Feature[] = [
  { label: "AI Explainability", category: "ai", carlos: "Full reasoning transparency", carlosCaveat: "Problem → evidence → consequence → fix, with confidence ranges", inspectorio: "Cites source documents", tradebeyond: "No full reasoning chains", qima: "Operational AI only — no reasoning transparency" },
  { label: "Downstream Impact Visualization", category: "ai", carlos: true, inspectorio: false, tradebeyond: false, qima: false },
  { label: "AI Confidence Ranges", category: "ai", carlos: "75–91% ranges", inspectorio: "Single point estimates only", tradebeyond: "No AI confidence scoring", qima: false },
  { label: "ML Features", category: "ai", carlos: "847", inspectorio: "Paramo AI recommendations", tradebeyond: "PO Line Risk Rating with ML", qima: "AI report summaries" },
  { label: "Care Labelling AI", category: "ai", carlos: true, inspectorio: false, tradebeyond: false, qima: false },
  { label: "Risk Assessment Map", category: "ai", carlos: true, inspectorio: "Paramo risk scoring", tradebeyond: "AI Chain of Custody for EUDR/UFLPA", qima: "Risk Radar — factory/order/country benchmarking" },
  { label: "Predictive Quality Analytics", category: "ai", carlos: true, inspectorio: "Predictive risk detection", tradebeyond: "PO risk categorization", qima: false },
  { label: "Multi-Framework DPP Assertions", category: "sustainability", carlos: true, carlosCaveat: "bluesign + OEKO-TEX + ZDHC in one view", inspectorio: "Basic compliance tracking", tradebeyond: false, qima: false },
  { label: "EU Digital Product Passport", category: "sustainability", carlos: "Architected for 2027", inspectorio: "End-to-end traceability; dedicated DPP content", tradebeyond: "Adjacent capability only (Chain of Custody)", qima: false },
  { label: "Carbon Footprint Tracking", category: "sustainability", carlos: "Scope 1–3 framework designed", inspectorio: "ESG data collection", tradebeyond: "Scope 1 only", qima: false },
  { label: "Supply Chain Traceability", category: "sustainability", carlos: "Digital intelligence layer", inspectorio: "Network of 15,000+ suppliers", tradebeyond: "Nth-tier automated mapping", qima: true },
  { label: "Scheme-Agnostic Compliance", category: "platform", carlos: true, inspectorio: "Multi-tier CoC", tradebeyond: "Partial", qima: false },
  { label: "Role-Adaptive Views", category: "platform", carlos: "Architecture built", inspectorio: false, tradebeyond: false, qima: false },
  { label: "Projected ROI", category: "platform", carlos: "7.7×", inspectorio: "Not published", tradebeyond: "Not published", qima: "Not published" },
  { label: "Multi-language Support", category: "platform", carlos: true, inspectorio: true, tradebeyond: true, qima: true },
  { label: "Offline Inspection Capability", category: "platform", carlos: "Architecture ready", inspectorio: true, tradebeyond: false, qima: "Field mobile tools" },
];
