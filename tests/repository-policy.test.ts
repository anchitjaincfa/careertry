import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const root = process.cwd();
const read = (path: string) => readFileSync(join(root, path), "utf8");

describe("repository documentation policy", () => {
  const requiredDocs = [
    "docs/PRODUCT_PLAN.md",
    "docs/ARCHITECTURE.md",
    "docs/THREAT_MODEL.md",
    "docs/DATA_MAP.md",
    "docs/CONTENT_STANDARD.md",
    "docs/DEMO_LIMITATIONS.md",
    "docs/API_SPEC.md",
    "docs/DEPLOYMENT.md",
  ];

  it("keeps the product and operational documentation present", () => {
    for (const path of requiredDocs) {
      expect(existsSync(join(root, path)), path).toBe(true);
      expect(read(path).trim().length, path).toBeGreaterThan(200);
    }
  });

  it("links every required document from the README", () => {
    const readme = read("README.md");
    for (const path of requiredDocs) {
      expect(readme, path).toContain(`](${path})`);
    }
    expect(readme).toContain("illustrative prototype");
    expect(readme).toContain("does **not** establish");
  });

  it("allows crawler fetches while retaining explicit no-index controls", () => {
    const robots = read("public/robots.txt");
    const nextConfig = read("next.config.ts");
    const layout = read("src/app/layout.tsx");
    const deployment = read("docs/DEPLOYMENT.md");

    expect(robots).toMatch(/^User-agent: \*\s+Allow: \/\s*$/);
    expect(robots).not.toContain("Disallow:");
    expect(nextConfig).toContain('"X-Robots-Tag"');
    expect(nextConfig).toContain('"noindex, nofollow"');
    expect(layout).toContain("index: false");
    expect(layout).toContain("follow: false");
    expect(deployment).toContain("Crawler policy");
    expect(deployment).toContain("not a security boundary");
  });

  it("documents that the HTTP API is proposed rather than deployed", () => {
    const apiSpec = read("docs/API_SPEC.md");
    const dataMap = read("docs/DATA_MAP.md");

    expect(apiSpec).toContain("no application HTTP API");
    expect(apiSpec).toContain("proposed S3+ interface");
    expect(dataMap).toContain("no application backend");
    expect(dataMap).toContain("synthetic");
  });
});
