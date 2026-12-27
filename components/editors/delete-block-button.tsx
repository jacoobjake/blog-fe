"use client";

import { useEditor } from "@craftjs/core";
import { Button, Modal, useOverlayState } from "@heroui/react";
import { LuTrash2 } from "react-icons/lu";
import { BLOCKS } from "./blocks";

type DeleteBlockButtonProps = {
  id: string;
  /** What the editor calls the block. */
  label: string;
  "aria-label"?: string;
  isDisabled?: boolean;
  className?: string;
};

/** Deletes a block after asking. */
export function DeleteBlockButton({
  id,
  label,
  "aria-label": ariaLabel = "Delete block",
  isDisabled,
  className,
}: DeleteBlockButtonProps) {
  const modal = useOverlayState();
  const { actions, innerCount } = useEditor((state, query) => ({
    // Only what the writer added: a column itself doesn't count.
    innerCount: state.nodes[id]
      ? query
          .node(id)
          .descendants(true)
          .filter(
            (innerId) =>
              query.node(innerId).isDeletable() &&
              BLOCKS.some(({ type }) => type === state.nodes[innerId].data.name),
          ).length
      : 0,
  }));

  return (
    <>
      <button
        type="button"
        aria-label={ariaLabel}
        title={ariaLabel}
        className={className}
        disabled={isDisabled}
        onClick={modal.open}
      >
        <LuTrash2 aria-hidden="true" />
      </button>

      <Modal.Backdrop isOpen={modal.isOpen} onOpenChange={modal.setOpen}>
        <Modal.Container size="sm">
          <Modal.Dialog>
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Heading>Delete block</Modal.Heading>
            </Modal.Header>
            <Modal.Body>
              <p>
                Delete this <strong>{label.toLowerCase()}</strong> block
                {innerCount > 0 &&
                  ` and the ${innerCount === 1 ? "block" : `${innerCount} blocks`} inside it`}
                ? You can bring it back with Undo.
              </p>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="ghost" onPress={modal.close}>
                Cancel
              </Button>
              <Button
                variant="danger"
                onPress={() => {
                  modal.close();
                  actions.delete(id);
                }}
              >
                Delete
              </Button>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </>
  );
}
