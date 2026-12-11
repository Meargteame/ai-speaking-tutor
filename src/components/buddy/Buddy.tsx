"use client";

import { useId, type CSSProperties, type ReactNode } from "react";
import { cx } from "@/lib/cx";

/**
 * The Buddy family: our own characters (no shapes taken from the reference).
 * One family style (sparkle eyes, blush, bean arms, soft top light and a
 * shaded belly) with four silhouettes, so each friend reads at a glance:
 *
 *   maya  violet ghost with a wavy hem: the tutor
 *   pip   mint bean with a sprout
 *   sunny butter marshmallow with two antennae
 *   momo  peach round with bear ears
 *
 * Decorative: always aria-hidden (pages say what matters in text).
 * Colours are fixed brand colours; they look right on light and dark grounds.
 */

export type BuddyKind = "maya" | "pip" | "sunny" | "momo";
export type BuddyMood = "smile" | "talk" | "grin" | "worried" | "calm" | "wow" | "think" | "listen";
export type BuddyProp = "bowtie" | "coffee" | "bubble" | "suitcase" | "medal" | "crown" | "heart" | "key";
export type BuddyFx = "listen" | "think" | "sparkle";
export type BuddyPose = "rest" | "wave" | "cheer";
/** gloss: original 3D look. duotone: ENQOR icon style (22% tint + line).
 *  halftone: flat colour, halftone dots for shade. tile: duotone inside a round category tile. */
export type BuddyLook = "plush" | "gloss" | "duotone" | "halftone" | "tile" | "clay";

/** 3D clay colours in the ENQOR category hues: light (lit side), base, deep (shade). */
const clay: Record<BuddyKind, { light: string; base: string; deep: string }> = {
  maya: { light: "#a9c1ff", base: "#3f6ff0", deep: "#1a3aa6" },
  pip: { light: "#a6eadf", base: "#2db3a0", deep: "#0c6559" },
  sunny: { light: "#ffe7a0", base: "#f4b52c", deep: "#a86f00" },
  momo: { light: "#ffbe9c", base: "#e96f3e", deep: "#9e3a15" },
};

/** ENQOR category colours per friend: soft tile, mid fill, deep line. */
const enqor: Record<BuddyKind, { soft: string; mid: string; deep: string }> = {
  maya: { soft: "#dbe6fb", mid: "#7f9ff5", deep: "#1246cc" },
  pip: { soft: "#d9f1ef", mid: "#6cc3b8", deep: "#0f6e66" },
  sunny: { soft: "#fbf0c9", mid: "#f1c75a", deep: "#8a6100" },
  momo: { soft: "#fbe5d8", mid: "#f2a47f", deep: "#b4561b" },
};

const INK = "#23193F";
const BLUSH = "#FF7FA8";
const GOLD = "#FFC83D";

const palette: Record<BuddyKind, { top: string; bottom: string; deep: string }> = {
  maya: { top: "#A98BFF", bottom: "#7B52F2", deep: "#5C37D1" },
  pip: { top: "#86E8C4", bottom: "#38BF93", deep: "#22966F" },
  sunny: { top: "#FFE483", bottom: "#FFBE2E", deep: "#E89A10" },
  momo: { top: "#FFA48D", bottom: "#FF7459", deep: "#E4553A" },
};

type Geometry = { body: string; top: number; eyeY: number; gloss: [number, number] };

const geometry: Record<BuddyKind, Geometry> = {
  maya: {
    body: "M28 112 C28 64 58 26 100 26 C142 26 172 64 172 112 L172 166 C172 182 158 188 148 177 C138 166 124 166 116 177 C108 188 92 188 84 177 C76 166 62 166 52 177 C42 188 28 182 28 166 Z",
    top: 26,
    eyeY: 112,
    gloss: [68, 62],
  },
  pip: {
    body: "M100 58 C143 58 174 87 174 128 C174 164 143 184 100 184 C57 184 26 164 26 128 C26 87 57 58 100 58 Z",
    top: 58,
    eyeY: 124,
    gloss: [64, 86],
  },
  sunny: {
    body: "M100 54 C150 54 170 68 170 114 C170 162 150 184 100 184 C50 184 30 162 30 114 C30 68 50 54 100 54 Z",
    top: 54,
    eyeY: 120,
    gloss: [60, 80],
  },
  momo: {
    body: "M100 52 C145 52 172 86 172 126 C172 163 143 184 100 184 C57 184 28 163 28 126 C28 86 55 52 100 52 Z",
    top: 52,
    eyeY: 122,
    gloss: [64, 80],
  },
};

type Line = { stroke: string; strokeWidth: number; strokeLinejoin: "round" } | undefined;

/** Rotate an element around a point in SVG units (for the waving arm). */
const pivot = (x: number, y: number): CSSProperties => ({ transformBox: "view-box", transformOrigin: `${x}px ${y}px` });

/** A bean arm at `angle` degrees from a shoulder. */
function Arm({ x, y, angle, fill, line }: { x: number; y: number; angle: number; fill: string; line?: Line }) {
  const r = (angle * Math.PI) / 180;
  const cx = x + Math.cos(r) * 14;
  const cy = y + Math.sin(r) * 14;
  return <ellipse cx={cx} cy={cy} rx="16.5" ry="9.5" fill={fill} {...line} filter={fill.startsWith("url(") ? fill.replace(/cl\)$/, "sh)") : undefined} transform={`rotate(${angle} ${cx} ${cy})`} />;
}

