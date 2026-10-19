"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { parseDemoCode } from "@/contracts/codes";
import type { DeliveryMode, DemoFlagId } from "@/contracts/ids";
import type { Edition } from "@/contracts/schema";
import {
  changeMode,
  createInitialState,
  getNode,
  grantFullAccess,
  previewDebrief,
  progressPercent,
  restoreState,
  step,
  type SimulationAction,
  type SimulationState,
} from "@/sim/engine";
import {
  ACCESS_KEY,
  clearCareerTryData,
  clearEditionProgress,
  loadProgress,
  saveProgress,
} from "@/sim/storage";
import {
  isStoragePersistent,
  safeGetItem,
  storageFallbackMessage,
} from "@/sim/safe-storage";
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

type ChoiceOutcome = { consequence: string; realityNote: string };

export function SimulationPlayer({ edition }: { edition: Edition }) {
  const [state, setState] = useState<SimulationState>(() => createInitialState(edition));
  const [ready, setReady] = useState(false);
  const [reflection, setReflection] = useState("");
  const [outcome, setOutcome] = useState<ChoiceOutcome | null>(null);
  const [visibleNotice, setVisibleNotice] = useState("");
  const [storageFallback, setStorageFallback] = useState(false);
  const [announcement, setAnnouncement] = useState("Simulation ready.");
  const headingRef = useRef<HTMLHeadingElement>(null);
  const hasMovedRef = useRef(false);
  const suppressSaveRef = useRef(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const fullAccess = parseDemoCode(safeGetItem("session", ACCESS_KEY) ?? "") !== null;
      setState(restoreState(edition, loadProgress(edition.id), { fullAccess }));
      setStorageFallback(
        !isStoragePersistent("local") || !isStoragePersistent("session"),
      );
      setReady(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [edition]);

  useEffect(() => {
    if (!ready) return;
    if (suppressSaveRef.current) {
      suppressSaveRef.current = false;
      return;
    }
    const persisted = saveProgress(state);
    if (!persisted) {
      window.setTimeout(() => setStorageFallback(true), 0);
    }
  }, [ready, state]);

  useEffect(() => {
    if (!ready) return;
    if (!hasMovedRef.current) {
      hasMovedRef.current = true;
      return;
    }
    const frame = window.requestAnimationFrame(() => headingRef.current?.focus());
    return () => window.cancelAnimationFrame(frame);
  }, [ready, state.currentNodeId, state.status]);

  useEffect(() => {
    const clearReflection = () => setReflection("");
    window.addEventListener("pagehide", clearReflection);
    return () => window.removeEventListener("pagehide", clearReflection);
  }, []);

  const node = useMemo(() => getNode(edition, state.currentNodeId), [edition, state.currentNodeId]);
  const shortDebrief = useMemo(() => previewDebrief(edition), [edition]);
  const percent = progressPercent(edition, state);

  function act(action: SimulationAction) {
    setReflection("");
    setVisibleNotice("");
    if (node.type === "dilemma" || node.type === "scope") {
      if (action.type === "choose") {
        const choice = node.choices.find((item) => item.id === action.choiceId);
        if (choice) {
          setOutcome({ consequence: choice.consequence, realityNote: choice.realityNote });
          setAnnouncement(`${choice.consequence} ${choice.realityNote}`);
        }
      }
    } else {
      setOutcome(null);
      if (node.type === "expectation-pre" && action.type === "guess") {
        setAnnouncement("Guess recorded as an identifier only. It will not be scored.");
      } else {
        setAnnouncement("Moved to the next scene.");
      }
    }
    setState((current) => step(edition, current, action));
  }

  function updateMode(mode: DeliveryMode) {
    if (mode === "print") window.setTimeout(() => window.print(), 100);
    setState((current) => changeMode(current, mode));
    setVisibleNotice("");
    setAnnouncement(`${modes.find((item) => item.id === mode)?.label} mode selected.`);
  }

  function restartEdition() {
    suppressSaveRef.current = true;
    const persistent = clearEditionProgress(edition.id);
    setState(createInitialState(edition, { fullAccess: state.fullAccess, mode: state.mode }));
    setReflection("");
    setOutcome(null);
    setVisibleNotice("This edition has restarted from the beginning.");
    if (!persistent) setStorageFallback(true);
    setAnnouncement("This edition has restarted.");
  }

  function clearAll() {
    if (!window.confirm("Clear all CareerTry progress and demo access on this device?")) return;
    suppressSaveRef.current = true;
    const persistent = clearCareerTryData();
    setState(createInitialState(edition));
    setReflection("");
    setOutcome(null);
    setVisibleNotice("All local CareerTry data has been cleared.");
    if (!persistent) setStorageFallback(true);
    setAnnouncement("All local CareerTry data has been cleared.");
  }

  function useUnlockedAccess() {
    const code = parseDemoCode(safeGetItem("session", ACCESS_KEY) ?? "");
    if (!code) {
      setVisibleNotice("No valid demo code is stored for this session. Enter DEMO-HEALTH to continue.");
      setAnnouncement("No valid demo code is stored.");
      return;
    }
    setVisibleNotice("");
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
            <div className="flex flex-wrap gap-2">
              <button onClick={restartEdition} className="rounded-full border border-slate-600 px-4 py-2 text-xs font-bold text-slate-200 hover:border-white">
                Restart this edition
              </button>
              <button onClick={clearAll} className="rounded-full border border-slate-600 px-4 py-2 text-xs font-bold text-slate-200 hover:border-white">
                Clear everything
              </button>
            </div>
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

        {storageFallback && (
          <p role="status" className="mb-6 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm font-semibold text-amber-950">
            {storageFallbackMessage()}
          </p>
        )}
        {visibleNotice && (
          <p role="status" className="mb-6 rounded-2xl border border-indigo-200 bg-indigo-50 p-4 text-sm font-semibold text-indigo-950">
            {visibleNotice}
          </p>
        )}

        <section aria-labelledby="delivery-heading" className="mb-6 rounded-3xl border border-slate-200 bg-white/80 p-5">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <h2 id="delivery-heading" className="text-sm font-black text-slate-950">Delivery mode</h2>
              <p className="mt-1 text-xs text-slate-600">{modes.find((mode) => mode.id === state.mode)?.note}</p>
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

        {outcome && (
          <aside className="mb-6 rounded-3xl border border-teal-200 bg-teal-50 p-5 text-teal-950" aria-labelledby="choice-outcome-heading">
            <h2 id="choice-outcome-heading" className="text-xs font-black uppercase tracking-[0.14em]">What this choice surfaced</h2>
            <p className="mt-2 font-semibold">{outcome.consequence}</p>
            <p className="mt-2 text-sm leading-6">{outcome.realityNote}</p>
          </aside>
        )}

        {state.status === "preview-complete" && !state.fullAccess ? (
          <section aria-labelledby="preview-debrief-heading" className="rounded-[2rem] border border-teal-200 bg-white p-7 shadow-xl shadow-slate-900/5 sm:p-10">
            <p className="text-xs font-black uppercase tracking-[0.16em] text-teal-700">Public preview debrief</p>
            <h2 id="preview-debrief-heading" ref={headingRef} tabIndex={-1} className="mt-3 text-3xl font-black tracking-tight text-slate-950 outline-none">Pause before you continue</h2>
            <p className="mt-4 max-w-2xl leading-7 text-slate-600">
              {shortDebrief.whyStayReason}
            </p>
            <div className="mt-5 rounded-2xl bg-slate-950 p-5 text-sm leading-6 text-slate-200">
              <strong className="text-white">Compression disclosure:</strong> {shortDebrief.compressionDisclosure}
            </div>
            <p className="mt-5 font-bold text-slate-950">{shortDebrief.verdict}</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">Use your reaction to form better questions for working professionals, training programs, and employers.</p>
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
          <NodeCard node={node} headingRef={headingRef} reflection={reflection} onReflectionChange={setReflection} onAction={act} />
        )}

        {state.flagIds.length > 0 && (
          <aside className="mt-6 rounded-3xl border border-slate-200 bg-white/70 p-5" aria-labelledby="signals-heading">
            <h2 id="signals-heading" className="text-xs font-black uppercase tracking-[0.14em] text-slate-600">Qualitative trail — not a score</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {state.flagIds.map((flag) => <span key={flag} className="rounded-full bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700">{flagLabels[flag]}</span>)}
            </div>
          </aside>
        )}

        <footer className="mt-8 flex flex-col justify-between gap-3 border-t border-slate-300 py-6 text-xs leading-5 text-slate-600 sm:flex-row">
          <p>Saved locally: edition, current node, choice IDs, and qualitative flag IDs only. Reflection text is never saved or sent.</p>
          <Link className="font-bold text-teal-800" href="/">Exit to CareerTry</Link>
        </footer>
        <p className="sr-only" aria-live="polite" aria-atomic="true">{announcement}</p>
      </div>
    </main>
  );
}
