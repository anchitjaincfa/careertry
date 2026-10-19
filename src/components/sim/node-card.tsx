import type { RefObject } from "react";
import type { SimNode } from "@/contracts/schema";
import type { SimulationAction } from "@/sim/engine";

type Props = {
  node: SimNode;
  headingRef: RefObject<HTMLHeadingElement | null>;
  reflection: string;
  onReflectionChange: (value: string) => void;
  onAction: (action: SimulationAction) => void;
};

const nodeLabels: Record<SimNode["type"], string> = {
  narrative: "On the shift",
  "expectation-pre": "Your guess",
  "expectation-post": "Reality check",
  dilemma: "A tradeoff",
  scope: "A role boundary",
  dealbreaker: "Private fit check",
  "why-stay": "Why people may stay",
  "warning-gate": "Content choice",
  reflection: "Private reflection",
  "chapter-break": "Chapter pause",
  debrief: "Debrief",
};

const button =
  "w-full rounded-2xl border border-slate-300 bg-white px-5 py-4 text-left text-sm font-semibold text-slate-900 shadow-sm transition hover:-translate-y-0.5 hover:border-teal-600 hover:shadow-md focus:outline-none focus:ring-4 focus:ring-teal-200";

export function NodeCard({ node, headingRef, reflection, onReflectionChange, onAction }: Props) {
  return (
    <article aria-labelledby="simulation-node-heading" className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-9">
      <div className="mb-5 flex items-center justify-between gap-4">
        <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold uppercase tracking-[0.15em] text-teal-800">
          Chapter {node.chapter}
        </span>
        <span className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-600">
          {nodeLabels[node.type]}
        </span>
      </div>
      <h1 id="simulation-node-heading" ref={headingRef} tabIndex={-1} className="text-3xl font-black tracking-tight text-slate-950 outline-none sm:text-4xl">{node.title}</h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">{node.body}</p>

      {node.type === "expectation-pre" && (
        <fieldset className="mt-8 space-y-3">
          <legend className="mb-4 text-lg font-bold text-slate-950">{node.prompt}</legend>
          {node.options.map((option, index) => (
            <button key={option} className={button} onClick={() => onAction({ type: "guess", optionIndex: index })}>
              <span className="mr-3 text-teal-700" aria-hidden="true">{String.fromCharCode(65 + index)}</span>
              {option}
            </button>
          ))}
          <p className="text-xs text-slate-600">A guess is a starting point, never a scored answer.</p>
        </fieldset>
      )}

      {(node.type === "dilemma" || node.type === "scope") && (
        <div className="mt-8 space-y-3">
          {node.type === "scope" && (
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
              <strong>Scope note:</strong> Clinical sign-off pending. Rules vary by state. This is not clinical instruction.
            </div>
          )}
          <p className="font-bold text-slate-950">What would you explore?</p>
          {node.choices.map((choice) => (
            <button key={choice.id} className={button} onClick={() => onAction({ type: "choose", choiceId: choice.id })}>
              {choice.label}
              <span className="mt-1 block text-xs font-normal text-slate-600">
                Illustrative composite · {choice.typicality.replace("-", " / ")}
              </span>
            </button>
          ))}
        </div>
      )}

      {node.type === "expectation-post" && (
        <div className="mt-8 rounded-2xl bg-indigo-50 p-5 text-indigo-950">
          <p className="text-xs font-bold uppercase tracking-[0.14em]">Guess → reality, without a score</p>
          <p className="mt-2 font-semibold">{node.prompt}</p>
          <p className="mt-2 text-sm leading-6">{node.reality}</p>
          <Continue onClick={() => onAction({ type: "continue" })} />
        </div>
      )}

      {node.type === "warning-gate" && (
        <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <p className="font-bold text-amber-950">{node.warning}</p>
          <p className="mt-2 text-sm leading-6 text-amber-900">If you skip: {node.skipSummary}</p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <button className="rounded-full bg-amber-950 px-5 py-3 text-sm font-bold text-white" onClick={() => onAction({ type: "continue-warning" })}>Continue scene</button>
            <button className="rounded-full border border-amber-400 px-5 py-3 text-sm font-bold text-amber-950" onClick={() => onAction({ type: "skip-warning" })}>Skip with summary</button>
          </div>
        </div>
      )}

      {node.type === "dealbreaker" && (
        <div className="mt-8">
          <p className="text-lg font-bold text-slate-950">{node.prompt}</p>
          <div className="mt-4 flex flex-wrap gap-2" aria-label="Private reflection prompts">
            {["Could work for me", "I need to learn more", "Might be a dealbreaker"].map((label) => (
              <span key={label} className="rounded-full border border-slate-300 px-3 py-2 text-xs text-slate-600">{label}</span>
            ))}
          </div>
          <p className="mt-3 text-xs text-slate-600">Keep your answer to yourself; CareerTry does not save or score it.</p>
          <Continue onClick={() => onAction({ type: "continue" })} />
        </div>
      )}

      {node.type === "reflection" && (
        <div className="mt-8">
          <label htmlFor="reflection" className="block text-lg font-bold text-slate-950">{node.prompt}</label>
          <textarea
            id="reflection"
            value={reflection}
            spellCheck={false}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            onChange={(event) => onReflectionChange(event.target.value)}
            className="mt-4 min-h-32 w-full rounded-2xl border border-slate-300 p-4 text-sm leading-6 outline-none focus:border-teal-600 focus:ring-4 focus:ring-teal-100"
            placeholder="Optional private note"
          />
          <p className="mt-2 text-xs font-semibold text-slate-600">CareerTry never saves or sends this.</p>
          <Continue label="Continue without saving" onClick={() => onAction({ type: "reflect" })} />
        </div>
      )}

      {node.type === "why-stay" && (
        <div className="mt-8 rounded-2xl bg-emerald-50 p-5 text-emerald-950">
          <p className="text-xs font-bold uppercase tracking-[0.14em]">A reason people may stay</p>
          <p className="mt-2 text-base leading-7">{node.reason}</p>
          <Continue onClick={() => onAction({ type: "continue" })} />
        </div>
      )}

      {node.type === "debrief" && (
        <div className="mt-8 space-y-4">
          <div className="rounded-2xl bg-slate-950 p-5 text-white">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-300">Compression disclosure</p>
            <p className="mt-2 text-sm leading-6 text-slate-200">{node.compressionDisclosure}</p>
          </div>
          <p className="text-sm text-slate-600">No points. No verdict. Your reactions are prompts for better questions, not a career recommendation.</p>
        </div>
      )}

      {(node.type === "narrative" || node.type === "chapter-break") && (
        <Continue label={node.type === "chapter-break" ? "Start next chapter" : "Continue"} onClick={() => onAction({ type: "continue" })} />
      )}
    </article>
  );
}

function Continue({ onClick, label = "Continue" }: { onClick: () => void; label?: string }) {
  return (
    <button className="mt-6 rounded-full bg-teal-700 px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-teal-800 focus:outline-none focus:ring-4 focus:ring-teal-200" onClick={onClick}>
      {label} <span aria-hidden="true">→</span>
    </button>
  );
}
