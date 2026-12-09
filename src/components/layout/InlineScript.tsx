"use client";

/**
 * Inline <script> that runs during HTML parsing (before first paint) on full
 * page loads. On the client it renders as text/plain so React doesn't warn
 * about rendering scripts. Pattern from Next's "Preventing flash before
 * hydration" guide (node_modules/next/dist/docs/app/guides/).
 */
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
