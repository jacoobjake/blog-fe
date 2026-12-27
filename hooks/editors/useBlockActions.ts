"use client";

import { ROOT_NODE, useEditor } from "@craftjs/core";
import {
  BLOCKS,
  createBlockTree,
  describeBlock,
  isPostHeader,
  type EditorQuery,
} from "@/components/editors/blocks";

/** Where a new block goes: after the selected block, or inside it when it is an empty space. */
function getInsertPosition(query: EditorQuery, selectedId: string | null) {
  const nodes = query.getNodes();
  const selected = selectedId ? nodes[selectedId] : undefined;
  const contentId =
    nodes[ROOT_NODE]?.data.linkedNodes["blog-content"] ?? ROOT_NODE;

  if (
    selected &&
    selectedId &&
    selectedId !== contentId &&
    !isPostHeader(selected)
  ) {
    const { parent, isCanvas, nodes: children } = selected.data;
    const siblings = parent ? nodes[parent].data.nodes : [];
    const index = siblings.indexOf(selectedId);
    const name = describeBlock(
      selected,
      parent ? nodes[parent] : undefined,
    ).label.toLowerCase();
    const isEmpty = isCanvas && children.length === 0;

    if (selectedId !== ROOT_NODE && isCanvas && (isEmpty || index === -1)) {
      return {
        parentId: selectedId,
        index: children.length,
        hint: `Goes inside the selected ${name}.`,
      };
    }
    if (parent && index !== -1) {
      return {
        parentId: parent,
        index: index + 1,
        hint: `Goes below the selected ${name} block.`,
      };
    }
  }

  return {
    parentId: contentId,
    index: nodes[contentId]?.data.nodes.length ?? 0,
    hint: "Goes at the end of the post.",
  };
}

/** Scrolls to a block once it is on the page. */
function revealBlock(query: EditorQuery, id: string) {
  requestAnimationFrame(() => {
    query.node(id).get()?.dom?.scrollIntoView({ block: "nearest" });
  });
}

/** The selected block, and everything the toolbars can do with it. */
export function useBlockActions() {
  const { actions, query, selected, addHint } = useEditor((state, query) => {
    const [id] = state.events.selected;
    const node = id ? state.nodes[id] : undefined;
    const addHint = getInsertPosition(query, node ? id : null).hint;
    if (!node) return { selected: null, addHint };

    const parentId = node.data.parent;
    const parent = parentId ? state.nodes[parentId] : undefined;
    const siblings = parent?.data.nodes ?? [];
    const index = siblings.indexOf(id);
    const isMovable = query.node(id).isDraggable() && index !== -1;
    const { label } = describeBlock(node, parent);

    return {
      selected: {
        id,
        label,
        isHeader: isPostHeader(node),
        isMovable,
        canMoveUp: isMovable && index > 0,
        canMoveDown: isMovable && index < siblings.length - 1,
        parentId: parentId && parentId !== ROOT_NODE ? parentId : null,
        isDeletable: query.node(id).isDeletable(),
      },
      addHint,
    };
  });

  const move = (offset: -1 | 2) => {
    if (!selected) return;
    const { parent } = query.node(selected.id).get().data;
    if (!parent) return;

    const index = query.node(parent).get().data.nodes.indexOf(selected.id);
    actions.move(selected.id, parent, index + offset);
    revealBlock(query, selected.id);
  };

  return {
    selected,
    addHint,
    select: (id: string) => {
      actions.selectNode(id);
      revealBlock(query, id);
    },
    deselect: () => actions.selectNode(),
    add: (block: (typeof BLOCKS)[number]) => {
      const { parentId, index } = getInsertPosition(
        query,
        selected?.id ?? null,
      );
      const tree = createBlockTree(query, block);

      actions.addNodeTree(tree, parentId, index);
      actions.selectNode(tree.rootNodeId);
      revealBlock(query, tree.rootNodeId);
    },
    moveUp: () => move(-1),
    // Two places on: Craft counts the block's old place until it has moved.
    moveDown: () => move(2),
    selectParent: () => {
      if (selected?.parentId) actions.selectNode(selected.parentId);
    },
    remove: () => {
      if (selected) actions.delete(selected.id);
    },
  };
}
