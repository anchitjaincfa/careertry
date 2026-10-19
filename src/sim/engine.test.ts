import { describe, expect, it } from "vitest";
import { editionSchema } from "@/contracts/schema";
import { editions } from "@/data/editions";
import {
  createInitialState,
  editionHash,
  getNode,
  previewDebrief,
  progressPercent,
  restoreState,
  step,
} from "./engine";

describe("simulation engine", () => {
  it("validates illustrative, pending editions against the frozen schema", () => {
    for (const edition of editions) {
      expect(editionSchema.safeParse(edition).success).toBe(true);
      expect(edition.validationStatus).toBe("illustrative");
      expect(edition.clinicalSignoff).toBe("pending");
      for (const node of edition.nodes) {
        if (node.type === "scope") expect(node.clinicalSignoff).toBe("pending");
      }
    }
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

  it("clamps restored full-demo progress to the gate without current access", () => {
    const edition = editions[0];
    const restored = restoreState(
      edition,
      {
        editionId: edition.id,
        editionHash: editionHash(edition),
        currentNodeId: "cna-afternoon",
        choiceIds: ["cna-family-boundary"],
        flagIds: ["noticed-scope-boundary"],
      },
      { fullAccess: false },
    );
    expect(restored.currentNodeId).toBe(edition.previewEndNodeId);
    expect(restored.status).toBe("preview-complete");
    expect(restored.choiceIds).toEqual([]);
    expect(restored.flagIds).toEqual([]);
  });

  it("derives progress from the current chapter and node, not visit history", () => {
    const edition = editions[0];
    const base = {
      ...createInitialState(edition, { fullAccess: true }),
      currentNodeId: "cna-ch3-break",
    };
    expect(progressPercent(edition, { ...base, visitedNodeIds: ["cna-ch3-break"] }))
      .toBe(progressPercent(edition, { ...base, visitedNodeIds: edition.nodes.map((node) => node.id) }));
  });

  it("provides a useful short preview debrief", () => {
    for (const edition of editions) {
      const debrief = previewDebrief(edition);
      expect(debrief.whyStayReason.length).toBeGreaterThan(20);
      expect(debrief.compressionDisclosure).toBe(edition.compressionDisclosure);
      expect(debrief.verdict).toBe("No points. No verdict.");
    }
  });

  it("makes every branch pass a why-stay reason before its debrief", () => {
    for (const edition of editions) {
      const visit = (nodeId: string, path: string[], sawWhyStay: boolean): void => {
        expect(path).not.toContain(nodeId);
        const node = getNode(edition, nodeId);
        const nextSawWhyStay = sawWhyStay || node.type === "why-stay";
        if (node.type === "debrief") {
          expect(nextSawWhyStay).toBe(true);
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
        for (const next of nextIds) visit(next, [...path, nodeId], nextSawWhyStay);
      };
      visit(edition.startNodeId, [], false);
    }
  });
});