/** Motion classes per mood (full class names so Tailwind can see them). */
const bodyMotion: Record<BuddyMood, string> = { smile: "animate-b-smile", talk: "animate-b-talk", grin: "animate-b-grin", wow: "animate-b-wow", think: "animate-b-think", calm: "animate-b-calm", worried: "animate-b-worried", listen: "animate-b-listen" };
const shadowMotion: Partial<Record<BuddyMood, string>> = { smile: "animate-sh-smile", grin: "animate-sh-grin", wow: "animate-sh-wow" };
const armL: Record<BuddyMood, string> = { smile: "animate-a-smile-l", talk: "animate-a-talk-l", grin: "animate-a-grin-l", wow: "animate-a-wow-l", think: "animate-a-think-l", calm: "animate-a-calm-l", worried: "animate-a-worried-l", listen: "animate-a-think-l" };
const armR: Record<BuddyMood, string> = { smile: "animate-a-smile-r", talk: "animate-a-talk-r", grin: "animate-a-grin-r", wow: "animate-a-wow-r", think: "animate-a-think-r", calm: "animate-a-calm-r", worried: "animate-a-worried-r", listen: "animate-a-smile-r" };
const eyeMotion: Partial<Record<BuddyMood, string>> = { think: "animate-e-think", worried: "animate-e-worried", talk: "animate-e-talk", wow: "animate-e-wow", grin: "animate-e-grin", listen: "animate-e-listen" };
const mouthMotion: Partial<Record<BuddyMood, string>> = { grin: "animate-mo-grin", wow: "animate-mo-wow", worried: "animate-mo-worried", smile: "animate-mo-smile" };

/** Friends blink out of step, so a group never blinks at once. */
const blinkDelay: Record<BuddyKind, string> = { maya: "0s", pip: "-0.9s", sunny: "-1.7s", momo: "-2.3s" };

