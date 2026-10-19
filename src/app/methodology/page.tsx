import type { Metadata } from "next";
import { PageShell, Disclosure } from "@/components/domain/domain-ui";

export const metadata: Metadata = { title: "Methodology", description: "How CareerTry labels, reviews, and limits its illustrative career simulations." };

const evidenceLevels = [
  { label: "Illustrative composite", use: "Shows a plausible tension or work pattern without claiming that it is typical.", proof: "Clearly labeled; no real person or institution represented." },
  { label: "Practitioner reviewed", use: "A qualified practitioner has checked the edition against the stated role and setting.", proof: "Reviewer count and review scope recorded; feedback incorporated or dispositioned." },
  { label: "Clinically approved", use: "Clinical content has passed a defined sign-off process for its stated educational purpose.", proof: "Approver role, version, date, and scope retained in the editorial record." },
  { label: "Validated", use: "A claim only used after the content or instrument meets a declared validation standard.", proof: "Method, sample, limitations, and version published with the claim." },
];

export default function MethodologyPage() {
  return (
    <PageShell eyebrow="How we know" title="Confidence should be visible." intro="CareerTry separates a compelling scene from evidence about real work. The prototype starts with transparent illustrative composites and leaves stronger labels locked until their review standard is met.">
      <Disclosure><p>Current public editions are illustrative, have no practitioner reviews recorded, and have clinical sign-off pending. They should not be used as clinical instruction, competency assessment, or individualized career advice.</p></Disclosure>

      <section className="mt-12" aria-labelledby="evidence-ladder">
        <h2 id="evidence-ladder" className="text-2xl font-bold">Evidence ladder</h2>
        <div className="mt-6 grid gap-4">{evidenceLevels.map((level, index) => <article key={level.label} className="grid gap-3 rounded-2xl border border-zinc-200 p-6 dark:border-zinc-800 md:grid-cols-[3rem_1fr_1fr]"><span className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-100 font-bold text-teal-900 dark:bg-teal-950 dark:text-teal-100">{index + 1}</span><div><h3 className="font-bold">{level.label}</h3><p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300">{level.use}</p></div><div><h4 className="text-sm font-bold uppercase tracking-wide text-zinc-500">Evidence required</h4><p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300">{level.proof}</p></div></article>)}</div>
      </section>

      <section className="mt-14 grid gap-6 md:grid-cols-2" aria-labelledby="construction">
        <div><h2 id="construction" className="text-2xl font-bold">How an edition is constructed</h2><ol className="mt-5 space-y-4 text-zinc-600 dark:text-zinc-300"><li><strong className="text-zinc-950 dark:text-white">1. Bound the context.</strong> Name the role, setting, shift, region, and audience.</li><li><strong className="text-zinc-950 dark:text-white">2. Identify tensions.</strong> Focus on tradeoffs such as dignity versus pace, accuracy versus interruption, or initiative versus scope.</li><li><strong className="text-zinc-950 dark:text-white">3. Write a composite.</strong> Avoid real patient details and claims that one scene is universal.</li><li><strong className="text-zinc-950 dark:text-white">4. Add disclosures.</strong> Surface warnings, compression, uncertainty, and skip paths before launch.</li><li><strong className="text-zinc-950 dark:text-white">5. Review and version.</strong> Record who reviewed what, resolve comments, and issue a new version when meaning changes.</li></ol></div>
        <div className="rounded-3xl bg-zinc-100 p-7 dark:bg-zinc-900"><h2 className="text-2xl font-bold">What we do not infer</h2><ul className="mt-5 space-y-3 leading-7 text-zinc-600 dark:text-zinc-300"><li>A learner’s choice is not a measure of clinical competence.</li><li>Discomfort does not mean someone is unsuited to a career.</li><li>A short scenario does not predict retention, performance, or wellbeing.</li><li>A national role description does not establish local scope or eligibility.</li><li>An engaging story does not prove that an event is common.</li></ul></div>
      </section>

      <section className="mt-14" aria-labelledby="facts">
        <h2 id="facts" className="text-2xl font-bold">Facts, regions, and numbers</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <article className="rounded-2xl border border-zinc-200 p-5 dark:border-zinc-800"><h3 className="font-bold">Sourced facts</h3><p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300">A production fact should show its publisher, direct URL, geographic scope, as-of period, and retrieval date.</p></article>
          <article className="rounded-2xl border border-zinc-200 p-5 dark:border-zinc-800"><h3 className="font-bold">Synthetic facts</h3><p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300">A prototype-only value must say “Sample Region (illustrative)” and identify the production source that would replace it.</p></article>
          <article className="rounded-2xl border border-zinc-200 p-5 dark:border-zinc-800"><h3 className="font-bold">Numeric restraint</h3><p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300">We omit wages, growth, training duration, and other changing figures when a dated, scoped source is not attached.</p></article>
        </div>
      </section>

      <section className="mt-14" aria-labelledby="review">
        <h2 id="review" className="text-2xl font-bold">Review questions</h2>
        <ul className="mt-5 grid gap-3 md:grid-cols-2">{["Could a learner mistake this for instruction?", "Is scope presented as conditional on state, setting, supervision, and competence?", "Does the edition show dignity and safety without manufacturing drama?", "Are difficult features visible before launch?", "Does the compression note name what the simulation leaves out?", "Can every status label be supported by an editorial record?"].map((question) => <li key={question} className="rounded-xl border border-zinc-200 p-4 leading-7 dark:border-zinc-800">{question}</li>)}</ul>
      </section>
    </PageShell>
  );
}
