"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { ComponentProps, ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import { useAccount } from "@/lib/account";
import { cx } from "@/lib/cx";
import { SETTINGS_SECTIONS, sectionOfPath, settingsHref, type SettingsSectionId } from "@/lib/settingsRoutes";
import { AppPage, Banner, SideIcon, SidePanel, sideFocus, sideRow } from "../ui";

const ICONS: Record<SettingsSectionId, ComponentProps<typeof SideIcon>["name"]> = { account: "profile", learning: "book", reminders: "bell", sound: "headphones", appearance: "settings", memory: "smalltalk", progress: "chart" };

/** Back to the page the learner came from, or to the course when Settings was opened directly. */
function BackButton({ className }: { className?: string }) {
  const router = useRouter();
  const back = () => {
    // Only entries from this site count, so Back never leaves Voquilo. Browsers without the Navigation API go to the course.
    const nav = (window as { navigation?: { canGoBack: boolean } }).navigation;
    if (nav?.canGoBack) router.back();
    else router.push("/course");
  };
  return (
    <button type="button" onClick={back} className={cx("inline-flex items-center gap-2 font-bold transition-colors", className)}>
      <Icon name="back" size={22} strokeWidth={2.5} /> Back
    </button>
  );
}

/** Takes the main sidebar's place in Settings: Back, then the sections. Always full width, since the names are the point. */
function SettingsSidebar({ active }: { active: SettingsSectionId | null }) {
  return (
    <SidePanel label="Settings">
      <BackButton className={cx("h-[46px] self-start rounded-[16px] pr-4 pl-2 text-lg text-[#ffffff] hover:bg-side-deep", sideFocus)} />
      <p className="px-3 font-display text-2xl text-[#ffffff]">Settings</p>
      <nav aria-label="Settings sections" className="grid gap-[5px]">
        {SETTINGS_SECTIONS.map((s) => (
          // Replaces the address, so Back leaves Settings instead of stepping through its sections.
          <Link key={s.id} href={settingsHref(s.id)} replace aria-current={s.id === active ? "page" : undefined} className={sideRow(s.id === active)}>
            <SideIcon name={ICONS[s.id]} /> {s.label}
          </Link>
        ))}
      </nav>
    </SidePanel>
  );
}

/**
 * The frame every Settings page shares: the Maya banner, the section list in
 * the sidebar (desktop) and the privacy links. On a phone the section list is the
 * /settings page itself, and each section page gets a back arrow to it.
 */
export function SettingsShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const active = sectionOfPath(pathname);
  const { signedIn } = useAccount();
  const current = SETTINGS_SECTIONS.find((s) => s.id === active);

  return (
    <AppPage current="settings" wide side={<SettingsSidebar active={active} />}>
      {!current && <BackButton className="mb-3 -ml-2 h-11 rounded-xl pr-3 pl-1 text-accent-ink hover:bg-surface-2 lg:hidden" />}
      <div className={cx(active && "max-lg:hidden")}>
        <Banner title="Make it yours" kind="maya" note={signedIn ? "Changes save as you make them, to your account." : "Changes save as you make them, on this device."} />
      </div>
      {current && (
        <Link href="/settings" className="-ml-2 inline-flex h-12 items-center gap-2 rounded-xl px-2 font-bold text-ink-muted hover:text-ink lg:hidden">
          <Icon name="back" size={22} /> Settings
        </Link>
      )}
      <div className="grid min-w-0 gap-4 mt-4 lg:mt-8">
        {children}
        <p className="px-2 text-ink-muted">
          <Link href="/privacy" className="underline hover:text-ink">Privacy policy</Link>
          {" · "}
          <Link href="/terms" className="underline hover:text-ink">Terms of use</Link>
        </p>
      </div>
    </AppPage>
  );
}
