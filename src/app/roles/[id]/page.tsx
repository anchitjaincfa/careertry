import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell, Disclosure, EditionCard, FeatureList, LinkButton } from "@/components/domain/domain-ui";
import { editionsForRole, getRole, roles } from "@/data/roles";
import { ROLE_IDS } from "@/contracts/ids";
import { routes } from "@/contracts/routes";

export const dynamicParams = false;

export function generateStaticParams() { return ROLE_IDS.map((id) => ({ id })); }

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const role = getRole((await params).id);
  return role ? { title: role.title, description: role.summary } : {};
}

function BulletSection({ title, items }: { title: string; items: string[] }) {
  return <section><h2 className="text-2xl font-bold text-zinc-950 dark:text-white">{title}</h2><ul className="mt-4 space-y-3">{items.map((item) => <li key={item} className="flex gap-3 leading-7 text-zinc-600 dark:text-zinc-300"><span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" aria-hidden="true" />{item}</li>)}</ul></section>;
}

export default async function RolePage({ params }: { params: Promise<{ id: string }> }) {
  const role = getRole((await params).id);
  if (!role) notFound();
  const roleEditions = editionsForRole(role.id);

  return (
    <PageShell eyebrow={role.eyebrow} title={role.title} intro={role.summary}>
      <Disclosure><p>This profile is an illustrative career-exploration aid for a Sample Region. It does not determine your eligibility, scope, or local requirements. Verify decisions with your state regulator, school, and prospective employer.</p></Disclosure>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.35fr_.65fr]">
        <section className="rounded-3xl bg-teal-950 p-7 text-white" aria-labelledby="surprise">
          <p className="text-xs font-bold uppercase tracking-wider text-teal-200">What job descriptions miss</p>
          <h2 id="surprise" className="mt-3 text-2xl font-bold">The surprise</h2>
          <p className="mt-3 text-lg leading-8 text-teal-50">{role.surprise}</p>
          <p className="mt-6 border-t border-teal-700 pt-5 leading-7 text-teal-100"><strong>Reality check:</strong> {role.realityCheck}</p>
        </section>
        <section className="rounded-3xl border border-zinc-200 p-7 dark:border-zinc-800" aria-labelledby="features">
          <h2 id="features" className="text-xl font-bold">Job features to notice</h2>
          <div className="mt-4"><FeatureList role={role} /></div>
        </section>
      </div>

      <div className="mt-14 grid gap-10 md:grid-cols-2">
        <BulletSection title="What the day can contain" items={role.dailyTexture} />
        <div className="space-y-10"><BulletSection title="Settings" items={role.settings} /><BulletSection title="Shift reality" items={role.shiftPatterns} /></div>
      </div>

      <section className="mt-14" aria-labelledby="requirements">
        <h2 id="requirements" className="text-2xl font-bold">Requirements reality</h2>
        <p className="mt-2 max-w-3xl leading-7 text-zinc-600 dark:text-zinc-300">{role.training}</p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">{role.requirements.map((requirement) => <article key={requirement.label} className="rounded-2xl border border-zinc-200 p-5 dark:border-zinc-800"><h3 className="font-bold">{requirement.label}</h3><p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300">{requirement.detail}</p>{requirement.variesByState ? <p className="mt-3 text-xs font-bold uppercase tracking-wide text-amber-700 dark:text-amber-300">Varies by state</p> : null}</article>)}</div>
      </section>

      <div className="mt-14 grid gap-10 md:grid-cols-2">
        <BulletSection title="How to evaluate training" items={role.trainingDetails} />
        <BulletSection title="Why some people stay" items={role.whyPeopleStay} />
        <BulletSection title="Questions to ask yourself" items={role.goodFitSignals} />
        <BulletSection title="Watch-outs to explore" items={role.watchOutFor} />
      </div>

      <section className="mt-14" aria-labelledby="editions">
        <h2 id="editions" className="text-2xl font-bold">Try an illustrative edition</h2>
        <div className="mt-6 grid gap-5">{roleEditions.map((edition) => <EditionCard key={edition.id} edition={edition} />)}</div>
      </section>

      <section className="mt-14 border-t border-zinc-200 pt-10 dark:border-zinc-800" aria-labelledby="adjacent">
        <h2 id="adjacent" className="text-2xl font-bold">Compare adjacent roles</h2>
        <div className="mt-5 flex flex-wrap gap-3">{role.adjacentRoleIds.map((id) => { const adjacent = roles.find((item) => item.id === id); return adjacent ? <LinkButton key={id} href={routes.role(id)} secondary>{adjacent.shortTitle}</LinkButton> : null; })}<LinkButton href={routes.compare()}>Compare all roles</LinkButton></div>
      </section>
    </PageShell>
  );
}
