import type { DemoFlagId, JobFeatureId } from "@/contracts/ids";
import type { Edition, SimNode } from "@/contracts/schema";
import { CLINICAL_PENDING, DEMO_LIMITATION } from "@/contracts/copy";

type Choice = Extract<SimNode, { type: "dilemma" | "scope" }>["choices"][number];

const c = (
  id: string,
  label: string,
  consequence: string,
  realityNote: string,
  nextNodeId: string,
  setsFlags: DemoFlagId[] = [],
  typicality: Choice["typicality"] = "common",
): Choice => ({
  id, label, consequence, realityNote, nextNodeId, setsFlags, typicality,
  provenance: "illustrative-composite",
});

const compression =
  "This short, illustrative composite compresses people, interruptions, and decisions that unfold across many real shifts. It is not a prediction, assessment, or substitute for observation, training, employer policy, or state-specific guidance.";

const common = {
  factRegion: "sample-region" as const,
  version: "1.0.0",
  lifecycle: "active" as const,
  validationStatus: "illustrative" as const,
  practitionerReviewCount: 0,
  clinicalSignoff: "pending" as const,
  compressionDisclosure: compression,
  warnings: [DEMO_LIMITATION, CLINICAL_PENDING],
  facts: [
    {
      kind: "synthetic" as const,
      label: "Demo context",
      value: "Illustrative composite; no real learner, patient, employer, or institution data.",
      scope: "Sample Region (illustrative)" as const,
      productionSource: "Replace with a current, primary source and practitioner review before production.",
    },
  ],
};

