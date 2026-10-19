import { describe, expect, it } from "vitest";
import { parseDemoCode } from "@/contracts/codes";
import { editions } from "@/data/editions";
import { createInitialState } from "./engine";
import {
  isStoragePersistent,
  safeGetItem,
  safeKeys,
  safeRemoveItem,
  safeSetItem,
} from "./safe-storage";
import { PROGRESS_KEYS, sanitizeProgress, toProgress } from "./storage";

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

  it("serializes exactly the allowlisted progress keys", () => {
    const progress = toProgress(createInitialState(editions[0]));
    expect(Object.keys(progress).sort()).toEqual([...PROGRESS_KEYS].sort());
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

  it("falls back to memory when browser storage is unavailable", () => {
    const key = "careertry:test-safe-storage";
    expect(isStoragePersistent("local")).toBe(false);
    expect(safeSetItem("local", key, "identifier-only")).toBe(false);
    expect(safeGetItem("local", key)).toBe("identifier-only");
    expect(safeKeys("local")).toContain(key);
    expect(safeRemoveItem("local", key)).toBe(false);
    expect(safeGetItem("local", key)).toBeNull();
  });
});
