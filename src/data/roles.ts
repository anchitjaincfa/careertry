import type { EditionId, JobFeatureId, RoleId } from "@/contracts/ids";
import type { Role } from "@/contracts/schema";

export type CareerRole = Role & {
  eyebrow: string;
  surprise: string;
  realityCheck: string;
  trainingDetails: string[];
  settings: string[];
  shiftPatterns: string[];
  dailyTexture: string[];
  whyPeopleStay: string[];
  goodFitSignals: string[];
  watchOutFor: string[];
};

export const jobFeatureLabels: Record<JobFeatureId, string> = {
  "bodily-fluids": "Bodily fluids",
  "direct-patient-contact": "Direct patient contact",
  "lifting-and-mobility": "Lifting and mobility",
  "medication-boundaries": "Medication boundaries",
  "needles-and-blood": "Needles and blood",
  "night-weekend-work": "Night and weekend work",
  repetition: "Repetitive tasks",
  "emotional-intensity": "Emotional intensity",
  "customer-conflict": "Customer conflict",
  documentation: "Documentation",
  "rapid-prioritization": "Rapid prioritization",
  "standing-long-periods": "Long periods standing",
};

export const roles: CareerRole[] = [
  {
    id: "cna",
    title: "Certified Nursing Assistant",
    shortTitle: "CNA",
    eyebrow: "Hands-on care · close patient contact",
    summary: "Support patients with everyday care, comfort, mobility, and observations while working under a nurse’s direction.",
    training: "A state-recognized nursing-assistant pathway and competency process are commonly required; exact rules vary by state and setting.",
    trainingDetails: ["Compare state-approved programs, clinical practice expectations, and competency requirements.", "Ask whether an employer supports initial training, onboarding, or continuing education.", "Confirm registry, background-check, health-screening, and renewal rules locally."],
    surprise: "The work is not only a list of tasks. Preserving dignity while moving quickly can be the hardest part of an ordinary shift.",
    realityCheck: "This role can involve intimate personal care, bodily fluids, grief, and physical assistance. Staffing and equipment change the experience.",
    settings: ["Long-term care", "Hospitals", "Home care", "Rehabilitation settings"],
    shiftPatterns: ["Day, evening, or overnight teams", "Weekends and holidays may be part of coverage", "Pace changes with call lights, admissions, and care needs"],
    dailyTexture: ["Help with hygiene, meals, repositioning, or mobility", "Notice and report changes", "Document completed care", "Coordinate with nurses and other aides"],
    whyPeopleStay: ["Meaningful one-to-one moments", "A practical entry point into patient care", "Visible teamwork and immediate usefulness"],
    goodFitSignals: ["You can protect privacy during personal care", "You are comfortable asking for lifting help", "You notice small changes and report them"],
    watchOutFor: ["Physical strain", "Emotional load", "Time pressure without control over priorities"],
    jobFeatures: ["bodily-fluids", "direct-patient-contact", "lifting-and-mobility", "emotional-intensity", "documentation", "standing-long-periods"],
    adjacentRoleIds: ["lpn", "rn", "medical-assistant"],
    requirements: [
      { label: "Education and training", detail: "State-approved preparation and a competency pathway may be required. Verify with the state regulator.", variesByState: true },
      { label: "Registry or certification", detail: "Titles and registry requirements differ across jurisdictions and care settings.", variesByState: true },
      { label: "Employer onboarding", detail: "Expect setting-specific training for safety, documentation, equipment, and escalation.", variesByState: false },
    ],
  },
  {
    id: "medical-assistant",
    title: "Medical Assistant",
    shortTitle: "Medical assistant",
    eyebrow: "Clinic flow · clinical and administrative",
    summary: "Help outpatient visits run smoothly through patient preparation, records, coordination, and permitted clinical tasks.",
    training: "Employers and states differ on education, credentials, and which tasks may be delegated.",
    trainingDetails: ["Compare accredited or employer-recognized programs", "Check externship and hands-on practice arrangements", "Verify local rules for injections, specimen collection, and medication-related tasks"],
    surprise: "A calm rooming conversation and an accurate chart can matter as much to flow as a hands-on procedure.",
    realityCheck: "The role often switches rapidly between people, screens, phone calls, supplies, and sensitive conversations.",
    settings: ["Primary care", "Specialty clinics", "Urgent care", "Community health"],
    shiftPatterns: ["Often follows clinic hours", "Some settings include evenings or weekends", "Delays and late visits can reshape the day"],
    dailyTexture: ["Prepare rooms and patients", "Collect information within protocol", "Manage messages and follow-up tasks", "Reset supplies and document work"],
    whyPeopleStay: ["Variety within a structured clinic", "Ongoing patient relationships", "A blend of practical and organizational work"],
    goodFitSignals: ["You can shift tasks without losing details", "You communicate clearly across a care team", "You respect boundaries on delegated tasks"],
    watchOutFor: ["Competing messages and rooming demands", "Customer conflict", "Role boundaries that differ by employer"],
    jobFeatures: ["direct-patient-contact", "medication-boundaries", "needles-and-blood", "customer-conflict", "documentation", "rapid-prioritization"],
    adjacentRoleIds: ["phlebotomist", "lpn", "cna"],
    requirements: [
      { label: "Education", detail: "Employers may prefer or require completion of a medical-assisting program.", variesByState: false },
      { label: "Credential", detail: "Credential preferences and legal requirements are not uniform; check target employers and state rules.", variesByState: true },
      { label: "Delegated tasks", detail: "Permitted clinical tasks depend on law, supervision, training, and workplace policy.", variesByState: true },
    ],
  },
  {
    id: "phlebotomist",
    title: "Phlebotomist",
    shortTitle: "Phlebotomist",
    eyebrow: "Specimen collection · brief patient encounters",
    summary: "Collect and label blood specimens while protecting patient identity, comfort, and specimen integrity.",
    training: "Training and certification expectations vary by state and employer; supervised practice is central to readiness.",
    trainingDetails: ["Look for repeated supervised practice across patient scenarios", "Learn identity, labeling, transport, and exposure procedures", "Verify state credential and employer requirements before enrolling"],
    surprise: "The needle is only one part of the job. Identity checks, labeling, order accuracy, and calming anxious people are just as central.",
    realityCheck: "Some draws are difficult or unsuccessful. You must know when to stop, seek help, and protect the specimen chain.",
    settings: ["Hospitals", "Outpatient laboratories", "Blood collection sites", "Clinics"],
    shiftPatterns: ["Early-morning rounds are common in the sample scenario", "Hospital coverage can include weekends or holidays", "Work often comes in waves"],
    dailyTexture: ["Verify patient and order", "Prepare equipment and explain the draw", "Collect, label, and route specimens", "Respond to fainting risk or collection difficulty"],
    whyPeopleStay: ["Focused technical craft", "Many brief human interactions", "Clear contribution to the diagnostic process"],
    goodFitSignals: ["You follow identity steps even under pressure", "You can reassure without making promises", "You accept stopping and escalating a difficult draw"],
    watchOutFor: ["Blood and sharps exposure", "Repetition while maintaining accuracy", "Standing and moving between locations"],
    jobFeatures: ["needles-and-blood", "direct-patient-contact", "repetition", "emotional-intensity", "documentation", "standing-long-periods"],
    adjacentRoleIds: ["medical-assistant", "cna", "lpn"],
    requirements: [
      { label: "Training", detail: "Employers commonly look for formal preparation or documented supervised practice.", variesByState: false },
      { label: "Certification or license", detail: "Some states regulate phlebotomy directly; employers may also set credential preferences.", variesByState: true },
      { label: "Safety readiness", detail: "Workplaces train collection, exposure response, labeling, and transport procedures.", variesByState: false },
    ],
  },
  {
    id: "pharmacy-tech",
    title: "Pharmacy Technician",
    shortTitle: "Pharmacy tech",
    eyebrow: "Medication workflow · precision and service",
    summary: "Support medication preparation and distribution while working under pharmacist supervision and following strict process controls.",
    training: "Registration, education, examination, and permitted duties vary by state and workplace.",
    trainingDetails: ["Check the state board’s technician categories and application rules", "Compare employer training with formal education options", "Ask how accuracy checks, privacy, controlled substances, and escalation are taught"],
    surprise: "Much of the work is exception handling: a coverage issue, missing information, inventory problem, or worried customer.",
    realityCheck: "Technicians work near medications but do not replace the pharmacist’s judgment. Scope and final-check boundaries matter.",
    settings: ["Community pharmacy", "Hospital pharmacy", "Mail-order operations", "Specialty pharmacy"],
    shiftPatterns: ["Retail coverage can include evenings and weekends", "Hospital operations may run beyond business hours", "Queue pressure and interruptions shape the pace"],
    dailyTexture: ["Receive and enter requests", "Prepare items within workflow controls", "Manage inventory and rejected claims", "Route clinical questions to the pharmacist"],
    whyPeopleStay: ["Detail-rich operational work", "Learning medication systems", "Helping resolve practical access problems"],
    goodFitSignals: ["You prefer repeatable safety checks", "You can stay courteous during conflict", "You escalate rather than guess"],
    watchOutFor: ["High interruption load", "Customer frustration", "Repetitive standing and data entry"],
    jobFeatures: ["medication-boundaries", "customer-conflict", "documentation", "rapid-prioritization", "repetition", "standing-long-periods"],
    adjacentRoleIds: ["medical-assistant", "lpn", "rn"],
    requirements: [
      { label: "Registration or license", detail: "State boards define technician registration, licensing, and categories.", variesByState: true },
      { label: "Education or examination", detail: "Required preparation and national certification expectations vary.", variesByState: true },
      { label: "Supervision", detail: "Technician duties occur within pharmacist supervision and workplace controls.", variesByState: true },
    ],
  },
  {
    id: "lpn",
    title: "Licensed Practical Nurse",
    shortTitle: "LPN",
    eyebrow: "Licensed nursing · practical bedside care",
    summary: "Provide nursing care within a defined scope, monitor patients, document findings, and collaborate with registered nurses and other clinicians.",
    training: "Completion of an approved practical-nursing program, examination, and state licensure are typical parts of entry.",
    trainingDetails: ["Confirm program approval with the state board of nursing", "Review clinical placement and licensure-exam preparation", "Understand how scope changes by state, setting, patient condition, and supervision"],
    surprise: "Knowing the boundary of your scope is active work. The right response may be to pause, clarify an order, or escalate a change.",
    realityCheck: "The work can combine medication passes, personal care, documentation, family questions, and sudden changes in condition.",
    settings: ["Skilled nursing", "Long-term care", "Clinics", "Home health"],
    shiftPatterns: ["Day, evening, overnight, weekend, or holiday coverage may apply", "Medication and treatment schedules create fixed peaks", "Unplanned changes interrupt planned rounds"],
    dailyTexture: ["Assess within scope and gather observations", "Provide treatments and medications as permitted", "Document and communicate changes", "Coordinate with aides, nurses, and prescribers"],
    whyPeopleStay: ["Sustained patient relationships", "Licensed responsibility with practical care", "Team leadership opportunities in some settings"],
    goodFitSignals: ["You can reprioritize without hiding uncertainty", "You take documentation seriously", "You are comfortable supervising and receiving feedback"],
    watchOutFor: ["Medication pressure", "Emotional intensity", "Differences in scope across jobs"],
    jobFeatures: ["direct-patient-contact", "medication-boundaries", "bodily-fluids", "night-weekend-work", "documentation", "rapid-prioritization"],
    adjacentRoleIds: ["cna", "rn", "medical-assistant"],
    requirements: [
      { label: "Approved education", detail: "Graduate from a practical-nursing program recognized by the relevant board.", variesByState: true },
      { label: "Licensure", detail: "Examination, application, background, and renewal requirements are state-specific.", variesByState: true },
      { label: "Scope of practice", detail: "Permitted functions depend on nurse-practice law, setting, policy, supervision, and patient needs.", variesByState: true },
    ],
  },
  {
    id: "rn",
    title: "Registered Nurse",
    shortTitle: "RN",
    eyebrow: "Assessment · coordination · clinical judgment",
    summary: "Assess patients, plan and coordinate nursing care, carry out interventions, and respond as conditions and priorities change.",
    training: "Entry requires an approved nursing education pathway, licensure examination, and state licensure; employers may set additional role-specific expectations.",
    trainingDetails: ["Compare approved education pathways and clinical learning environments", "Plan for licensure and state application requirements", "Expect substantial unit-specific orientation after entry"],
    surprise: "A large share of the job is deciding what needs attention first, then making the situation legible to everyone else.",
    realityCheck: "Responsibility persists through interruptions: medications, alarms, documentation, handoffs, patient needs, and family communication compete at once.",
    settings: ["Hospitals", "Ambulatory care", "Public and community health", "Home and post-acute care"],
    shiftPatterns: ["Many hospital teams cover nights, weekends, and holidays", "Handoffs shape the beginning and end of shifts", "A stable plan can change quickly"],
    dailyTexture: ["Assess and reprioritize", "Administer and evaluate care", "Coordinate across disciplines", "Teach, document, and hand off"],
    whyPeopleStay: ["Deep clinical learning", "Advocacy and problem solving", "Many settings and directions for growth"],
    goodFitSignals: ["You can act while continuing to reassess", "You communicate concerns directly", "You recover after emotionally intense moments"],
    watchOutFor: ["High accountability", "Night and weekend schedules", "Cognitive and emotional overload"],
    jobFeatures: ["direct-patient-contact", "medication-boundaries", "night-weekend-work", "emotional-intensity", "documentation", "rapid-prioritization"],
    adjacentRoleIds: ["lpn", "cna", "medical-assistant"],
    requirements: [
      { label: "Approved education", detail: "Graduate from a nursing program accepted by the state board.", variesByState: true },
      { label: "Licensure", detail: "Examination, application, background, and renewal requirements are state-specific.", variesByState: true },
      { label: "Role readiness", detail: "Employers add specialty orientation, competency checks, and continuing requirements.", variesByState: false },
    ],
  },
];

