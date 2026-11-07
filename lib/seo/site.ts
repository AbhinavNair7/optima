// Set NEXT_PUBLIC_SITE_URL to your deployed origin. Used for metadata, sitemap and structured data.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com";
export const SITE_NAME = "Laive Health";
export const SITE_SHORT_NAME = "Laive";

export const SITE_TAGLINE =
  "Bloodwork scored against an optimal range, grouped into four outcomes that matter.";

export const SITE_DESCRIPTION =
  "Laive Health is an information tool for interpreting bloodwork. Every marker is scored against an evidence-based optimal range. Markers roll up into four outcomes. Live Longer, Move Freely, Think Sharper, Look Better.";

export const SITE_DESCRIPTION_SHORT =
  "Bloodwork scored against an optimal range, grouped into four outcomes that matter.";

export const SITE_KEYWORDS = [
  "bloodwork interpretation",
  "blood test analysis",
  "optimal ranges",
  "biomarker scoring",
  "longevity bloodwork",
  "preventive health",
  "blood test optimisation",
  "Laive Health",
];

export const ORG_LEGAL_NAME = "Laive Health";
export const ORG_LOGO = `${SITE_URL}/icon.svg`;
export const ORG_SAME_AS: string[] = [];
