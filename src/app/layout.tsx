import type { Metadata, Viewport } from "next";
import { AppServices } from "@/components/AppServices";
import { DevCorner } from "@/components/dev/DevCorner";
import { InlineScript } from "@/components/layout/InlineScript";
import { COURSE_STORAGE_KEY, COURSES, DEFAULT_COURSE } from "@/lib/course";
import { STORAGE_KEYS } from "@/lib/htmlAttributeStore";
import { locales } from "@/lib/i18n";
import { display } from "@/styles/fonts";
import { pwaColors } from "@/styles/pwaColors";
import "./globals.css";


export const metadata: Metadata = {
  title: { default: "Voquilo", template: "%s · Voquilo" },
  description: "Practice speaking a new language out loud with an AI tutor.",
  appleWebApp: { capable: true, title: "Voquilo", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover", // let content go under the notch; tokens add safe-area padding
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: pwaColors.light },
    // Dark mode is switched off for now: the site is light only.
    // { media: "(prefers-color-scheme: dark)", color: pwaColors.dark },
  ],
};

/**
 * Runs before first paint: applies the saved (or system) theme and saved
 * language to <html> so there's no light→dark flash. React hooks then read
 * these attributes (see src/lib/htmlAttributeStore.ts). `?theme=dark` and
 * `?lang=vi` in the URL override them for that visit without saving, so a
 * link can open a page in a given theme or language (handy on a phone).
 * A minimized sidebar gets data-sidebar="mini" (see src/hooks/useSidebar.ts).
 * A learner of a course other than the default gets data-course, which keeps
 * the page hidden until it is drawn in their course (see courseStore.ts),
 * for 3 seconds at most.
 */
const otherCourses = COURSES.map((c) => c.meta.id).filter((id) => id !== DEFAULT_COURSE);
const preHydrationScript = `(function(){try{
var d=document.documentElement;
/* Dark mode is switched off for now: always light. To bring it back, restore these lines:
var t=localStorage.getItem(${JSON.stringify(STORAGE_KEYS.theme)});
if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}
if(q.get("theme")==="light"||q.get("theme")==="dark"){t=q.get("theme");}
d.setAttribute("data-theme",t);
*/
var q=new URLSearchParams(location.search);
d.setAttribute("data-theme","light");
var l=localStorage.getItem(${JSON.stringify(STORAGE_KEYS.locale)});
if(q.get("lang")){l=q.get("lang");}
if(${JSON.stringify(locales)}.indexOf(l)>-1){d.setAttribute("lang",l);}
if(localStorage.getItem(${JSON.stringify(STORAGE_KEYS.sidebar)})==="mini"){d.setAttribute("data-sidebar","mini");}
var c=localStorage.getItem(${JSON.stringify(COURSE_STORAGE_KEY)});
if(${JSON.stringify(otherCourses)}.indexOf(c)>-1){d.setAttribute("data-course",c);setTimeout(function(){d.setAttribute("data-course-ready","");},3000);}
}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme="light" className={display.variable} suppressHydrationWarning>
      <head>
        <InlineScript html={preHydrationScript} />
      </head>
      <body>
        {children}
        <AppServices />
        <DevCorner />
      </body>
    </html>
  );
}
