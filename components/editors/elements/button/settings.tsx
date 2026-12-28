import ButtonSizeField from "@/components/forms/fields/button-size-field";
import ButtonVariantField from "@/components/forms/fields/button-variant-field";
import {
  FIELD_CLASS,
  SELECT_TRIGGER_CLASS,
} from "@/components/forms/fields/field-styles";
import { UNDO_STEP_MS } from "@/lib/editors/history";
import { useNode } from "@craftjs/core";
import { ButtonProps, Form, Input, Label, Select, ListBox, TextField } from "@heroui/react";
import type { ButtonElementProps } from "./types";

export const ButtonElementSettings = () => {
  const {
    actions: { setProp },
    props,
  } = useNode((node) => ({
    props: node.data.props,
  }));

  return (
    <Form className="flex flex-col gap-4">
      <TextField type="text" name="label">
        <Label>Label</Label>
        <Input
          className={FIELD_CLASS}
          value={props.label}
          onChange={(e) =>
            setProp((props: ButtonElementProps) => {
              props.label = e.target.value;
            }, UNDO_STEP_MS)
          }
        />
      </TextField>
      <TextField type="url" name="href">
        <Label>Link URL</Label>
        <Input
          className={FIELD_CLASS}
          value={props.href ?? ""}
          placeholder="https://example.com or /blogs"
          onChange={(e) =>
            setProp((props: ButtonElementProps) => {
              props.href = e.target.value;
            }, UNDO_STEP_MS)
          }
        />
      </TextField>
      <Select
        value={props.target ?? "_self"}
        onChange={(value) =>
          setProp(
            (props: ButtonElementProps) =>
              (props.target = value as ButtonElementProps["target"]),
          )
        }
      >
        <Label>Open in</Label>
        <Select.Trigger className={SELECT_TRIGGER_CLASS}>
          <Select.Value />
          <Select.Indicator />
        </Select.Trigger>
        <Select.Popover>
          <ListBox>
            <ListBox.Item id="_self" textValue="Same tab">
              Same tab
              <ListBox.ItemIndicator />
            </ListBox.Item>
            <ListBox.Item id="_blank" textValue="New tab">
              New tab
              <ListBox.ItemIndicator />
            </ListBox.Item>
          </ListBox>
        </Select.Popover>
      </Select>
      <ButtonSizeField
        value={props.size}
        onChange={(value) =>
          setProp(
            (props: ButtonElementProps) =>
              (props.size = value as ButtonProps["size"]),
          )
        }
      />
      <ButtonVariantField
        value={props.variant}
        onChange={(value) =>
          setProp(
            (props: ButtonElementProps) =>
              (props.variant = value as ButtonProps["variant"]),
          )
        }
      />
    </Form>
  );
};
