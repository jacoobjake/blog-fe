import { ColorPickerField } from "@/components/forms/fields/color-picker";
import { FIELD_CLASS } from "@/components/forms/fields/field-styles";
import { UNDO_STEP_MS } from "@/lib/editors/history";
import { useNode } from "@craftjs/core";
import { Input, Label, TextField } from "@heroui/react";
import { chosenColor } from "../theme-color";
import type { TextElementProps } from "./types";

export const TextElementSettings = () => {
  const {
    actions: { setProp },
    fontSize,
    color,
  } = useNode((node) => ({
    fontSize: node.data.props.fontSize,
    color: node.data.props.color,
  }));

  return (
    <div className="flex flex-col gap-4">
      <TextField type="number">
        <Label>Font size</Label>
        <Input
          inputMode="numeric"
          className={FIELD_CLASS}
          value={fontSize}
          onChange={(e) =>
            setProp((props: TextElementProps) => {
              props.fontSize = e.target.value;
            }, UNDO_STEP_MS)
          }
        />
      </TextField>
      <ColorPickerField
        label="Colour"
        color={chosenColor(color)}
        fallback="#000000"
        themeColor="var(--foreground)"
        onChange={(next) =>
          setProp((props: TextElementProps) => {
            props.color = next;
          }, UNDO_STEP_MS)
        }
      />
    </div>
  );
};
