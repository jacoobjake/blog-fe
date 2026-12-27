"use client";

import { useBlockActions } from "@/hooks/editors";
import { BlockSettings } from "../block-settings";
import { Outline } from "../outline";

const HEADING_CLASS = "m-0 font-serif text-xl font-semibold";

export default function RightBar() {
  const { selected } = useBlockActions();

  return (
    <aside
      aria-label="Block panel"
      className="right-bar hidden w-72 shrink-0 flex-col gap-4.5 overflow-y-auto border-l border-border bg-surface p-5.5 md:flex lg:w-80"
    >
      {selected && (
        <section className="flex flex-col gap-4 border-b border-border pb-5">
          <h2 className={HEADING_CLASS}>
            {selected.isHeader ? selected.label : `${selected.label} settings`}
          </h2>
          <BlockSettings />
        </section>
      )}
      <section className="flex flex-col gap-2">
        <h2 className={HEADING_CLASS}>Outline</h2>
        <Outline />
      </section>
    </aside>
  );
}
