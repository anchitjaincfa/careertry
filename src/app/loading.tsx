import { PageShell } from "@/components/ui/page-shell";

export default function Loading() {
  return (
    <PageShell mainClassName="utility-page">
      <div className="loading-card" role="status" aria-live="polite">
        <span className="loading-mark" aria-hidden="true"><i /><i /><i /></span><p>Preparing the next scene…</p>
      </div>
    </PageShell>
  );
}
