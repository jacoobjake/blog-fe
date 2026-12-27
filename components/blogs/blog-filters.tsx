"use client";

import { FIELD_CLASS } from "@/components/forms/fields/field-styles";
import BottomSheet from "@/components/ui/bottom-sheet";
import {
  OUTLINE_BUTTON_CLASS,
  TEXT_BUTTON_CLASS,
} from "@/components/ui/outline-button-styles";
import type { BlogListFilters } from "@/lib/utils/blog-filters";
import { parseTagsInput, toLikePattern } from "@/lib/utils/blog-filters";
import {
  Button,
  Checkbox,
  cn,
  Input,
  Label,
  TextField,
  useOverlayState,
} from "@heroui/react";
import { useId, useState, type ReactNode } from "react";
import { LuSlidersHorizontal } from "react-icons/lu";

type BlogFiltersProps = {
  filters: BlogListFilters;
  onChange: (filters: BlogListFilters) => void;
  tagSuggestions?: string[];
  /** Sits next to the phone's "Filters" button. */
  sortControl: ReactNode;
};

/** The admin list filters: a card beside the sidebar, a sheet behind a button on phones. */
export default function BlogFilters({
  filters,
  onChange,
  tagSuggestions = [],
  sortControl,
}: BlogFiltersProps) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [tags, setTags] = useState("");
  const sheet = useOverlayState();
  const suggestionsId = useId();

  const applyFilters = () => {
    onChange({
      title: toLikePattern(title),
      author: toLikePattern(author),
      tags: parseTagsInput(tags),
      is_published: filters.is_published,
    });
    sheet.close();
  };

  const clearFilters = () => {
    setTitle("");
    setAuthor("");
    setTags("");
    onChange({});
    sheet.close();
  };

  const activeCount = [
    filters.title,
    filters.author,
    filters.tags?.length,
    filters.is_published,
  ].filter(Boolean).length;
  const isClearDisabled = activeCount === 0 && !title && !author && !tags;

  const textFields = [
    { name: "title", label: "Title", value: title, onChange: setTitle, placeholder: "Search by title" },
    { name: "author", label: "Author", value: author, onChange: setAuthor, placeholder: "Search by author" },
    { name: "tags", label: "Tags", value: tags, onChange: setTags, placeholder: "Comma-separated tags" },
  ].map((field) => (
    <TextField
      key={field.name}
      name={field.name}
      value={field.value}
      onChange={field.onChange}
      className="w-full"
    >
      <Label>{field.label}</Label>
      <Input
        placeholder={field.placeholder}
        className={FIELD_CLASS}
        list={
          field.name === "tags" && tagSuggestions.length > 0
            ? suggestionsId
            : undefined
        }
        onKeyDown={(e) => {
          if (e.key === "Enter") applyFilters();
        }}
      />
    </TextField>
  ));

  const publishedOnly = (
    <Checkbox
      isSelected={filters.is_published === true}
      onChange={(isSelected) => {
        onChange({
          ...filters,
          is_published: isSelected ? true : undefined,
        });
      }}
      className="min-h-11 items-center"
    >
      <Checkbox.Control className="border border-border-secondary">
        <Checkbox.Indicator />
      </Checkbox.Control>
      <Checkbox.Content className="text-[15px] font-medium">
        Published only
      </Checkbox.Content>
    </Checkbox>
  );

  return (
    <>
      {tagSuggestions.length > 0 && (
        <datalist id={suggestionsId}>
          {tagSuggestions.map((tag) => (
            <option key={tag} value={tag} />
          ))}
        </datalist>
      )}

      <div className="hidden flex-col gap-3.5 rounded-[22px] border border-border bg-surface px-5.5 py-5 md:flex">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(11rem,1fr))] gap-3.5">
          {textFields}
        </div>
        <div className="flex items-center justify-between gap-3">
          {publishedOnly}
          <div className="flex gap-2">
            <Button
              variant="ghost"
              isDisabled={isClearDisabled}
              onPress={clearFilters}
              className={TEXT_BUTTON_CLASS}
            >
              Clear
            </Button>
            <Button
              variant="ghost"
              onPress={applyFilters}
              className={OUTLINE_BUTTON_CLASS}
            >
              Apply filters
            </Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5 md:hidden">
        <Button
          variant="ghost"
          onPress={sheet.open}
          className={cn(OUTLINE_BUTTON_CLASS, "w-full")}
        >
          <LuSlidersHorizontal aria-hidden="true" />
          {activeCount > 0 ? `Filters (${activeCount})` : "Filters"}
        </Button>
        {sortControl}
      </div>

      <BottomSheet
        title="Filters"
        isOpen={sheet.isOpen}
        onOpenChange={sheet.setOpen}
      >
        {textFields}
        {publishedOnly}
        <div className="grid grid-cols-2 gap-2.5">
          <Button
            variant="ghost"
            isDisabled={isClearDisabled}
            onPress={clearFilters}
            className={cn(OUTLINE_BUTTON_CLASS, "w-full")}
          >
            Clear
          </Button>
          <Button
            onPress={applyFilters}
            className="h-11 w-full text-[15px] font-semibold md:h-11"
          >
            Apply filters
          </Button>
        </div>
      </BottomSheet>
    </>
  );
}
