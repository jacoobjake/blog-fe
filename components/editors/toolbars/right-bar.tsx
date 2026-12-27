"use client";

import { useBlockActions } from "@/hooks/editors";
import { Tabs } from "@heroui/react";
import { useState } from "react";
import { BlockSettings } from "../block-settings";
import { Outline } from "../outline";

type PanelTab = "post" | "block" | "outline";

const TABS: { id: PanelTab; label: string }[] = [
  { id: "post", label: "Post" },
  { id: "block", label: "Block" },
  { id: "outline", label: "Outline" },
];

const PANEL_CLASS = "m-0 flex flex-col gap-4 px-5.5 pb-5.5 pt-4";
const HEADING_CLASS = "m-0 font-serif text-xl font-semibold";

export default function RightBar() {
  const { selected } = useBlockActions();
  const [tab, setTab] = useState<PanelTab>("post");
  const selectedId = selected?.id ?? null;
  const [lastSelectedId, setLastSelectedId] = useState(selectedId);

  // Choosing something in the post opens its settings.
  if (lastSelectedId !== selectedId) {
    setLastSelectedId(selectedId);
    if (selected) setTab(selected.isHeader ? "post" : "block");
  }

  const block = selected?.isHeader ? null : selected;

  return (
    <aside
      aria-label="Block panel"
      className="right-bar hidden w-72 shrink-0 overflow-y-auto border-l border-border bg-surface md:block lg:w-80"
    >
      <Tabs
        selectedKey={tab}
        onSelectionChange={(key) => setTab(key as PanelTab)}
        className="gap-0"
      >
        <Tabs.ListContainer className="sticky top-0 z-10 bg-surface px-5.5 pb-2 pt-4">
          <Tabs.List aria-label="Editor panel">
            {TABS.map(({ id, label }) => (
              <Tabs.Tab key={id} id={id} className="h-10 px-2 text-[15px]">
                {label}
                <Tabs.Indicator />
              </Tabs.Tab>
            ))}
          </Tabs.List>
        </Tabs.ListContainer>

        <Tabs.Panel id="post" className={PANEL_CLASS}>
          <BlockSettings isPostDetails />
        </Tabs.Panel>
        <Tabs.Panel id="block" className={PANEL_CLASS}>
          {block ? (
            <>
              <h2 className={HEADING_CLASS}>{block.label}</h2>
              <BlockSettings />
            </>
          ) : (
            <p className="m-0 text-[15px] text-muted">
              Choose a block in the post to change its settings.
            </p>
          )}
        </Tabs.Panel>
        <Tabs.Panel id="outline" className={PANEL_CLASS}>
          {/* Stay here while browsing the outline. */}
          <Outline onSelect={setLastSelectedId} />
        </Tabs.Panel>
      </Tabs>
    </aside>
  );
}
