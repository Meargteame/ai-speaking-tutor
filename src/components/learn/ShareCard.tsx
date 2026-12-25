"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";
import { useActiveCourse } from "@/lib/courseStore";

export type ShareData = {
  eyebrow: string;       // small line above the title
  title: string;         // the big line
  lines: string[];       // up to three short facts
  from?: string;         // gradient colours
  to?: string;
};

/** Draws the card to a square image so it can be shared or saved. `language` is the course's: "Spanish". */
async function drawCard(d: ShareData, language: string): Promise<Blob | null> {
  const size = 1080;
  const c = document.createElement("canvas");
  c.width = size; c.height = size;
  const g = c.getContext("2d");
  if (!g) return null;
  const grad = g.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, d.from ?? "#b9a4ff");
  grad.addColorStop(1, d.to ?? "#6a3fd8");
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  g.fillStyle = "rgba(255,255,255,0.16)";
  g.beginPath(); g.arc(size - 120, 140, 260, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.arc(80, size - 60, 200, 0, Math.PI * 2); g.fill();

  const font = "system-ui, -apple-system, Segoe UI, sans-serif";
  g.fillStyle = "#ffffff";
  g.textBaseline = "top";
  g.font = `700 40px ${font}`;
  g.fillText("VOQUILO", 90, 90);

  const wrap = (text: string, x: number, y: number, max: number, lh: number, f: string) => {
    g.font = f;
    const words = text.split(" ");
    let line = "";
    for (const w of words) {
      const t = line ? `${line} ${w}` : w;
      if (g.measureText(t).width > max && line) { g.fillText(line, x, y); y += lh; line = w; } else line = t;
    }
    if (line) { g.fillText(line, x, y); y += lh; }
    return y;
  };

  g.fillStyle = "rgba(255,255,255,0.85)";
  let y = wrap(d.eyebrow.toUpperCase(), 90, 300, size - 180, 56, `700 40px ${font}`);
  g.fillStyle = "#ffffff";
  y = wrap(d.title, 90, y + 20, size - 180, 110, `800 96px ${font}`) + 30;
  g.fillStyle = "rgba(255,255,255,0.95)";
  for (const l of d.lines.slice(0, 3)) y = wrap(l, 90, y, size - 180, 58, `600 44px ${font}`) + 8;
  g.fillStyle = "rgba(255,255,255,0.8)";
  g.font = `600 34px ${font}`;
  g.fillText(`Learning ${language} out loud with Voquilo`, 90, size - 120);
  return new Promise((r) => c.toBlob((b) => r(b), "image/png"));
}

/** A small card on screen, with a button that shares it as an image (or saves it). */
export function ShareCard({ data, className }: { data: ShareData; className?: string }) {
  const { meta } = useActiveCourse();
  const [state, setState] = useState<"idle" | "busy" | "saved" | "shared">("idle");

  const share = async () => {
    setState("busy");
    const blob = await drawCard(data, meta.language);
    if (!blob) { setState("idle"); return; }
    const file = new File([blob], "voquilo.png", { type: "image/png" });
    const text = `${data.title}. ${data.lines.join(" · ")}`;
    try {
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], text });
        setState("shared");
        return;
      }
    } catch { /* cancelled: fall through to saving */ return setState("idle"); }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "voquilo.png";
    a.click();
    URL.revokeObjectURL(a.href);
    setState("saved");
  };

  return (
    <div className={cx("overflow-hidden rounded-[24px] border-2 border-line", className)}>
      <div className="px-6 py-6 text-white" style={{ background: `linear-gradient(135deg, ${data.from ?? "#b9a4ff"}, ${data.to ?? "#6a3fd8"})` }}>
        <p className="text-[13px] font-bold tracking-[0.08em] uppercase opacity-90">{data.eyebrow}</p>
        <p className="mt-1 font-display text-3xl leading-tight text-balance">{data.title}</p>
        <ul className="mt-3 grid gap-1">
          {data.lines.map((l) => <li key={l} className="flex items-center gap-2"><Icon name="check" size={16} strokeWidth={3} />{l}</li>)}
        </ul>
      </div>
      <div className="flex items-center justify-between gap-3 bg-surface px-4 py-3">
        <p className="text-sm text-ink-muted" aria-live="polite">{state === "saved" ? "Saved as an image" : state === "shared" ? "Shared" : "Share it with a friend"}</p>
        <button type="button" onClick={share} disabled={state === "busy"} className="inline-flex h-10 items-center gap-2 rounded-xl border-2 border-line bg-surface px-4 font-bold text-accent-ink shadow-[3px_3px_0_var(--color-line)] transition-[translate,box-shadow] enabled:hover:translate-x-[1.5px] enabled:hover:translate-y-[1.5px] enabled:hover:shadow-[1.5px_1.5px_0_var(--color-line)] enabled:active:translate-x-[3px] enabled:active:translate-y-[3px] enabled:active:shadow-none disabled:opacity-60">
          <Icon name="share" size={16} /> Share
        </button>
      </div>
    </div>
  );
}
