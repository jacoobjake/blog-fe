"use client";

import type { SystemDiagram as Diagram } from "@/lib/schemas/system-diagram";
import { cn } from "@heroui/styles";
import { useRef, useState, type KeyboardEvent } from "react";

/** The blueprint panel keeps its own dark palette in both themes. */
const BP = {
  ink: "#E9F0DE",
  glow: "#C9E39A",
  deep: "#17200F",
  line: "#3E4E33",
  rim: "#4B5C3E",
};

const BLUEPRINT_BG =
  "bg-[#17200F] bg-[linear-gradient(rgba(201,227,154,.07)_1px,transparent_1px),linear-gradient(90deg,rgba(201,227,154,.07)_1px,transparent_1px)] bg-[size:28px_28px]";

const VIEW_W = 1000;
const VIEW_H = 560;
const EXPLORE = "explore";

const NODE_LOOK = {
  active:
    "border-[#C9E39A] bg-[#C9E39A] text-[#17200F] shadow-[0_0_0_6px_rgba(201,227,154,.18),0_0_28px_rgba(201,227,154,.35)]",
  seen: "border-[#7E9A5A] bg-[#24321A] text-[#E9F0DE]",
  waiting: "border-[#34432A] bg-[#1D2814] text-[#A9B69A] opacity-60",
  idle: "border-[#4B5C3E] bg-[#24321A] text-[#E9F0DE] hover:border-[#7E9A5A]",
};

/**
 * Architecture diagram with guided tours ("A reader opens a post") and an explore
 * mode where any box shows the decision behind it. Strings render as plain text.
 */
