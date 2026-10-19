import Link from "next/link";
import { EDITION_IDS, type EditionId } from "@/contracts/ids";
import { JoinForm } from "@/components/sim/join-form";

export const metadata = {
  title: "Unlock the full demo",
  description: "Use the static CareerTry demo code to explore a complete illustrative simulation.",
};

export default async function JoinPage({
  searchParams,
}: {
  searchParams: Promise<{ edition?: string }>;
}) {
  const query = await searchParams;
  const initialEdition = EDITION_IDS.includes(query.edition as EditionId)
    ? (query.edition as EditionId)
    : "cna-long-term-care-day";

  return (
    <main id="main" className="min-h-screen bg-[#f5f2e9] px-4 py-12 text-slate-900 sm:px-6">
      <div className="mx-auto max-w-xl">
        <Link href="/" className="text-xs font-black uppercase tracking-[0.18em] text-teal-800">← CareerTry</Link>
        <section className="mt-6 rounded-[2rem] border border-slate-200 bg-white p-7 shadow-xl shadow-slate-900/5 sm:p-10">
          <p className="text-xs font-black uppercase tracking-[0.16em] text-teal-700">Private prototype access</p>
          <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-950">Continue past the preview</h1>
          <p className="mt-4 leading-7 text-slate-600">
            No account is created. Access lasts for this browser session, while identifier-only progress stays locally on this device until you clear it.
          </p>
          <JoinForm initialEdition={initialEdition} />
        </section>
        <p className="mt-6 text-center text-xs leading-5 text-slate-500">
          Illustrative demo — not practitioner-validated. Not clinical instruction, career advice, or a validated assessment.
        </p>
      </div>
    </main>
  );
}
