import type { Metadata } from "next";
import Link from "next/link";
import { PageShell, Disclosure, RoleCard } from "@/components/domain/domain-ui";
import { roles } from "@/data/roles";
import { routes } from "@/contracts/routes";

export const metadata: Metadata = { title: "Healthcare pathways", description: "Explore six illustrative healthcare role pathways and the everyday work behind them." };

const pathwayGroups = [
  { title: "Start with close, hands-on support", ids: ["cna", "phlebotomist"], note: "Compare sustained personal care with brief, procedure-focused encounters." },
  { title: "Blend workflow with patient or customer contact", ids: ["medical-assistant", "pharmacy-tech"], note: "Compare clinic coordination with medication operations and service." },
  { title: "Pursue licensed nursing responsibility", ids: ["lpn", "rn"], note: "Compare scope, judgment, education pathways, and setting-specific responsibility." },
] as const;

export default function PathwaysPage() {
  return (
    <PageShell eyebrow="Explore the work" title="Six pathways. Start with the texture, not the title." intro="A role name cannot tell you what a rushed hour, an uncomfortable task, or a good team feels like. Use these pathways to compare the work before comparing programs.">
      <Disclosure><p>Every pathway and scenario here is an illustrative composite for a Sample Region. Requirements vary by state and employer. This is not career or clinical advice.</p></Disclosure>

      <section className="mt-12" aria-labelledby="pathway-map">
        <h2 id="pathway-map" className="text-2xl font-bold text-zinc-950 dark:text-white">Pathway map</h2>
        <p className="mt-2 max-w-3xl leading-7 text-zinc-600 dark:text-zinc-300">These are comparison starting points, not a ladder. One role is not automatically a prerequisite for another.</p>
        <ol className="mt-6 grid gap-4 lg:grid-cols-3">
          {pathwayGroups.map((group, index) => (
            <li key={group.title} className="rounded-2xl border border-zinc-200 p-5 dark:border-zinc-800">
              <p className="text-sm font-bold text-teal-700 dark:text-teal-300">Lens {index + 1}</p>
              <h3 className="mt-2 text-lg font-bold">{group.title}</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300">{group.note}</p>
              <ul className="mt-4 space-y-2">{group.ids.map((id) => { const role = roles.find((item) => item.id === id); return role ? <li key={id}><Link className="font-bold text-teal-800 underline-offset-4 hover:underline dark:text-teal-300" href={routes.role(id)}>{role.title}</Link></li> : null; })}</ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-14 overflow-x-auto" aria-labelledby="quick-compare" role="region" tabIndex={0}>
        <h2 id="quick-compare" className="text-2xl font-bold text-zinc-950 dark:text-white">The map as a table</h2>
        <table className="mt-5 min-w-full border-collapse text-left text-sm">
          <caption className="sr-only">Role, core work texture, sample settings, and training reality</caption>
          <thead><tr className="border-b-2 border-zinc-300 dark:border-zinc-700"><th className="p-3">Role</th><th className="p-3">Core texture</th><th className="p-3">Sample settings</th><th className="p-3">Training reality</th></tr></thead>
          <tbody>{roles.map((role) => <tr key={role.id} className="border-b border-zinc-200 align-top dark:border-zinc-800"><th scope="row" className="p-3"><Link className="text-teal-800 hover:underline dark:text-teal-300" href={routes.role(role.id)}>{role.shortTitle}</Link></th><td className="p-3 text-zinc-600 dark:text-zinc-300">{role.eyebrow}</td><td className="p-3 text-zinc-600 dark:text-zinc-300">{role.settings.slice(0, 2).join(", ")}</td><td className="max-w-md p-3 text-zinc-600 dark:text-zinc-300">{role.training}</td></tr>)}</tbody>
        </table>
      </section>

      <section className="mt-14" aria-labelledby="all-roles">
        <h2 id="all-roles" className="text-2xl font-bold text-zinc-950 dark:text-white">Explore every role</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">{roles.map((role) => <RoleCard key={role.id} role={role} />)}</div>
      </section>
    </PageShell>
  );
}