function Face({ mood, eyeY, blink, delay, uid, is3d, gaze, plush, motion }: { mood: BuddyMood; eyeY: number; blink: boolean; delay: string; uid?: string; is3d?: boolean; gaze?: { x: number; y: number }; plush?: boolean; motion?: boolean }) {
  const l = 79;
  const r = 121;
  const my = eyeY + 17;
  const eyeRy = plush ? (mood === "wow" ? 10.5 : mood === "listen" ? 10.5 : 9) : mood === "wow" || mood === "listen" ? 14.5 : 13;
  const eyeRx = plush ? 7 : 10.5;
  const look = gaze ? { dx: gaze.x * 4.5, dy: gaze.y * 3.5 } : mood === "think" ? { dx: 2, dy: -2 } : { dx: 0, dy: 0 };

  const eyes =
    mood === "calm" ? (
      <g fill="none" stroke={INK} strokeWidth="4.2" strokeLinecap="round">
        <path d={`M${l - 9} ${eyeY + 1} Q${l} ${eyeY - 8} ${l + 9} ${eyeY + 1}`} />
        <path d={`M${r - 9} ${eyeY + 1} Q${r} ${eyeY - 8} ${r + 9} ${eyeY + 1}`} />
      </g>
    ) : (
      <g className={blink ? "animate-blink" : undefined} style={blink ? { animationDelay: delay } : undefined}>
        {[l, r].map((x) => (
          <g key={x} className={motion ? eyeMotion[mood] : undefined}>
            {is3d && (
              <>
                <ellipse cx={x} cy={eyeY + 1.5} rx="15" ry={eyeRy + 4} fill={`url(#${uid}ew)`} />
                <ellipse cx={x} cy={eyeY - eyeRy + 1} rx="13" ry="5" fill="#1b2a5c" opacity="0.18" filter={`url(#${uid}sb)`} />
              </>
            )}
            <g transform={`translate(${look.dx} ${look.dy})`}>
              <ellipse cx={x} cy={eyeY} rx={eyeRx} ry={eyeRy} fill={is3d ? `url(#${uid}ei)` : INK} />
              {is3d && <ellipse cx={x} cy={eyeY + 3} rx="6.5" ry={eyeRy - 5} fill="#3b5bd6" opacity="0.35" />}
              <circle cx={x + (plush ? 2.4 : 3.5)} cy={eyeY - (plush ? 3.4 : 5)} r={plush ? 2.7 : 4.3} fill="#fff" />
              {!plush && <circle cx={x - 3.6} cy={eyeY + 5.2} r="2" fill="#fff" />}
            </g>
          </g>
        ))}
      </g>
    );

  let mouth: ReactNode;
  switch (mood) {
    case "talk":
      mouth = (
        <g className={motion ? "animate-mouth-talk" : undefined}>
          <ellipse cx="100" cy={my + 3} rx="7" ry="8" fill={INK} />
          <ellipse cx="100" cy={my + 7.4} rx="4.2" ry="2.8" fill={BLUSH} />
        </g>
      );
      break;
    case "grin":
      mouth = (
        <>
          <path d={`M88 ${my - 2} Q100 ${my + 17} 112 ${my - 2} Z`} fill={INK} />
          <path d={`M94 ${my + 7} Q100 ${my + 3} 106 ${my + 7} Q100 ${my + 12} 94 ${my + 7} Z`} fill={BLUSH} />
        </>
      );
      break;
    case "worried":
      mouth = (
        <path d={`M93 ${my + 5} Q100 ${my - 1} 107 ${my + 5}`} fill="none" stroke={INK} strokeWidth="4.2" strokeLinecap="round" />
      );
      break;
    case "listen":
      mouth = <path d={`M95 ${my + 4} Q100 ${my + 6} 105 ${my + 4}`} fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />;
      break;
    case "wow":
      mouth = <ellipse cx="100" cy={my + 3} rx="5" ry="6" fill={INK} />;
      break;
    case "think":
      mouth = (
        <path d={`M94 ${my + 3} Q101 ${my + 6} 107 ${my + 1}`} fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      );
      break;
    default:
      mouth = (
        <path d={`M92 ${my} Q100 ${my + 9} 108 ${my}`} fill="none" stroke={INK} strokeWidth="4.2" strokeLinecap="round" />
      );
  }

  return (
    <>
      {eyes}
      {mood === "wow" && (
        <g fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" className={motion ? "animate-br-wow" : undefined}>
          <path d={`M${l - 9} ${eyeY - 22} Q${l} ${eyeY - 30} ${l + 9} ${eyeY - 22}`} />
          <path d={`M${r - 9} ${eyeY - 22} Q${r} ${eyeY - 30} ${r + 9} ${eyeY - 22}`} />
        </g>
      )}
      {mood === "listen" && (
        <g fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" className={motion ? "animate-br-wow" : undefined}>
          <path d={`M${l - 9} ${eyeY - 20} Q${l} ${eyeY - 25} ${l + 9} ${eyeY - 21}`} />
          <path d={`M${r - 9} ${eyeY - 21} Q${r} ${eyeY - 25} ${r + 9} ${eyeY - 20}`} />
        </g>
      )}
      {mood === "think" && (
        <g fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round">
          <path d={`M${l - 9} ${eyeY - 24} Q${l} ${eyeY - 32} ${l + 9} ${eyeY - 27}`} className={motion ? "animate-br-think" : undefined} />
          <path d={`M${r - 9} ${eyeY - 21} L${r + 9} ${eyeY - 22}`} />
        </g>
      )}
      {mood === "worried" && (
        <g fill="none" stroke={INK} strokeWidth="3.4" strokeLinecap="round">
          <path d={`M${l - 9} ${eyeY - 19} L${l + 7} ${eyeY - 23}`} />
          <path d={`M${r + 9} ${eyeY - 19} L${r - 7} ${eyeY - 23}`} />
        </g>
      )}
      <ellipse cx={l - 17} cy={eyeY + 16} rx="10.5" ry="6.5" fill={BLUSH} opacity={is3d ? 0.6 : 0.5} filter={is3d ? `url(#${uid}sb)` : undefined} className={motion && mood === "grin" ? "animate-bl-pulse" : undefined} />
      <ellipse cx={r + 17} cy={eyeY + 16} rx="10.5" ry="6.5" fill={BLUSH} opacity={is3d ? 0.6 : 0.5} filter={is3d ? `url(#${uid}sb)` : undefined} className={motion && mood === "grin" ? "animate-bl-pulse" : undefined} />
      <g className={motion ? mouthMotion[mood] : undefined}>{mouth}</g>
    </>
  );
}

/** Plush friends each wear one thing: headphones, round glasses, a leaf scarf, a little bow. */
function Accessory({ kind, eyeY }: { kind: BuddyKind; eyeY: number }) {
  const dark = "#2b2350";
  if (kind === "maya")
    return (
      <g>
        <path d="M31 104 C28 52 62 24 100 24 C138 24 172 52 169 104" fill="none" stroke={dark} strokeWidth="7" strokeLinecap="round" />
        <rect x="19" y="96" width="21" height="38" rx="10" fill={dark} />
        <rect x="160" y="96" width="21" height="38" rx="10" fill={dark} />
        <rect x="23" y="102" width="6" height="26" rx="3" fill="#fff" opacity="0.25" />
      </g>
    );
  if (kind === "sunny")
    return (
      <g fill="none" stroke={dark} strokeWidth="4" strokeLinecap="round">
        <circle cx="79" cy={eyeY} r="19" />
        <circle cx="121" cy={eyeY} r="19" />
        <path d={`M98 ${eyeY - 2} Q100 ${eyeY - 6} 102 ${eyeY - 2}`} />
      </g>
    );
  if (kind === "pip")
    return (
      <g strokeLinejoin="round">
        <path d="M100 166 L74 154 L74 180 Z" fill="#ff7459" />
        <path d="M100 166 L126 154 L126 180 Z" fill="#ff7459" />
        <circle cx="100" cy="166" r="7" fill="#e4553a" />
      </g>
    );
  return (
    <g>
      <g strokeLinejoin="round">
        <path d="M142 50 L162 40 L162 62 Z" fill="#ff5d8f" />
        <path d="M142 50 L122 40 L122 62 Z" fill="#ff5d8f" />
        <circle cx="142" cy="50" r="5.5" fill="#c93358" />
      </g>
    </g>
  );
}

