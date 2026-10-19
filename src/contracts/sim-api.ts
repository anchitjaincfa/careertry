import type { EditionId, RoleId } from "./ids";

export type SimulationLaunch = { editionId: EditionId; roleId: RoleId; fullDemo: boolean };
export type SimulationProgress = { editionId: EditionId; editionHash: string; currentNodeId: string; choiceIds: string[]; flagIds: string[] };
