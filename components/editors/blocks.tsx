import { Element, type Node, type NodeTree, type useEditor } from "@craftjs/core";
import type { ReactElement } from "react";
import type { IconType } from "react-icons";
import {
  LuColumns2,
  LuFileText,
  LuImage,
  LuRectangleHorizontal,
  LuSeparatorHorizontal,
  LuSquare,
  LuType,
} from "react-icons/lu";
import {
  ButtonElement,
  ContainerElement,
  ImageElement,
  SpacerElement,
  TextElement,
  TwoColumnElement,
} from "./elements";
import { NEW_TEXT_FONT_SIZE } from "./elements/text";
import { COLUMN_IDS, COLUMN_PADDING } from "./elements/two-column";

export type EditorQuery = ReturnType<typeof useEditor>["query"];

type Block = {
  /** The component's name in the saved content. */
  type: string;
  label: string;
  Icon: IconType;
  create: () => ReactElement;
};

/** The blocks that can be added, in the order the editor lists them. */
export const BLOCKS: Block[] = [
  {
    type: "TextElement",
    label: "Text",
    Icon: LuType,
    create: () => (
      <TextElement text="New text block" fontSize={NEW_TEXT_FONT_SIZE} />
    ),
  },
  {
    type: "ImageElement",
    label: "Image",
    Icon: LuImage,
    create: () => <ImageElement />,
  },
  {
    type: "TwoColumnElement",
    label: "Two columns",
    Icon: LuColumns2,
    create: () => <TwoColumnElement />,
  },
  {
    type: "ButtonElement",
    label: "Button",
    Icon: LuRectangleHorizontal,
    create: () => <ButtonElement label="Click me" />,
  },
  {
    type: "ContainerElement",
    label: "Container",
    Icon: LuSquare,
    create: () => (
      <Element canvas is={ContainerElement} padding={20}>
        <TextElement text="Container content" fontSize={NEW_TEXT_FONT_SIZE} />
      </Element>
    ),
  },
  {
    type: "SpacerElement",
    label: "Spacer",
    Icon: LuSeparatorHorizontal,
    create: () => <SpacerElement height={40} />,
  },
];

const SLOT_LABELS: Record<string, string> = {
  "blog-content": "Content",
  "left-column": "Left column",
  "right-column": "Right column",
};

export function isPostHeader(node: Node) {
  return node.data.name === "BlogHeaderElement";
}

/** What the editor calls a block, and the icon it uses for it. */
export function describeBlock(node: Node, parent?: Node) {
  if (isPostHeader(node)) return { label: "Post details", Icon: LuFileText };

  const block = BLOCKS.find(({ type }) => type === node.data.name);
  const slot = Object.entries(parent?.data.linkedNodes ?? {}).find(
    ([, id]) => id === node.id,
  )?.[0];

  return {
    label:
      (node.data.custom.displayName as string | undefined) ||
      (slot && SLOT_LABELS[slot]) ||
      block?.label ||
      node.data.displayName,
    Icon: block?.Icon ?? LuSquare,
  };
}

/** Builds a new block, ready to be added to the post. */
export function createBlockTree(query: EditorQuery, block: Block): NodeTree {
  const tree = query.parseReactElement(block.create()).toNodeTree();

  if (block.type === "TwoColumnElement") {
    // Craft would add the columns on first render, outside the undo history:
    // undoing would leave them behind in the saved post.
    const columns = tree.nodes[tree.rootNodeId];

    for (const id of COLUMN_IDS) {
      const column = query
        .parseReactElement(
          <Element canvas is={ContainerElement} padding={COLUMN_PADDING} />,
        )
        .toNodeTree();

      columns.data.linkedNodes[id] = column.rootNodeId;
      Object.assign(tree.nodes, column.nodes);
    }
  }

  return tree;
}
