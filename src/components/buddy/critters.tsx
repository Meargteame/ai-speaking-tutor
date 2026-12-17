"use client";

import { type CSSProperties, type ReactNode } from "react";

/**
 * The animal cast, drawn in one style: flat shapes, solid lighter and darker shades, big friendly eyes.
 *
 *   cat    Maya, the tutor: a slim purple sitting cat with a collar and gold tag
 *   frog   Pip: mint, eyes on top bumps, pale belly, folded back legs
 *   chick  Sunny: butter yellow, feather tuft, beak, little wings, orange feet
 *   fox    Momo: orange with a cream cheek mask and chest, bushy cream-tipped tail
 *
 * Every animal's face sits in the same place (eyes at y 60, x 83 and 117), so one mood engine
 * drives them all: eyes, brows, mouth, ear pose, body motion and an effect per mood.
 * Animation keyframes are `pcat-*` in globals.css. Reduced motion is handled globally;
 * `still` stops every loop (for tiny sizes).
 */

export type Species = "cat" | "frog" | "chick" | "fox";

export const CAT_MOODS = ["happy", "excited", "love", "laugh", "wink", "surprised", "sad", "sleepy", "thinking", "grumpy"] as const;
export type CatMood = (typeof CAT_MOODS)[number];
/** The ten moods, plus talk, listen and calm for conversations. */
export type CritterMood = CatMood | "talk" | "listen" | "calm";
export type CritterPose = "rest" | "wave" | "cheer" | "hold";

type Palette = { base: string; shade: string; light: string; pale: string; iris: string; irisRim: string };

const palettes: Record<Species, Palette> = {
  cat: { base: "#6a42d8", shade: "#4d2bb0", light: "#9b7cf6", pale: "#d2c4ff", iris: "#ffbe3d", irisRim: "#e98a10" },
  frog: { base: "#3dbb8c", shade: "#22946a", light: "#82e2ba", pale: "#d6f6e8", iris: "#ffd75a", irisRim: "#c3920f" },
  chick: { base: "#ffc93d", shade: "#eba213", light: "#ffe58c", pale: "#fff5cc", iris: "#ffffff", irisRim: "#e2bd5c" },
  fox: { base: "#f07a3e", shade: "#c75a22", light: "#ffa56e", pale: "#fff0e0", iris: "#ffbe3d", irisRim: "#c96a10" },
};

/** Flat 2D version for coloured banners: white with a soft tint of each animal's colour, no shading. */
const flatPalettes: Record<Species, Palette> = {
  cat: { base: "#ffffff", shade: "#e2d6ff", light: "#ffffff", pale: "#efe8ff", iris: "#ffffff", irisRim: "#c9b6ff" },
  frog: { base: "#ffffff", shade: "#c6efdd", light: "#ffffff", pale: "#e6f8ef", iris: "#ffffff", irisRim: "#a9e2c8" },
  chick: { base: "#ffffff", shade: "#ffeaa6", light: "#ffffff", pale: "#fff7d6", iris: "#ffffff", irisRim: "#f2d77a" },
  fox: { base: "#ffffff", shade: "#ffd6bf", light: "#ffffff", pale: "#fff0e6", iris: "#ffffff", irisRim: "#f5bd9c" },
};

/** Where the top of each head sits, for props such as the crown. */
export const critterTop: Record<Species, number> = { cat: 28, frog: 37, chick: 22, fox: 26 };

const GOLD = "#ffc83d";
const GOLD_DEEP = "#c98a00";
const PINK = "#ff9ec4";
const HEART = "#ff5d8f";
const MOUTH = "#3a1452";
const ANGER = "#ff5d6c";
const TEAR = "#7cc8ff";
const INK = "#1a0f3d";
const BEAK = "#ff9a3c";
const BEAK_DEEP = "#e0701c";

const loop = (name: string, seconds: number, origin: string, delay = 0): CSSProperties => ({
  animation: `${name} ${seconds}s ease-in-out ${delay}s infinite`,
  transformOrigin: origin,
});

