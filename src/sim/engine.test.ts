import { describe, expect, it } from "vitest";
import { editionSchema } from "@/contracts/schema";
import { editions } from "@/data/editions";
import { createInitialState, getNode, step } from "./engine";

describe("simulation engine", () => {
  it("validates every edition against the frozen schema", () => {
    for (const edition of editions) expect(editionSchema.safeParse(edition).success).toBe(true);
  });

  it("is deterministic and records qualitative IDs without scores", () => {
    const edition = editions[0];
    let state = createInitialState(edition, { fullAccess: true });
    state = step(edition, state, { type: "continue" });
    state = step(edition, state, { type: "guess", optionIndex: 1 });
    const action = { type: "choose", choiceId: "cna-first-call-ask" } as const;
    const first = step(edition, state, action);
    const second = step(edition, state, action);
    expect(first).toEqual(second);
    expect(first.choiceIds).toContain("cna-first-call-ask");
    expect(first.flagIds).toContain("asked-for-help");
    expect(first).not.toHaveProperty("score");
  });

  it("stops at the preview boundary until access is granted", () => {
    const edition = editions[1];
    let state = createInitialState(edition);
    state = step(edition, state, { type: "continue" });
    state = step(edition, state, { type: "guess", optionIndex: 0 });
    state = step(edition, state, { type: "choose", choiceId: "ma-choice-context" });
    state = step(edition, state, { type: "continue" });
    expect(state.currentNodeId).toBe(edition.previewEndNodeId);
    expect(state.status).toBe("preview-complete");
    expect(step(edition, state, { type: "continue" })).toBe(state);
  });

  it("makes every branch lead to a debrief", () => {
    for (const edition of editions) {
      const visit = (nodeId: string, path: string[]): void => {
        expect(path).not.toContain(nodeId);
        const node = getNode(edition, nodeId);
        if (node.type === "debrief") {
          expect(node.compressionDisclosure.length).toBeGreaterThan(40);
          return;
        }
        const nextIds =
          node.type === "dilemma" || node.type === "scope"
            ? node.choices.map((choice) => choice.nextNodeId)
            : node.type === "warning-gate"
              ? [node.continueNodeId, node.skipNodeId]
              : "nextNodeId" in node
                ? [node.nextNodeId]
                : [];
        expect(nextIds.length).toBeGreaterThan(0);
        for (const next of nextIds) visit(next, [...path, nodeId]);
      };
      visit(edition.startNodeId, []);
    }
  });
});