function Prop({ prop, g, deep }: { prop: BuddyProp; g: Geometry; deep: string }) {
  const neck = g.eyeY + 38;
  switch (prop) {
    case "bowtie":
      return (
        <g>
          <path d={`M100 ${neck} L82 ${neck - 10} Q77 ${neck} 82 ${neck + 10} Z`} fill="url(#bowG)" />
          <path d={`M100 ${neck} L118 ${neck - 10} Q123 ${neck} 118 ${neck + 10} Z`} fill="url(#bowG)" />
          <defs>
            <linearGradient id="bowG" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ff9bb8" />
              <stop offset="1" stopColor="#e8336b" />
            </linearGradient>
          </defs>
          <circle cx="100" cy={neck} r="5" fill="#E8336B" />
        </g>
      );
    case "medal":
      return (
        <g>
          <path d={`M86 ${neck - 8} L100 ${neck + 10} L114 ${neck - 8}`} fill="none" stroke="#FF5C8A" strokeWidth="6" strokeLinejoin="round" />
          <circle cx="100" cy={neck + 18} r="12" fill={GOLD} />
          <circle cx="100" cy={neck + 18} r="8" fill="#FFE08A" />
          <path
            d={`M100 ${neck + 12} l1.9 4 4.3.6-3.1 3 .8 4.3-3.9-2.1-3.9 2.1.8-4.3-3.1-3 4.3-.6z`}
            fill="#E8A21A"
          />
        </g>
      );
    case "crown":
      return (
        <g>
          <path
            d={`M80 ${g.top + 8} L83 ${g.top - 14} L92 ${g.top - 3} L100 ${g.top - 19} L108 ${g.top - 3} L117 ${g.top - 14} L120 ${g.top + 8} Z`}
            fill={GOLD}
            stroke="#E8A21A"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <circle cx="100" cy={g.top - 3} r="3.4" fill="#FF5C8A" />
        </g>
      );
    case "coffee":
      return (
        <g>
          <path d="M176 94 q-5 -7 0 -14 M186 94 q-5 -7 0 -14" fill="none" stroke={INK} strokeOpacity="0.3" strokeWidth="3" strokeLinecap="round" />
          <path d="M166 100 h32 l-4 32 q-1 7 -8 7 h-8 q-7 0 -8 -7 Z" fill="#fff" />
          <path d="M167.4 111 h29.2 l-1.5 12 h-26.2 Z" fill="#B7764A" />
          <rect x="163" y="95" width="38" height="8" rx="4" fill="#F4ECFF" />
        </g>
      );
    case "suitcase":
      return (
        <g>
          <path d="M166 138 v-8 q0 -6 6 -6 h10 q6 0 6 6 v8" fill="none" stroke={deep} strokeWidth="4" />
          <rect x="156" y="136" width="42" height="48" rx="9" fill="#5A2EE0" />
          <rect x="164" y="136" width="5" height="48" fill="#7B57F2" />
          <rect x="185" y="136" width="5" height="48" fill="#7B57F2" />
          <circle cx="177" cy="166" r="7" fill={GOLD} />
          <circle cx="164" cy="186" r="3.5" fill={INK} />
          <circle cx="190" cy="186" r="3.5" fill={INK} />
        </g>
      );
    case "bubble":
      return (
        <g>
          <path d={`M150 ${g.top - 2} h40 q9 0 9 9 v14 q0 9 -9 9 h-26 l-9 8 v-8 h-5 q-9 0 -9 -9 v-14 q0 -9 9 -9 Z`} fill="#fff" />
          {[160, 170, 180].map((x) => (
            <circle key={x} cx={x} cy={g.top + 14} r="3.2" fill={INK} />
          ))}
        </g>
      );
    case "key":
      // A hotel key on a diamond fob, pinched in the right hand.
      return (
        <g>
          <path d="M197 94 Q201 103 208 112 Q201 121 197 130 Q193 121 186 112 Q193 103 197 94 Z" fill="#FF5C8A" />
          <circle cx="197" cy="101" r="2.4" fill="#fff" opacity="0.9" />
          <g fill="none" stroke={GOLD} strokeLinecap="round">
            <circle cx="197" cy="134" r="3.6" strokeWidth="2.6" />
            <circle cx="197" cy="144" r="6.5" strokeWidth="4.2" />
            <path d="M197 150.5 V170 M197 162 h6 M197 168 h5" strokeWidth="4.2" />
          </g>
        </g>
      );
    case "heart":
      return (
        <path
          d={`M36 ${g.top + 22} c-7 -8 -20 -3 -18 8 c2 9 18 18 18 18 s16 -9 18 -18 c2 -11 -11 -16 -18 -8 z`}
          fill="#FF5C8A"
        />
      );
  }
}