const heart = (x: number, y: number, s: number) =>
  `M${x} ${y + s * 0.9} C${x - s * 1.6} ${y - s * 0.1} ${x - s * 0.8} ${y - s * 1.3} ${x} ${y - s * 0.4} C${x + s * 0.8} ${y - s * 1.3} ${x + s * 1.6} ${y - s * 0.1} ${x} ${y + s * 0.9} Z`;
const sparkle = (x: number, y: number, s: number) =>
  `M${x} ${y - s} Q${x} ${y} ${x + s} ${y} Q${x} ${y} ${x} ${y + s} Q${x} ${y} ${x - s} ${y} Q${x} ${y} ${x} ${y - s} Z`;

/** Per mood: body motion, tail speed, head tilt (a loop, or a held angle), ear pose (degrees outward) and blush. */
const moodPose: Record<CritterMood, { body: [string, number]; tail: number; tilt?: [string, number] | number; ears: number; blush: number }> = {
  happy: { body: ["pcat-breathe", 3.2], tail: 2.4, tilt: ["pcat-tilt", 7], ears: 0, blush: 0.6 },
  excited: { body: ["pcat-hop", 1.1], tail: 0.8, ears: -4, blush: 0.8 },
  love: { body: ["pcat-sway", 3], tail: 2, ears: 0, blush: 0.95 },
  laugh: { body: ["pcat-shake", 0.45], tail: 1.2, ears: 6, blush: 0.8 },
  wink: { body: ["pcat-breathe", 3.2], tail: 2.4, tilt: -8, ears: 0, blush: 0.6 },
  surprised: { body: ["pcat-jump", 2.2], tail: 1.4, ears: -6, blush: 0 },
  sad: { body: ["pcat-breathe", 5], tail: 6, ears: 22, blush: 0 },
  sleepy: { body: ["pcat-breathe", 4.6], tail: 6, ears: 14, blush: 0.4 },
  thinking: { body: ["pcat-breathe", 3.6], tail: 3, tilt: -8, ears: 0, blush: 0 },
  grumpy: { body: ["pcat-tremble", 2.4], tail: 0.8, ears: 34, blush: 0 },
  talk: { body: ["pcat-breathe", 2.4], tail: 2.4, ears: 0, blush: 0.6 },
  listen: { body: ["pcat-breathe", 3.2], tail: 3, tilt: 8, ears: -6, blush: 0.4 },
  calm: { body: ["pcat-breathe", 4.4], tail: 4, ears: 6, blush: 0.6 },
};

/* ───────────────────────── Face (shared by every animal) ───────────────────────── */

