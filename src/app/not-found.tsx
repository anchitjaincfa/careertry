import { ButtonLink } from "@/components/ui/button-link";
import { PageShell } from "@/components/ui/page-shell";
import { routes } from "@/contracts/routes";

export default function NotFound() {
  return (
    <PageShell mainClassName="utility-page">
      <section className="utility-card">
        <p className="utility-code">404 / OFF PATH</p><h1>This route is not on the map.</h1>
        <p>The page may have moved, or the pathway may still be in development.</p>
        <div className="utility-actions"><ButtonLink href={routes.pathways()}>Explore pathways</ButtonLink><ButtonLink href={routes.home()} variant="secondary">Return home</ButtonLink></div>
      </section>
    </PageShell>
  );
}
