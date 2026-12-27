import { ColorPickerField } from "@/components/forms/fields/color-picker";
import { FIELD_CLASS } from "@/components/forms/fields/field-styles";
import { UNDO_STEP_MS } from "@/lib/editors/history";
import { useNode } from "@craftjs/core";
import { Input, Label, TextField } from "@heroui/react";
import { chosenColor } from "../theme-color";
import type { ContainerElementProps } from "./types";

export const ContainerSettings = () => {
  const {
    backgroundColor,
    padding,
    actions: { setProp },
  } = useNode((node) => ({
    backgroundColor: node.data.props.backgroundColor,
    padding: node.data.props.padding,
  }));

  return (
    <div className="flex flex-col gap-4">
      <ColorPickerField
        label="Background colour"
        color={chosenColor(backgroundColor)}
        fallback="#ffffff"
        themeColor="var(--surface)"
        onChange={(next) =>
          setProp((props: ContainerElementProps) => {
            props.backgroundColor = next;
          }, UNDO_STEP_MS)
        }
      />
      <TextField type="number">
        <Label>Padding</Label>
        <Input
          type="number"
          inputMode="numeric"
          className={FIELD_CLASS}
          value={padding}
          onChange={(e) =>
            setProp((props: ContainerElementProps) => {
              props.padding = Number(e.target.value);
            }, UNDO_STEP_MS)
          }
        />
      </TextField>
    </div>
  );
};
