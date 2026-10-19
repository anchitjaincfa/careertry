import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EDITION_IDS } from "@/contracts/ids";
import { PageShell, Disclosure, LinkButton, StatusBadges } from "@/components/domain/domain-ui";
import { getEdition, getRole } from "@/data/roles";
import { routes } from "@/contracts/routes";

export const dynamicParams = false;

export function generateStaticParams() { return EDITION_IDS.map((id) => ({ id })); }

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const edition = getEdition((await params).id);
  return edition ? { title: edition.title, description: `Preview the illustrative ${edition.setting} CareerTry edition.` } : {};
}

export default async function EditionPage({ params }: { params: Promise<{ id: string }> }) {
  const edition = getEdition((await params).id);
  if (!edition) notFound();
  const role = getRole(edition.roleId);
  if (!role) notFound();

  return (
    <PageShell eyebrow={`${role.shortTitle} edition · v${edition.version}`} title={edition.title} intro={`${edition.setting} · ${edition.shift}`}>
      <Disclosure title="Illustrative demo — not practitioner-validated">
        <p>This edition has not received practitioner review or clinical sign-off. It is a fictional composite, not training, instruction, assessment, or a promise about a workplace.</p>
      </Disclosure>

      <div className="mt-8"><StatusBadges edition={edition} /></div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_.75fr]">
        <section aria-labelledby="preview">
          <h2 id="preview" className="text-2xl font-bold">What this edition explores</h2>
          <ol className="mt-6 space-y-4">{edition.preview.map((moment, index) => <li key={moment} className="flex gap-4 rounded-2xl border border-zinc-200 p-5 dark:border-zinc-800"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal-100 font-bold text-teal-900 dark:bg-teal-950 dark:text-teal-100">{index + 1}</span><span className="pt-1 leading-7 text-zinc-700 dark:text-zinc-200">{moment}</span></li>)}</ol>
        </section>

        <aside className="space-y-6">
          <section className="rounded-2xl border border-rose-200 bg-rose-50 p-6 dark:border-rose-900 dark:bg-rose-950/30" aria-labelledby="content-note">
            <h2 id="content-note" className="font-bold text-rose-950 dark:text-rose-100">Content note</h2>
            <ul className="mt-3 space-y-2 text-sm leading-6 text-rose-900 dark:text-rose-200">{edition.warnings.map((warning) => <li key={warning}>• {warning}</li>)}</ul>
          </section>
          <section className="rounded-2xl border border-zinc-200 p-6 dark:border-zinc-800" aria-labelledby="compression">
            <h2 id="compression" className="font-bold">What the simulation compresses</h2>
            <p className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-300">{edition.compressionDisclosure}</p>
          </section>
        </aside>
      </div>

      <section className="mt-12 rounded-3xl bg-zinc-100 p-7 dark:bg-zinc-900" aria-labelledby="before-launch">
        <h2 id="before-launch" className="text-2xl font-bold">Before you begin</h2>
        <ul className="mt-4 space-y-2 leading-7 text-zinc-700 dark:text-zinc-200">
          <li>You can stop or skip; discomfort is not a score.</li>
          <li>Choices reveal tradeoffs but do not test clinical competence.</li>
          <li>Real decisions follow local policy, supervision, scope, and patient context.</li>
        </ul>
        <div className="mt-6 flex flex-wrap gap-3"><LinkButton href={routes.play(edition.id)}>Launch illustrative edition</LinkButton><LinkButton href={routes.role(role.id)} secondary>Back to {role.shortTitle}</LinkButton></div>
      </section>
    </PageShell>
  );
}
