import { ColorPickerField } from "@/components/forms/fields/color-picker";
import { useNode } from "@craftjs/core";
import { Button, Input, Label, parseColor, Surface, TextField } from "@heroui/react";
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

  // The picker needs a colour to show; white stands in for "theme".
  const pickerFallback = "#ffffff";
  const isThemed = !chosenColor(backgroundColor);

  return (
    <Surface className="space-y-4">
      <ColorPickerField
        color={parseColor(chosenColor(backgroundColor) ?? pickerFallback)}
        setColor={(color) =>
          setProp((props: ContainerElementProps) => {
            props.backgroundColor = color.toString("css");
          })
        }
      />
      <Button
        size="sm"
        variant="secondary"
        isDisabled={isThemed}
        onPress={() =>
          setProp((props: ContainerElementProps) => {
            props.backgroundColor = undefined;
          })
        }
      >
        {isThemed ? "Following theme colour" : "Use theme colour"}
      </Button>
      <TextField type="number">
        <Label>Padding</Label>
        <Input
          type="number"
          value={padding}
          onChange={(e) =>
            setProp((props: ContainerElementProps) => {
              props.padding = Number(e.target.value);
            })
          }
        />
      </TextField>
    </Surface>
  );
};
