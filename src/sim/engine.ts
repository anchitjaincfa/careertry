import type { DeliveryMode, DemoFlagId } from "@/contracts/ids";
import type { Edition, SimNode } from "@/contracts/schema";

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
  const uniqueVisited = new Set(state.visitedNodeIds).size;
  return Math.max(1, Math.min(100, Math.round((uniqueVisited / edition.nodes.length) * 100)));
}
