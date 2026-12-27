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
import { PhoneFrame } from "./phone-frame";
import { Topbar, type PreviewDevice } from "./toolbars/topbar";
import { ReactNode, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ignoreLinks } from "@/lib/editors/ignore-links";
import { cn } from "@heroui/react";
import lz from "lz-string";
import RightBar from "./toolbars/right-bar";
import LeftBar from "./toolbars/left-bar";
import PhoneBar from "./toolbars/phone-bar";
import { BlockOverlay } from "./block-overlay";
import {
  useBlogAutoSave,
  useBlogEditorCrumbs,
  useBlogHeaderTitle,
  useIsPhone,
  useVisibleViewport,
} from "@/hooks/editors";
import {
  editorReturnHref,
  type EditorOrigin,
} from "@/lib/editors/editor-links";
import { PublicBreadcrumbsList } from "@/components/nav/public/breadcrumbs";

type BlogEditorProps = {
  blog?: Blog;
  defaultAuthorProfile?: AuthorProfile | null;
  from: EditorOrigin;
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

export default function BlogEditor({
  blog,
  defaultAuthorProfile,
  from,
}: BlogEditorProps) {
  const screenRef = useRef<HTMLDivElement>(null);
  useVisibleViewport(screenRef);
  const [isPreview, setIsPreview] = useState(false);
  const scheduleSaveRef = useRef<() => void>(() => {});

  const handlePreview = () => {
    setIsPreview(!isPreview);
  };

  return (
    <div
      ref={screenRef}
      className="blog-editor relative flex h-dvh w-full flex-col overflow-hidden bg-background"
    >
      <EditorContainer
        enabled={!isPreview}
        onNodesChange={() => scheduleSaveRef.current()}
      >
        <EditorContent
          blog={blog}
          defaultAuthorProfile={defaultAuthorProfile}
          from={from}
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
  // Craft calls this even when it is undefined.
  onNodesChange = () => {},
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
  from,
  isPreview,
  onPreview,
  scheduleSaveRef,
}: {
  blog?: Blog;
  defaultAuthorProfile?: AuthorProfile | null;
  from: EditorOrigin;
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
  const canvasRef = useRef<HTMLDivElement>(null);
  const isPhone = useIsPhone();
  const [previewDevice, setPreviewDevice] = useState<PreviewDevice>("desktop");
  const isPhonePreview = isPreview && !isPhone && previewDevice === "phone";

  const {
    status: autoSaveStatus,
    lastSavedAt,
    hasUnsavedChanges,
    scheduleSave,
    save,
    getSlug,
  } = useBlogAutoSave({
    blog,
    query,
    from,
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

      // Loading isn't an edit, so undo must not go back past it.
      actions.history.ignore().setProp(nodeId, (props: BlogHeaderElementProps) => {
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

  const leave = () => router.push(editorReturnHref(from, getSlug()));

  const handleSave = async () => {
    setIsSaving(true);
    const result = await save("manual");
    setIsSaving(false);

    if (result === "invalid") {
      alert("Title and author profile are required before saving.");
    } else if (result === "error") {
      alert("Failed to save blog. Please try again.");
    }

    return result === "saved";
  };

  const handleFinish = async () => {
    if (await handleSave()) leave();
  };

  const handleBack = async () => {
    if (
      hasUnsavedChanges &&
      (await save("auto")) !== "saved" &&
      !confirm("Your latest changes couldn't be saved. Leave anyway?")
    ) {
      return;
    }

    leave();
  };

  return (
    <>
      <Topbar
        title={title}
        isPreview={isPreview}
        onPreview={onPreview}
        previewDevice={previewDevice}
        onPreviewDeviceChange={setPreviewDevice}
        onBack={handleBack}
        onSave={handleSave}
        onFinish={handleFinish}
        isSaving={isSaving}
        autoSaveStatus={autoSaveStatus}
        lastSavedAt={lastSavedAt}
        hasUnsavedChanges={hasUnsavedChanges}
      />

      <div className="flex min-h-0 flex-1">
        {!isPreview && !isPhone && <LeftBar />}
        {isPhonePreview && (
          <PhoneFrame>
            <div className="px-4 pb-16 pt-5">
              <BlogEditorBreadcrumbs slug={blog?.slug} title={title} />
              <EditorContainer enabled={false}>
                <Frame data={query.serialize()} />
              </EditorContainer>
            </div>
          </PhoneFrame>
        )}
        {/* Only hidden: removing it would throw away the edits. */}
        <main
          className={cn(
            "min-w-0 flex-1 overflow-y-auto overflow-x-hidden",
            isPhonePreview && "hidden",
          )}
        >
          {/* Same width as the published post. */}
          <div
            ref={canvasRef}
            onClickCapture={ignoreLinks}
            className="relative mx-auto w-full max-w-[720px] px-4 pb-16 pt-5 md:px-8 md:pt-9"
          >
            <div className={cn(!isPreview && "max-md:hidden")}>
              <BlogEditorBreadcrumbs slug={blog?.slug} title={title} />
            </div>
            <Frame data={blog ? deserializeBlogContent(blog) : undefined}>
              <RootCanvas defaultAuthorProfile={defaultAuthorProfile} />
            </Frame>
            {!isPreview && <BlockOverlay canvasRef={canvasRef} />}
          </div>
        </main>
        {!isPreview && !isPhone && <RightBar />}
      </div>

      {!isPreview && isPhone && <PhoneBar onPreview={onPreview} />}
    </>
  );
}
