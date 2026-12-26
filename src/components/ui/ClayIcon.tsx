import { cx } from "@/lib/cx";

/**
 * Flat chunky colour icons, drawn for this project: bold solid shapes, no outlines, no shadows. Each icon has
 * one main colour (currentColor), a lighter shade of it for one part (var(--clay-light)) and white details.
 * Decorative (aria-hidden); the card text carries meaning.
 */
export type ClayIconName =
  | "briefcase" | "chat" | "coffee" | "smalltalk" | "plane" | "key"
  | "mic" | "headphones" | "chart" | "speed" | "flame" | "check" | "target" | "book" | "stories" | "profile" | "more" | "settings" | "install" | "logout" | "bell";

type Tone = { base: string; light: string };
const tones = {
  purple: { base: "#7C4DFF", light: "#B9A2FF" },
  green: { base: "#3DBE5C", light: "#9BE8AE" },
  orange: { base: "#FF9F1C", light: "#FFD089" },
  red: { base: "#FF5A5F", light: "#FFB0B2" },
  blue: { base: "#2FA8F5", light: "#A6DCFC" },
  yellow: { base: "#FFC914", light: "#FFE88A" },
  teal: { base: "#1FC7B6", light: "#97EDE3" },
  pink: { base: "#FF6FB1", light: "#FFC0DD" },
} satisfies Record<string, Tone>;

export const clayTone: Record<ClayIconName, keyof typeof tones> = {
  mic: "purple", headphones: "blue", chat: "green", book: "red", stories: "yellow", flame: "orange", target: "pink", chart: "teal",
  check: "green", speed: "yellow", plane: "blue", coffee: "orange", briefcase: "purple", key: "yellow", profile: "pink",
  settings: "teal", smalltalk: "teal", more: "purple", install: "blue", logout: "red", bell: "yellow",
};

const B = "currentColor";      // main colour
const L = "var(--clay-light)"; // lighter shade
const W = "#fff";
const INK = "#2E1F5E";
const YOLK = "#FFE07A";
const shine = { fill: W, opacity: 0.7 } as const;

