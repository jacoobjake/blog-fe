"use client";

import { Label, cn } from "@heroui/react";
import {
  type ClipboardEvent,
  type KeyboardEvent,
  useId,
  useState,
} from "react";

type TagsFieldProps = {
  value: string[];
  onChange: (tags: string[]) => void;
  onBlur?: () => void;
  name?: string;
  isInvalid?: boolean;
  label?: string;
  placeholder?: string;
  errorMessage?: string;
};

function normalizeTag(raw: string): string {
  return raw.trim();
}

function mergeTags(existing: string[], incoming: string[]): string[] {
  const seen = new Set(existing.map((tag) => tag.toLowerCase()));
  const merged = [...existing];

  for (const raw of incoming) {
    const tag = normalizeTag(raw);
    if (!tag) continue;

    const key = tag.toLowerCase();
    if (seen.has(key)) continue;

    seen.add(key);
    merged.push(tag);
  }

  return merged;
}

export default function TagsField({
  value,
  onChange,
  onBlur,
  name,
  isInvalid,
  label = "Tags",
  placeholder = "Type a tag, then press comma or Enter",
  errorMessage,
}: TagsFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;
  const [inputValue, setInputValue] = useState("");
  const tags = value ?? [];

  const commitInput = (raw: string) => {
    const incoming = raw.split(",").map(normalizeTag).filter(Boolean);
    if (incoming.length === 0) return;

    onChange(mergeTags(tags, incoming));
    setInputValue("");
  };

  const removeTag = (index: number) => {
    onChange(tags.filter((_, i) => i !== index));
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !inputValue && tags.length > 0) {
      onChange(tags.slice(0, -1));
      return;
    }

    if (e.key === "," || e.key === "Enter") {
      e.preventDefault();
      commitInput(inputValue);
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    const text = e.clipboardData.getData("text");
    if (!text.includes(",")) return;

    e.preventDefault();
    commitInput([inputValue, text].filter(Boolean).join(","));
  };

  const handleBlur = () => {
    if (inputValue.trim()) {
      commitInput(inputValue);
    }
    onBlur?.();
  };

  return (
    <div className="flex flex-col gap-1">
      <Label htmlFor={id} isInvalid={isInvalid}>
        {label}
      </Label>
      <div
        className={cn(
          "flex min-h-12 flex-wrap items-center gap-1.5 px-2 py-1.5",
          "rounded-field border border-border-secondary bg-field",
          "focus-within:outline-2 focus-within:outline-focus",
          isInvalid && "border-danger",
        )}
      >
        {tags.map((tag, index) => (
          <span
            key={`${tag}-${index}`}
            className="inline-flex items-center gap-1 rounded-full bg-surface-secondary pl-3 text-[15px]"
          >
            {tag}
            <button
              type="button"
              aria-label={`Remove ${tag}`}
              className="flex size-8 cursor-pointer items-center justify-center rounded-full text-lg leading-none text-muted hover:text-foreground"
              onClick={() => removeTag(index)}
            >
              ×
            </button>
          </span>
        ))}
        <input
          id={id}
          name={name}
          aria-invalid={isInvalid || undefined}
          aria-describedby={errorMessage ? errorId : undefined}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onPaste={handlePaste}
          onBlur={handleBlur}
          placeholder={tags.length === 0 ? placeholder : undefined}
          className="flex-1 min-w-24 bg-transparent outline-none px-1.5 py-1 text-base"
        />
      </div>
      {errorMessage && (
        <span id={errorId} className="text-xs text-danger">
          {errorMessage}
        </span>
      )}
    </div>
  );
}
