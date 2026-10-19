import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button-link";
import { PageShell } from "@/components/ui/page-shell";
import { routes } from "@/contracts/routes";

export const metadata: Metadata = {
  title: "Contribute",
  description: "Learn how bounded practitioner, educator, learner, and accessibility review could shape CareerTry.",
};

const perspectives = [
  { index: "01", title: "Practitioners", body: "Review whether a scene feels plausible, what it leaves out, and where scope or setting changes the answer." },
  { index: "02", title: "Educators", body: "Test whether prompts support discussion without becoming instruction, assessment, or a shortcut around local guidance." },
  { index: "03", title: "Learners", body: "Describe what was clear, what felt loaded, and what questions the experience should help you ask next." },
  { index: "04", title: "Access reviewers", body: "Identify barriers in language, interaction, sensory presentation, and facilitated or printed use." },
];

const reviewPath = [
  { step: "Frame", detail: "We share the edition, intended setting, open questions, and current validation status." },
  { step: "Review", detail: "Contributors respond to a bounded review brief; they are not asked to endorse the whole product." },
  { step: "Reconcile", detail: "Conflicts and regional differences are recorded instead of averaged into false certainty." },
  { step: "Credit", detail: "Publication and attribution preferences are agreed before any contribution is represented publicly." },
];

export default function ContributePage() {
  return (
    <PageShell>
      <section className="page-hero page-hero--contribute">
        <p className="eyebrow">Contribute</p><h1>Better career reality<br />takes more than one voice.</h1>
        <p>CareerTry is not accepting submissions through this prototype. This page describes how a careful contribution process could work.</p>
      </section>
      <section className="section contributor-grid">
        {perspectives.map((item) => <article key={item.index}><span>{item.index}</span><h2>{item.title}</h2><p>{item.body}</p></article>)}
      </section>
      <section className="section review-process">
        <div className="review-process__intro">
          <p className="eyebrow">A bounded review</p><h2>Specific questions. Visible status. No implied endorsement.</h2>
          <p>Contribution is most useful when the ask is precise and the treatment of disagreement is defined before review begins.</p>
        </div>
        <ol>{reviewPath.map((item, index) => <li key={item.step}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{item.step}</h3><p>{item.detail}</p></div></li>)}</ol>
      </section>
      <section className="section contribution-boundaries">
        <div><p className="eyebrow">Contribution boundaries</p><h2>What responsible participation should include.</h2></div>
        <div>
          <p>Clear consent for how feedback may be used.</p><p>A way to correct, narrow, or withdraw attributed material.</p>
          <p>No patient, learner, or employer-identifying information.</p><p>No request for clinical advice or confidential workplace material.</p>
          <p>Compensation terms stated before a commissioned review begins.</p>
        </div>
      </section>
      <section className="inline-cta inline-cta--quiet">
        <div><p className="eyebrow">Current status</p><h2>Contribution channels are not yet open.</h2><p>Review the prototype posture and content-governance notes in the trust center.</p></div>
        <ButtonLink href={routes.trust()} variant="secondary">Visit trust center</ButtonLink>
      </section>
    </PageShell>
  );
}