const cna: Edition = {
  ...common,
  id: "cna-long-term-care-day",
  roleId: "cna",
  title: "A day shift in long-term care",
  setting: "Long-term care community",
  shift: "Illustrative day shift",
  startNodeId: "cna-arrival",
  previewEndNodeId: "cna-ch1-break",
  nodes: [
    { id: "cna-arrival", type: "narrative", chapter: 1, title: "6:52 a.m. — the handoff", body: "You arrive to a busy wing. The outgoing aide gives a compressed handoff: one resident slept poorly, another has a family visit, and call lights are already active. Names and events are fictional.", nextNodeId: "cna-guess-pace" },
    { id: "cna-guess-pace", type: "expectation-pre", chapter: 1, title: "Make a guess", body: "Before the shift unfolds, notice your expectation. There is no correct answer and your guess is not scored.", prompt: "What do you think will shape the first hour most?", options: ["A predictable checklist", "People's changing needs", "Independent technical tasks"], nextNodeId: "cna-first-call" },
    { id: "cna-first-call", type: "dilemma", chapter: 1, title: "Two needs at once", body: "A resident asks for help getting ready while another call light sounds. The nurse is receiving report nearby.", choices: [
      c("cna-first-call-ask", "Briefly coordinate with the nurse", "You surface both needs and agree on the immediate order.", "Team coordination often matters as much as task speed.", "cna-pace-reality", ["asked-for-help", "preferred-team-support"]),
      c("cna-first-call-start", "Start with the resident in front of you", "You acknowledge the other call and begin the first request.", "Real shifts involve imperfect prioritization and repeated re-checking.", "cna-pace-reality", ["felt-time-pressure"]),
      c("cna-first-call-check", "Quickly check what the other call is about", "You gather context before committing to an order.", "More context can help, but switching attention also carries a cost.", "cna-pace-reality", ["wanted-more-context"]),
    ] },
    { id: "cna-pace-reality", type: "expectation-post", chapter: 1, title: "Guess, then reality", body: "Your earlier guess was a lens, not a test.", prompt: "The opening hour is usually less tidy than a single checklist.", reality: "In this illustrative composite, routines coexist with call lights, handoffs, preferences, and changes that require coordination.", nextNodeId: "cna-first-reflection" },
    { id: "cna-first-reflection", type: "reflection", chapter: 1, title: "Pause", body: "Your words stay in this browser tab only and are never included in saved progress.", prompt: "What part of that opening felt energizing, uncomfortable, or unexpectedly ordinary?", nextNodeId: "cna-ch1-break" },
    { id: "cna-ch1-break", type: "chapter-break", chapter: 1, title: "Chapter 1 complete", body: "You have seen the rhythm begin. The full demo continues into personal care, observation, and team handoffs.", nextNodeId: "cna-care-warning" },

    { id: "cna-care-warning", type: "warning-gate", chapter: 2, title: "Personal-care content ahead", body: "The next scene references toileting and close personal care without graphic detail.", warning: "Continue only if you are comfortable with a non-graphic description of bodily care.", skipSummary: "Personal care can involve bodily fluids, odors, privacy, and hands-on assistance. The skipped scene emphasizes dignity and boundaries.", continueNodeId: "cna-care-dilemma", skipNodeId: "cna-care-fit" },
    { id: "cna-care-dilemma", type: "dilemma", chapter: 2, title: "Privacy and pace", body: "A resident needs toileting help and asks that the door remain closed. A colleague knocks because equipment is stored inside.", choices: [
      c("cna-care-explain", "Protect privacy and explain the short delay", "You communicate without exposing the resident.", "Dignity is part of the work even when the unit is moving quickly.", "cna-scope-change", ["protected-dignity"]),
      c("cna-care-coordinate", "Ask the colleague to retrieve another item", "The care continues while the colleague adapts.", "Small acts of coordination can protect both flow and privacy.", "cna-scope-change", ["protected-dignity", "asked-for-help"]),
    ] },
    { id: "cna-scope-change", type: "scope", chapter: 2, title: "A change from baseline", body: "During care, you notice new redness and the resident says it is sore. This is a boundary-recognition scene, not clinical instruction. Rules and employer procedures vary by state.", clinicalSignoff: "pending", choices: [
      c("cna-change-report", "Report the observation promptly through the team process", "The licensed team member receives the change and determines next steps.", "Noticing and escalating changes can be central; assessment and treatment remain outside this illustrative aide role.", "cna-care-fit", ["escalated-change", "noticed-scope-boundary"]),
      c("cna-change-finish", "Finish the immediate care, then report what you observed", "The observation reaches the team after the resident is settled.", "Timing and urgency depend on context and policy; this demo does not prescribe a clinical response.", "cna-care-fit", ["escalated-change"]),
      c("cna-change-solve", "Try to decide what the redness means yourself", "You run into a scope boundary and need licensed guidance.", "Recognizing what not to determine alone is part of safe team practice.", "cna-care-fit", ["noticed-scope-boundary"], "sometimes"),
    ] },
    { id: "cna-care-fit", type: "dealbreaker", chapter: 2, title: "Fit check: close personal care", body: "This is information for your own reflection, not a verdict.", featureId: "bodily-fluids", prompt: "How does regular, dignity-centered help with toileting and bodily care sit with you?", nextNodeId: "cna-care-why" },
    { id: "cna-care-why", type: "why-stay", chapter: 2, title: "Why some people stay", body: "A hard feature can coexist with meaningful work.", reason: "Some aides value becoming a trusted, steady presence in residents' everyday lives and seeing small changes over time.", nextNodeId: "cna-care-reflection" },
    { id: "cna-care-reflection", type: "reflection", chapter: 2, title: "Notice your response", body: "This response is memory-only and disappears when you leave or refresh.", prompt: "Was your reaction mainly about the task itself, the intimacy, the pace, or the responsibility?", nextNodeId: "cna-ch2-break" },
    { id: "cna-ch2-break", type: "chapter-break", chapter: 2, title: "Chapter 2 complete", body: "The shift moves from a private room back into a shared team rhythm.", nextNodeId: "cna-breakfast" },

    { id: "cna-breakfast", type: "narrative", chapter: 3, title: "Breakfast in motion", body: "Trays arrive, a resident wants a different sweater before eating, and documentation from earlier remains unfinished.", nextNodeId: "cna-guess-detail" },
    { id: "cna-guess-detail", type: "expectation-pre", chapter: 3, title: "Another guess", body: "Choose the expectation closest to your own. Nothing is scored.", prompt: "Where do you expect the hardest attention shift?", options: ["Remembering personal preferences", "Balancing people and documentation", "Staying physically active"], nextNodeId: "cna-breakfast-choice" },
    { id: "cna-breakfast-choice", type: "dilemma", chapter: 3, title: "Preference or momentum", body: "The requested sweater is labeled in a drawer, but retrieving it will slow the routine.", choices: [
      c("cna-sweater-now", "Get the sweater now", "The resident feels heard; the schedule compresses a little.", "Person-centered care can make standardized routines less efficient.", "cna-detail-reality", ["protected-dignity", "felt-time-pressure"]),
      c("cna-sweater-plan", "Agree on a specific moment after breakfast", "You preserve momentum and create a promise to remember.", "Deferring respectfully still creates a follow-through obligation.", "cna-detail-reality", ["felt-time-pressure"]),
      c("cna-sweater-help", "Ask a teammate who is passing the room", "The preference is met through coordination.", "Help-seeking can be ordinary team practice, not failure.", "cna-detail-reality", ["asked-for-help", "preferred-team-support"]),
    ] },
    { id: "cna-detail-reality", type: "expectation-post", chapter: 3, title: "Reality is layered", body: "Compare your guess with the scene without grading yourself.", prompt: "Attention is divided across relational, physical, and record-keeping work.", reality: "The visible hands-on task is only part of the job; remembering preferences, communicating, and documenting compete for the same minutes.", nextNodeId: "cna-document-scope" },
    { id: "cna-document-scope", type: "scope", chapter: 3, title: "Document what you know", body: "A form asks for an observation. This demo gives no charting instruction; terminology, scope, policy, and rules vary by state and employer.", clinicalSignoff: "pending", choices: [
      c("cna-document-observe", "Record only what you directly observed using the local process", "The note stays grounded in observable information.", "Separating observation from interpretation is a recurring boundary.", "cna-doc-fit", ["noticed-scope-boundary"]),
      c("cna-document-ask", "Ask which field fits before entering anything", "A teammate clarifies the workflow.", "Documentation systems can require local knowledge and help-seeking.", "cna-doc-fit", ["asked-for-help", "noticed-scope-boundary"]),
    ] },
    { id: "cna-doc-fit", type: "dealbreaker", chapter: 3, title: "Fit check: records", body: "No answer changes access or produces a score.", featureId: "documentation", prompt: "How do you feel about precise routine documentation alongside hands-on work?", nextNodeId: "cna-ch3-break" },
    { id: "cna-ch3-break", type: "chapter-break", chapter: 3, title: "Chapter 3 complete", body: "The morning's physical work continues, now with a transfer that needs coordination.", nextNodeId: "cna-mobility-warning" },

    { id: "cna-mobility-warning", type: "warning-gate", chapter: 4, title: "Mobility scene ahead", body: "The next scene describes assisting with movement, without teaching a technique.", warning: "This scene includes fall risk and physical assistance. It is not clinical or transfer instruction.", skipSummary: "Mobility assistance can be physically demanding and requires training, equipment, teamwork, and employer procedure.", continueNodeId: "cna-mobility-choice", skipNodeId: "cna-body-reflection" },
    { id: "cna-mobility-choice", type: "dilemma", chapter: 4, title: "The plan has changed", body: "A resident who usually participates in a transfer says they feel less steady today. Equipment and a teammate are available down the hall.", choices: [
      c("cna-mobility-pause", "Pause and get support before proceeding", "The schedule slows while the changed situation is surfaced.", "Changes in ability can turn a familiar routine into a team decision.", "cna-body-reflection", ["asked-for-help", "escalated-change", "noticed-scope-boundary"]),
      c("cna-mobility-recheck", "Ask the resident what feels different, then alert the team", "You gather a limited observation and involve others.", "Communication and escalation matter; this demo does not prescribe a transfer response.", "cna-body-reflection", ["wanted-more-context", "escalated-change"]),
    ] },
    { id: "cna-body-reflection", type: "reflection", chapter: 4, title: "Physical reality", body: "Your response is not saved.", prompt: "What support, training, or workplace conditions would you need to feel comfortable with repeated mobility assistance?", nextNodeId: "cna-team-why" },
    { id: "cna-team-why", type: "why-stay", chapter: 4, title: "Why teamwork matters", body: "The appeal is not that difficult moments disappear.", reason: "Some aides value a crew that notices one another, shares physical work, and solves small problems throughout a shift.", nextNodeId: "cna-priority-scope" },
    { id: "cna-priority-scope", type: "scope", chapter: 4, title: "A resident seems different", body: "Later, a usually talkative resident answers only briefly. This is a recognition-and-escalation example, not clinical instruction; rules vary by state.", clinicalSignoff: "pending", choices: [
      c("cna-priority-share", "Share the change promptly with the licensed team", "The observation enters the team's prioritization.", "Aides may be well positioned to notice change because they know everyday patterns.", "cna-ch4-break", ["escalated-change"]),
      c("cna-priority-context", "Check whether a teammate noticed it too, then share", "You add context without attempting to diagnose.", "Context can help, but it does not replace escalation under local policy.", "cna-ch4-break", ["preferred-team-support", "escalated-change"]),
    ] },
    { id: "cna-ch4-break", type: "chapter-break", chapter: 4, title: "Chapter 4 complete", body: "The shift is not over, but the final chapter compresses the afternoon handoff and what may keep people in the work.", nextNodeId: "cna-afternoon" },

    { id: "cna-afternoon", type: "narrative", chapter: 5, title: "Afternoon compression", body: "The resident gets the sweater, documentation catches up, and the next shift begins arriving. One family member asks for an update while you are completing care.", nextNodeId: "cna-family-choice" },
    { id: "cna-family-choice", type: "dilemma", chapter: 5, title: "Warmth and boundaries", body: "The family member asks what caused the earlier redness and whether the care plan will change.", choices: [
      c("cna-family-boundary", "Acknowledge the concern and connect them with the licensed team", "You remain warm without speaking beyond your role.", "Relational skill includes clear boundaries and a useful handoff.", "cna-final-reflection", ["noticed-scope-boundary"]),
      c("cna-family-listen", "Listen, note the question, and offer to find the right person", "The concern is heard and routed onward.", "Being helpful does not require having every answer.", "cna-final-reflection", ["protected-dignity", "asked-for-help"]),
    ] },
    { id: "cna-final-reflection", type: "reflection", chapter: 5, title: "Your fit, in your words", body: "This final reflection stays in memory only.", prompt: "Which combination matters most to you here: closeness, motion, routine, team reliance, emotional texture, or noticing change?", nextNodeId: "cna-final-why" },
    { id: "cna-final-why", type: "why-stay", chapter: 5, title: "Why people may stay", body: "A realistic preview should include both strain and pull.", reason: "For some people, the reward is being concretely useful, knowing residents as individuals, and making ordinary moments safer and more dignified.", nextNodeId: "cna-debrief" },
    { id: "cna-debrief", type: "debrief", chapter: 5, title: "Debrief — carry questions forward", body: "You finished an illustrative path, not an assessment. Use your reactions to form questions for training programs, working aides, and employers.", compressionDisclosure: compression },
  ],
};

