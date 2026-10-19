import type { Metadata } from "next";
import Link from "next/link";
import { PageShell, Disclosure, FeatureList } from "@/components/domain/domain-ui";
import { roles } from "@/data/roles";
import { routes } from "@/contracts/routes";

export const metadata: Metadata = { title: "Compare roles", description: "Compare the everyday texture of six illustrative healthcare roles." };

type Search = Record<string, string | string[] | undefined>;

function chosenIds(value: string | string[] | undefined) {
  const raw = Array.isArray(value) ? value : value?.split(",");
  const valid = (raw ?? []).filter((id) => roles.some((role) => role.id === id));
  return Array.from(new Set(valid)).slice(0, 3);
}

export default async function ComparePage({ searchParams }: { searchParams: Promise<Search> }) {
  const search = await searchParams;
  const ids = chosenIds(search.roles);
  const selected = (ids.length ? ids : ["cna", "medical-assistant", "phlebotomist"]).map((id) => roles.find((role) => role.id === id)).filter((role) => role !== undefined);

  return (
    <PageShell eyebrow="Side by side" title="Compare the work, not just the credential." intro="Select up to three roles. Look for the kind of contact, pressure, boundaries, and setting you would actually want to experience.">
      <Disclosure><p>This comparison uses illustrative composites and broad requirement language. It intentionally omits wages and labor-market figures until region-specific, dated sources are attached.</p></Disclosure>

      <form className="mt-8 rounded-2xl border border-zinc-200 p-5 dark:border-zinc-800" action={routes.compare()}>
        <fieldset><legend className="font-bold">Choose up to three roles</legend><p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">If more are checked, the first three in pathway order are shown.</p><div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{roles.map((role) => <label key={role.id} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl bg-zinc-50 px-4 py-3 dark:bg-zinc-900"><input type="checkbox" name="roles" value={role.id} defaultChecked={selected.some((item) => item.id === role.id)} className="h-5 w-5 accent-teal-700" /> <span>{role.shortTitle}</span></label>)}</div></fieldset>
        <button className="mt-5 min-h-11 rounded-full bg-teal-700 px-5 py-2.5 font-bold text-white hover:bg-teal-800" type="submit">Update comparison</button>
      </form>

      <div className="mt-10 overflow-x-auto rounded-2xl border border-zinc-200 dark:border-zinc-800" role="region" aria-label="Selected role comparison" tabIndex={0}>
        <table className="min-w-[760px] w-full border-collapse text-left">
          <caption className="sr-only">Comparison of selected healthcare roles</caption>
          <thead><tr className="bg-zinc-100 dark:bg-zinc-900"><th className="w-40 p-4">Compare</th>{selected.map((role) => <th key={role.id} className="p-4 text-lg"><Link className="text-teal-800 hover:underline dark:text-teal-300" href={routes.role(role.id)}>{role.shortTitle}</Link></th>)}</tr></thead>
          <tbody>
            <tr className="border-t border-zinc-200 align-top dark:border-zinc-800"><th scope="row" className="p-4">Core texture</th>{selected.map((role) => <td key={role.id} className="p-4 leading-7 text-zinc-600 dark:text-zinc-300">{role.eyebrow}</td>)}</tr>
            <tr className="border-t border-zinc-200 align-top dark:border-zinc-800"><th scope="row" className="p-4">Surprise</th>{selected.map((role) => <td key={role.id} className="p-4 leading-7 text-zinc-600 dark:text-zinc-300">{role.surprise}</td>)}</tr>
            <tr className="border-t border-zinc-200 align-top dark:border-zinc-800"><th scope="row" className="p-4">Settings</th>{selected.map((role) => <td key={role.id} className="p-4 text-zinc-600 dark:text-zinc-300"><ul className="space-y-1">{role.settings.map((item) => <li key={item}>{item}</li>)}</ul></td>)}</tr>
            <tr className="border-t border-zinc-200 align-top dark:border-zinc-800"><th scope="row" className="p-4">Shift reality</th>{selected.map((role) => <td key={role.id} className="p-4 text-zinc-600 dark:text-zinc-300"><ul className="space-y-1">{role.shiftPatterns.map((item) => <li key={item}>{item}</li>)}</ul></td>)}</tr>
            <tr className="border-t border-zinc-200 align-top dark:border-zinc-800"><th scope="row" className="p-4">Training</th>{selected.map((role) => <td key={role.id} className="p-4 leading-7 text-zinc-600 dark:text-zinc-300">{role.training}</td>)}</tr>
            <tr className="border-t border-zinc-200 align-top dark:border-zinc-800"><th scope="row" className="p-4">Features</th>{selected.map((role) => <td key={role.id} className="p-4"><FeatureList role={role} /></td>)}</tr>
            <tr className="border-t border-zinc-200 align-top dark:border-zinc-800"><th scope="row" className="p-4">Watch-outs</th>{selected.map((role) => <td key={role.id} className="p-4 text-zinc-600 dark:text-zinc-300"><ul className="space-y-1">{role.watchOutFor.map((item) => <li key={item}>{item}</li>)}</ul></td>)}</tr>
          </tbody>
        </table>
      </div>
    </PageShell>
  );
}
