export const DEMO_CODES = ["DEMO-HEALTH"] as const;
export type DemoCode = (typeof DEMO_CODES)[number];

export function normalizeDemoCode(value: string) {
  return value.trim().toUpperCase().replace(/[^A-Z0-9-]/g, "");
}

export function parseDemoCode(value: string): DemoCode | null {
  const normalized = normalizeDemoCode(value);
  return DEMO_CODES.includes(normalized as DemoCode) ? (normalized as DemoCode) : null;
}