/** viewBox 0 0 120 120. */
const glyph: Record<ClayIconName, React.ReactNode> = {
  mic: (
    <>
      <path d="M30 54a30 30 0 0 0 60 0" fill="none" stroke={B} strokeWidth="10" strokeLinecap="round" />
      <rect x="55" y="84" width="10" height="16" fill={B} />
      <rect x="36" y="96" width="48" height="12" rx="6" fill={B} />
      <rect x="41" y="10" width="38" height="62" rx="19" fill={B} />
      <rect x="50" y="19" width="9" height="26" rx="4.5" {...shine} />
    </>
  ),
  headphones: (
    <>
      <path d="M24 72V60a36 36 0 0 1 72 0v12" fill="none" stroke={B} strokeWidth="11" strokeLinecap="round" />
      <rect x="12" y="60" width="30" height="46" rx="13" fill={B} />
      <rect x="78" y="60" width="30" height="46" rx="13" fill={B} />
      <rect x="22" y="68" width="12" height="30" rx="6" fill={L} />
      <rect x="86" y="68" width="12" height="30" rx="6" fill={L} />
    </>
  ),
  chat: (
    <>
      <path d="M36 80 26 108l36-26Z" fill={B} stroke={B} strokeWidth="6" strokeLinejoin="round" />
      <rect x="12" y="14" width="96" height="70" rx="24" fill={B} />
      {[38, 60, 82].map((x) => <circle key={x} cx={x} cy="49" r="8" fill={W} />)}
    </>
  ),
  smalltalk: (
    <>
      <path d="M88 74 100 98 74 78Z" fill={L} stroke={L} strokeWidth="6" strokeLinejoin="round" />
      <rect x="46" y="34" width="64" height="48" rx="18" fill={L} />
      <path d="M28 60 20 88l30-24Z" fill={B} stroke={B} strokeWidth="6" strokeLinejoin="round" />
      <rect x="10" y="14" width="72" height="54" rx="20" fill={B} />
      {[32, 46, 60].map((x) => <circle key={x} cx={x} cy="41" r="6" fill={W} />)}
    </>
  ),
  book: (
    <>
      <path d="M60 28C46 18 28 18 14 22v74c14-4 32-4 46 8 14-12 32-12 46-8V22c-14-4-32-4-46 6Z" fill={B} stroke={B} strokeWidth="6" strokeLinejoin="round" />
      <path d="M54 36c-10-6-22-6-30-4v54c10-2 22 0 30 6Z" fill={W} />
      <path d="M66 36c10-6 22-6 30-4v54c-10-2-22 0-30 6Z" fill={W} />
      <path d="M31 46h16M31 58h16M31 70h12M73 46h16M73 58h16M73 70h12" stroke={L} strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  stories: (
    <>
      <rect x="22" y="10" width="76" height="100" rx="14" fill={B} />
      <rect x="32" y="82" width="66" height="18" rx="6" fill={W} />
      <path d="M62 10h20v46L72 47l-10 9Z" fill={L} />
      <rect x="31" y="20" width="8" height="48" rx="4" {...shine} />
    </>
  ),
  flame: (
    <>
      <path d="M60 8c12 24 38 38 36 70-2 22-18 34-36 34s-34-12-36-34c-2-20 12-30 18-46 5 12 10 16 14 16-2-14-1-28 4-40Z" fill={B} />
      <path d="M60 56c9 13 19 20 17 35-1 10-9 16-17 16s-16-6-17-16c-1-11 9-18 17-35Z" fill={YOLK} />
      <path d="M40 70c0-8 4-14 8-18" fill="none" stroke={W} strokeWidth="6" strokeLinecap="round" opacity="0.7" />
    </>
  ),
  target: (
    <>
      <circle cx="60" cy="60" r="50" fill={B} />
      <circle cx="60" cy="60" r="35" fill={W} />
      <circle cx="60" cy="60" r="21" fill={B} />
      <circle cx="60" cy="60" r="8" fill={W} />
    </>
  ),
  chart: (
    <>
      <rect x="14" y="64" width="24" height="44" rx="8" fill={B} />
      <rect x="48" y="40" width="24" height="68" rx="8" fill={B} />
      <rect x="82" y="14" width="24" height="94" rx="8" fill={B} />
      <rect x="21" y="71" width="6" height="16" rx="3" {...shine} />
      <rect x="55" y="47" width="6" height="20" rx="3" {...shine} />
      <rect x="89" y="21" width="6" height="24" rx="3" {...shine} />
    </>
  ),
  check: (
    <>
      <circle cx="60" cy="60" r="50" fill={B} />
      <path d="M36 62 52 78 86 42" fill="none" stroke={W} strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  speed: (
    <>
      <path d="M16 86a44 44 0 0 1 88 0" fill="none" stroke={B} strokeWidth="18" strokeLinecap="round" />
      <path d="M60 86 86 54" stroke={INK} strokeWidth="9" strokeLinecap="round" />
      <circle cx="60" cy="86" r="11" fill={INK} />
    </>
  ),
  plane: (
    <>
      <path d="M10 58 110 14 82 106 60 74Z" fill={B} stroke={B} strokeWidth="6" strokeLinejoin="round" />
      <path d="M60 74 110 14 50 66Z" fill={L} stroke={L} strokeWidth="4" strokeLinejoin="round" />
      <path d="M50 66 54 96 66 80Z" fill={B} stroke={B} strokeWidth="5" strokeLinejoin="round" />
    </>
  ),
  coffee: (
    <>
      <path d="M42 12q8 7 0 14t0 14M64 12q8 7 0 14t0 14" fill="none" stroke={L} strokeWidth="6" strokeLinecap="round" />
      <path d="M86 56h5a14 14 0 0 1 0 28h-5" fill="none" stroke={B} strokeWidth="10" />
      <path d="M18 48h70v32c0 18-12 28-28 28H46c-16 0-28-10-28-28Z" fill={B} />
      <rect x="28" y="58" width="8" height="24" rx="4" {...shine} />
    </>
  ),
  briefcase: (
    <>
      <path d="M42 38V28a9 9 0 0 1 9-9h18a9 9 0 0 1 9 9v10" fill="none" stroke={B} strokeWidth="10" />
      <rect x="10" y="36" width="100" height="70" rx="16" fill={B} />
      <rect x="10" y="60" width="100" height="9" fill={L} />
      <rect x="50" y="54" width="20" height="21" rx="5" fill={YOLK} />
    </>
  ),
  key: (
    <>
      <circle cx="36" cy="60" r="26" fill={B} />
      <rect x="54" y="52" width="56" height="16" rx="8" fill={B} />
      <rect x="88" y="60" width="13" height="26" rx="5" fill={B} />
      <rect x="70" y="60" width="13" height="19" rx="5" fill={B} />
      <circle cx="36" cy="60" r="10" fill={W} />
    </>
  ),
  profile: (
    <>
      <circle cx="60" cy="36" r="24" fill={B} />
      <path d="M16 108c0-26 20-40 44-40s44 14 44 40Z" fill={B} />
      <circle cx="51" cy="28" r="6" {...shine} />
    </>
  ),
  settings: (
    <>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((r) => <rect key={r} x="51" y="6" width="18" height="26" rx="6" fill={B} transform={`rotate(${r} 60 60)`} />)}
      <circle cx="60" cy="60" r="38" fill={B} />
      <circle cx="60" cy="60" r="15" fill={W} />
    </>
  ),
  more: (
    <>
      <rect x="16" y="22" width="88" height="16" rx="8" fill={B} />
      <rect x="16" y="52" width="88" height="16" rx="8" fill={L} />
      <rect x="16" y="82" width="88" height="16" rx="8" fill={B} />
    </>
  ),
  install: (
    <>
      <path d="M16 78v18a10 10 0 0 0 10 10h68a10 10 0 0 0 10-10V78" fill="none" stroke={L} strokeWidth="14" strokeLinecap="round" />
      <rect x="52" y="10" width="16" height="50" rx="8" fill={B} />
      <path d="M32 48 60 78 88 48Z" fill={B} stroke={B} strokeWidth="10" strokeLinejoin="round" />
    </>
  ),
  bell: (
    <>
      <circle cx="60" cy="98" r="13" fill={L} />
      <rect x="53" y="8" width="14" height="20" rx="7" fill={B} />
      <path d="M60 18c-22 0-34 16-34 36 0 18-4 24-12 34h92c-8-10-12-16-12-34 0-20-12-36-34-36Z" fill={B} stroke={B} strokeWidth="6" strokeLinejoin="round" />
      <rect x="38" y="38" width="9" height="28" rx="4.5" {...shine} />
    </>
  ),
  logout: (
    <>
      <rect x="12" y="12" width="56" height="96" rx="14" fill={B} />
      <circle cx="54" cy="62" r="5" fill={W} />
      <path d="M60 60h44M88 42l18 18-18 18" fill="none" stroke={L} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
};

export function ClayIcon({ name, size = 60, tone, className }: { name: ClayIconName; size?: number; tone?: keyof typeof tones; className?: string }) {
  const t = tones[tone ?? clayTone[name]];
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} aria-hidden="true" focusable="false" className={cx("shrink-0 overflow-visible", className)} style={{ color: t.base, "--clay-light": t.light } as React.CSSProperties}>
      {glyph[name]}
    </svg>
  );
}
