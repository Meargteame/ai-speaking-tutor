"use client";
import { useId } from "react";

/**
 * A small drawn flag tile for a course's language, glossy and rounded like the
 * clay icons: flat stripes (Spain gets a simple emblem), a darker lip along the
 * bottom, and a thick outline. Courses still being written have one too, so
 * the language lists look finished before the course is.
 */
function Art({ course }: { course: string }) {
  switch (course) {
    case "fr":
      return (<><rect width="16" height="36" fill="#2E5BD8" /><rect x="16" width="16" height="36" fill="#FFFFFF" /><rect x="32" width="16" height="36" fill="#EA3D3D" /></>);
    case "it":
      return (<><rect width="16" height="36" fill="#2FA05A" /><rect x="16" width="16" height="36" fill="#FFFFFF" /><rect x="32" width="16" height="36" fill="#EA3D3D" /></>);
    case "de":
      return (<><rect width="48" height="12" fill="#2B2B2B" /><rect y="12" width="48" height="12" fill="#EA3D3D" /><rect y="24" width="48" height="12" fill="#FFC83D" /></>);
    case "pt-br":
      return (<><rect width="48" height="36" fill="#2FA05A" /><path d="M24 5 43 18 24 31 5 18Z" fill="#FFC83D" /><circle cx="24" cy="18" r="7" fill="#2E5BD8" /></>);
    case "pt-pt":
      return (<><rect width="19" height="36" fill="#2FA05A" /><rect x="19" width="29" height="36" fill="#EA3D3D" /><circle cx="19" cy="18" r="6" fill="#FFC83D" /></>);
    case "ja":
      return (<><rect width="48" height="36" fill="#FFFFFF" /><circle cx="24" cy="18" r="9" fill="#EA3D3D" /></>);
    case "en":
      // Taught in the learner's own language, so no country: a speech bubble on blue.
      return (<><rect width="48" height="36" fill="#2E5BD8" /><path d="M13 9h22a4 4 0 0 1 4 4v9a4 4 0 0 1-4 4H25l-7 5v-5h-5a4 4 0 0 1-4-4v-9a4 4 0 0 1 4-4Z" fill="#FFFFFF" /></>);
    default:
      // Spain
      return (
        <>
          <rect width="48" height="36" fill="#EA3D3D" />
          <rect y="10" width="48" height="16" fill="#FFC83D" />
          {/* emblem: a small shield with a crown */}
          <rect x="11" y="13.5" width="6.5" height="9" rx="2" fill="#C62A2A" />
          <rect x="11.75" y="11.5" width="5" height="2.4" rx="1" fill="#E89B1E" />
          <rect x="12.6" y="15.5" width="3.3" height="2" rx="0.6" fill="#FFC83D" />
        </>
      );
  }
}

export function FlagTile({ course, w = 48 }: { course: string; w?: number }) {
  const id = useId();
  return (
    <svg width={w} height={w * 0.75} viewBox="0 0 48 36" aria-hidden="true" focusable="false" className="shrink-0">
      <defs>
        <clipPath id={`${id}f`}><rect x="1.5" y="1.5" width="45" height="33" rx="8" /></clipPath>
      </defs>
      <g clipPath={`url(#${id}f)`}>
        <Art course={course} />
        {/* darker lip along the bottom */}
        <rect y="30" width="48" height="6" fill="#000" opacity="0.14" />
        <rect x="5" y="5" width="9" height="2.6" rx="1.3" fill="#fff" opacity="0.45" />
      </g>
      <rect x="1.5" y="1.5" width="45" height="33" rx="8" fill="none" style={{ stroke: "var(--color-line)" }} strokeWidth="3" />
    </svg>
  );
}
