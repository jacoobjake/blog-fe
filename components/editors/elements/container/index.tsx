import { useNode } from "@craftjs/core";
import { cn, surfaceVariants } from "@heroui/react";
import { ContainerSettings } from "./settings";
import { chosenColor } from "../theme-color";
import type { ContainerElementProps } from "./types";

export type { ContainerElementProps } from "./types";

export const ContainerElement = ({
  children,
  variant,
  backgroundColor,
  padding,
  className,
}: ContainerElementProps) => {
  const {
    connectors: { connect, drag },
  } = useNode();

  return (
    <div
      ref={(ref) => {
        if (ref) {
          connect(drag(ref));
        }
      }}
      className={cn(surfaceVariants({ variant }), className)}
      style={{ backgroundColor: chosenColor(backgroundColor), padding }}
    >
      {children}
    </div>
  );
};

ContainerElement.craft = {
  displayName: "Container",
  props: {
    padding: 0,
    // No background colour: the container follows the theme until one is picked.
  },
  related: {
    settings: ContainerSettings,
  },
};
