import type { Photo } from "@/lib/types";
import { cn } from "@heroui/styles";
import Image from "next/image";

/** Renders the photo when it has a source, else a labelled placeholder. */
export default function PhotoSlot({
  photo,
  sizes,
  className,
  imageClassName,
  placeholderClassName,
}: {
  photo: Photo;
  sizes: string;
  className?: string;
  /** Extra classes for the image, e.g. to change which part object-cover keeps. */
  imageClassName?: string;
  placeholderClassName?: string;
}) {
  return (
    <div className={cn("relative overflow-hidden", className)}>
      {photo.src ? (
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={sizes}
          className={cn("object-cover", imageClassName)}
        />
      ) : (
        <div
          role="img"
          aria-label={photo.alt}
          className={cn(
            "flex size-full items-center justify-center text-center text-muted",
            placeholderClassName,
          )}
        >
          {photo.placeholderLabel}
        </div>
      )}
    </div>
  );
}