function Eyes({ mood, pal, gaze }: { mood: CritterMood; pal: Palette; gaze?: { x: number; y: number } }) {
  const gx = gaze ? gaze.x * 4 : 0;
  const gy = gaze ? gaze.y * 3 : 0;
  const shine = pal.iris === "#ffffff" ? GOLD : "#ffffff";
  const closedHappy = (x: number) => <path d={`M${x - 10} 62 Q${x} 50 ${x + 10} 62`} fill="none" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />;
  const closedSleep = (x: number) => <path d={`M${x - 10} 58 Q${x} 68 ${x + 10} 58`} fill="none" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />;
  const open = (x: number, px = 1, py = 1, r = 7.5) => (
    <g>
      <circle cx={x} cy="60" r="13" fill={pal.iris} stroke={pal.irisRim} strokeWidth="1.5" />
      <g style={gaze ? undefined : loop("pcat-look", 6, "100px 60px")}>
        <circle cx={x + px + gx} cy={60 + py + gy} r={r} fill={INK} />
        <circle cx={x + px + gx + 3} cy={60 + py + gy - 4} r={r > 5 ? 3 : 1.8} fill="#ffffff" />
        {r > 5 && <circle cx={x + px + gx - 2.5} cy={60 + py + gy + 3.5} r="1.4" fill="#ffffff" />}
      </g>
    </g>
  );
  const blinking = (children: ReactNode, origin = "100px 60px") => <g style={loop("pcat-blink", 4.6, origin)}>{children}</g>;

  switch (mood) {
    case "laugh":
    case "calm":
      return <g>{closedHappy(83)}{closedHappy(117)}</g>;
    case "sleepy":
      return <g>{closedSleep(83)}{closedSleep(117)}</g>;
    case "love":
      return (
        <g style={loop("pcat-beat", 0.9, "100px 60px")}>
          <path d={heart(83, 60, 11)} fill={HEART} />
          <path d={heart(117, 60, 11)} fill={HEART} />
          <circle cx="79" cy="55" r="2.4" fill="#ffffff" />
          <circle cx="113" cy="55" r="2.4" fill="#ffffff" />
        </g>
      );
    case "excited":
      return (
        <g style={loop("pcat-beat", 0.7, "100px 60px")}>
          <circle cx="83" cy="60" r="13" fill={pal.iris} stroke={pal.irisRim} strokeWidth="1.5" />
          <circle cx="117" cy="60" r="13" fill={pal.iris} stroke={pal.irisRim} strokeWidth="1.5" />
          <path d={sparkle(83, 60, 10)} fill={shine} />
          <path d={sparkle(117, 60, 10)} fill={shine} />
        </g>
      );
    case "wink":
      return <g>{blinking(open(83), "83px 60px")}{closedHappy(117)}</g>;
    case "surprised":
      return <g>{open(83, 0, 0, 4.5)}{open(117, 0, 0, 4.5)}</g>;
    case "thinking":
      return blinking(<>{open(83, 4, -5)}{open(117, 4, -5)}</>);
    case "listen":
      return blinking(<>{open(83, 4, 0)}{open(117, 4, 0)}</>);
    case "sad":
      return (
        <g>
          {open(83, 0, 4)}
          {open(117, 0, 4)}
          <path d="M66 44 L100 44 L100 50 L66 57 Z" fill={pal.base} />
          <path d="M100 44 L134 44 L134 57 L100 50 Z" fill={pal.base} />
          <path d="M70 55.5 L97 50.5 M103 50.5 L130 55.5" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        </g>
      );
    case "grumpy":
      return (
        <g>
          {open(83, 2, 3)}
          {open(117, -2, 3)}
          <path d="M66 44 L100 44 L100 59 L66 51 Z" fill={pal.base} />
          <path d="M100 44 L134 44 L134 51 L100 59 Z" fill={pal.base} />
          <path d="M70 51.5 L97 58 M103 58 L130 51.5" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
        </g>
      );
    default:
      return blinking(<>{open(83)}{open(117)}</>);
  }
}

function Brows({ mood }: { mood: CritterMood }) {
  const s = { stroke: INK, strokeWidth: 3, strokeLinecap: "round" as const, fill: "none" };
  if (mood === "sad") return <path d="M71 44 L93 39 M107 39 L129 44" {...s} />;
  if (mood === "grumpy") return <path d="M70 39 L95 46 M105 46 L130 39" {...s} />;
  if (mood === "thinking") return <path d="M72 44 L94 44 M106 40 Q118 33 130 39" {...s} />;
  if (mood === "surprised") return <path d="M72 40 Q83 34 94 40 M106 40 Q117 34 128 40" {...s} />;
  return null;
}

