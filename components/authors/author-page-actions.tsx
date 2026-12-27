"use client";

import { deleteAuthorAction } from "@/lib/actions/authors";
import { formatError } from "@/lib/utils/api-error";
import {
  DANGER_ICON_CLASS,
  DANGER_LABEL_CLASS,
} from "@/components/ui/danger-button-styles";
import { Button, cn, toast, type ButtonProps } from "@heroui/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FiTrash2 } from "react-icons/fi";

type SaveAuthorButtonProps = ButtonProps & {
  formId: string;
  label?: string;
};

export function SaveAuthorButton({
  formId,
  label = "Save changes",
  ...props
}: SaveAuthorButtonProps) {
  return (
    <Button
      type="submit"
      form={formId}
      className="h-11 flex-1 px-5 text-[15px] font-semibold md:h-11 md:flex-none"
      {...props}
    >
      {label}
    </Button>
  );
}

type DeleteAuthorButtonProps = ButtonProps & {
  authorId: string;
  authorName: string;
};

export function DeleteAuthorButton({
  authorId,
  authorName,
  ...props
}: DeleteAuthorButtonProps) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!confirm(`Delete author profile "${authorName}"?`)) {
      return;
    }

    setIsDeleting(true);
    try {
      await deleteAuthorAction(authorId);
      toast.success("Author profile deleted.");
      router.push("/admin/authors");
      router.refresh();
    } catch (error) {
      toast.danger(formatError(error).message);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Button
      variant="ghost"
      aria-label="Delete author profile"
      onPress={handleDelete}
      isPending={isDeleting}
      className={cn(
        DANGER_ICON_CLASS,
        "shrink-0 px-0 md:h-11",
        DANGER_LABEL_CLASS,
      )}
      {...props}
    >
      <FiTrash2 aria-hidden="true" />
      <span className="hidden lg:inline">Delete author profile</span>
    </Button>
  );
}
