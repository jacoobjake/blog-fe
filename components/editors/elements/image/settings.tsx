"use client";

import { useNode } from "@craftjs/core";
import { Button, Input, Label, Slider, TextField } from "@heroui/react";
import { FIELD_CLASS } from "@/components/forms/fields/field-styles";
import { NumberSetting } from "@/components/editors/shared/number-setting";
import { OUTLINE_BUTTON_CLASS, TEXT_BUTTON_CLASS } from "@/components/ui/outline-button-styles";
import { UNDO_STEP_MS } from "@/lib/editors/history";
import {
  AssetManagerModal,
  useAssetManagerModal,
} from "@/components/editors/asset-manager";
import { ImagePositionPicker } from "@/components/editors/asset-manager/image-position-picker";
import { loadImageDimensions } from "@/lib/utils/image-frame";
import type { ImageElementProps } from "./types";

const MIN_HEIGHT = 80;
const MAX_HEIGHT = 1200;
const MIN_SCALE = 0.5;
const MAX_SCALE = 3;

export const ImageElementSettings = () => {
  const {
    src,
    alt,
    objectPosition,
    height,
    scale,
    intrinsicWidth,
    intrinsicHeight,
    actions: { setProp },
  } = useNode((node) => ({
    src: node.data.props.src as string | undefined,
    alt: node.data.props.alt as string | undefined,
    objectPosition: node.data.props.objectPosition as string | undefined,
    height: node.data.props.height as number | undefined,
    scale: node.data.props.scale as number | undefined,
    intrinsicWidth: node.data.props.intrinsicWidth as number | undefined,
    intrinsicHeight: node.data.props.intrinsicHeight as number | undefined,
  }));

  const modal = useAssetManagerModal();
  const currentHeight = height ?? 280;
  const currentScale = scale ?? 1;

  const applyAsset = async (asset: {
    uuid: string;
    media?: { url?: string; file_name?: string };
  }) => {
    const url = asset.media?.url;
    if (!url) return;

    let width = intrinsicWidth;
    let imageHeight = intrinsicHeight;

    try {
      const dimensions = await loadImageDimensions(url);
      width = dimensions.width;
      imageHeight = dimensions.height;
    } catch {
      width = undefined;
      imageHeight = undefined;
    }

    setProp((props: ImageElementProps) => {
      props.assetUuid = asset.uuid;
      props.src = url;
      props.intrinsicWidth = width;
      props.intrinsicHeight = imageHeight;
      if (!props.alt && asset.media?.file_name) {
        props.alt = asset.media.file_name.replace(/\.[^.]+$/, "");
      }
    });
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        <Button
          variant="ghost"
          className={OUTLINE_BUTTON_CLASS}
          onPress={modal.open}
        >
          {src ? "Change image" : "Choose image"}
        </Button>
        {src && (
          <Button
            variant="ghost"
            className={TEXT_BUTTON_CLASS}
            onPress={() =>
              setProp((props: ImageElementProps) => {
                props.assetUuid = undefined;
                props.src = undefined;
                props.intrinsicWidth = undefined;
                props.intrinsicHeight = undefined;
              })
            }
          >
            Remove image
          </Button>
        )}
      </div>

      {src && (
        <TextField>
          <Label>Alt text</Label>
          <Input
            className={FIELD_CLASS}
            value={alt ?? ""}
            onChange={(e) =>
              setProp((props: ImageElementProps) => {
                props.alt = e.target.value;
              }, UNDO_STEP_MS)
            }
          />
        </TextField>
      )}

      <NumberSetting
        label="Container height (px)"
        value={currentHeight}
        min={MIN_HEIGHT}
        max={MAX_HEIGHT}
        onCommit={(value) =>
          setProp((props: ImageElementProps) => {
            props.height = value;
          })
        }
      />

      {src && (
        <>
          <Slider
            minValue={MIN_SCALE}
            maxValue={MAX_SCALE}
            step={0.05}
            value={currentScale}
            formatOptions={{ style: "percent" }}
            onChange={(value) =>
              setProp((props: ImageElementProps) => {
                props.scale = Array.isArray(value) ? value[0] : value;
              }, UNDO_STEP_MS)
            }
          >
            <Label>Zoom</Label>
            <Slider.Output />
            <Slider.Track>
              <Slider.Fill />
              <Slider.Thumb />
            </Slider.Track>
          </Slider>

          <ImagePositionPicker
            src={src}
            value={objectPosition ?? "50% 50%"}
            height={currentHeight}
            scale={currentScale}
            intrinsicWidth={intrinsicWidth}
            intrinsicHeight={intrinsicHeight}
            onChange={(position) =>
              setProp((props: ImageElementProps) => {
                props.objectPosition = position;
              }, UNDO_STEP_MS)
            }
          />
        </>
      )}

      <AssetManagerModal
        isOpen={modal.isOpen}
        onOpenChange={modal.setOpen}
        onSelect={(asset) => {
          void applyAsset(asset);
        }}
      />
    </div>
  );
};
