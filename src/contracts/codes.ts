export const DEMO_CODES = ["DEMO-HEALTH"] as const;
export type DemoCode = (typeof DEMO_CODES)[number];

export function normalizeDemoCode(value: string) {
  return value.trim().toUpperCase().replace(/[^A-Z0-9-]/g, "");
}

export function isDemoCode(value: string): value is DemoCode {
  return DEMO_CODES.includes(normalizeDemoCode(value) as DemoCode);
}