export default function SystemDiagram({
  diagram,
  exploreLabel,
}: {
  diagram: Diagram;
  exploreLabel: string;
}) {
  const modes = [...diagram.tours.map((tour) => ({ id: tour.id, label: tour.label })), { id: EXPLORE, label: exploreLabel }];
  const [mode, setMode] = useState(modes[0].id);
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState(diagram.nodes[0].id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const tour = diagram.tours.find((candidate) => candidate.id === mode);
  const current = tour?.steps[Math.min(step, tour.steps.length - 1)];
  const seen = new Set(tour?.steps.slice(0, step).flatMap((s) => s.nodes));
  const selectedNode = diagram.nodes.find((node) => node.id === selected) ?? diagram.nodes[0];
  const decision = diagram.decisions[current ? current.decision : selectedNode.decision];
  const isLast = tour ? step >= tour.steps.length - 1 : false;
  const nodeById = new Map(diagram.nodes.map((node) => [node.id, node]));

  const pickMode = (id: string) => {
    setMode(id);
    setStep(0);
  };

  // Arrow keys move between the tabs, as in a standard tab list.
  const onTabKey = (event: KeyboardEvent, index: number) => {
    const last = modes.length - 1;
    const next =
      event.key === "ArrowRight" ? (index === last ? 0 : index + 1)
      : event.key === "ArrowLeft" ? (index === 0 ? last : index - 1)
      : event.key === "Home" ? 0
      : event.key === "End" ? last
      : null;
    if (next === null) return;
    event.preventDefault();
    pickMode(modes[next].id);
    tabRefs.current[next]?.focus();
  };

  const nodeLook = (id: string) => {
    if (current) {
      if (current.nodes.includes(id)) return NODE_LOOK.active;
      return seen.has(id) ? NODE_LOOK.seen : NODE_LOOK.waiting;
    }
    return id === selected ? NODE_LOOK.active : NODE_LOOK.idle;
  };

  return (
    <div className={cn(BLUEPRINT_BG, "flex flex-col gap-5.5 rounded-[32px] p-5 sm:p-7")} style={{ color: BP.ink }}>
      <div role="tablist" aria-label="Walk-through" className="flex flex-wrap gap-2">
        {modes.map((option, index) => {
          const isOn = option.id === mode;
          return (
            <button
              key={option.id}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              type="button"
              role="tab"
              id={`diagram-tab-${option.id}`}
              aria-selected={isOn}
              aria-controls="diagram-panel"
              tabIndex={isOn ? 0 : -1}
              onClick={() => pickMode(option.id)}
              onKeyDown={(event) => onTabKey(event, index)}
              className={cn(
                "min-h-11 cursor-pointer rounded-full border px-4.5 text-[15px] font-semibold transition-colors",
                isOn
                  ? "border-[#C9E39A] bg-[#C9E39A] text-[#17200F]"
                  : "border-[#4B5C3E] bg-transparent text-[#E9F0DE] hover:border-[#7E9A5A]",
              )}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      <div id="diagram-panel" role="tabpanel" aria-labelledby={`diagram-tab-${mode}`} className="flex flex-col gap-5.5">
        <div className="overflow-x-auto">
          <div className="relative min-w-[860px]" style={{ aspectRatio: `${VIEW_W} / ${VIEW_H}` }}>
            <svg
              viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
              preserveAspectRatio="none"
              aria-hidden="true"
              className="absolute inset-0 size-full"
            >
              {diagram.edges.map((edge) => {
                const from = nodeById.get(edge.from);
                const to = nodeById.get(edge.to);
                if (!from || !to) return null;
                const on = Boolean(current?.edges.includes(edge.id));
                return (
                  <line
                    key={edge.id}
                    x1={(from.x / 100) * VIEW_W}
                    y1={(from.y / 100) * VIEW_H}
                    x2={(to.x / 100) * VIEW_W}
                    y2={(to.y / 100) * VIEW_H}
                    vectorEffect="non-scaling-stroke"
                    stroke={on ? BP.glow : BP.line}
                    strokeWidth={on ? 3 : 2}
                    className={cn(
                      "transition-[stroke] duration-300",
                      on && "[stroke-dasharray:9_9] motion-safe:animate-diagram-flow motion-reduce:[stroke-dasharray:none]",
                    )}
                  />
                );
              })}
            </svg>
            {diagram.nodes.map((node) => (
              <button
                key={node.id}
                type="button"
                aria-pressed={!current && node.id === selected}
                onClick={() => {
                  setMode(EXPLORE);
                  setSelected(node.id);
                }}
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
                className={cn(
                  "absolute flex min-h-[62px] w-[15%] -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 px-2 py-2.5 text-center transition-[background-color,color,opacity,box-shadow,border-color] duration-300",
                  nodeLook(node.id),
                )}
              >
                <span className="block text-[15px] font-bold">{node.label}</span>
                {node.sub && <span className="mt-0.75 block text-xs opacity-75">{node.sub}</span>}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-3.5">
          {tour && (
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                aria-label="Previous step"
                disabled={step === 0}
                onClick={() => setStep((value) => Math.max(0, value - 1))}
                className="size-11 cursor-pointer rounded-full border border-[#4B5C3E] bg-transparent text-lg text-[#E9F0DE] disabled:cursor-default disabled:opacity-40"
              >
                <span aria-hidden="true">←</span>
              </button>
              <div aria-hidden="true" className="flex gap-1.5">
                {tour.steps.map((_, index) => (
                  <span
                    key={index}
                    className="h-2 rounded-full transition-[width] duration-300"
                    style={{
                      width: index === step ? 22 : 8,
                      background: index <= step ? BP.glow : BP.line,
                    }}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => setStep(isLast ? 0 : step + 1)}
                className="h-11 cursor-pointer rounded-full bg-[#C9E39A] px-4.5 font-bold text-[#17200F]"
              >
                {isLast ? "Start again" : "Next step →"}
              </button>
            </div>
          )}
          <p aria-live="polite" className="m-0 flex-[1_1_360px] text-[17px] leading-normal">
            <strong style={{ color: BP.glow }}>
              {tour ? `Step ${step + 1} of ${tour.steps.length}.` : "Exploring."}
            </strong>{" "}
            {current ? current.caption : "Pick any box to see the decision behind it."}
          </p>
        </div>

        {decision && (
          <div className="flex flex-col gap-4.5 rounded-[22px] bg-[#F4F7EE] px-5 py-6 text-[#1F2A16] sm:px-7">
            <div className="flex flex-wrap items-baseline gap-x-3.5 gap-y-1.5">
              <span className="rounded-full bg-[#1F2A16] px-2.5 py-1.25 text-xs font-extrabold uppercase tracking-[.14em] text-white">
                Decision
              </span>
              <h3 className="m-0 text-[22px] font-bold">{decision.title}</h3>
            </div>
            <dl className="m-0 grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-x-7 gap-y-4.5">
              {[
                { label: "Context", value: decision.context, color: "#5A6650" },
                { label: "Decision", value: decision.decision, color: "#4D7417" },
                { label: "Trade-off", value: decision.tradeoff, color: "#9A4613" },
              ].map((item) => (
                <div key={item.label} className="flex flex-col gap-1.5">
                  <dt className="text-[13px] font-bold uppercase tracking-widest" style={{ color: item.color }}>
                    {item.label}
                  </dt>
                  <dd className="m-0 text-base leading-[1.6]">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>
    </div>
  );
}