function Fx({ fx, g }: { fx: BuddyFx; g: Geometry }) {
  if (fx === "listen") {
    return (
      <g fill="none" stroke="#6A3DF0" strokeWidth="4.5" strokeLinecap="round">
        <path d={`M182 ${g.eyeY - 16} Q192 ${g.eyeY} 182 ${g.eyeY + 16}`} className="animate-dot" />
        <path d={`M194 ${g.eyeY - 28} Q210 ${g.eyeY} 194 ${g.eyeY + 28}`} className="animate-dot" style={{ animationDelay: "0.25s" }} />
      </g>
    );
  }
  if (fx === "think") {
    const t = Math.max(g.top, 48);
    return (
      <g>
        <circle cx="160" cy={t + 6} r="5" fill="#fff" />
        <circle cx="172" cy={t - 6} r="7" fill="#fff" />
        <path d={`M170 ${t - 34} h28 q9 0 9 9 v4 q0 9 -9 9 h-28 q-9 0 -9 -9 v-4 q0 -9 9 -9 Z`} fill="#fff" />
        {[176, 184, 192].map((x, i) => (
          <circle key={x} cx={x} cy={t - 23} r="2.8" fill={INK} className="animate-dot" style={{ animationDelay: `${i * 0.18}s` }} />
        ))}
      </g>
    );
  }
  const star = (x: number, y: number, s: number, fill: string) => (
    <path
      key={`${x}-${y}`}
      d={`M${x} ${y - s} Q${x + s * 0.2} ${y - s * 0.2} ${x + s} ${y} Q${x + s * 0.2} ${y + s * 0.2} ${x} ${y + s} Q${x - s * 0.2} ${y + s * 0.2} ${x - s} ${y} Q${x - s * 0.2} ${y - s * 0.2} ${x} ${y - s}Z`}
      fill={fill}
    />
  );
  return (
    <g>
      {star(22, g.top + 18, 9, GOLD)}
      {star(182, g.top + 4, 7, "#A58BFF")}
      {star(190, g.eyeY + 34, 6, GOLD)}
      {star(14, g.eyeY + 22, 5, "#A58BFF")}
    </g>
  );
}

/** Little effects that go with each mood. Timed to the same beat as the body. */
function MoodFx({ mood, g, dark, soft }: { mood: BuddyMood; g: Geometry; dark: string; soft: string }) {
  const star = (x: number, y: number, s: number, fill: string, cls: string, d: string, t?: string) => (
    <path
      key={`${x}-${y}`}
      className={cls}
      style={{ "--d": d, "--t": t } as CSSProperties}
      d={`M${x} ${y - s} Q${x + s * 0.2} ${y - s * 0.2} ${x + s} ${y} Q${x + s * 0.2} ${y + s * 0.2} ${x} ${y + s} Q${x - s * 0.2} ${y + s * 0.2} ${x - s} ${y} Q${x - s * 0.2} ${y - s * 0.2} ${x} ${y - s}Z`}
      fill={fill}
    />
  );
  const top = g.top;
  switch (mood) {
    case "smile":
      return <g>{star(168, top + 18, 8, GOLD, "animate-fx-twinkle", "0s")}{star(34, top + 40, 6, "#A58BFF", "animate-fx-twinkle", "2.6s")}</g>;
    case "talk":
      return (
        <g fill="none" stroke={dark} strokeWidth="4.5" strokeLinecap="round">
          {[0, 0.28, 0.56].map((d, i) => (
            <path key={d} d={`M${180 + i * 9} ${g.eyeY - 8 - i * 4} Q${190 + i * 9} ${g.eyeY + 6} ${180 + i * 9} ${g.eyeY + 20 + i * 4}`} className="animate-fx-arc" style={{ "--d": `${d}s` } as CSSProperties} />
          ))}
        </g>
      );
    case "grin":
      return (
        <g>
          {star(22, top + 40, 9, GOLD, "animate-fx-star", "0.45s")}
          {star(180, top + 30, 8, "#FF5D8F", "animate-fx-star", "0.55s")}
          {star(52, top - 2, 6, "#A58BFF", "animate-fx-star", "0.5s")}
          {star(150, top - 6, 7, GOLD, "animate-fx-star", "0.6s")}
          {star(190, top + 70, 5, "#2FBF8F", "animate-fx-star", "0.65s")}
        </g>
      );
    case "wow":
      return (
        <g>
          <g stroke={dark} strokeWidth="5" strokeLinecap="round" fill="none">
            {[[-22, 0], [-18, -18], [-18, 18]].map(([dx, dy], i) => (
              <path key={i} d={`M${28 + dx * 0.2} ${g.eyeY - 6 + dy} l${dx * 0.6} ${dy * 0.6 - 0}`} className="animate-fx-burst" />
            ))}
            {[[22, 0], [18, -18], [18, 18]].map(([dx, dy], i) => (
              <path key={i} d={`M${172 + dx * 0.2} ${g.eyeY - 6 + dy} l${dx * 0.6} ${dy * 0.6}`} className="animate-fx-burst" />
            ))}
          </g>
          <g className="animate-fx-bang">
            <rect x="94" y={top - 34} width="12" height="22" rx="6" fill="#FF5D8F" />
            <circle cx="100" cy={top - 4} r="6.5" fill="#FF5D8F" />
          </g>
        </g>
      );
    case "think":
      return (
        <g fill="#fff" stroke={dark} strokeWidth="3">
          {[[150, top + 4, 4.5, "0s"], [163, top - 12, 7, "0.35s"], [180, top - 34, 11, "0.7s"]].map(([x, y, rr, d]) => (
            <circle key={String(x)} cx={x as number} cy={y as number} r={rr as number} className="animate-fx-dot" style={{ "--d": d as string } as CSSProperties} />
          ))}
        </g>
      );
    case "worried":
      return (
        <g className="animate-fx-drop">
          <path d={`M146 ${g.eyeY - 44} q-8 12 -8 18 a8 8 0 0 0 16 0 q0 -6 -8 -18 Z`} fill="#7CC8FF" stroke="#3E9BE0" strokeWidth="2.5" strokeLinejoin="round" />
        </g>
      );
    case "listen":
      return (
        <g fill="none" stroke={dark} strokeWidth="4.5" strokeLinecap="round">
          {[0, 0.3, 0.6].map((d, i) => (
            <path key={d} d={`M${176 + i * 10} ${g.eyeY - 14 - i * 4} Q${164 + i * 10} ${g.eyeY} ${176 + i * 10} ${g.eyeY + 14 + i * 4}`} className="animate-fx-arc-in" style={{ "--d": `${d}s` } as CSSProperties} />
          ))}
        </g>
      );
    case "calm":
      return (
        <g fill={soft} opacity="0.9" stroke="none">
          {[[28, 150, 5, "0s", "5s"], [176, 130, 4, "1.6s", "6s"], [40, 108, 3.5, "3.1s", "5.5s"], [168, 168, 6, "4.2s", "6.5s"]].map(([x, y, rr, d, t]) => (
            <circle key={String(x)} cx={x as number} cy={y as number} r={rr as number} className="animate-fx-float" style={{ "--d": d as string, "--t": t as string } as CSSProperties} />
          ))}
        </g>
      );
  }
}

