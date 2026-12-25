"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { routeForHash, SETTINGS_SECTIONS, settingsHref } from "@/lib/settingsRoutes";
import { panel } from "./ui";

/**
 * /settings itself. Old links like /settings#reminders go to the page that
 * section now lives on. Otherwise desktop (where the section list is shown
 * beside the page) goes to Account, and a phone stays here, on the list.
 */
function SettingsRedirect() {
  const router = useRouter();
  useEffect(() => {
    const target = routeForHash(window.location.hash) ?? (window.matchMedia("(min-width: 1024px)").matches ? settingsHref("account") : null);
    if (target) router.replace(target);
  }, [router]);
  return null;
}

export function SettingsScreen() {
  return (
    <>
      <SettingsRedirect />
      <nav aria-label="Settings sections" className="lg:hidden">
        <ul className={`${panel} grid gap-1 p-2`}>
          {SETTINGS_SECTIONS.map((s) => (
            <li key={s.id}>
              <Link href={settingsHref(s.id)} className="flex h-14 items-center gap-3 rounded-xl px-4 text-lg hover:bg-surface-2">
                {s.label}
                <Icon name="chevron" size={20} className="ml-auto text-ink-muted" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
