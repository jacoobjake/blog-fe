"use client";

import { FIELD_CLASS } from "@/components/forms/fields/field-styles";
import type { AuthorListFilters } from "@/lib/utils/author-filters";
import { toLikePattern } from "@/lib/utils/author-filters";
import { Button, cn, Input, Label, TextField } from "@heroui/react";
import { useState } from "react";

type AuthorFiltersProps = {
  filters: AuthorListFilters;
  onChange: (filters: AuthorListFilters) => void;
};

export default function AuthorFilters({
  filters,
  onChange,
}: AuthorFiltersProps) {
  const [name, setName] = useState("");

  const applyFilters = () => {
    onChange({
      name: toLikePattern(name),
    });
  };

  const clearFilters = () => {
    setName("");
    onChange({});
  };

  const hasActiveFilters = Boolean(filters.name);

  return (
    <div className="flex flex-col gap-3.5 md:flex-row md:items-end md:rounded-[22px] md:border md:border-border md:bg-surface md:px-5.5 md:py-5">
      <TextField
        name="name"
        value={name}
        onChange={setName}
        className="w-full flex-1"
      >
        <Label>Name</Label>
        <Input
          placeholder="Search by name"
          enterKeyHint="search"
          className={FIELD_CLASS}
          onKeyDown={(e) => {
            if (e.key === "Enter") applyFilters();
          }}
        />
      </TextField>

      {/* Phones search from the keyboard, so the buttons only appear once there is something to act on. */}
      <div
        className={cn(
          "grid grid-cols-2 gap-2 md:flex",
          !name && !hasActiveFilters && "max-md:hidden",
        )}
      >
        <Button
          variant="ghost"
          isDisabled={!hasActiveFilters && !name}
          onPress={clearFilters}
          className="h-12 px-5 text-[15px] font-semibold text-accent-strong md:h-12"
        >
          Clear
        </Button>
        <Button
          variant="ghost"
          onPress={applyFilters}
          className="h-12 border border-border-secondary bg-surface px-5 text-[15px] font-semibold text-foreground hover:bg-surface-secondary md:h-12"
        >
          Apply filters
        </Button>
      </div>
    </div>
  );
}
