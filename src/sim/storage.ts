import { DEMO_FLAG_IDS, EDITION_IDS } from "@/contracts/ids";
import type { DemoFlagId, EditionId } from "@/contracts/ids";
import type { SimulationProgress } from "@/contracts/sim-api";
import type { SimulationState } from "./engine";
import {
  safeGetItem,
  safeKeys,
  safeRemoveItem,
  safeSetItem,
} from "./safe-storage";

export const PROGRESS_PREFIX = "careertry:progress:";
export const ACCESS_KEY = "careertry:demo-access";
export const PROGRESS_KEYS = [
  "editionId",
  "editionHash",
  "currentNodeId",
  "choiceIds",
  "flagIds",
] as const;

const SAFE_ID = /^[a-z0-9][a-z0-9-]*$/;

function safeIds(value: unknown, allowed?: readonly string[]): string[] {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.filter(
    (item): item is string =>
      typeof item === "string" && SAFE_ID.test(item) && (!allowed || allowed.includes(item)),
  ))].slice(0, 250);
}

export function sanitizeProgress(value: unknown): SimulationProgress | null {
  if (!value || typeof value !== "object") return null;
  const candidate = value as Record<string, unknown>;
  if (
    typeof candidate.editionId !== "string" ||
    !EDITION_IDS.includes(candidate.editionId as EditionId) ||
    typeof candidate.editionHash !== "string" ||
    !/^[a-z0-9-]+@\d+\.\d+\.\d+$/.test(candidate.editionHash) ||
    typeof candidate.currentNodeId !== "string" ||
    !SAFE_ID.test(candidate.currentNodeId)
  ) return null;

  return {
    editionId: candidate.editionId as EditionId,
    editionHash: candidate.editionHash,
    currentNodeId: candidate.currentNodeId,
    choiceIds: safeIds(candidate.choiceIds),
    flagIds: safeIds(candidate.flagIds, DEMO_FLAG_IDS) as DemoFlagId[],
  };
}

export function toProgress(state: SimulationState): SimulationProgress {
  return {
    editionId: state.editionId,
    editionHash: state.editionHash,
    currentNodeId: state.currentNodeId,
    choiceIds: [...state.choiceIds],
    flagIds: [...state.flagIds],
  };
}

export function loadProgress(editionId: EditionId): SimulationProgress | null {
  const raw = safeGetItem("local", `${PROGRESS_PREFIX}${editionId}`);
  if (!raw) return null;
  try {
    return sanitizeProgress(JSON.parse(raw));
  } catch {
    return null;
  }
}

export function saveProgress(state: SimulationState): boolean {
  return safeSetItem(
    "local",
    `${PROGRESS_PREFIX}${state.editionId}`,
    JSON.stringify(toProgress(state)),
  );
}

export function clearEditionProgress(editionId: EditionId): boolean {
  return safeRemoveItem("local", `${PROGRESS_PREFIX}${editionId}`);
}

export function clearCareerTryData(): boolean {
  let persistent = true;
  for (const key of safeKeys("local")) {
    if (key.startsWith("careertry:")) {
      persistent = safeRemoveItem("local", key) && persistent;
    }
  }
  persistent = safeRemoveItem("session", ACCESS_KEY) && persistent;
  return persistent;
}
