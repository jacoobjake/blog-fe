"use client";

import { NumberSetting } from "@/components/editors/shared/number-setting";
import { useNode } from "@craftjs/core";
import type { TwoColumnElementProps } from "./types";

const MIN_PERCENT = 20;
const MAX_PERCENT = 80;

export const TwoColumnSettings = () => {
  const {
    leftWidthPercent,
    actions: { setProp },
  } = useNode((node) => ({
    leftWidthPercent: node.data.props.leftWidthPercent as number,
  }));

  return (
    <div className="flex flex-col gap-4">
      <NumberSetting
        label="Left column width (%)"
        value={leftWidthPercent ?? 50}
        min={MIN_PERCENT}
        max={MAX_PERCENT}
        onCommit={(value) =>
          setProp((props: TwoColumnElementProps) => {
            props.leftWidthPercent = value;
          })
        }
      />
      <p className="text-sm text-muted">
        Drag the handle between columns on desktop, or adjust the percentage here.
        Columns stack on small screens.
      </p>
    </div>
  );
};
