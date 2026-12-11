"use client";

import Link from "next/link";
import { Buddy } from "@/components/buddy/Buddy";
import { SceneDecor, sceneGround } from "@/components/buddy/SceneDecor";
import { SpeechBubble } from "@/components/buddy/SpeechBubble";
import { pageClass } from "@/components/layout/AppNav";
import { FlowHeader } from "@/components/layout/FlowHeader";
import { buttonClasses } from "@/components/ui/Button";
import { cardClasses } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { useLocale } from "@/hooks/useLocale";
import { cx } from "@/lib/cx";
import { localeNames, locales, type Locale } from "@/lib/i18n";
import { format } from "@/lib/i18n/format";
import { learner } from "@/lib/mock/data";

const hello: Record<Locale, string> = { en: "Hello!", pt: "Olá!", es: "¡Hola!", id: "Halo!", vi: "Xin chào!" };

/** First run: meet the family, pick your language (the whole UI switches live), then the level check. */
export function WelcomeScreen() {
  const { locale, setLocale, t } = useLocale();
  const w = t.welcome;

  return (
    <div className="flex min-h-dvh flex-col">
      <FlowHeader step={1} total={2} />
      <main className={cx(pageClass, "grid gap-6 pt-5 pb-10 lg:grid-cols-12 lg:gap-8 lg:pt-8 lg:pb-20")}>
        <section aria-labelledby="welcome-title" className={cx(sceneGround, "flex flex-col lg:col-span-7")}>
          <SceneDecor glowAt="55% 78%" />
          <div className="flex flex-col items-start px-6 pt-8 md:px-10 lg:px-14 lg:pt-14">
            <h1 id="welcome-title" className="font-display text-[clamp(2.25rem,10.5vw,2.75rem)] font-extrabold leading-[1] tracking-[-0.02em] text-balance sm:text-6xl">
              {w.headline}
            </h1>
            <p className="mt-4 max-w-[34rem] text-ink-muted sm:text-lg md:text-xl">{w.intro}</p>
            <ul className="mt-6 flex flex-col gap-3">
              {[w.point1, w.point2, w.point3].map((point) => (
                <li key={point} className="flex items-center gap-3 font-bold sm:text-lg">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-success-soft text-success">
                    <Icon name="check" size={18} strokeWidth={2.75} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative mt-10 h-[250px] sm:h-[300px] lg:mt-auto lg:min-h-[340px]">
            <SpeechBubble className="absolute top-0 left-[8%] z-10 px-4 py-2.5 shadow-lg sm:left-[12%]" tailClassName="-bottom-1.5 right-8">
              <p className="font-display text-lg font-bold sm:text-xl">{format(w.hello, { tutor: learner.tutorName })}</p>
            </SpeechBubble>
            <Buddy kind="momo" mood="calm" className="absolute bottom-[30%] left-[63%] w-[13%] max-w-[90px]" />
            <Buddy kind="pip" mood="smile" className="absolute bottom-[7%] left-[5%] w-[22%] max-w-[150px]" />
            <Buddy kind="sunny" mood="grin" pose="cheer" className="absolute right-[5%] bottom-[6%] w-[21%] max-w-[140px]" />
            <Buddy kind="maya" mood="talk" pose="wave" className="absolute bottom-[9%] left-1/2 w-[38%] max-w-[240px] -translate-x-1/2 animate-float" />
          </div>
        </section>

        <section aria-labelledby="lang-title" className={cx(cardClasses(), "self-start lg:sticky lg:top-8 lg:col-span-5")}>
          <h2 id="lang-title" className="font-display text-3xl font-extrabold">
            {w.languageTitle}
          </h2>
          <p className="mt-1 text-ink-muted">{w.languageNote}</p>
          <fieldset className="mt-5">
            <legend className="sr-only">{w.languageTitle}</legend>
            <div className="flex flex-col gap-2.5">
              {locales.map((code) => {
                const on = code === locale;
                return (
                  <label
                    key={code}
                    className={cx(
                      "flex cursor-pointer items-center gap-4 rounded-3xl border-2 px-5 py-3.5 transition-colors duration-fast has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-focus",
                      on ? "border-primary bg-primary-soft" : "border-line hover:border-glow",
                    )}
                  >
                    <input type="radio" name="language" value={code} checked={on} onChange={() => setLocale(code)} className="sr-only" />
                    <span aria-hidden="true" className={cx("grid size-7 shrink-0 place-items-center rounded-full border-2", on ? "border-primary bg-primary text-on-primary" : "border-line bg-surface")}>
                      {on && <Icon name="check" size={16} strokeWidth={3} />}
                    </span>
                    <span lang={code} className="min-w-0 flex-1 font-display text-xl font-extrabold">
                      {localeNames[code]}
                    </span>
                    <span aria-hidden="true" lang={code} className="text-md font-bold text-ink-muted">
                      {hello[code]}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
          <Link href="/level-test" className={cx(buttonClasses("primary", "xl", true), "mt-6")}>
            {w.start}
            <Icon name="arrowRight" size={22} />
          </Link>
        </section>
      </main>
    </div>
  );
}