function Mouth({ mood }: { mood: CritterMood }) {
  const line = { fill: "none", stroke: INK, strokeWidth: 2.2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (mood) {
    case "excited":
    case "laugh":
      return (
        <g style={mood === "laugh" ? loop("pcat-chatter", 0.45, "100px 82px") : undefined}>
          <path d="M90 81 L110 81 Q108 95 100 95 Q92 95 90 81 Z" fill={MOUTH} />
          <ellipse cx="100" cy="91" rx="5" ry="2.8" fill={PINK} />
        </g>
      );
    case "talk":
      return (
        <g style={loop("pcat-chatter", 0.36, "100px 82px")}>
          <path d="M93 81 L107 81 Q106 91 100 91 Q94 91 93 81 Z" fill={MOUTH} />
          <ellipse cx="100" cy="88.5" rx="3.6" ry="2" fill={PINK} />
        </g>
      );
    case "surprised":
      return <ellipse cx="100" cy="86" rx="4.5" ry="5.5" fill={MOUTH} />;
    case "sad":
    case "grumpy":
      return <path d="M92 88 Q100 80 108 88" {...line} />;
    case "thinking":
      return <path d="M94 85 Q101 83 107 86" {...line} />;
    case "sleepy":
      return <ellipse cx="100" cy="84" rx="2.6" ry="2.2" fill={MOUTH} />;
    case "wink":
      return (
        <g>
          <path d="M101 83.5 Q104.5 92 108 83.5 Z" fill={HEART} />
          <path d="M92 81 Q96 87 100 82 Q104 87 108 81" {...line} />
        </g>
      );
    default:
      return <path d="M92 81 Q96 87 100 82 Q104 87 108 81" {...line} />;
  }
}

/** The chick's beak stands in for nose and mouth: closed, or open for big feelings and talking. */
function Beak({ mood }: { mood: CritterMood }) {
  const open = mood === "excited" || mood === "laugh" || mood === "talk" || mood === "surprised";
  const chatter = mood === "talk" || mood === "laugh";
  return (
    <g>
      {open ? (
        <g style={chatter ? loop("pcat-chatter", mood === "talk" ? 0.36 : 0.45, "100px 82px") : undefined}>
          <path d="M93 80 L107 80 L100 90 Z" fill={MOUTH} />
          <path d="M93 84 L107 84 L100 95 Z" fill={BEAK_DEEP} stroke={BEAK_DEEP} strokeWidth="2.5" strokeLinejoin="round" />
        </g>
      ) : (
        <path d="M94 81 L106 81 L100 87 Z" fill={BEAK_DEEP} stroke={BEAK_DEEP} strokeWidth="2.5" strokeLinejoin="round" />
      )}
      <path d="M91 73 L109 73 L100 82 Z" fill={BEAK} stroke={BEAK} strokeWidth="3" strokeLinejoin="round" />
      {(mood === "sad" || mood === "grumpy") && <path d="M90 92 Q100 88 110 92" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" opacity="0.5" />}
    </g>
  );
}

function Nose({ species }: { species: Species }) {
  if (species === "frog") return <g fill={palettes.frog.shade}><circle cx="95" cy="75" r="1.8" /><circle cx="105" cy="75" r="1.8" /></g>;
  if (species === "fox") return <path d="M95 73 L105 73 L100 79 Z" fill={INK} stroke={INK} strokeWidth="3" strokeLinejoin="round" />;
  return <path d="M96 74 L104 74 L100 79 Z" fill={PINK} stroke={PINK} strokeWidth="2.5" strokeLinejoin="round" />;
}

/** Effects around the head for each mood. */
function MoodFx({ mood, pal }: { mood: CritterMood; pal: Palette }): ReactNode {
  switch (mood) {
    case "love":
      return (
        <g fill={HEART}>
          <path d={heart(150, 44, 6)} style={loop("pcat-float", 2.4, "150px 44px")} />
          <path d={heart(52, 34, 5)} style={loop("pcat-float", 2.4, "52px 34px", 0.8)} />
          <path d={heart(160, 78, 4.5)} style={loop("pcat-float", 2.4, "160px 78px", 1.6)} />
        </g>
      );
    case "excited":
      return (
        <g fill={GOLD}>
          <path d={sparkle(48, 30, 8)} style={loop("pcat-twinkle", 1.4, "48px 30px")} />
          <path d={sparkle(154, 26, 9)} style={loop("pcat-twinkle", 1.4, "154px 26px", 0.5)} />
          <path d={sparkle(162, 74, 6)} style={loop("pcat-twinkle", 1.4, "162px 74px", 0.9)} />
        </g>
      );
    case "wink":
      return <path d={sparkle(142, 44, 7)} fill={GOLD} style={loop("pcat-twinkle", 2, "142px 44px")} />;
    case "laugh":
      return (
        <g fill={TEAR}>
          <path d="M66 62 Q62 70 66 72 Q70 70 66 62 Z" style={loop("pcat-tear", 1.2, "66px 62px")} />
          <path d="M134 62 Q130 70 134 72 Q138 70 134 62 Z" style={loop("pcat-tear", 1.2, "134px 62px", 0.6)} />
        </g>
      );
    case "surprised":
      return (
        <g style={loop("pcat-pop", 2.2, "152px 30px")}>
          <path d="M152 12 L152 32" stroke={ANGER} strokeWidth="6" strokeLinecap="round" />
          <circle cx="152" cy="42" r="3.6" fill={ANGER} />
        </g>
      );
    case "sad":
      return <path d="M72 70 Q67 80 72 83 Q77 80 72 70 Z" fill={TEAR} style={loop("pcat-tear", 2.4, "72px 70px")} />;
    case "sleepy":
      return (
        <g fill={pal.light} fontWeight="800" fontFamily="inherit">
          <text x="138" y="40" fontSize="14" style={loop("pcat-zzz", 3, "142px 36px")}>z</text>
          <text x="150" y="26" fontSize="18" style={loop("pcat-zzz", 3, "155px 20px", 1)}>z</text>
          <text x="162" y="10" fontSize="22" style={loop("pcat-zzz", 3, "168px 4px", 2)}>Z</text>
        </g>
      );
    case "thinking":
      return (
        <g>
          <circle cx="140" cy="40" r="3" fill={pal.light} style={loop("pcat-pop", 2.6, "140px 40px")} />
          <circle cx="148" cy="30" r="4.5" fill={pal.light} style={loop("pcat-pop", 2.6, "148px 30px", 0.2)} />
          <text x="152" y="22" fontSize="26" fontWeight="800" fill={pal.base} fontFamily="inherit" style={loop("pcat-pop", 2.6, "160px 12px", 0.4)}>?</text>
        </g>
      );
    case "grumpy":
      return (
        <g stroke={ANGER} strokeWidth="3.4" strokeLinecap="round" fill="none" style={loop("pcat-throb", 0.8, "146px 30px")}>
          <path d="M138 26 Q143 27 143 22" />
          <path d="M150 22 Q149 27 154 27" />
          <path d="M154 34 Q149 33 149 38" />
          <path d="M143 38 Q143 33 138 34" />
        </g>
      );
    default:
      return null;
  }
}

/* ───────────────────────── Bodies, heads, ears and tails ───────────────────────── */

function Tail({ species, pal, seconds }: { species: Species; pal: Palette; seconds: number }) {
  if (species === "cat")
    return (
      <g style={loop("pcat-tail", seconds, "126px 186px")}>
        <path d="M124 186 C162 192 180 168 170 144 C162 126 148 118 156 94" fill="none" stroke={pal.shade} strokeWidth="11" strokeLinecap="round" />
      </g>
    );
  if (species === "fox")
    return (
      <g style={loop("pcat-tail", seconds * 1.3, "126px 184px")}>
        <path d="M120 186 C160 198 190 172 180 136 C174 116 158 108 148 114 C162 130 164 152 150 168 C142 178 130 182 120 186 Z" fill={pal.base} />
        <path d="M180 136 C174 116 158 108 148 114 C155 120 160 130 161 140 C168 142 175 141 180 136 Z" fill={pal.pale} />
      </g>
    );
  if (species === "chick")
    return (
      <g style={loop("pcat-tail", seconds * 0.6, "138px 160px")}>
        <path d="M136 162 L162 146 L158 160 L168 162 L142 172 Z" fill={pal.shade} stroke={pal.shade} strokeWidth="4" strokeLinejoin="round" />
      </g>
    );
  return null;
}

function Body({ species, pal }: { species: Species; pal: Palette }) {
  if (species === "frog")
    return (
      <g>
        <ellipse cx="58" cy="176" rx="25" ry="14" fill={pal.shade} />
        <ellipse cx="142" cy="176" rx="25" ry="14" fill={pal.shade} />
        <path d="M100 92 C134 92 148 126 146 156 C145 180 126 192 100 192 C74 192 55 180 54 156 C52 126 66 92 100 92 Z" fill={pal.base} />
        <ellipse cx="100" cy="158" rx="29" ry="27" fill={pal.pale} />
        <circle cx="66" cy="132" r="5" fill={pal.light} />
        <circle cx="136" cy="142" r="4" fill={pal.light} />
        <circle cx="128" cy="120" r="3" fill={pal.light} />
        {[84, 116].map((x) => (
          <g key={x} fill={pal.shade}>
            <ellipse cx={x} cy="191" rx="13" ry="5" />
            <circle cx={x - 9} cy="192" r="3" />
            <circle cx={x} cy="194" r="3" />
            <circle cx={x + 9} cy="192" r="3" />
          </g>
        ))}
      </g>
    );
  if (species === "chick")
    return (
      <g>
        <ellipse cx="100" cy="148" rx="48" ry="44" fill={pal.base} />
        <ellipse cx="100" cy="160" rx="29" ry="26" fill={pal.pale} />
        <ellipse cx="55" cy="146" rx="10" ry="21" fill={pal.shade} transform="rotate(18 55 146)" />
        <ellipse cx="145" cy="146" rx="10" ry="21" fill={pal.shade} transform="rotate(-18 145 146)" />
        {[86, 114].map((x) => (
          <g key={x} fill={BEAK}>
            <ellipse cx={x} cy="191" rx="11" ry="5" />
            <circle cx={x - 7} cy="193" r="2.6" />
            <circle cx={x + 7} cy="193" r="2.6" />
          </g>
        ))}
      </g>
    );
  // cat and fox: a slim sitting body with haunches
  const fox = species === "fox";
  return (
    <g>
      <ellipse cx="74" cy="168" rx="20" ry="24" fill={pal.shade} />
      <ellipse cx="126" cy="168" rx="20" ry="24" fill={pal.shade} />
      <path d="M80 88 C70 114 64 144 66 170 C67 184 76 192 88 192 L112 192 C124 192 133 184 134 170 C136 144 130 114 120 88 Z" fill={pal.base} />
      {fox ? (
        <path d="M86 96 C80 118 82 148 92 178 L108 178 C118 148 120 118 114 96 Z" fill={pal.pale} />
      ) : (
        <path d="M86 106 C80 126 78 148 82 166" fill="none" stroke={pal.light} strokeWidth="5" strokeLinecap="round" opacity="0.55" />
      )}
      <path d="M100 136 L100 190" stroke={pal.shade} strokeWidth="2.5" strokeLinecap="round" />
      <ellipse cx="89" cy="192" rx="11" ry="5" fill={fox && pal.base !== "#ffffff" ? "#6b2f14" : fox ? pal.shade : pal.base} />
      <ellipse cx="111" cy="192" rx="11" ry="5" fill={fox && pal.base !== "#ffffff" ? "#6b2f14" : fox ? pal.shade : pal.base} />
    </g>
  );
}

function Ears({ species, pal, outward }: { species: Species; pal: Palette; outward: number }) {
  if (species === "frog") return null;
  if (species === "chick")
    return (
      <g style={loop("pcat-ear-r", 5, "102px 26px")}>
        <path d="M98 28 C90 16 95 5 103 13 C106 3 117 6 110 22 Z" fill={pal.base} stroke={pal.base} strokeWidth="3" strokeLinejoin="round" />
      </g>
    );
  const fox = species === "fox";
  const tipL = fox ? "M60 52 L63 4 L94 32 Z" : "M60 52 L67 12 L94 34 Z";
  const tipR = fox ? "M140 52 L137 4 L106 32 Z" : "M140 52 L133 12 L106 34 Z";
  const inL = fox ? "M69 42 L70 18 L85 32 Z" : "M69 42 L71 23 L85 34 Z";
  const inR = fox ? "M131 42 L130 18 L115 32 Z" : "M131 42 L129 23 L115 34 Z";
  return (
    <g>
      <g transform={`rotate(${-outward} 78 46)`}>
        <g style={loop("pcat-ear-l", 5, "78px 46px", 0.6)}>
          <path d={tipL} fill={pal.base} stroke={pal.base} strokeWidth="10" strokeLinejoin="round" />
          <path d={inL} fill={pal.pale} stroke={pal.pale} strokeWidth="5" strokeLinejoin="round" />
        </g>
      </g>
      <g transform={`rotate(${outward} 122 46)`}>
        <g style={loop("pcat-ear-r", 5, "122px 46px")}>
          <path d={tipR} fill={pal.base} stroke={pal.base} strokeWidth="10" strokeLinejoin="round" />
          <path d={inR} fill={pal.pale} stroke={pal.pale} strokeWidth="5" strokeLinejoin="round" />
        </g>
      </g>
    </g>
  );
}

function Head({ species, pal }: { species: Species; pal: Palette }) {
  if (species === "frog")
    return (
      <g>
        <ellipse cx="100" cy="76" rx="55" ry="30" fill={pal.base} />
        <circle cx="83" cy="56" r="19" fill={pal.base} />
        <circle cx="117" cy="56" r="19" fill={pal.base} />
        <path d="M70 44 C76 38 86 37 92 40 M108 40 C114 37 124 38 130 44" fill="none" stroke={pal.light} strokeWidth="4" strokeLinecap="round" />
      </g>
    );
  if (species === "chick")
    return (
      <g>
        <circle cx="100" cy="64" r="41" fill={pal.base} />
        <path d="M74 38 C84 30 112 29 122 36" fill="none" stroke={pal.light} strokeWidth="6" strokeLinecap="round" />
      </g>
    );
  if (species === "fox")
    return (
      <g>
        <path d="M56 58 C56 38 76 28 100 28 C124 28 144 38 144 58 C144 68 152 78 149 84 C137 93 118 99 100 99 C82 99 63 93 51 84 C48 78 56 68 56 58 Z" fill={pal.base} />
        <path d="M58 78 C70 71 88 73 100 82 C112 73 130 71 142 78 C134 91 118 99 100 99 C82 99 66 91 58 78 Z" fill={pal.pale} />
        <path d="M74 38 C84 32 104 31 114 34" fill="none" stroke={pal.light} strokeWidth="6" strokeLinecap="round" opacity="0.6" />
      </g>
    );
  return (
    <g>
      <path d="M56 64 C54 40 76 28 100 28 C124 28 146 40 144 64 C143 84 124 96 100 96 C76 96 57 84 56 64 Z" fill={pal.base} />
      <path d="M72 38 C82 32 104 31 114 34" fill="none" stroke={pal.light} strokeWidth="6" strokeLinecap="round" opacity="0.45" />
    </g>
  );
}

/** One animal, drawn into a 200×200 view box (a <g>, so callers can add props and effects on top). */
/** `pose` is accepted for older callers but no longer draws paws: the animals keep their paws down. */
export function Critter({ species, mood = "happy", gaze, flat = false }: { species: Species; mood?: CritterMood; pose?: CritterPose; gaze?: { x: number; y: number }; flat?: boolean }) {
  const pal = flat ? flatPalettes[species] : palettes[species];
  const p = moodPose[mood];
  const tilt =
    typeof p.tilt === "number"
      ? { transform: `rotate(${p.tilt}deg)`, transformOrigin: "100px 92px", transition: "transform 300ms" }
      : p.tilt
        ? loop(p.tilt[0], p.tilt[1], "100px 92px", 1.2)
        : undefined;
  return (
    <g>
      <Tail species={species} pal={pal} seconds={p.tail} />
      <g key={mood} style={loop(p.body[0], p.body[1], "100px 194px")}>
        <Body species={species} pal={pal} />
        <g style={tilt}>
          <Ears species={species} pal={pal} outward={p.ears} />
          <Head species={species} pal={pal} />
          <Eyes mood={mood} pal={pal} gaze={gaze} />
          <Brows mood={mood} />
          {p.blush > 0 && (
            <g fill={PINK} opacity={p.blush}>
              <ellipse cx="68" cy="78" rx="8" ry="4.5" />
              <ellipse cx="132" cy="78" rx="8" ry="4.5" />
            </g>
          )}
          {species === "chick" ? (
            <Beak mood={mood} />
          ) : (
            <>
              <Nose species={species} />
              <Mouth mood={mood} />
            </>
          )}
        </g>
        {species === "cat" && (
          <>
            <path d="M78 93 Q100 105 122 93" fill="none" stroke={pal.light} strokeWidth="7" strokeLinecap="round" />
            <g style={loop("pcat-tag", 2.4, "100px 100px")}>
              <circle cx="100" cy="107" r="6.5" fill={GOLD} stroke={GOLD_DEEP} strokeWidth="1.5" />
              <circle cx="100" cy="107" r="2.2" fill={GOLD_DEEP} />
            </g>
          </>
        )}
        <MoodFx mood={mood} pal={pal} />
      </g>
    </g>
  );
}
