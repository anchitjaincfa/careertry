import type { ReactNode } from "react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

type PageShellProps = { children: ReactNode; mainClassName?: string };

export function PageShell({ children, mainClassName = "" }: PageShellProps) {
  return (
    <div className="site-shell">
      <SiteHeader />
      <main id="main" className={mainClassName}>{children}</main>
      <SiteFooter />
    </div>
  );
}