type PreviewConfig = {
  id: Edition["id"];
  roleId: Edition["roleId"];
  title: string;
  setting: string;
  shift: string;
  prefix: string;
  opening: string;
  pressure: string;
  task: string;
  featureId: JobFeatureId;
  scopeBody: string;
  stay: string;
};

function previewEdition(config: PreviewConfig): Edition {
  const p = config.prefix;
  return {
    ...common,
    id: config.id,
    roleId: config.roleId,
    title: config.title,
    setting: config.setting,
    shift: config.shift,
    startNodeId: `${p}-arrival`,
    previewEndNodeId: `${p}-break`,
    nodes: [
      { id: `${p}-arrival`, type: "narrative", chapter: 1, title: "The shift opens", body: config.opening, nextNodeId: `${p}-guess` },
      { id: `${p}-guess`, type: "expectation-pre", chapter: 1, title: "Make a guess", body: "Choose your current expectation. It is a guess, never a score.", prompt: "What do you expect will demand the most attention?", options: ["The technical task", "Communication and interruptions", "The physical rhythm"], nextNodeId: `${p}-choice` },
      { id: `${p}-choice`, type: "dilemma", chapter: 1, title: "Competing needs", body: config.pressure, choices: [
        c(`${p}-choice-context`, "Gather a little more context", "You trade a moment of speed for a clearer picture.", "Real work often rewards context while still keeping time visible.", `${p}-reality`, ["wanted-more-context"]),
        c(`${p}-choice-team`, "Coordinate with a teammate", "The next step becomes a shared decision.", "Interdependence is a normal feature of many care settings.", `${p}-reality`, ["asked-for-help", "preferred-team-support"]),
        c(`${p}-choice-act`, "Handle the immediate task first", "The queue moves, while another need waits briefly.", "Any sequence has a tradeoff; this illustration does not grade it.", `${p}-reality`, ["felt-time-pressure"]),
      ] },
      { id: `${p}-reality`, type: "expectation-post", chapter: 1, title: "Guess versus reality", body: "Compare, do not score.", prompt: "The role includes more than its most visible procedure.", reality: config.task, nextNodeId: `${p}-break` },
      { id: `${p}-break`, type: "chapter-break", chapter: 1, title: "Preview boundary", body: "The second chapter adds a scope boundary, fit check, and a reason someone might choose to stay.", nextNodeId: `${p}-warning` },
      { id: `${p}-warning`, type: "warning-gate", chapter: 2, title: "Real-work content ahead", body: "This scene names a difficult but non-graphic part of the job.", warning: "Continue for an illustrative scope-pressure scene. It provides no clinical instruction.", skipSummary: "The scene shows an unexpected change, a local scope boundary, and the need to involve the appropriate teammate.", continueNodeId: `${p}-scope`, skipNodeId: `${p}-fit` },
      { id: `${p}-scope`, type: "scope", chapter: 2, title: "Recognize the boundary", body: `${config.scopeBody} This is not clinical instruction. Scope, supervision, policy, and rules vary by state.`, clinicalSignoff: "pending", choices: [
        c(`${p}-scope-escalate`, "Pause and involve the appropriate teammate", "The observation reaches someone responsible for deciding next steps.", "Knowing when to escalate can be as important as task fluency.", `${p}-fit`, ["escalated-change", "noticed-scope-boundary"]),
        c(`${p}-scope-clarify`, "Ask what the local process requires", "You make the boundary explicit before proceeding.", "Role boundaries are learned in context and may vary.", `${p}-fit`, ["asked-for-help", "noticed-scope-boundary"]),
      ] },
      { id: `${p}-fit`, type: "dealbreaker", chapter: 2, title: "Private fit check", body: "Keep the reaction as a question to investigate. It is not scored or saved.", featureId: config.featureId, prompt: `How does this feature sit with you: ${config.task}`, nextNodeId: `${p}-reflection` },
      { id: `${p}-reflection`, type: "reflection", chapter: 2, title: "Name what you noticed", body: "Your words remain only in memory for this tab.", prompt: "What would you want to observe in person or ask a working professional before deciding?", nextNodeId: `${p}-why` },
      { id: `${p}-why`, type: "why-stay", chapter: 2, title: "Why someone may stay", body: "A difficult feature and a meaningful reason can both be true.", reason: config.stay, nextNodeId: `${p}-debrief` },
      { id: `${p}-debrief`, type: "debrief", chapter: 2, title: "Preview debrief", body: "This path ends with questions, not a verdict. Compare this role with others and validate the picture through real people and settings.", compressionDisclosure: compression },
    ],
  };
}

