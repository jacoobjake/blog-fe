"use client";

import { FIELD_CLASS } from "@/components/forms/fields/field-styles";
import { Input, Label, TextField } from "@heroui/react";
import { useState } from "react";

type NumberSettingProps = {
  label: string;
  value: number;
  min: number;
  max: number;
  onCommit: (value: number) => void;
};

/** A number that applies once typing is done, kept between `min` and `max`. */
export function NumberSetting({
  label,
  value,
  min,
  max,
  onCommit,
}: NumberSettingProps) {
  const [draft, setDraft] = useState(String(value));
  const [lastValue, setLastValue] = useState(value);

  if (lastValue !== value) {
    setLastValue(value);
    setDraft(String(value));
  }

  const commit = () => {
    const parsed = Number(draft);
    const next =
      draft.trim() && Number.isFinite(parsed)
        ? Math.min(max, Math.max(min, parsed))
        : value;

    if (next !== value) onCommit(next);
    setDraft(String(next));
  };

  return (
    <TextField>
      <Label>{label}</Label>
      <Input
        type="number"
        inputMode="numeric"
        className={FIELD_CLASS}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            commit();
            e.currentTarget.blur();
          }
        }}
      />
    </TextField>
  );
}
