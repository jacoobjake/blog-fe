import { FIELD_CLASS } from "@/components/forms/fields/field-styles";
import { UNDO_STEP_MS } from "@/lib/editors/history";
import { useNode } from "@craftjs/core";
import { Input, Label, TextField } from "@heroui/react";
import type { SpacerElementProps } from "./types";

export const SpacerSettings = () => {
  const {
    height,
    actions: { setProp },
  } = useNode((node) => ({
    height: node.data.props.height,
  }));

  return (
    <TextField type="number">
      <Label>Height (px)</Label>
      <Input
        type="number"
        inputMode="numeric"
        className={FIELD_CLASS}
        value={height}
        onChange={(e) =>
          setProp((props: SpacerElementProps) => {
            props.height = Number(e.target.value);
          }, UNDO_STEP_MS)
        }
      />
    </TextField>
  );
};
