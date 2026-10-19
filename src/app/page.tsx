import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button-link";
import { PageShell } from "@/components/ui/page-shell";
import { SectionHeading } from "@/components/ui/section-heading";
import { DEMO_CODES } from "@/contracts/codes";
import { routes } from "@/contracts/routes";

export const metadata: Metadata = {
  title: "Explore healthcare career realities",
  description: "Try short, illustrative previews of illustrative everyday healthcare work before choosing a training path.",
};

const roles = [
  { id: "cna" as const, number: "01", title: "Nursing assistant", setting: "Long-term care · Day", signal: "Mobility, dignity, teamwork", tone: "sage" },
  { id: "medical-assistant" as const, number: "02", title: "Medical assistant", setting: "Primary care · Day", signal: "Flow, documentation, people", tone: "blue" },
  { id: "phlebotomist" as const, number: "03", title: "Phlebotomist", setting: "Hospital · Early morning", signal: "Needles, precision, repetition", tone: "rose" },
  { id: "pharmacy-tech" as const, number: "04", title: "Pharmacy technician", setting: "Retail · Evening", signal: "Accuracy, pace, conflict", tone: "amber" },
  { id: "lpn" as const, number: "05", title: "Licensed practical nurse", setting: "Skilled nursing · Evening", signal: "Boundaries, medication, change", tone: "violet" },
  { id: "rn" as const, number: "06", title: "Registered nurse", setting: "Med-surg · Night", signal: "Prioritization, intensity, care", tone: "teal" },
];

const fitSignals = [
  { index: "A", title: "What fills the shift?", body: "See the pace, interruptions, routine tasks, and human moments that job descriptions compress." },
  { index: "B", title: "Where are the boundaries?", body: "Notice when the responsible next move is to pause, document, or ask someone with a different scope." },
  { index: "C", title: "What stays with you?", body: "Reflect on the parts that felt meaningful, draining, tolerable, or worth exploring in person." },
];

export default function Home() {
  return (
    <PageShell>
      <section className="hero">
        <div className="hero__copy">
          <p className="eyebrow">Career reality, before enrollment</p>
          <h1>Try the shift.<br /><em>Then choose the path.</em></h1>
          <p className="hero__lede">
            CareerTry turns the everyday reality of allied-health work into short,
            decision-based previews for learners and the people guiding them.
          </p>
          <div className="hero__actions">
            <ButtonLink href={routes.pathways()}>Explore the pathways</ButtonLink>
            <ButtonLink href={routes.edition("cna-long-term-care-day")} variant="secondary">Preview a shift</ButtonLink>
          </div>
          <div className="demo-code">
            <span className="demo-code__label">Demo access code</span>
            <code>{DEMO_CODES[0]}</code>
            <span className="demo-code__hint">For the illustrative guided flow</span>
          </div>
        </div>

        <figure className="hero__specimen" aria-labelledby="specimen-title">
          <div className="specimen__topline"><span>SHIFT / 07:12</span><span>CHAPTER 02 OF 05</span></div>
          <div className="specimen__scene">
            <span className="scene-number">02</span>
            <p className="scene-kicker">A change you cannot ignore</p>
            <p className="specimen-title" id="specimen-title">The routine has shifted.</p>
            <p>A resident who was talkative at breakfast is now unusually quiet. You are already behind. What do you do next?</p>
          </div>
          <div className="specimen__choices">
            <div><span>A</span><p>Finish the current task, then check again.</p></div>
            <div className="is-selected"><span>B</span><p>Pause and share the change with the nurse.</p></div>
            <div><span>C</span><p>Ask a coworker whether this is typical.</p></div>
          </div>
          <figcaption className="specimen__footer"><span>Illustrative composite</span><span>Not clinical instruction</span></figcaption>
        </figure>
      </section>

      <section className="signal-strip" aria-label="What CareerTry explores">
        <p>One role. One shift. More honest questions.</p>
        <div><span>01</span> Pace</div><div><span>02</span> Boundaries</div>
        <div><span>03</span> Human contact</div><div><span>04</span> Reflection</div>
      </section>

      <section className="section section--intro">
        <SectionHeading eyebrow="Beyond the job title" title="A decision tool, not a recruiting pitch.">
          <p>A title can sound right while the work feels wrong—or the reverse. CareerTry centers the situations, tradeoffs, and textures that are harder to learn from a program page.</p>
        </SectionHeading>
        <div className="fit-signals">
          {fitSignals.map((item) => (
            <article key={item.index}><span className="fit-signals__index">{item.index}</span><h3>{item.title}</h3><p>{item.body}</p></article>
          ))}
        </div>
      </section>

      <section className="section section--roles">
        <div className="roles-heading">
          <SectionHeading eyebrow="Six starting points" title="Explore the work from the inside.">
            <p>Each pathway pairs a role overview with one compressed, illustrative shift.</p>
          </SectionHeading>
          <ButtonLink href={routes.pathways()} variant="quiet">View all pathways</ButtonLink>
        </div>
        <div className="role-grid">
          {roles.map((role) => (
            <Link className={`role-card role-card--${role.tone}`} href={routes.role(role.id)} key={role.id}>
              <div className="role-card__top"><span>{role.number}</span><span aria-hidden="true">↗</span></div>
              <div><p>{role.setting}</p><h3>{role.title}</h3></div>
              <p className="role-card__signal">{role.signal}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="section section--method">
        <div className="method-sticky">
          <p className="eyebrow">The experience</p>
          <h2>Short enough to try.<br />Structured enough to discuss.</h2>
          <p>Each preview is designed as a starting point for better questions—not a score, prediction, or substitute for real-world observation.</p>
          <ButtonLink href={routes.methodology()} variant="secondary">Read the method</ButtonLink>
        </div>
        <ol className="method-steps">
          <li><span>01 / Enter</span><h3>Meet a specific setting and shift.</h3><p>Context comes before choices: who is present, what matters, and what is already in motion.</p></li>
          <li><span>02 / Notice</span><h3>Respond to ordinary pressure.</h3><p>Choose between plausible next moves and see the practical consequence each one creates.</p></li>
          <li><span>03 / Reflect</span><h3>Name your signals, not a verdict.</h3><p>Leave with observations to compare, discuss, and investigate through local programs and practitioners.</p></li>
        </ol>
      </section>

      <section className="section section--buyer">
        <div className="buyer-panel">
          <div><p className="eyebrow">For learning communities</p><h2>Make career exploration a conversation, not a brochure handoff.</h2></div>
          <div className="buyer-panel__body">
            <p>CareerTry is being shaped for counselors, educators, workforce teams, and training partners who want a more grounded way to open discussions about allied-health work.</p>
            <ul><li><span>01</span>Facilitated or independent exploration</li><li><span>02</span>Shared vocabulary for fit and friction</li><li><span>03</span>Visible prototype status and scope limits</li></ul>
            <div className="buyer-panel__actions">
              <ButtonLink href={routes.pricing()}>See access options</ButtonLink>
              <ButtonLink href={routes.trust()} variant="secondary">Review trust notes</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="closing-cta">
        <p className="eyebrow">Start with the work</p>
        <h2>A career choice deserves<br /><em>more than a title.</em></h2>
        <div><ButtonLink href={routes.pathways()}>Explore pathways</ButtonLink></div>
      </section>
    </PageShell>
  );
}
