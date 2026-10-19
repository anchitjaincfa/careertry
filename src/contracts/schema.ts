import { z } from "zod";
import { DELIVERY_MODES, DEMO_FLAG_IDS, EDITION_IDS, JOB_FEATURE_IDS, ROLE_IDS } from "./ids";

const id = z.string().regex(/^[a-z0-9][a-z0-9-]*$/);
const lifecycle = z.enum(["draft", "active", "superseded", "withdrawn"]);
const validationStatus = z.enum(["illustrative", "validated"]);
const typicality = z.enum(["common", "sometimes", "rare-serious"]);
const clinicalSignoff = z.enum(["pending", "approved"]);

export const factSchema = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("sourced"), label: z.string(), value: z.string(), scope: z.string(), publisher: z.string(), url: z.url(), retrievedAt: z.iso.date(), asOf: z.string() }),
  z.object({ kind: z.literal("synthetic"), label: z.string(), value: z.string(), scope: z.literal("Sample Region (illustrative)"), productionSource: z.string() }),
]);

export const roleSchema = z.object({
  id: z.enum(ROLE_IDS), title: z.string(), shortTitle: z.string(), summary: z.string(),
  training: z.string(), jobFeatures: z.array(z.enum(JOB_FEATURE_IDS)).min(2), adjacentRoleIds: z.array(z.enum(ROLE_IDS)),
  requirements: z.array(z.object({ label: z.string(), detail: z.string(), variesByState: z.boolean() })),
});

const choiceSchema = z.object({
  id, label: z.string(), consequence: z.string(), realityNote: z.string(),
  nextNodeId: id, setsFlags: z.array(z.enum(DEMO_FLAG_IDS)).default([]),
  typicality, provenance: z.literal("illustrative-composite"),
});
const baseNode = z.object({ id, title: z.string(), body: z.string(), chapter: z.number().int().min(1).max(5) });
const nodeSchema = z.discriminatedUnion("type", [
  baseNode.extend({ type: z.literal("narrative"), nextNodeId: id }),
  baseNode.extend({ type: z.literal("expectation-pre"), prompt: z.string(), options: z.array(z.string()).min(2), nextNodeId: id }),
  baseNode.extend({ type: z.literal("expectation-post"), prompt: z.string(), reality: z.string(), nextNodeId: id }),
  baseNode.extend({ type: z.literal("dilemma"), choices: z.array(choiceSchema).min(2).max(4) }),
  baseNode.extend({ type: z.literal("scope"), choices: z.array(choiceSchema).min(2).max(4), clinicalSignoff }),
  baseNode.extend({ type: z.literal("dealbreaker"), featureId: z.enum(JOB_FEATURE_IDS), prompt: z.string(), nextNodeId: id }),
  baseNode.extend({ type: z.literal("why-stay"), reason: z.string(), nextNodeId: id }),
  baseNode.extend({ type: z.literal("warning-gate"), warning: z.string(), skipSummary: z.string(), continueNodeId: id, skipNodeId: id }),
  baseNode.extend({ type: z.literal("reflection"), prompt: z.string(), nextNodeId: id }),
  baseNode.extend({ type: z.literal("chapter-break"), nextNodeId: id }),
  baseNode.extend({ type: z.literal("debrief"), compressionDisclosure: z.string() }),
]);

export const editionSchema = z.object({
  id: z.enum(EDITION_IDS), roleId: z.enum(ROLE_IDS), title: z.string(), setting: z.string(), shift: z.string(),
  factRegion: z.literal("sample-region"), version: z.string().regex(/^\d+\.\d+\.\d+$/), lifecycle,
  validationStatus, practitionerReviewCount: z.number().int().min(0).max(2), clinicalSignoff,
  startNodeId: id, previewEndNodeId: id, compressionDisclosure: z.string(),
  warnings: z.array(z.string()), facts: z.array(factSchema), nodes: z.array(nodeSchema).min(4),
});

export const aggregateReportSchema = z.object({
  id, sessionLabel: z.string(), synthetic: z.literal(true), nBand: z.enum(["<10", "10–19", "20–49", "50+"]),
  cells: z.array(z.object({ label: z.string(), value: z.union([z.literal("<10"), z.enum(["few", "some", "most", "nearly all"])]) })),
}).strict();

export const demoSessionSchema = z.object({
  id, title: z.string(), editionIds: z.array(z.enum(EDITION_IDS)), mode: z.enum(DELIVERY_MODES), status: z.enum(["draft", "replay", "closed"]),
});

export type Role = z.infer<typeof roleSchema>;
export type Edition = z.infer<typeof editionSchema>;
export type SimNode = z.infer<typeof nodeSchema>;
export type AggregateReport = z.infer<typeof aggregateReportSchema>;
