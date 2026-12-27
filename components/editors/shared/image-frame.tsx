"use client";

import { cn } from "@heroui/react";
import { useEffect, useRef, useState } from "react";
import {
  clampImageScale,
  computeCoverLayout,
  loadImageDimensions,
  parseObjectPosition,
} from "@/lib/utils/image-frame";

export type ImageFrameProps = {
  src: string;
  alt?: string;
  height: number;
  objectPosition?: string;
  scale?: number;
  intrinsicWidth?: number;
  intrinsicHeight?: number;
  className?: string;
};

export { clampImageScale } from "@/lib/utils/image-frame";

export function ImageFrame({
  src,
  alt = "",
  height,
  objectPosition = "50% 50%",
  scale = 1,
  intrinsicWidth,
  intrinsicHeight,
  className,
}: ImageFrameProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(0);
  const [loaded, setLoaded] = useState<{
    src: string;
    width: number;
    height: number;
  } | null>(null);
  const isSizeKnown = !!intrinsicWidth && !!intrinsicHeight;
  const loadedSize = loaded?.src === src ? loaded : null;
  const naturalWidth = isSizeKnown ? intrinsicWidth : (loadedSize?.width ?? 0);
  const naturalHeight = isSizeKnown
    ? intrinsicHeight
    : (loadedSize?.height ?? 0);

  useEffect(() => {
    if (!containerRef.current) return;

    const observer = new ResizeObserver(([entry]) => {
      setContainerWidth(entry.contentRect.width);
    });

    observer.observe(containerRef.current);
    setContainerWidth(containerRef.current.getBoundingClientRect().width);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isSizeKnown) return;

    let cancelled = false;

    loadImageDimensions(src)
      .then((size) => {
        if (!cancelled) setLoaded({ src, ...size });
      })
      .catch(() => {
        if (!cancelled) setLoaded(null);
      });

    return () => {
      cancelled = true;
    };
  }, [src, isSizeKnown]);

  const imageScale = clampImageScale(scale);
  const { x: focalX, y: focalY } = parseObjectPosition(objectPosition);
  const layout = computeCoverLayout(
    containerWidth,
    height,
    naturalWidth,
    naturalHeight,
    imageScale,
    focalX,
    focalY,
  );

  const isReady = containerWidth > 0 && naturalWidth > 0 && naturalHeight > 0;

  return (
    <div
      ref={containerRef}
      className={cn("relative w-full overflow-hidden bg-accent/10", className)}
      style={{ height }}
      role="img"
      aria-label={alt || "Image"}
    >
      {isReady && (
        <img
          src={src}
          alt={alt}
          draggable={false}
          className="absolute max-w-none select-none"
          style={{
            width: layout.width,
            height: layout.height,
            left: layout.left,
            top: layout.top,
          }}
        />
      )}
    </div>
  );
}
