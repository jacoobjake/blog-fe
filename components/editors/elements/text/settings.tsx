import { ColorPickerField } from "@/components/forms/fields/color-picker";
import { useNode } from "@craftjs/core";
import { Button, Input, Label, parseColor, Surface, TextField } from "@heroui/react";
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
    <Surface className="space-y-4">
      <TextField type="number">
        <Label>Font Size</Label>
        <Input
          value={fontSize}
          onChange={(e) =>
            setProp(
              (props: TextElementProps) => (props.fontSize = e.target.value),
            )
          }
        />
      </TextField>
      <TextField>
        <Label>Color</Label>
        <ColorPickerField
          color={parseColor(chosenColor(color) ?? "#000000")}
          setColor={(c) =>
            setProp(
              (props: TextElementProps) => (props.color = c.toString("css")),
            )
          }
        />
        <Button
          size="sm"
          variant="secondary"
          isDisabled={!chosenColor(color)}
          onPress={() =>
            setProp((props: TextElementProps) => {
              props.color = undefined;
            })
          }
        >
          {chosenColor(color) ? "Use theme colour" : "Following theme colour"}
        </Button>
      </TextField>
    </Surface>
  );
};
