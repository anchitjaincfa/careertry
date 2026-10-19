export type GlossaryTerm = {
  term: string;
  definition: string;
  aliases?: string[];
  caution?: string;
};

export const glossary: GlossaryTerm[] = [
  { term: "Acuity", definition: "A broad description of how complex, unstable, or resource-intensive a patient’s needs are.", caution: "Teams and tools may use the word differently." },
  { term: "Activities of daily living", definition: "Everyday self-care activities such as bathing, dressing, eating, toileting, and moving.", aliases: ["ADLs"] },
  { term: "Ambulatory care", definition: "Care delivered without an overnight hospital stay, including many clinics and same-day services." },
  { term: "Assignment", definition: "The patients, residents, rooms, tasks, or work area a team member is responsible for during a period of work." },
  { term: "Chain of custody", definition: "A documented process that tracks a specimen or item through collection, handling, transfer, and receipt." },
  { term: "Charge nurse", definition: "A nurse coordinating unit activity during a shift; authority and duties differ by workplace." },
  { term: "Clinical sign-off", definition: "Documented approval from an appropriately qualified reviewer that clinical content is suitable for its stated use." },
  { term: "Competency", definition: "Demonstrated ability to perform a skill or responsibility to an expected standard, not simply attendance at training." },
  { term: "Compression disclosure", definition: "A note explaining what a short simulation combines, omits, or simplifies compared with real work." },
  { term: "Delegation", definition: "Authorizing another team member to perform a task while following applicable law, scope, supervision, and workplace policy." },
  { term: "Deterioration", definition: "A meaningful decline in a patient’s condition that may require reassessment or escalation." },
  { term: "Documentation", definition: "The required record of observations, care, actions, communication, or workflow events." },
  { term: "Edition", definition: "A CareerTry scenario tied to a particular role, setting, and shift context." },
  { term: "Escalation", definition: "Bringing a concern to the person or team equipped and authorized to respond." },
  { term: "Externship", definition: "Supervised workplace experience connected to an education program; structure and requirements vary." },
  { term: "Fact region", definition: "The geographic scope to which a factual statement is intended to apply. CareerTry’s prototype uses a Sample Region unless a source says otherwise." },
  { term: "Handoff", definition: "A structured transfer of responsibility and relevant information between people or teams." },
  { term: "Illustrative composite", definition: "A fictionalized scene assembled to represent plausible work tensions without portraying a specific person, institution, or event." },
  { term: "Intake", definition: "The process of gathering and recording information when a person or request enters a service." },
  { term: "Interdisciplinary team", definition: "People from different professional disciplines collaborating around a patient or operational goal." },
  { term: "License", definition: "Government authorization to practice a regulated occupation under defined conditions.", caution: "Licensing rules are jurisdiction-specific." },
  { term: "Long-term care", definition: "Ongoing services supporting people who need help with health or daily living over an extended period." },
  { term: "Medication administration", definition: "Giving a medication to a patient under an authorized order and applicable safety process." },
  { term: "Medication reconciliation", definition: "Comparing medication information to identify and resolve discrepancies during transitions or encounters." },
  { term: "Med-surg", definition: "A common shorthand for medical-surgical nursing or a hospital unit caring for a broad range of adult conditions." },
  { term: "Nurse practice act", definition: "State law and related rules governing nursing practice and licensure.", caution: "Always consult the current regulator in the relevant state." },
  { term: "Order", definition: "An authorized instruction for care, medication, testing, or another service within a clinical workflow." },
  { term: "Patient identifiers", definition: "Information used to confirm the correct person before care, collection, labeling, or documentation." },
  { term: "Personal protective equipment", definition: "Wearable barriers selected to reduce exposure to hazards.", aliases: ["PPE"] },
  { term: "Pharmacist supervision", definition: "The oversight structure under which pharmacy technicians perform permitted duties; details vary by law and setting." },
  { term: "Point of care", definition: "The place and time at which care or testing is delivered directly to a patient." },
  { term: "Post-acute care", definition: "Care after an acute event or hospitalization, often focused on recovery, rehabilitation, or ongoing support." },
  { term: "Primary care", definition: "First-contact, ongoing care that addresses prevention, common health needs, coordination, and referrals." },
  { term: "Prior authorization", definition: "A payer process requiring approval before it will cover certain services or medications." },
  { term: "Protocol", definition: "A defined approach for handling a recurring clinical or operational situation." },
  { term: "Registry", definition: "An official or employer-maintained listing of people who meet stated status requirements." },
  { term: "Resident", definition: "A person living in a long-term-care or residential-care setting; workplaces may use different terms." },
  { term: "Rooming", definition: "Preparing a patient and visit space, gathering required information, and supporting clinic flow under local protocols." },
  { term: "Scope of practice", definition: "The activities a regulated professional is legally and professionally permitted to perform.", caution: "Scope also interacts with competence, supervision, orders, and employer policy." },
  { term: "Shift", definition: "A scheduled period of work, often with a handoff at the beginning or end." },
  { term: "Skilled nursing facility", definition: "A residential setting providing nursing and rehabilitation services for qualifying needs.", aliases: ["SNF"] },
  { term: "Specimen integrity", definition: "The condition and traceability needed for a collected sample to support reliable processing or testing." },
  { term: "Standard precautions", definition: "Baseline infection-prevention practices applied according to anticipated exposure, regardless of known diagnosis." },
  { term: "Supervision", definition: "Oversight of work by a person with the required responsibility and authority; levels and definitions vary." },
  { term: "Triage", definition: "Sorting needs by urgency and directing them to an appropriate response.", caution: "Who may perform clinical triage depends on setting and scope." },
  { term: "Validated content", definition: "Content that has passed the review standard claimed for it. CareerTry prototype editions are labeled illustrative, not validated." },
  { term: "Vital signs", definition: "Measurements used to describe basic body functions; which measures are taken depends on context." },
  { term: "Workflow queue", definition: "An ordered or prioritized list of requests, orders, messages, or tasks awaiting action." },
];

export const glossaryLetters = Array.from(new Set(glossary.map((item) => item.term[0].toUpperCase())));