export const editions: Edition[] = [
  cna,
  previewEdition({
    id: "medical-assistant-primary-care-day", roleId: "medical-assistant",
    title: "A primary-care clinic day", setting: "Primary-care clinic", shift: "Illustrative day shift", prefix: "ma",
    opening: "Rooms turn over while messages, intake, and a delayed appointment converge. The people and events are fictional.",
    pressure: "A patient is ready for intake, the phone message queue grows, and a clinician asks whether the next room is prepared.",
    task: "The reality blends repeatable intake work with documentation, patient questions, room flow, and boundaries that depend on the workplace.",
    featureId: "documentation",
    scopeBody: "A patient asks you to interpret a new symptom while you are collecting routine information.",
    stay: "Some medical assistants value knowing patients over time while keeping a clinic's many small handoffs moving.",
  }),
  previewEdition({
    id: "phlebotomist-hospital-early-morning", roleId: "phlebotomist",
    title: "An early hospital collection round", setting: "Hospital", shift: "Illustrative early-morning shift", prefix: "phleb",
    opening: "Before sunrise, the collection list spans several units. One patient is anxious and another room is temporarily unavailable.",
    pressure: "The route is already changing when a patient asks for extra time and a unit calls about sequence.",
    task: "The reality includes blood and needles, identity checks, patient emotion, route changes, repetition, and precise specimen handling.",
    featureId: "needles-and-blood",
    scopeBody: "A patient reports feeling suddenly different before the planned collection.",
    stay: "Some phlebotomists value brief human connection, practiced precision, and contributing a concrete piece of the diagnostic process.",
  }),
  previewEdition({
    id: "pharmacy-tech-retail-evening", roleId: "pharmacy-tech",
    title: "A retail pharmacy evening", setting: "Retail pharmacy", shift: "Illustrative evening shift", prefix: "rx",
    opening: "The pickup line grows while phones ring and prescriptions move through different stages. All details are fictional.",
    pressure: "A frustrated customer wants an explanation, a queue item needs attention, and the pharmacist is handling another consultation.",
    task: "The reality combines accuracy, repetitive systems, insurance or inventory friction, customer emotion, and clear pharmacist boundaries.",
    featureId: "customer-conflict",
    scopeBody: "A customer asks whether changing how they take a medication would solve a problem.",
    stay: "Some pharmacy technicians value mastering a complex workflow, solving practical access problems, and being part of a pharmacist-led team.",
  }),
  previewEdition({
    id: "lpn-skilled-nursing-evening", roleId: "lpn",
    title: "An evening in skilled nursing", setting: "Skilled nursing community", shift: "Illustrative evening shift", prefix: "lpn",
    opening: "The evening brings scheduled work, family questions, and changes noticed by the care team. The scenario is fictional.",
    pressure: "A scheduled task, a new observation from an aide, and a family request all arrive close together.",
    task: "The reality blends medication-related responsibilities, documentation, delegation, resident familiarity, and rapid reprioritization.",
    featureId: "medication-boundaries",
    scopeBody: "A new observation may require assessment or action beyond what this illustrative moment can specify.",
    stay: "Some LPNs value sustained relationships, practical clinical responsibility, and coordinating a team close to residents' daily lives.",
  }),
  previewEdition({
    id: "rn-med-surg-night", roleId: "rn",
    title: "A medical-surgical night", setting: "Hospital medical-surgical unit", shift: "Illustrative night shift", prefix: "rn",
    opening: "The unit looks quieter from the hallway than it feels: handoff details, alarms, medications, and worried families overlap.",
    pressure: "One patient needs reassessment, another requests help, and a time-sensitive workflow is approaching.",
    task: "The reality combines assessment, medication systems, documentation, delegation, emotional labor, and changing priorities.",
    featureId: "rapid-prioritization",
    scopeBody: "A patient's condition appears different from the handoff, requiring judgment within training, policy, and the clinical team.",
    stay: "Some nurses value the combination of deep responsibility, team problem-solving, patient advocacy, and visible impact during vulnerable moments.",
  }),
];

export const editionsById = Object.fromEntries(
  editions.map((edition) => [edition.id, edition]),
) as Record<Edition["id"], Edition>;

export function getEdition(id: string): Edition | undefined {
  return editions.find((edition) => edition.id === id);
}
