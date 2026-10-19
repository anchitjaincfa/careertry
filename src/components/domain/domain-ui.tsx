import type { ReactNode } from "react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import Link from "next/link";
import { routes } from "@/contracts/routes";
import type { CareerRole } from "@/data/roles";
import type { EditionRecord } from "@/data/roles";
import { jobFeatureLabels } from "@/data/roles";

export function PageShell({ eyebrow, title, intro, children }: { eyebrow?: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <div className="site-shell"><SiteHeader /><main id="main" className="mx-auto w-full max-w-6xl flex-1 px-5 py-12 sm:px-8 sm:py-16">
      <header className="max-w-3xl">
        {eyebrow ? <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-teal-700 dark:text-teal-300">{eyebrow}</p> : null}
        <h1 className="text-4xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-5xl">{title}</h1>
        {intro ? <p className="mt-5 text-lg leading-8 text-zinc-600 dark:text-zinc-300">{intro}</p> : null}
      </header>
      <div className="mt-10">{children}</div>
    </main><SiteFooter /></div>
  );
}

export function Disclosure({ title = "Know what you’re looking at", children }: { title?: string; children: ReactNode }) {
  return (
    <aside className="rounded-2xl border border-amber-300 bg-amber-50 p-5 text-amber-950 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-100" aria-label={title}>
      <h2 className="font-bold">{title}</h2>
      <div className="mt-2 text-sm leading-6">{children}</div>
    </aside>
  );
}

export function StatusBadges({ edition }: { edition: EditionRecord }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Edition review status">
      <li className="rounded-full bg-violet-100 px-3 py-1 text-xs font-bold text-violet-900 dark:bg-violet-950 dark:text-violet-200">Illustrative</li>
      <li className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-bold text-zinc-800 dark:bg-zinc-800 dark:text-zinc-100">Practitioner reviews: {edition.practitionerReviewCount}</li>
      <li className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900 dark:bg-amber-950 dark:text-amber-200">Clinical sign-off pending</li>
    </ul>
  );
}

export function RoleCard({ role }: { role: CareerRole }) {
  return (
    <article className="flex h-full flex-col rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <p className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-300">{role.eyebrow}</p>
      <h3 className="mt-3 text-2xl font-bold text-zinc-950 dark:text-white"><Link className="underline decoration-teal-400 decoration-2 underline-offset-4 hover:decoration-teal-700" href={routes.role(role.id)}>{role.title}</Link></h3>
      <p className="mt-3 flex-1 leading-7 text-zinc-600 dark:text-zinc-300">{role.summary}</p>
      <p className="mt-5 border-l-4 border-teal-400 pl-4 text-sm leading-6 text-zinc-700 dark:text-zinc-200"><strong>What surprises people:</strong> {role.surprise}</p>
      <Link className="mt-6 font-bold text-teal-800 hover:underline dark:text-teal-300" href={routes.role(role.id)}>Explore the role <span aria-hidden="true">→</span></Link>
    </article>
  );
}

export function EditionCard({ edition }: { edition: EditionRecord }) {
  return (
    <article className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5 dark:border-zinc-800 dark:bg-zinc-900">
      <StatusBadges edition={edition} />
      <h3 className="mt-4 text-xl font-bold text-zinc-950 dark:text-white"><Link className="hover:underline" href={routes.edition(edition.id)}>{edition.title}</Link></h3>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">{edition.setting} · {edition.shift}</p>
      <Link className="mt-5 inline-block font-bold text-teal-800 hover:underline dark:text-teal-300" href={routes.edition(edition.id)}>Preview edition <span aria-hidden="true">→</span></Link>
    </article>
  );
}

export function FeatureList({ role }: { role: CareerRole }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {role.jobFeatures.map((feature) => <li key={feature} className="rounded-full border border-zinc-300 px-3 py-1.5 text-sm text-zinc-700 dark:border-zinc-700 dark:text-zinc-200">{jobFeatureLabels[feature]}</li>)}
    </ul>
  );
}

export function LinkButton({ href, children, secondary = false }: { href: string; children: ReactNode; secondary?: boolean }) {
  return <Link href={href} className={secondary ? "inline-flex min-h-11 items-center justify-center rounded-full border border-zinc-300 px-5 py-2.5 font-bold text-zinc-900 hover:bg-zinc-100 dark:border-zinc-700 dark:text-white dark:hover:bg-zinc-800" : "inline-flex min-h-11 items-center justify-center rounded-full bg-teal-700 px-5 py-2.5 font-bold text-white hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"}>{children}</Link>;
}
