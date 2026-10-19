import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button-link";
import { PageShell } from "@/components/ui/page-shell";
import { routes } from "@/contracts/routes";

export const metadata: Metadata = {
  title: "Access planning",
  description: "Review illustrative access models for individual previews, guided pilots, and future programs.",
};

const options = [
  { name: "Open preview", price: "$0", cadence: "during prototype access", description: "For an individual exploring the illustrative public experience.", items: ["Six role overviews", "Selected shift previews", "Method and trust notes"], cta: "Explore pathways", href: routes.pathways(), featured: false },
  { name: "Guided pilot", price: "Scoped", cadence: "with the participating program", description: "For a learning community evaluating a facilitated use case.", items: ["Possible curated pathway set", "Possible facilitation planning", "Possible pilot feedback structure"], cta: "Review prototype method", href: routes.methodology(), featured: true },
  { name: "Program access", price: "Planned", cadence: "pricing is not yet final", description: "For organizations considering an ongoing exploration program.", items: ["Concept: multi-pathway access", "Concept: educator workflows", "Concept: safeguarded aggregate views"], cta: "Review trust model", href: routes.trust(), featured: false },
];

const faqs = [
  { q: "Can I buy CareerTry today?", a: "No. This is an illustrative product prototype, not a live commercial offer. The options above describe possible access models for planning conversations." },
  { q: "Does the open preview require payment information?", a: "No. The current illustrative preview does not include checkout or payment collection." },
  { q: "What would shape pilot scope?", a: "Pathways, cohort context, facilitation needs, accessibility requirements, review expectations, and the intended learning setting." },
  { q: "Are outcomes guaranteed?", a: "No. CareerTry does not claim to predict fit, placement, persistence, or career outcomes." },
];

export default function PricingPage() {
  return (
    <PageShell>
      <section className="page-hero page-hero--pricing">
        <p className="eyebrow">Access planning</p><h1>Start open.<br />Scale carefully.</h1>
        <p>A transparent sketch of how CareerTry access could grow from individual exploration to facilitated programs. No option is currently a binding offer.</p>
      </section>
      <div className="pricing-notice"><span>Prototype note</span><p>Pricing and program terms are not final. No checkout or purchase flow is active.</p></div>
      <section className="pricing-grid">
        {options.map((option) => (
          <article className={option.featured ? "price-card price-card--featured" : "price-card"} key={option.name}>
            {option.featured ? <span className="price-card__flag">Pilot concept</span> : null}
            <h2 className="eyebrow">{option.name}</h2><div className="price-card__price">{option.price}</div>
            <p className="price-card__cadence">{option.cadence}</p><p className="price-card__description">{option.description}</p>
            <ul>{option.items.map((item) => <li key={item}><span aria-hidden="true">◇</span>{item}</li>)}</ul>
            <ButtonLink href={option.href} variant={option.featured ? "primary" : "secondary"}>{option.cta}</ButtonLink>
          </article>
        ))}
      </section>
      <section className="section pricing-principles">
        <div><p className="eyebrow">Pricing principles</p><h2>Access should follow value and responsibility.</h2></div>
        <div className="principle-list">
          <p><span>01</span>Keep an individual exploration path available without payment.</p>
          <p><span>02</span>Price facilitation and program support separately from core content.</p>
          <p><span>03</span>Avoid charging for unsupported predictions or opaque fit scores.</p>
          <p><span>04</span>Make pilot scope, review status, and limitations explicit.</p>
        </div>
      </section>
      <section className="section faq-section">
        <div><p className="eyebrow">Common questions</p><h2>What this page does—and does not—promise.</h2></div>
        <div className="faq-list">{faqs.map((item) => <article key={item.q}><h3>{item.q}</h3><p>{item.a}</p></article>)}</div>
      </section>
    </PageShell>
  );
}
