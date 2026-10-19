import type { Metadata } from "next";
import { PageShell, Disclosure } from "@/components/domain/domain-ui";
import { glossary, glossaryLetters } from "@/data/glossary";

export const metadata: Metadata = { title: "Glossary", description: "Plain-language definitions for terms used in CareerTry allied-health explorations." };

export default function GlossaryPage() {
  return (
    <PageShell eyebrow="Plain language" title="Glossary" intro="Healthcare language changes across states, professions, and workplaces. These definitions explain how terms are used in this prototype; they do not replace local law or policy.">
      <Disclosure><p>Words such as “scope,” “supervision,” “credential,” and “triage” can carry precise legal or workplace meanings. Follow the current definition used by the relevant regulator and employer.</p></Disclosure>

      <nav className="mt-8 flex flex-wrap gap-2" aria-label="Glossary letters">
        {glossaryLetters.map((letter) => <a key={letter} href={`#letter-${letter}`} className="flex h-11 min-w-11 items-center justify-center rounded-full border border-zinc-300 font-bold hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800">{letter}</a>)}
      </nav>

      <div className="mt-12 space-y-12">
        {glossaryLetters.map((letter) => (
          <section key={letter} aria-labelledby={`letter-${letter}`}>
            <h2 id={`letter-${letter}`} className="border-b border-zinc-300 pb-3 text-3xl font-bold dark:border-zinc-700">{letter}</h2>
            <dl className="mt-5 grid gap-x-8 gap-y-6 md:grid-cols-2">
              {glossary.filter((item) => item.term.startsWith(letter)).map((item) => <div key={item.term} className="rounded-2xl border border-zinc-200 p-5 dark:border-zinc-800"><dt className="text-lg font-bold">{item.term}{item.aliases ? <span className="ml-2 text-sm font-normal text-zinc-500">({item.aliases.join(", ")})</span> : null}</dt><dd className="mt-2 leading-7 text-zinc-600 dark:text-zinc-300">{item.definition}{item.caution ? <span className="mt-2 block text-sm font-medium text-amber-800 dark:text-amber-300">{item.caution}</span> : null}</dd></div>)}
            </dl>
          </section>
        ))}
      </div>
    </PageShell>
  );
}
