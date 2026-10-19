import { describe, expect, it } from "vitest";
import { parseDemoCode } from "@/contracts/codes";
import { sanitizeProgress } from "./storage";

describe("progress sanitizer", () => {
  it("normalizes the static demo code and rejects unknown codes", () => {
    expect(parseDemoCode(" demo-health ")).toBe("DEMO-HEALTH");
    expect(parseDemoCode("not-a-code")).toBeNull();
  });

  it("retains only identifier-based progress fields", () => {
    const clean = sanitizeProgress({
      editionId: "cna-long-term-care-day",
      editionHash: "cna-long-term-care-day@1.0.0",
      currentNodeId: "cna-first-call",
      choiceIds: ["cna-first-call-ask", "not safe free text"],
      flagIds: ["asked-for-help", "invented-flag"],
      reflection: "this must never persist",
      email: "person@example.com",
    });
    expect(clean).toEqual({
      editionId: "cna-long-term-care-day",
      editionHash: "cna-long-term-care-day@1.0.0",
      currentNodeId: "cna-first-call",
      choiceIds: ["cna-first-call-ask"],
      flagIds: ["asked-for-help"],
    });
    expect(clean).not.toHaveProperty("reflection");
    expect(clean).not.toHaveProperty("email");
  });

  it("rejects malformed identity and version fields", () => {
    expect(sanitizeProgress({ editionId: "unknown" })).toBeNull();
    expect(sanitizeProgress({
      editionId: "cna-long-term-care-day",
      editionHash: "free form",
      currentNodeId: "cna-arrival",
      choiceIds: [],
      flagIds: [],
    })).toBeNull();
  });
});
