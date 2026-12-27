"use client";

import {
  Button,
  ColorArea,
  ColorField,
  ColorPicker,
  ColorSlider,
  ColorSwatch,
  ColorSwatchPicker,
  parseColor,
} from "@heroui/react";
import { useId } from "react";
import { FaShuffle } from "react-icons/fa6";
import { TEXT_BUTTON_CLASS } from "@/components/ui/outline-button-styles";

type ColorPickerFieldProps = {
  label: string;
  /** Unset when the block follows the theme. */
  color: string | undefined;
  /** What the picker starts from while no colour is chosen. */
  fallback: string;
  /** The theme colour to show while no colour is chosen. */
  themeColor: string;
  onChange: (color: string | undefined) => void;
};

export function ColorPickerField({
  label,
  color,
  fallback,
  themeColor,
  onChange,
}: ColorPickerFieldProps) {
  const labelId = useId();
  const pickerColor = parseColor(color ?? fallback);
  const colorPresets = [
    "#ef4444",
    "#f97316",
    "#eab308",
    "#22c55e",
    "#06b6d4",
    "#3b82f6",
    "#8b5cf6",
    "#ec4899",
    "#f43f5e",
  ];

  const shuffleColor = () => {
    const randomHue = Math.floor(Math.random() * 360);
    const randomSaturation = 50 + Math.floor(Math.random() * 50); // 50-100%
    const randomLightness = 40 + Math.floor(Math.random() * 30); // 40-70%

    onChange(
      parseColor(
        `hsl(${randomHue}, ${randomSaturation}%, ${randomLightness}%)`,
      ).toString("css"),
    );
  };

  return (
    <div
      role="group"
      aria-labelledby={labelId}
      className="flex w-full flex-col gap-1"
    >
      <span id={labelId} className="text-sm font-medium">
        {label}
      </span>
      <div className="flex flex-wrap items-center gap-x-2.5">
        <ColorPicker
          value={pickerColor}
          onChange={(next) => onChange(next.toString("css"))}
        >
          <ColorPicker.Trigger className="min-h-12 gap-2.5 text-[15px]">
            <ColorSwatch
              size="lg"
              className="size-12 rounded-field border border-border-secondary"
              style={color ? undefined : { background: themeColor }}
            />
            <span className={color ? undefined : "text-muted"}>
              {color ? pickerColor.toString("hex") : "Following theme colour"}
            </span>
          </ColorPicker.Trigger>
          <ColorPicker.Popover className="gap-2">
            <ColorSwatchPicker className="justify-center pt-2" size="xs">
              {colorPresets.map((preset) => (
                <ColorSwatchPicker.Item key={preset} color={preset}>
                  <ColorSwatchPicker.Swatch />
                </ColorSwatchPicker.Item>
              ))}
            </ColorSwatchPicker>
            <ColorArea
              aria-label="Color area"
              className="max-w-full"
              colorSpace="hsb"
              xChannel="saturation"
              yChannel="brightness"
            >
              <ColorArea.Thumb />
            </ColorArea>
            <div className="flex items-center gap-2 px-1">
              <ColorSlider
                aria-label="Hue slider"
                channel="hue"
                className="flex-1"
                colorSpace="hsb"
              >
                <ColorSlider.Track>
                  <ColorSlider.Thumb />
                </ColorSlider.Track>
              </ColorSlider>
              <Button
                isIconOnly
                aria-label="Shuffle color"
                size="sm"
                variant="tertiary"
                onPress={shuffleColor}
              >
                <FaShuffle size={4} />
              </Button>
            </div>
            <ColorField aria-label="Color field">
              <ColorField.Group variant="secondary">
                <ColorField.Prefix>
                  <ColorSwatch size="xs" />
                </ColorField.Prefix>
                <ColorField.Input />
              </ColorField.Group>
            </ColorField>
          </ColorPicker.Popover>
        </ColorPicker>
        {color && (
          <Button
            variant="ghost"
            className={TEXT_BUTTON_CLASS}
            onPress={() => onChange(undefined)}
          >
            Use theme colour
          </Button>
        )}
      </div>
    </div>
  );
}
