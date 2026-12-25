"use client";

import { Blog, BlogContentType } from "@/lib/types";
import type { AuthorProfile } from "@/lib/types";
import type { BlogHeaderElementProps } from "./elements/blog-header/types";
import { Editor, Frame, useEditor } from "@craftjs/core";
import {
  TextElement,
  ContainerElement,
  ButtonElement,
  BlogHeaderElement,
  RootCanvas,
  SpacerElement,
  ImageElement,
  TwoColumnElement,
} from "./elements";
import { Topbar } from "./toolbars/topbar";
import { ReactNode, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import lz from "lz-string";
import RightBar from "./toolbars/right-bar";
import LeftBar from "./toolbars/left-bar";
import { RenderNode } from "./render-node";
import {
  useBlogAutoSave,
  useBlogEditorCrumbs,
  useBlogHeaderTitle,
} from "@/hooks/editors";
import { PublicBreadcrumbsList } from "@/components/nav/public/breadcrumbs";

type BlogEditorProps = {
  blog?: Blog;
  defaultAuthorProfile?: AuthorProfile | null;
};

function deserializeBlogContent(blog: Blog) {
  if (!blog.json_content) return undefined;

  const { type, body } = blog.json_content;

  switch (type) {
    case BlogContentType.CompressedBase64:
      return lz.decompressFromBase64(body);
    default:
      return typeof body === "string" ? body : JSON.stringify(body);
  }
}

export default function BlogEditor({ blog, defaultAuthorProfile }: BlogEditorProps) {
  const [isPreview, setIsPreview] = useState(false);
  const scheduleSaveRef = useRef<() => void>(() => {});

  const handlePreview = () => {
    setIsPreview(!isPreview);
  };

  return (
    <div className="w-full h-screen flex flex-col bg-background overflow-hidden">
      <EditorContainer
        enabled={!isPreview}
        onNodesChange={() => scheduleSaveRef.current()}
      >
        <EditorContent
          blog={blog}
          defaultAuthorProfile={defaultAuthorProfile}
          isPreview={isPreview}
          onPreview={handlePreview}
          scheduleSaveRef={scheduleSaveRef}
        />
      </EditorContainer>
    </div>
  );
}

export function BlogContentViewer({ blog }: { blog: Blog }) {
  return (
    <EditorContainer enabled={false}>
      <Frame data={deserializeBlogContent(blog)} />
    </EditorContainer>
  );
}

function EditorContainer({
  enabled,
  onNodesChange,
  children,
}: {
  enabled: boolean;
  onNodesChange?: () => void;
  children: ReactNode;
}) {
  return (
    <Editor
      resolver={{
        TextElement,
        ContainerElement,
        ButtonElement,
        BlogHeaderElement,
        RootCanvas,
        SpacerElement,
        ImageElement,
        TwoColumnElement,
      }}
      enabled={enabled}
      onRender={RenderNode}
      onNodesChange={onNodesChange}
    >
      {children}
    </Editor>
  );
}

function BlogEditorBreadcrumbs({
  slug,
  title,
}: {
  slug?: string;
  title: string;
}) {
  const crumbs = useBlogEditorCrumbs(slug, title);

  return <PublicBreadcrumbsList crumbs={crumbs} linkable={false} />;
}

function EditorContent({
  blog,
  defaultAuthorProfile,
  isPreview,
  onPreview,
  scheduleSaveRef,
}: {
  blog?: Blog;
  defaultAuthorProfile?: AuthorProfile | null;
  isPreview: boolean;
  onPreview: () => void;
  scheduleSaveRef: React.MutableRefObject<() => void>;
}) {
  const router = useRouter();
  const { query, actions } = useEditor();
  const title = useBlogHeaderTitle();
  const [isEditorReady, setIsEditorReady] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const hasLoadedRef = useRef(false);

  const {
    status: autoSaveStatus,
    lastSavedAt,
    hasUnsavedChanges,
    scheduleSave,
    save,
  } = useBlogAutoSave({
    blog,
    query,
    enabled: !isPreview,
    isReady: isEditorReady,
  });

  useEffect(() => {
    scheduleSaveRef.current = scheduleSave;
  }, [scheduleSave, scheduleSaveRef]);

  useEffect(() => {
    // Only on first load: a refresh after a save must not overwrite newer edits.
    if (hasLoadedRef.current) return;

    const blogHeaderEntry = Object.entries(query.getNodes()).find(
      ([, node]) => node.data.name === "BlogHeaderElement",
    );

    if (blog && blogHeaderEntry) {
      const [nodeId] = blogHeaderEntry;

      actions.setProp(nodeId, (props: BlogHeaderElementProps) => {
        if (blog.description) {
          props.description = blog.description;
        }

        if (blog.created_at) {
          props.created_at = blog.created_at;
        }

        if (blog.hero_asset?.media?.url) {
          props.hero_asset_uuid = blog.hero_asset.uuid;
          props.hero_src = blog.hero_asset.media.url;
          props.hero_object_position = props.hero_object_position ?? "50% 50%";
        }

        if (blog.author_profile) {
          props.author_profile_id = Number(blog.author_profile.id);
          props.author_name = blog.author_profile.name;
          props.author_bio = blog.author_profile.bio ?? "";
        } else if (defaultAuthorProfile) {
          props.author_profile_id = Number(defaultAuthorProfile.id);
          props.author_name = defaultAuthorProfile.name;
          props.author_bio = defaultAuthorProfile.bio ?? "";
        }
      });
    }

    // Wait for the editor's own setup, so it doesn't count as an unsaved change.
    const timer = window.setTimeout(() => {
      hasLoadedRef.current = true;
      setIsEditorReady(true);
    }, 0);

    return () => window.clearTimeout(timer);
  }, [actions, blog, defaultAuthorProfile, query]);

  const handleFinish = async () => {
    setIsSaving(true);
    const result = await save("manual");
    setIsSaving(false);

    if (result === "invalid") {
      alert("Title and author profile are required before saving.");
    } else if (result === "error") {
      alert("Failed to save blog. Please try again.");
    }
  };

  const handleBack = async () => {
    if (
      hasUnsavedChanges &&
      (await save("auto")) !== "saved" &&
      !confirm("Your latest changes couldn't be saved. Leave anyway?")
    ) {
      return;
    }

    router.push("/admin/blogs");
  };

  return (
    <>
      <Topbar
        isPreview={isPreview}
        onPreview={onPreview}
        onBack={handleBack}
        onFinish={handleFinish}
        isSaving={isSaving}
        autoSaveStatus={autoSaveStatus}
        lastSavedAt={lastSavedAt}
        hasUnsavedChanges={hasUnsavedChanges}
      />

      <div className="flex flex-1 overflow-hidden">
        {!isPreview && <LeftBar />}
        <div className="flex-1 overflow-y-auto page-container w-full max-w-5xl mx-auto p-6">
          <BlogEditorBreadcrumbs slug={blog?.slug} title={title} />
          <Frame data={blog ? deserializeBlogContent(blog) : undefined}>
            <RootCanvas defaultAuthorProfile={defaultAuthorProfile} />
          </Frame>
        </div>
        {!isPreview && <RightBar />}
      </div>
    </>
  );
}
