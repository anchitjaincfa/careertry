"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { DeliveryMode, DemoFlagId } from "@/contracts/ids";
import { parseDemoCode } from "@/contracts/codes";
import type { Edition } from "@/contracts/schema";
import {
  changeMode,
  createInitialState,
  editionHash,
  getNode,
  grantFullAccess,
  progressPercent,
  step,
  type SimulationAction,
  type SimulationState,
} from "@/sim/engine";
import {
  ACCESS_KEY,
  clearCareerTryData,
  loadProgress,
  saveProgress,
} from "@/sim/storage";
import { NodeCard } from "./node-card";

const modes: { id: DeliveryMode; label: string; note: string }[] = [
  { id: "solo", label: "Solo", note: "Move privately at your own pace." },
  { id: "facilitated", label: "Facilitated", note: "Pause for a group check-in at each chapter." },
  { id: "pair", label: "Pair", note: "Take turns reading and explain different reactions." },
  { id: "print", label: "Print", note: "Use the clean view and print this path." },
];

const flagLabels: Record<DemoFlagId, string> = {
  "asked-for-help": "Asked for help",
  "protected-dignity": "Protected dignity",
  "escalated-change": "Escalated a change",
  "felt-time-pressure": "Noticed time pressure",
  "noticed-scope-boundary": "Noticed a scope boundary",
  "preferred-team-support": "Preferred team support",
  "wanted-more-context": "Wanted more context",
};