export function Buddy({
  kind = "maya",
  mood = "smile",
  pose = "rest",
  prop,
  fx,
  blink = true,
  look = "plush",
  gaze,
  className,
}: {
  kind?: BuddyKind;
  mood?: BuddyMood;
  pose?: BuddyPose;
  prop?: BuddyProp;
  fx?: BuddyFx;
  /** Turn off for tiny sizes and static places. */
  blink?: boolean;
  look?: BuddyLook;
  /** -1..1 each axis: where the eyes look (follows the pointer in the hero). */
  gaze?: { x: number; y: number };
  className?: string;
}) {
  const uid = useId();
  const g = geometry[kind];
  const c = palette[kind];
  const holds = prop === "coffee" || prop === "key";
  const is3d = look === "clay";
  const k = clay[kind];
  const plush = look === "plush";
  const flat = look !== "gloss" && !plush && !is3d;
  const e = enqor[kind];
  const lined = look === "duotone" || look === "tile";
  const line: Line = lined ? { stroke: e.deep, strokeWidth: 5, strokeLinejoin: "round" } : undefined;
  // Fills: duotone = white with a 22% deep tint (drawn as a mix), halftone = flat mid.
  const tint = `color-mix(in srgb, ${e.deep} 22%, #fff)`;
  const bodyFill = is3d ? `url(#${uid}cb)` : !flat ? `url(#${uid}b)` : lined ? tint : e.mid;
  const limbFill = is3d ? `url(#${uid}cl)` : !flat ? c.bottom : lined ? tint : e.mid;
  const footFill = is3d ? `url(#${uid}cf)` : !flat ? c.deep : lined ? tint : e.deep;
  const earInner = is3d ? k.light : !flat ? "#FFB3A0" : lined ? "#fff" : e.soft;
  const accent = is3d ? k.deep : !flat ? c.deep : e.deep;
  const shade3d = is3d ? { filter: `url(#${uid}sh)` } : {};
  const inner = (
    <>

      {look !== "tile" && (
        <g className={blink ? shadowMotion[mood] : undefined}>
          <ellipse cx="100" cy="190" rx={is3d ? 62 : 54} ry={is3d ? 9 : 6.5} fill={INK} opacity={is3d ? 0.18 : flat ? 0.06 : 0.1} filter={is3d ? `url(#${uid}bl)` : undefined} />
          {is3d && <ellipse cx="100" cy="188" rx="40" ry="4.5" fill={INK} opacity="0.3" filter={`url(#${uid}sb)`} />}
        </g>
      )}

      <g filter={plush ? `url(#${uid}fz)` : undefined}>
      {/* behind the body: ears, antennae, feet, arms */}
      {kind === "momo" && (
        <g>
          {[62, 138].map((x) => (
            <g key={x}>
              <circle cx={x} cy="64" r="19" fill={limbFill} {...line} {...shade3d} />
              <circle cx={x} cy="64" r="9.5" fill={earInner} />
            </g>
          ))}
        </g>
      )}
      {kind === "sunny" && (
        <g {...shade3d} stroke={accent} strokeWidth={flat ? 5 : 4.5} strokeLinecap="round">
          <path d="M84 58 L74 34" />
          <path d="M116 58 L126 34" />
          <circle cx="73" cy="31" r="7.5" fill={flat ? (lined ? tint : e.mid) : GOLD} stroke={lined ? e.deep : "none"} />
          <circle cx="127" cy="31" r="7.5" fill={flat ? (lined ? tint : e.mid) : GOLD} stroke={lined ? e.deep : "none"} />
        </g>
      )}
      {kind !== "maya" && (
        <>
          <ellipse cx="80" cy="182" rx="16" ry="9" fill={footFill} {...line} {...shade3d} />
          <ellipse cx="120" cy="182" rx="16" ry="9" fill={footFill} {...line} {...shade3d} />
        </>
      )}
      </g>
      {/* arms: each with its own small fuzz filter so they can move on their own */}
      <g filter={plush ? `url(#${uid}fz)` : undefined}>
        <g className={pose === "wave" ? "animate-wave" : blink ? (pose === "cheer" ? "animate-a-cheer" : armL[mood]) : undefined} style={pivot(36, 134)}>
          <Arm x={36} y={134} angle={pose === "wave" ? -140 : pose === "cheer" ? -130 : 150} fill={limbFill} line={line} />
        </g>
      </g>
      <g filter={plush ? `url(#${uid}fz)` : undefined}>
        <g className={blink ? (pose === "cheer" ? "animate-a-cheer" : pose === "rest" && !holds ? armR[mood] : undefined) : undefined} style={pivot(164, 134)}>
          <Arm x={164} y={134} angle={pose === "cheer" ? -50 : holds ? -12 : 30} fill={limbFill} line={line} />
        </g>
      </g>
      <g filter={plush ? `url(#${uid}fz)` : undefined}>
      {/* body, belly shade, top light, gloss */}
      <path d={g.body} fill={bodyFill} {...shade3d} />
      {is3d && (
        <g clipPath={`url(#${uid}c)`}>
          <ellipse cx="72" cy={g.top + 34} rx="34" ry="22" fill="#fff" opacity="0.38" filter={`url(#${uid}bl)`} />
          {/* rim light along the lower-right edge (light from behind) */}
          <path d={g.body} fill="none" stroke={k.light} strokeWidth="9" opacity="0.55" filter={`url(#${uid}sb)`} transform="translate(-5 -6)" />
          <path d={g.body} fill="none" stroke="#fff" strokeWidth="2.5" opacity="0.25" filter={`url(#${uid}sb)`} transform="translate(-3 -3)" />
          {/* sharp specular + secondary glint */}
          <ellipse cx={g.gloss[0]} cy={g.gloss[1]} rx="11" ry="6" fill="#fff" opacity="0.75" transform={`rotate(-32 ${g.gloss[0]} ${g.gloss[1]})`} filter={`url(#${uid}sb)`} />
          <circle cx={g.gloss[0] + 15} cy={g.gloss[1] - 9} r="2.6" fill="#fff" opacity="0.8" />
          <rect width="200" height="200" filter={`url(#${uid}gr)`} opacity="0.07" />
        </g>
      )}
      {!flat && !is3d && (
        <>
          <g clipPath={`url(#${uid}c)`}>
            <ellipse cx="100" cy="198" rx="96" ry="42" fill={c.deep} opacity="0.32" />
            <ellipse cx="78" cy={g.top + 40} rx="62" ry="48" fill={`url(#${uid}h)`} />
          </g>
          {!plush && <ellipse cx={g.gloss[0]} cy={g.gloss[1]} rx="15" ry="9" fill="#fff" opacity="0.72" transform={`rotate(-32 ${g.gloss[0]} ${g.gloss[1]})`} />}
          {!plush && <circle cx={g.gloss[0] + 18} cy={g.gloss[1] - 10} r="3.6" fill="#fff" opacity="0.65" />}
        </>
      )}
      {look === "halftone" && (
        <rect x="0" y="0" width="200" height="200" fill={`url(#${uid}d)`} clipPath={`url(#${uid}c)`} mask={`url(#${uid}m)`} />
      )}
      {lined && <path d={g.body} fill="none" {...line} />}
      </g>

      {kind === "pip" && (
        <g {...shade3d}>
          <path d="M100 60 C100 50 102 42 106 36" fill="none" stroke={accent} strokeWidth="4.5" strokeLinecap="round" />
          <path d="M104 40 C94 27 78 27 72 35 C82 44 96 46 104 40 Z" fill={is3d ? `url(#${uid}cl)` : flat ? (lined ? tint : e.mid) : "#5FDCAA"} {...line} />
          <path d="M106 38 C112 21 131 17 139 25 C131 36 116 40 106 38 Z" fill={is3d ? `url(#${uid}cl)` : flat ? (lined ? tint : e.mid) : "#86EDC5"} {...line} />
        </g>
      )}

      <Face mood={mood} eyeY={g.eyeY} blink={blink} delay={blinkDelay[kind]} uid={uid} is3d={is3d} gaze={gaze} plush={plush} motion={blink} />
      {plush && <Accessory kind={kind} eyeY={g.eyeY} />}
      {prop && (
        <g {...shade3d}>
          <Prop prop={prop} g={g} deep={is3d ? k.deep : c.deep} />
        </g>
      )}
      {fx && <Fx fx={fx} g={g} />}
      {blink && !fx && <MoodFx mood={mood} g={g} dark={c.deep} soft={c.top} />}
    </>
  );

  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" focusable="false" className={cx("overflow-visible", className, blink && `${bodyMotion[mood]} motion-reduce:animate-none`)}>
      <defs>
        <linearGradient id={`${uid}b`} x1="0.25" y1="0" x2="0.55" y2="1">
          <stop offset="0" stopColor={c.top} />
          <stop offset="1" stopColor={c.bottom} />
        </linearGradient>
        <radialGradient id={`${uid}h`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <clipPath id={`${uid}c`}>
          <path d={g.body} />
        </clipPath>
        {/* 3D clay: lit top-left, shade bottom-right, inner edge darkening, grain */}
        <radialGradient id={`${uid}cb`} cx="0.36" cy="0.3" r="0.8">
          <stop offset="0" stopColor={k.light} />
          <stop offset="0.45" stopColor={k.base} />
          <stop offset="1" stopColor={k.deep} />
        </radialGradient>
        <radialGradient id={`${uid}cl`} cx="0.35" cy="0.3" r="0.9">
          <stop offset="0" stopColor={k.light} />
          <stop offset="0.5" stopColor={k.base} />
          <stop offset="1" stopColor={k.deep} />
        </radialGradient>
        <radialGradient id={`${uid}cf`} cx="0.4" cy="0.3" r="0.9">
          <stop offset="0" stopColor={k.base} />
          <stop offset="1" stopColor={k.deep} />
        </radialGradient>
        <radialGradient id={`${uid}ew`} cx="0.4" cy="0.35" r="0.7">
          <stop offset="0.6" stopColor="#ffffff" />
          <stop offset="1" stopColor="#dfe3ea" />
        </radialGradient>
        <radialGradient id={`${uid}ei`} cx="0.4" cy="0.35" r="0.75">
          <stop offset="0" stopColor="#4a4f5c" />
          <stop offset="0.7" stopColor="#1b1d24" />
          <stop offset="1" stopColor="#0d0e12" />
        </radialGradient>
        <filter id={`${uid}sb`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="1.8" />
        </filter>
        <filter id={`${uid}bl`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <filter id={`${uid}sh`} x="-20%" y="-20%" width="140%" height="140%">
          {/* inner shadow: darker rim on the lower right, light rim on the upper left */}
          <feOffset in="SourceAlpha" dx="-5" dy="-7" result="o" />
          <feGaussianBlur in="o" stdDeviation="6" result="b" />
          <feComposite in="SourceAlpha" in2="b" operator="out" result="rim" />
          <feFlood floodColor="#000" floodOpacity="0.28" />
          <feComposite in2="rim" operator="in" result="dark" />
          <feOffset in="SourceAlpha" dx="4" dy="5" result="o2" />
          <feGaussianBlur in="o2" stdDeviation="4" result="b2" />
          <feComposite in="SourceAlpha" in2="b2" operator="out" result="rim2" />
          <feFlood floodColor="#fff" floodOpacity="0.35" />
          <feComposite in2="rim2" operator="in" result="lite" />
          <feMerge>
            <feMergeNode in="SourceGraphic" />
            <feMergeNode in="dark" />
            <feMergeNode in="lite" />
          </feMerge>
        </filter>
        <filter id={`${uid}fz`} x="-8%" y="-8%" width="116%" height="116%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.07" numOctaves="2" seed="4" result="w" />
          <feDisplacementMap in="SourceGraphic" in2="w" scale="3.5" xChannelSelector="R" yChannelSelector="G" result="d1" />
          <feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="1" seed="9" result="w2" />
          <feDisplacementMap in="d1" in2="w2" scale="3" xChannelSelector="G" yChannelSelector="R" result="d" />
          <feTurbulence type="fractalNoise" baseFrequency="1.2" numOctaves="2" seed="7" result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -1.8 0.95" result="fur" />
          <feComposite in="fur" in2="d" operator="in" result="fzin" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.1  0 0 0 0 0.05  0 0 0 0 0.25  0 0 0 1.3 -0.72" result="dk" />
          <feComposite in="dk" in2="d" operator="in" result="dkin" />
          <feMerge><feMergeNode in="d" /><feMergeNode in="fzin" /><feMergeNode in="dkin" /></feMerge>
        </filter>
        <filter id={`${uid}gr`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <pattern id={`${uid}d`} width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="3.5" cy="3.5" r="1.7" fill={e.deep} />
        </pattern>
        <radialGradient id={`${uid}mg`} cx="0.85" cy="0.95" r="0.75">
          <stop offset="0" stopColor="#fff" stopOpacity="0.9" />
          <stop offset="0.6" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id={`${uid}m`}>
          <rect width="200" height="200" fill={`url(#${uid}mg)`} />
        </mask>
      </defs>
      {look === "tile" ? (
        <>
          <circle cx="100" cy="100" r="100" fill={e.soft} />
          <g transform="translate(100 108) scale(0.68) translate(-100 -100)">{inner}</g>
        </>
      ) : (
        inner
      )}
    </svg>
  );
}
