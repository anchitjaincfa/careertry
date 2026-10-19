import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button-link";
import { PageShell } from "@/components/ui/page-shell";
import { SectionHeading } from "@/components/ui/section-heading";
import { CLINICAL_PENDING, DEMO_LIMITATION, SYNTHETIC_LABEL } from "@/contracts/copy";
import { routes } from "@/contracts/routes";

export const metadata: Metadata = {
  title: "Trust center",
  description: "See the prototype status, content boundaries, and governance posture behind CareerTry.",
};

const commitments = [
  { number: "01", title: "Show the status", body: "Every demo edition exposes whether its content is illustrative or validated, along with version and review state where available." },
  { number: "02", title: "Separate fact from synthesis", body: "Sourced facts and synthetic examples are labeled differently. Composite scenes should never look like practitioner testimony." },
  { number: "03", title: "Keep the boundary visible", body: "CareerTry is for exploration and discussion. It does not provide clinical instruction, licensure guidance, or individual career advice." },
  { number: "04", title: "Design for revision", body: "Roles, settings, and requirements change. Editions use explicit lifecycle states so outdated material can be superseded or withdrawn." },
];

export default function TrustPage() {
  return (
    <PageShell>
      <section className="page-hero page-hero--trust">
        <p className="eyebrow">Trust center</p><h1>Clarity is part<br />of the product.</h1>
        <p>How this prototype distinguishes demonstrations, sources, review status, and responsible limits.</p>
      </section>
      <section className="status-ledger" aria-label="Current prototype status">
        <div><span>Product stage</span><strong>Illustrative prototype</strong></div>
        <div><span>Practice validation</span><strong>Not yet validated</strong></div>
        <div><span>Clinical review</span><strong>Pending</strong></div>
        <div><span>Learner progress</span><strong>Local browser storage only</strong></div>
      </section>
      <section className="section trust-intro">
        <SectionHeading eyebrow="Our operating posture" title="Make uncertainty legible.">
          <p>Trust does not come from polishing away caveats. It comes from making provenance, limitations, and review state easy to find and hard to misread.</p>
        </SectionHeading>
        <div className="trust-statement"><p>{DEMO_LIMITATION}</p><p>{CLINICAL_PENDING}</p><p>{SYNTHETIC_LABEL}</p></div>
      </section>
      <section className="section commitment-grid">
        {commitments.map((item) => <article key={item.number}><span>{item.number}</span><h2>{item.title}</h2><p>{item.body}</p></article>)}
      </section>
      <section className="section governance">
        <div><p className="eyebrow">Content governance</p><h2>What a production review should cover.</h2></div>
        <div className="governance-list">
          <div><span>Role reality</span><p>Tasks, setting, pace, emotional texture, and what is commonly compressed.</p></div>
          <div><span>Scope boundaries</span><p>Escalation moments, medication boundaries, and state-specific variation.</p></div>
          <div><span>Representation</span><p>Avoiding stereotypes, sensational scenes, and a single account presented as universal.</p></div>
          <div><span>Source hygiene</span><p>Publisher, retrieval date, geography, and the point in time each fact describes.</p></div>
        </div>
      </section>
      <section className="inline-cta"><div><p className="eyebrow">Help improve the model</p><h2>Practitioner perspective belongs in the process.</h2></div><ButtonLink href={routes.contribute()}>See contribution paths</ButtonLink></section>
    </PageShell>
  );
}
