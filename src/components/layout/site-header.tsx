import Link from "next/link";
import { routes } from "@/contracts/routes";
import { BrandMark } from "@/components/ui/brand-mark";

const primaryLinks = [
  { href: routes.pathways(), label: "Pathways" },
  { href: routes.compare(), label: "Compare" },
  { href: routes.methodology(), label: "Method" },
  { href: routes.trust(), label: "Trust" },
  { href: routes.pricing(), label: "Pricing" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="site-brand" href={routes.home()} aria-label="CareerTry home">
          <BrandMark /><span>CareerTry</span>
        </Link>
        <nav className="site-nav" aria-label="Primary navigation">
          {primaryLinks.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
        </nav>
        <Link className="header-cta" href={routes.pathways()}>Try a pathway <span aria-hidden="true">→</span></Link>
      </div>
    </header>
  );
}
