export const ROLE_IDS = ["cna", "medical-assistant", "phlebotomist", "pharmacy-tech", "lpn", "rn"] as const;
export type RoleId = (typeof ROLE_IDS)[number];

export const EDITION_IDS = [
  "cna-long-term-care-day",
  "medical-assistant-primary-care-day",
  "phlebotomist-hospital-early-morning",
  "pharmacy-tech-retail-evening",
  "lpn-skilled-nursing-evening",
  "rn-med-surg-night",
] as const;
export type EditionId = (typeof EDITION_IDS)[number];

export const JOB_FEATURE_IDS = [
  "bodily-fluids", "direct-patient-contact", "lifting-and-mobility", "medication-boundaries",
  "needles-and-blood", "night-weekend-work", "repetition", "emotional-intensity",
  "customer-conflict", "documentation", "rapid-prioritization", "standing-long-periods",
] as const;
export type JobFeatureId = (typeof JOB_FEATURE_IDS)[number];

export const DEMO_FLAG_IDS = [
  "asked-for-help", "protected-dignity", "escalated-change", "felt-time-pressure",
  "noticed-scope-boundary", "preferred-team-support", "wanted-more-context",
] as const;
export type DemoFlagId = (typeof DEMO_FLAG_IDS)[number];

export const DELIVERY_MODES = ["solo", "facilitated", "pair", "print"] as const;
export type DeliveryMode = (typeof DELIVERY_MODES)[number];
