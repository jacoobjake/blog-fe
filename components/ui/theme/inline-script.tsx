"use client";

/**
 * Runs an inline script from the server's HTML. Browsers don't run scripts that
 * React adds, so there it is marked as plain text to avoid React's warning.
 */
export default function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
