"use client";

import { useDeleteBlog } from "@/hooks/blogs";
import { refreshPublicBlogs } from "@/lib/utils/refresh-public-blogs";
import { formatError } from "@/lib/utils/api-error";
import {
  DANGER_ICON_CLASS,
  DANGER_LABEL_CLASS,
} from "@/components/ui/danger-button-styles";
import { Button, cn, Modal, useOverlayState } from "@heroui/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FiTrash2 } from "react-icons/fi";

type DeleteBlogButtonProps = {
  slug: string;
  title: string;
  redirectTo?: string;
  /** Show "Delete" next to the icon from the desktop layout up. */
  showLabel?: boolean;
};

export default function DeleteBlogButton({
  slug,
  title,
  redirectTo,
  showLabel = false,
}: DeleteBlogButtonProps) {
  const router = useRouter();
  const modal = useOverlayState();
  const deleteBlog = useDeleteBlog();
  const [error, setError] = useState<string | null>(null);

  const handleDelete = async () => {
    setError(null);

    try {
      await deleteBlog.mutateAsync(slug);
      modal.close();
      if (redirectTo) {
        router.push(redirectTo);
      }
      refreshPublicBlogs({ slug });
    } catch (e) {
      setError(formatError(e).message);
    }
  };

  return (
    <>
      <Button
        variant="ghost"
        isIconOnly={!showLabel}
        aria-label={`Delete ${title}`}
        className={cn(
          DANGER_ICON_CLASS,
          showLabel && `shrink-0 px-0 md:h-11 ${DANGER_LABEL_CLASS}`,
        )}
        onPress={modal.open}
      >
        <FiTrash2 aria-hidden="true" />
        {showLabel && <span className="hidden lg:inline">Delete</span>}
      </Button>

      <Modal.Backdrop isOpen={modal.isOpen} onOpenChange={modal.setOpen}>
        <Modal.Container size="sm">
          <Modal.Dialog>
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Heading>Delete blog</Modal.Heading>
            </Modal.Header>
            <Modal.Body className="space-y-3">
              <p>
                Are you sure you want to delete <strong>{title}</strong>? It
                will be removed from the site immediately.
              </p>
              {error && <p className="text-sm text-danger">{error}</p>}
            </Modal.Body>
            <Modal.Footer>
              <Button variant="ghost" onPress={modal.close}>
                Cancel
              </Button>
              <Button
                variant="danger"
                isPending={deleteBlog.isPending}
                onPress={handleDelete}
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
