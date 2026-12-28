"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { useEditor } from "@craftjs/core";

import { useInvalidateBlogs } from "@/hooks/blogs";
import { blogApi } from "@/lib/apis/browser";
import {
  buildBlogPayload,
  getSerializedEditorState,
} from "@/lib/editors/build-blog-payload";
import { blogEditorHref, type EditorOrigin } from "@/lib/editors/editor-links";
import type { Blog } from "@/lib/types";
import { refreshPublicBlogs } from "@/lib/utils/refresh-public-blogs";

export type AutoSaveStatus = "idle" | "pending" | "saving" | "saved" | "error";

export type SaveResult = "saved" | "invalid" | "error";

type SaveMode = "auto" | "manual";

type EditorQuery = ReturnType<typeof useEditor>["query"];

type UseBlogAutoSaveOptions = {
  blog?: Blog;
  query: EditorQuery;
  from: EditorOrigin;
  enabled?: boolean;
  isReady?: boolean;
  debounceMs?: number;
};

export function useBlogAutoSave({
  blog,
  query,
  from,
  enabled = true,
  isReady = true,
  debounceMs = 3000,
}: UseBlogAutoSaveOptions) {
  const router = useRouter();
  const invalidateBlogs = useInvalidateBlogs();
  const [status, setStatus] = useState<AutoSaveStatus>("idle");
  const [lastSavedAt, setLastSavedAt] = useState<Date | null>(null);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  const currentSlugRef = useRef(blog?.slug);
  const lastSavedSnapshotRef = useRef<string | null>(null);
  const serverPublishStateRef = useRef(blog?.is_published ?? false);
  const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const inFlightSaveRef = useRef<Promise<SaveResult> | null>(null);
  const isMountedRef = useRef(true);
  const hasInitializedSnapshotRef = useRef(false);

  useEffect(() => {
    if (!isReady || hasInitializedSnapshotRef.current) return;

    lastSavedSnapshotRef.current = getSerializedEditorState(query);
    hasInitializedSnapshotRef.current = true;
    setHasUnsavedChanges(false);
    setStatus("saved");
  }, [isReady, query]);

  const persist = useCallback(
    async (mode: SaveMode): Promise<SaveResult> => {
      const snapshot = getSerializedEditorState(query);
      if (mode === "auto" && snapshot === lastSavedSnapshotRef.current) {
        setHasUnsavedChanges(false);
        setStatus("saved");
        return "saved";
      }

      const payload = buildBlogPayload(
        query,
        mode === "auto"
          ? {
              preservePublishState: true,
              serverPublishState: serverPublishStateRef.current,
            }
          : undefined,
      );
      if (!payload) return "invalid";

      setStatus("saving");

      try {
        const slug = currentSlugRef.current;
        const result = slug
          ? await blogApi.updateBlog(slug, payload)
          : await blogApi.createBlog(payload);

        // This hook owns the slug and publish state from here on: page data can lag behind.
        currentSlugRef.current = result.slug;
        serverPublishStateRef.current = payload.is_published;
        invalidateBlogs();
        if (result.slug !== slug && isMountedRef.current) {
          router.replace(blogEditorHref({ slug: result.slug, from }));
        }
        // Only a manual save can unpublish a post.
        if (mode === "manual" || payload.is_published) {
          refreshPublicBlogs();
        }

        lastSavedSnapshotRef.current = snapshot;
        setLastSavedAt(new Date());

        // Edits made while the request was running have their own save queued.
        const hasNewerEdits = getSerializedEditorState(query) !== snapshot;
        setHasUnsavedChanges(hasNewerEdits);
        setStatus(hasNewerEdits ? "pending" : "saved");
        return "saved";
      } catch (error) {
        console.error("Failed to save blog:", error);
        setHasUnsavedChanges(true);
        setStatus("error");
        return "error";
      }
    },
    [from, invalidateBlogs, query, router],
  );

  /** Saves the latest content now, after any save that is already running. */
  const save = useCallback(
    async (mode: SaveMode): Promise<SaveResult> => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
        debounceTimerRef.current = null;
      }

      while (inFlightSaveRef.current) {
        await inFlightSaveRef.current;
      }

      const request = persist(mode);
      inFlightSaveRef.current = request;
      try {
        return await request;
      } finally {
        inFlightSaveRef.current = null;
      }
    },
    [persist],
  );

  const scheduleSave = useCallback(() => {
    if (!enabled || !isReady) return;

    const currentSnapshot = getSerializedEditorState(query);
    if (currentSnapshot !== lastSavedSnapshotRef.current) {
      setHasUnsavedChanges(true);
      setStatus("pending");
    }

    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    debounceTimerRef.current = setTimeout(() => {
      void save("auto");
    }, debounceMs);
  }, [debounceMs, enabled, isReady, query, save]);

  // Leaving the editor saves edits that are still waiting for the debounce.
  useEffect(() => {
    isMountedRef.current = true;

    return () => {
      isMountedRef.current = false;
      if (debounceTimerRef.current) void save("auto");
    };
  }, [save]);

  // Closing or reloading the tab can't wait for a save, so the browser asks first.
  useEffect(() => {
    if (!hasUnsavedChanges) return;

    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [hasUnsavedChanges]);

  const getSlug = useCallback(() => currentSlugRef.current, []);

  return {
    status,
    lastSavedAt,
    hasUnsavedChanges,
    scheduleSave,
    save,
    getSlug,
  };
}
