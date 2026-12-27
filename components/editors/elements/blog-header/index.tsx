"use client";

import { useEditor, useNode, UserComponent } from "@craftjs/core";
import { cn } from "@heroui/react";
import { useEffect } from "react";
import { ClientDateTime } from "@/components/ui/client-datetime";
import { BlogHeaderSettings } from "./settings";
import type { BlogHeaderElementProps } from "./types";

export type { BlogHeaderElementProps } from "./types";

const WORDS_PER_MINUTE = 200;

/** Reading time from the words in every text element's `text` prop. */
function estimateReadMinutes(nodes: { data: { props?: { text?: unknown } } }[]) {
  let words = 0;

  for (const node of nodes) {
    const text = node.data.props?.text;
    if (typeof text !== "string") continue;
    words += text.replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean).length;
  }

  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

const defaultProps: Partial<BlogHeaderElementProps> = {
  title: "Untitled Blog Post",
  description: "",
  // No author_name default: Craft merges defaults into saved props, which would
  // hide the legacy `author` prop older posts saved instead.
  author_bio: "",
  tags: [],
  created_at: "",
  hero_object_position: "50% 50%",
};

export const BlogHeaderElement: UserComponent<BlogHeaderElementProps> = ({
  title,
  description,
  author_name: authorNameProp,
  author_bio,
  is_published,
  tags = [],
  created_at,
  hero_src,
  hero_object_position = "50% 50%",
  ...legacyProps
}) => {
  const author_name =
    authorNameProp ||
    (legacyProps as { author?: string }).author ||
    "Anonymous";
  const {
    connectors: { connect },
    id,
  } = useNode();

  const { actions, enabled, readMinutes } = useEditor((state) => ({
    enabled: state.options.enabled,
    readMinutes: estimateReadMinutes(Object.values(state.nodes)),
  }));

  useEffect(() => {
    if (!created_at && enabled) {
      // Not something the writer did, so undo skips it.
      actions.history.ignore().setProp(id, (props: BlogHeaderElementProps) => {
        props.created_at = new Date().toISOString();
      });
    }
  }, [actions, created_at, enabled, id]);

  return (
    <header
      ref={(ref) => {
        if (ref) connect(ref);
      }}
      className="mb-10 flex flex-col gap-10"
    >
      <div className="flex flex-col gap-4.5">
        {tags[0] && (
          <p className="m-0 text-[13px] font-bold uppercase tracking-[.12em] text-accent-strong">
            {tags[0]}
          </p>
        )}
        <div className="flex items-start justify-between gap-4">
          <h1 className="m-0 font-serif text-[clamp(38px,5vw,56px)] font-bold leading-[1.1]">
            {title}
          </h1>
          {enabled && is_published && (
            <span className="mt-3 shrink-0 rounded-md bg-success/10 px-3 py-1 text-sm text-success">
              Published
            </span>
          )}
        </div>
        {description && (
          <p className="m-0 text-[21px] leading-[1.55] text-muted">
            {description}
          </p>
        )}
        <div className="flex items-center gap-3.5 pt-1.5">
          <div
            aria-hidden="true"
            className="flex size-12 shrink-0 items-center justify-center rounded-full bg-potato font-bold text-highlight-foreground"
          >
            {author_name.charAt(0).toUpperCase()}
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-base font-semibold">{author_name}</span>
            <span className="text-sm text-muted">
              {created_at && (
                <>
                  <ClientDateTime date={created_at} format="date" />
                  {" · "}
                </>
              )}
              {readMinutes} min read
            </span>
          </div>
        </div>
        {/* The post page shows the bio and tags in its footer; the editor has no footer. */}
        {enabled && author_bio && (
          <p className="m-0 text-sm text-muted">{author_bio}</p>
        )}
        {enabled && tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {tags.map((tag, index) => (
              <span
                key={index}
                className="rounded-full bg-accent px-3 py-2 text-xs text-accent-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
      {hero_src && (
        <div
          className={cn(
            "h-[clamp(240px,40vw,460px)] overflow-hidden rounded-[28px] bg-surface-secondary",
            // Wider than the 720px reading column on the post page.
            !enabled && "lg:-mx-40",
          )}
        >
          <img
            src={hero_src}
            alt=""
            className="size-full object-cover"
            style={{ objectPosition: hero_object_position }}
          />
        </div>
      )}
    </header>
  );
};

BlogHeaderElement.craft = {
  displayName: "Blog Header",
  props: defaultProps,
  rules: {
    canDrag: () => false,
    canDrop: () => false,
    canMoveIn: () => false,
    canMoveOut: () => false,
  },
  related: {
    settings: BlogHeaderSettings,
  },
};
