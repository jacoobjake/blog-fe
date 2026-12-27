"use client";

import { ListBox, Select } from "@heroui/react";
import type { SortingState } from "@tanstack/react-table";

const SORT_OPTIONS = [
  { id: "updated_at", label: "Last updated", desc: true },
  { id: "created_at", label: "Created", desc: true },
  { id: "title", label: "Title", desc: false },
];

type BlogSortSelectProps = {
  sorting: SortingState;
  onChange: (sorting: SortingState) => void;
};

/** Sorting for the card list, which has no column headers. */
export default function BlogSortSelect({
  sorting,
  onChange,
}: BlogSortSelectProps) {
  return (
    <Select
      aria-label="Sort by"
      value={sorting[0]?.id ?? "updated_at"}
      onChange={(value) => {
        const option = SORT_OPTIONS.find((item) => item.id === value);
        if (option) onChange([{ id: option.id, desc: option.desc }]);
      }}
    >
      <Select.Trigger className="h-11 w-full items-center rounded-full border border-border-secondary bg-surface px-5 text-[15px] max-[359px]:pl-3 font-semibold shadow-none">
        <Select.Value />
        <Select.Indicator />
      </Select.Trigger>
      <Select.Popover>
        <ListBox>
          {SORT_OPTIONS.map((option) => (
            <ListBox.Item
              key={option.id}
              id={option.id}
              textValue={option.label}
            >
              {option.label}
              <ListBox.ItemIndicator />
            </ListBox.Item>
          ))}
        </ListBox>
      </Select.Popover>
    </Select>
  );
}
