export const EDITOR_ORIGINS = ["dashboard", "blogs", "details"] as const;

/** The admin page the editor was opened from, and goes back to. */
export type EditorOrigin = (typeof EDITOR_ORIGINS)[number];

export function isEditorOrigin(value: unknown): value is EditorOrigin {
  return EDITOR_ORIGINS.includes(value as EditorOrigin);
}

export function getEditorOrigin(pathname: string): EditorOrigin {
  if (pathname === "/admin") return "dashboard";
  if (pathname.startsWith("/admin/blogs/")) return "details";
  return "blogs";
}

export function blogEditorHref({
  slug,
  from,
}: {
  slug?: string;
  from: EditorOrigin;
}) {
  const params = new URLSearchParams();
  if (slug) params.set("slug", slug);
  if (from !== "blogs") params.set("from", from);

  const search = params.toString();
  return `/admin/editor/blogs${search && `?${search}`}`;
}

/** Takes the current slug, as a draft's slug can change while it is edited. */
export function editorReturnHref(from: EditorOrigin, slug?: string) {
  if (from === "dashboard") return "/admin";
  if (from === "details" && slug) return `/admin/blogs/${slug}`;
  return "/admin/blogs";
}
