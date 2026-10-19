"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { parseDemoCode } from "@/contracts/codes";
import type { EditionId } from "@/contracts/ids";
import { editions } from "@/data/editions";
import { safeSetItem, storageFallbackMessage } from "@/sim/safe-storage";
import { ACCESS_KEY } from "@/sim/storage";

export function JoinForm({ initialEdition }: { initialEdition: EditionId }) {
  const router = useRouter();
  const [editionId, setEditionId] = useState<EditionId>(initialEdition);
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [storageNotice, setStorageNotice] = useState("");

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalized = parseDemoCode(code);
    if (!normalized) {
      setError("That code does not match this static prototype. Try DEMO-HEALTH.");
      return;
    }
    const persistent = safeSetItem("session", ACCESS_KEY, normalized);
    if (!persistent) setStorageNotice(storageFallbackMessage());
    router.push(`/play/${editionId}`);
  }

  return (
    <form onSubmit={submit} className="mt-8 space-y-6">
      <div>
        <label htmlFor="edition" className="block text-sm font-black text-slate-950">Choose an edition</label>
        <select
          id="edition"
          value={editionId}
          onChange={(event) => setEditionId(event.target.value as EditionId)}
          className="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-sm outline-none focus:border-teal-600 focus:ring-4 focus:ring-teal-100"
        >
          {editions.map((edition) => <option value={edition.id} key={edition.id}>{edition.title}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="code" className="block text-sm font-black text-slate-950">Demo code</label>
        <input
          id="code"
          autoComplete="off"
          value={code}
          onChange={(event) => { setCode(event.target.value); setError(""); }}
          placeholder="DEMO-HEALTH"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "code-help code-error" : "code-help"}
          className="mt-2 w-full rounded-2xl border border-slate-300 px-4 py-4 font-mono text-base uppercase tracking-[0.12em] outline-none focus:border-teal-600 focus:ring-4 focus:ring-teal-100"
        />
        <p id="code-help" className="mt-2 text-xs leading-5 text-slate-600">
          Prototype access code: <strong className="font-mono text-slate-700">DEMO-HEALTH</strong>. It is stored only for this browser session.
        </p>
        {error && <p id="code-error" role="alert" className="mt-2 text-sm font-semibold text-red-700">{error}</p>}
        {storageNotice && <p role="status" className="mt-2 text-sm font-semibold text-amber-800">{storageNotice}</p>}
      </div>
      <button type="submit" className="w-full rounded-full bg-teal-700 px-6 py-4 text-sm font-black text-white shadow-lg hover:bg-teal-800 focus:outline-none focus:ring-4 focus:ring-teal-200">
        Unlock full illustrative demo
      </button>
    </form>
  );
}
