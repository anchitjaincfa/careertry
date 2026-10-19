import Link from "next/link";
import { routes } from "@/contracts/routes";
import { BrandMark } from "@/components/ui/brand-mark";
import { DEMO_LIMITATION, ILLUSTRATIVE_LABEL } from "@/contracts/copy";

const explore = [
  { href: routes.pathways(), label: "Pathways" },
  { href: routes.compare(), label: "Compare roles" },
  { href: routes.glossary(), label: "Glossary" },
  { href: routes.methodology(), label: "Methodology" },
];

const project = [
  { href: routes.trust(), label: "Trust center" },
  { href: routes.pricing(), label: "Pricing" },
  { href: routes.contribute(), label: "Contribute" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__grid">
        <div className="site-footer__brand">
          <Link className="site-brand" href={routes.home()}><BrandMark /><span>CareerTry</span></Link>
          <p>See the work before you choose the path.</p>
        </div>
        <nav aria-label="Explore">
          <p className="footer-label">Explore</p>
          {explore.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
        </nav>
        <nav aria-label="About the project">
          <p className="footer-label">Project</p>
          {project.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
        </nav>
        <div className="site-footer__note">
          <p className="footer-label">Status</p>
          <p>{ILLUSTRATIVE_LABEL}</p>
          <p>{DEMO_LIMITATION}</p>
        </div>
      </div>
      <div className="site-footer__bottom">
        <span>© {new Date().getFullYear()} CareerTry prototype</span>
        <span>Built for careful career exploration.</span>
      </div>
    </footer>
  );
}
