import { DEMO_FLAG_IDS } from "@/contracts/ids";
import type { DeliveryMode, DemoFlagId } from "@/contracts/ids";
import type { Edition, SimNode } from "@/contracts/schema";
import type { SimulationProgress } from "@/contracts/sim-api";

export type SimulationStatus = "playing" | "preview-complete" | "complete";

export type SimulationState = {
  editionId: Edition["id"];
  editionHash: string;
  currentNodeId: string;
  choiceIds: string[];
  flagIds: DemoFlagId[];
  expectationOptionIds: string[];
  visitedNodeIds: string[];
  mode: DeliveryMode;
  fullAccess: boolean;
  status: SimulationStatus;
};

export type SimulationAction =
  | { type: "continue" }
  | { type: "choose"; choiceId: string }
  | { type: "guess"; optionIndex: number }
  | { type: "reflect" }
  | { type: "skip-warning" }
  | { type: "continue-warning" };

export function editionHash(edition: Edition): string {
  return `${edition.id}@${edition.version}`;
}

export function createInitialState(
  edition: Edition,
  options: { fullAccess?: boolean; mode?: DeliveryMode } = {},
): SimulationState {
  return {
    editionId: edition.id,
    editionHash: editionHash(edition),
    currentNodeId: edition.startNodeId,
    choiceIds: [],
    flagIds: [],
    expectationOptionIds: [],
    visitedNodeIds: [edition.startNodeId],
    mode: options.mode ?? "solo",
    fullAccess: options.fullAccess ?? false,
    status: "playing",
  };
}

export function getNode(edition: Edition, nodeId: string): SimNode {
  const node = edition.nodes.find((candidate) => candidate.id === nodeId);
  if (!node) throw new Error(`Unknown node "${nodeId}" in edition "${edition.id}"`);
  return node;
}

function unique<T>(values: T[]): T[] {
  return [...new Set(values)];
}

/**
 * Purely restores identifier-only progress. Without current session access, a
 * saved node at or beyond the preview boundary is clamped to the preview gate.
 */
export function restoreState(
  edition: Edition,
  progress: SimulationProgress | null,
  options: { fullAccess: boolean; mode?: DeliveryMode },
): SimulationState {
  const initial = createInitialState(edition, options);
  if (
    !progress ||
    progress.editionId !== edition.id ||
    progress.editionHash !== editionHash(edition)
  ) return initial;

  const currentIndex = edition.nodes.findIndex((node) => node.id === progress.currentNodeId);
  const previewIndex = edition.nodes.findIndex((node) => node.id === edition.previewEndNodeId);
  if (currentIndex < 0 || previewIndex < 0) return initial;

  if (!options.fullAccess && currentIndex >= previewIndex) {
    return {
      ...initial,
      currentNodeId: edition.previewEndNodeId,
      visitedNodeIds: [edition.startNodeId, edition.previewEndNodeId],
      status: "preview-complete",
    };
  }

  const currentNode = edition.nodes[currentIndex];
  return {
    ...initial,
    currentNodeId: currentNode.id,
    choiceIds: [...progress.choiceIds],
    flagIds: progress.flagIds.filter(
      (flag): flag is DemoFlagId => DEMO_FLAG_IDS.includes(flag as DemoFlagId),
    ),
    visitedNodeIds: unique([edition.startNodeId, currentNode.id]),
    status: currentNode.type === "debrief" ? "complete" : "playing",
  };
}

function advance(state: SimulationState, edition: Edition, nextNodeId: string): SimulationState {
  const next = getNode(edition, nextNodeId);
  const previewReached = next.id === edition.previewEndNodeId && !state.fullAccess;
  return {
    ...state,
    currentNodeId: next.id,
    visitedNodeIds: unique([...state.visitedNodeIds, next.id]),
    status: next.type === "debrief" ? "complete" : previewReached ? "preview-complete" : "playing",
  };
}

/**
 * Pure transition function. Given the same edition, state and action it always
 * returns the same state. Invalid actions are safe no-ops.
 */
export function step(
  edition: Edition,
  state: SimulationState,
  action: SimulationAction,
): SimulationState {
  if (state.editionId !== edition.id || state.status === "complete") return state;
  if (state.status === "preview-complete" && !state.fullAccess) return state;

  const node = getNode(edition, state.currentNodeId);
  if (node.type === "debrief") return { ...state, status: "complete" };

  if (node.type === "dilemma" || node.type === "scope") {
    if (action.type !== "choose") return state;
    const choice = node.choices.find((candidate) => candidate.id === action.choiceId);
    if (!choice) return state;
    return advance(
      {
        ...state,
        choiceIds: [...state.choiceIds, choice.id],
        flagIds: unique([...state.flagIds, ...choice.setsFlags]),
      },
      edition,
      choice.nextNodeId,
    );
  }

  if (node.type === "expectation-pre") {
    if (action.type !== "guess" || !node.options[action.optionIndex]) return state;
    return advance(
      {
        ...state,
        expectationOptionIds: [
          ...state.expectationOptionIds,
          `${node.id}-option-${action.optionIndex}`,
        ],
      },
      edition,
      node.nextNodeId,
    );
  }

  if (node.type === "warning-gate") {
    if (action.type === "skip-warning") return advance(state, edition, node.skipNodeId);
    if (action.type === "continue-warning") return advance(state, edition, node.continueNodeId);
    return state;
  }

  if (node.type === "reflection") {
    return action.type === "reflect" ? advance(state, edition, node.nextNodeId) : state;
  }

  if ("nextNodeId" in node && action.type === "continue") {
    return advance(state, edition, node.nextNodeId);
  }

  return state;
}

export function grantFullAccess(state: SimulationState): SimulationState {
  return {
    ...state,
    fullAccess: true,
    status: state.status === "preview-complete" ? "playing" : state.status,
  };
}

export function changeMode(state: SimulationState, mode: DeliveryMode): SimulationState {
  return { ...state, mode };
}

export function progressPercent(edition: Edition, state: SimulationState): number {
  if (state.status === "complete") return 100;
  const node = getNode(edition, state.currentNodeId);
  const maxChapter = Math.max(...edition.nodes.map((item) => item.chapter));
  const chapterNodes = edition.nodes.filter((item) => item.chapter === node.chapter);
  const position = Math.max(0, chapterNodes.findIndex((item) => item.id === node.id));
  const chapterFraction = (position + 1) / chapterNodes.length;
  return Math.max(
    1,
    Math.min(99, Math.round(((node.chapter - 1 + chapterFraction) / maxChapter) * 100)),
  );
}

export function previewDebrief(edition: Edition): {
  compressionDisclosure: string;
  whyStayReason: string;
  verdict: "No points. No verdict.";
} {
  const whyStay = edition.nodes.find((node) => node.type === "why-stay");
  return {
    compressionDisclosure: edition.compressionDisclosure,
    verdict: "No points. No verdict.",
    whyStayReason:
      whyStay?.type === "why-stay"
        ? whyStay.reason
        : "People may stay for meaningful work, team connection, and becoming more capable over time.",
  };
}