export function SimulationPlayer({ edition }: { edition: Edition }) {
  const [state, setState] = useState<SimulationState>(() => createInitialState(edition));
  const [ready, setReady] = useState(false);
  const [reflection, setReflection] = useState("");
  const [announcement, setAnnouncement] = useState("Simulation ready.");
  const focusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fullAccess = parseDemoCode(window.sessionStorage.getItem(ACCESS_KEY) ?? "") !== null;
    const saved = loadProgress(edition.id);
    let next = createInitialState(edition, { fullAccess });
    if (
      saved &&
      saved.editionHash === editionHash(edition) &&
      edition.nodes.some((node) => node.id === saved.currentNodeId)
    ) {
      const currentNode = getNode(edition, saved.currentNodeId);
      next = {
        ...next,
        currentNodeId: saved.currentNodeId,
        choiceIds: saved.choiceIds,
        flagIds: saved.flagIds as DemoFlagId[],
        visitedNodeIds: [...new Set([edition.startNodeId, saved.currentNodeId])],
        status:
          currentNode.type === "debrief"
            ? "complete"
            : saved.currentNodeId === edition.previewEndNodeId && !fullAccess
              ? "preview-complete"
              : "playing",
      };
    }
    window.setTimeout(() => { setState(next); setReady(true); }, 0);
  }, [edition]);

  useEffect(() => {
    if (ready) saveProgress(state);
  }, [ready, state]);

  useEffect(() => {
    if (!ready) return;
    focusRef.current?.focus();
  }, [ready, state.currentNodeId]);

  const node = useMemo(() => getNode(edition, state.currentNodeId), [edition, state.currentNodeId]);
  const percent = progressPercent(edition, state);

  function act(action: SimulationAction) {
    setReflection("");
    if (node.type === "dilemma" || node.type === "scope") {
      if (action.type === "choose") {
        const choice = node.choices.find((item) => item.id === action.choiceId);
        if (choice) setAnnouncement(`${choice.consequence} ${choice.realityNote}`);
      }
    } else if (node.type === "expectation-pre" && action.type === "guess") {
      setAnnouncement("Guess recorded as an identifier only. It will not be scored.");
    } else {
      setAnnouncement("Moved to the next scene.");
    }
    setState((current) => step(edition, current, action));
  }

  function updateMode(mode: DeliveryMode) {
    if (mode === "print") window.setTimeout(() => window.print(), 100);
    setState((current) => changeMode(current, mode));
    setAnnouncement(`${modes.find((item) => item.id === mode)?.label} mode selected.`);
  }

  function clearAll() {
    if (!window.confirm("Clear all CareerTry progress and demo access on this device?")) return;
    clearCareerTryData();
    setState(createInitialState(edition));
    setAnnouncement("All local CareerTry data has been cleared.");
  }

  function useUnlockedAccess() {
    if (!parseDemoCode(window.sessionStorage.getItem(ACCESS_KEY) ?? "")) return;
    setState((current) => grantFullAccess(current));
    setAnnouncement("Full illustrative demo unlocked.");
  }

  if (!ready) {
    return <div className="mx-auto max-w-4xl p-8 text-sm text-slate-600">Loading your local progress…</div>;
  }

  return (
    <main id="main" className="min-h-screen bg-[#f5f2e9] px-4 py-8 text-slate-900 sm:px-6 lg:py-12">
      <div className="mx-auto max-w-5xl">
        <header className="mb-8 rounded-[2rem] bg-slate-950 p-6 text-white shadow-xl sm:p-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
            <div>
              <Link href="/" className="text-xs font-bold uppercase tracking-[0.18em] text-teal-300">CareerTry</Link>
              <p className="mt-3 text-sm text-slate-300">{edition.setting} · {edition.shift}</p>
              <h1 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">{edition.title}</h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">
                Illustrative demo — not practitioner-validated. No clinical instruction, points, timer, or verdict.
              </p>
            </div>
            <button onClick={clearAll} className="self-start rounded-full border border-slate-600 px-4 py-2 text-xs font-bold text-slate-200 hover:border-white">
              Clear everything
            </button>
          </div>
          <div className="mt-7">
            <div className="flex justify-between text-xs font-semibold text-slate-300">
              <span>{percent}% explored</span>
              <span>{state.status === "complete" ? "Debrief reached" : `Chapter ${node.chapter} of ${Math.max(...edition.nodes.map((item) => item.chapter))}`}</span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-700" aria-label={`${percent}% explored`}>
              <div className="h-full rounded-full bg-teal-400 transition-all" style={{ width: `${percent}%` }} />
            </div>
          </div>
        </header>

        <section aria-labelledby="delivery-heading" className="mb-6 rounded-3xl border border-slate-200 bg-white/80 p-5">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <h2 id="delivery-heading" className="text-sm font-black text-slate-950">Delivery mode</h2>
              <p className="mt-1 text-xs text-slate-500">{modes.find((mode) => mode.id === state.mode)?.note}</p>
            </div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Choose delivery mode">
              {modes.map((mode) => (
                <button
                  key={mode.id}
                  onClick={() => updateMode(mode.id)}
                  aria-pressed={state.mode === mode.id}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition ${state.mode === mode.id ? "bg-teal-700 text-white" : "border border-slate-300 bg-white text-slate-700 hover:border-teal-500"}`}
                >
                  {mode.label}
                </button>
              ))}
            </div>
          </div>
          {state.mode === "facilitated" && <p className="mt-4 rounded-xl bg-indigo-50 p-3 text-sm text-indigo-900">Facilitator cue: invite different reactions without asking the group to agree.</p>}
          {state.mode === "pair" && <p className="mt-4 rounded-xl bg-indigo-50 p-3 text-sm text-indigo-900">Pair cue: one person reads the scene; the other names a question they would investigate.</p>}
        </section>

        <div ref={focusRef} tabIndex={-1} className="outline-none">
          {state.status === "preview-complete" && !state.fullAccess ? (
            <section className="rounded-[2rem] border border-teal-200 bg-white p-7 shadow-xl shadow-slate-900/5 sm:p-10">
              <p className="text-xs font-black uppercase tracking-[0.16em] text-teal-700">Public preview complete</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950">Keep exploring without creating an account</h2>
              <p className="mt-4 max-w-2xl leading-7 text-slate-600">
                The full illustrative path adds more tradeoffs, scope-boundary moments, private fit checks, reasons people stay, and a debrief. Progress remains on this device as identifiers only.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link href={`/join?edition=${edition.id}`} className="rounded-full bg-teal-700 px-6 py-3 text-center text-sm font-bold text-white hover:bg-teal-800">
                  Enter demo code
                </Link>
                <button onClick={useUnlockedAccess} className="rounded-full border border-slate-300 px-6 py-3 text-sm font-bold text-slate-700">
                  I already entered it
                </button>
              </div>
            </section>
          ) : (
            <NodeCard node={node} reflection={reflection} onReflectionChange={setReflection} onAction={act} />
          )}
        </div>

        {state.flagIds.length > 0 && (
          <aside className="mt-6 rounded-3xl border border-slate-200 bg-white/70 p-5" aria-labelledby="signals-heading">
            <h2 id="signals-heading" className="text-xs font-black uppercase tracking-[0.14em] text-slate-600">Qualitative trail — not a score</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {state.flagIds.map((flag) => <span key={flag} className="rounded-full bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700">{flagLabels[flag]}</span>)}
            </div>
          </aside>
        )}

        <footer className="mt-8 flex flex-col justify-between gap-3 border-t border-slate-300 py-6 text-xs leading-5 text-slate-500 sm:flex-row">
          <p>Saved locally: edition, current node, choice IDs, and qualitative flag IDs only. Reflection text is never saved.</p>
          <Link className="font-bold text-teal-800" href="/">Exit to CareerTry</Link>
        </footer>
        <p className="sr-only" aria-live="polite" aria-atomic="true">{announcement}</p>
      </div>
    </main>
  );
}
