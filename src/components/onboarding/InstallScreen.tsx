"use client";

import Link from "next/link";
import { Buddy } from "@/components/buddy/Buddy";
import { SceneDecor, sceneGround } from "@/components/buddy/SceneDecor";
import { pageClass } from "@/components/layout/AppNav";
import { FlowHeader } from "@/components/layout/FlowHeader";
import { buttonClasses } from "@/components/ui/Button";
import { cardClasses } from "@/components/ui/Card";
import { useLocale } from "@/hooks/useLocale";
import { cx } from "@/lib/cx";
import { useInstall } from "@/lib/install";

/** The app's home-screen icon, drawn large: what you'll see after installing. */
function AppIcon({ className }: { className?: string }) {
  const { t } = useLocale();
  return (
    <figure className={cx("flex flex-col items-center gap-3", className)}>
      <span className="grid aspect-square w-40 place-items-center rounded-[28%] bg-[linear-gradient(160deg,#FFFFFF,#E4D6FF)] shadow-glow lg:w-48">
        <Buddy kind="maya" mood="grin" className="w-[78%]" />
      </span>
      <figcaption className="rounded-full bg-surface px-4 py-1.5 font-display text-lg font-bold shadow-sm">{t.app.name}</figcaption>
    </figure>
  );
}

/** How to install the PWA on each platform, numbered and short. */
export function InstallScreen() {
  const { t } = useLocale();
  const i = t.install;
  const install = useInstall();
  const platforms = [
    { title: i.iphoneTitle, steps: [i.iphone1, i.iphone2, i.iphone3], ground: "bg-[linear-gradient(150deg,var(--color-pastel-lilac),var(--color-pastel-lilac-2))]" },
    { title: i.androidTitle, steps: [i.android1, i.android2, i.android3], ground: "bg-[linear-gradient(150deg,var(--color-pastel-mint),var(--color-pastel-mint-2))]" },
    { title: i.desktopTitle, steps: [i.desktop1, i.desktop2], ground: "bg-[linear-gradient(150deg,var(--color-pastel-butter),var(--color-pastel-butter-2))]" },
  ];

  return (
    <div className="flex min-h-dvh flex-col">
      <FlowHeader back="/course" />
      <main className={cx(pageClass, "pt-5 pb-10 lg:pt-8 lg:pb-20")}>
        <section aria-labelledby="install-title" className={cx(sceneGround, "grid items-center gap-6 px-6 py-8 md:px-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:px-14 lg:py-14")}>
          <SceneDecor glowAt="78% 50%" hill={false} />
          <div>
            <h1 id="install-title" className="font-display text-[clamp(2.25rem,10.5vw,2.75rem)] font-extrabold leading-[1] tracking-[-0.02em] text-balance sm:text-6xl">
              {i.title}
            </h1>
            <p className="mt-4 max-w-[34rem] text-ink-muted sm:text-lg md:text-xl">{i.intro}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              {install.state === "ready" ? (
                <button type="button" onClick={() => { void install.install(); }} className={buttonClasses("primary", "xl")}>Install Talkly</button>
              ) : (
                <Link href="/course" className={buttonClasses("primary", "xl")}>
                  {install.state === "installed" ? "Back to my course" : i.done}
                </Link>
              )}
              <Link href="/course" className={buttonClasses("secondary", "xl")}>
                {i.later}
              </Link>
            </div>
          </div>
          <AppIcon className="order-first lg:order-none" />
        </section>

        <ul className="mt-6 grid gap-4 md:grid-cols-3 lg:mt-8 lg:gap-5">
          {platforms.map((p) => (
            <li key={p.title} className={cx(cardClasses(), "p-6 md:p-8")}>
              <h2 className="font-display text-2xl font-extrabold">{p.title}</h2>
              <ol className="mt-4 flex flex-col gap-3">
                {p.steps.map((step, n) => (
                  <li key={step} className="flex items-center gap-3 text-lg">
                    <span className={cx("grid size-10 shrink-0 place-items-center rounded-full font-display text-xl font-extrabold", p.ground)}>{n + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