export function getRole(id: string) {
  return roles.find((role) => role.id === id);
}

export function roleHref(id: RoleId) {
  return `/roles/${id}`;
}

export type EditionRecord = {
  id: EditionId;
  roleId: RoleId;
  title: string;
  setting: string;
  shift: string;
  version: string;
  validationStatus: "illustrative";
  practitionerReviewCount: 0 | 1 | 2;
  clinicalSignoff: "pending";
  warnings: string[];
  compressionDisclosure: string;
  preview: string[];
};

export const editions: EditionRecord[] = [
  {
    id: "cna-long-term-care-day", roleId: "cna", title: "A day in long-term care",
    setting: "Sample long-term-care community", shift: "Illustrative day shift", version: "0.1.0",
    validationStatus: "illustrative", practitionerReviewCount: 0, clinicalSignoff: "pending",
    warnings: ["Includes personal care, bodily fluids, mobility assistance, and time pressure.", "Stop if this content is not right for you today."],
    compressionDisclosure: "This short scenario compresses a variable shift into selected moments. Staffing, assignments, equipment, resident needs, and state rules differ.",
    preview: ["Receive an assignment and notice missing context", "Protect dignity during rushed personal care", "Report a change rather than diagnosing it", "Debrief what felt meaningful and difficult"],
  },
  {
    id: "medical-assistant-primary-care-day", roleId: "medical-assistant", title: "A primary-care clinic day",
    setting: "Sample primary-care clinic", shift: "Illustrative weekday", version: "0.1.0",
    validationStatus: "illustrative", practitionerReviewCount: 0, clinicalSignoff: "pending",
    warnings: ["Includes an anxious patient, a delayed schedule, and task-boundary decisions."],
    compressionDisclosure: "This edition combines rooming, inbox, supply, and communication moments that may occur in a clinic. Team structure and delegated duties vary.",
    preview: ["Prepare for the first visit", "Balance rooming with an urgent message", "Recognize a delegated-task boundary", "Close loops before the end of day"],
  },
  {
    id: "phlebotomist-hospital-early-morning", roleId: "phlebotomist", title: "Early-morning hospital rounds",
    setting: "Sample hospital collection route", shift: "Illustrative early morning", version: "0.1.0",
    validationStatus: "illustrative", practitionerReviewCount: 0, clinicalSignoff: "pending",
    warnings: ["Includes needles, blood, a difficult draw, and a fainting-risk conversation."],
    compressionDisclosure: "This edition compresses route planning and selected collections. Patient acuity, orders, staffing, and collection policy differ by facility.",
    preview: ["Check the route and supplies", "Use identity safeguards", "Pause during a difficult collection", "Route a labeled specimen"],
  },
  {
    id: "pharmacy-tech-retail-evening", roleId: "pharmacy-tech", title: "A retail pharmacy evening",
    setting: "Sample community pharmacy", shift: "Illustrative evening", version: "0.1.0",
    validationStatus: "illustrative", practitionerReviewCount: 0, clinicalSignoff: "pending",
    warnings: ["Includes customer frustration, medication-access barriers, interruptions, and scope boundaries."],
    compressionDisclosure: "This scenario selects a few workflow exceptions from a variable pharmacy shift. Law, software, staffing, and pharmacist supervision differ.",
    preview: ["Enter a request into the queue", "Handle a coverage rejection", "Route a clinical question", "Recheck work during interruptions"],
  },
  {
    id: "lpn-skilled-nursing-evening", roleId: "lpn", title: "An evening in skilled nursing",
    setting: "Sample skilled-nursing unit", shift: "Illustrative evening", version: "0.1.0",
    validationStatus: "illustrative", practitionerReviewCount: 0, clinicalSignoff: "pending",
    warnings: ["Includes medication workflow, a resident change, family concern, and competing care needs."],
    compressionDisclosure: "This edition compresses an evening assignment into decision points. Scope, staffing, supervision, and resident complexity vary.",
    preview: ["Review the handoff", "Prioritize a scheduled medication round", "Escalate a change in condition", "Document and hand off unresolved work"],
  },
  {
    id: "rn-med-surg-night", roleId: "rn", title: "A medical-surgical night",
    setting: "Sample hospital unit", shift: "Illustrative night shift", version: "0.1.0",
    validationStatus: "illustrative", practitionerReviewCount: 0, clinicalSignoff: "pending",
    warnings: ["Includes clinical deterioration, alarms, medication responsibility, distress, and night work."],
    compressionDisclosure: "This short edition cannot represent a full nursing shift or clinical reasoning. Patient mix, ratios, protocols, resources, and scope vary.",
    preview: ["Take a compressed handoff", "Reprioritize after a patient change", "Coordinate help while maintaining coverage", "Reflect before morning handoff"],
  },
];

export function getEdition(id: string) {
  return editions.find((edition) => edition.id === id);
}

export function editionsForRole(roleId: RoleId) {
  return editions.filter((edition) => edition.roleId === roleId);
}
