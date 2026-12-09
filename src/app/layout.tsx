import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { DevCorner } from "@/components/dev/DevCorner";
import { InlineScript } from "@/components/layout/InlineScript";
import { STORAGE_KEYS } from "@/lib/htmlAttributeStore";
import { locales } from "@/lib/i18n";
import { pwaColors } from "@/styles/pwaColors";
import "./globals.css";

// Neutral starter font. Subsets include Vietnamese and Latin Extended so all
// five launch languages render with the same face (no fallback glyphs).
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext", "vietnamese"],
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Speaking Tutor: UI playground", template: "%s · Speaking Tutor" },
  description: "UI and design-system playground for an AI speaking tutor. Mock data only.",
  appleWebApp: { capable: true, title: "Speaking Tutor", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover", // let content go under the notch; tokens add safe-area padding
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: pwaColors.light },
    { media: "(prefers-color-scheme: dark)", color: pwaColors.dark },
  ],
};

/**
 * Runs before first paint: applies the saved (or system) theme and saved
 * language to <html> so there's no light→dark flash. React hooks then read
 * these attributes (see src/lib/htmlAttributeStore.ts).
 */
const preHydrationScript = `(function(){try{
var d=document.documentElement;
var t=localStorage.getItem(${JSON.stringify(STORAGE_KEYS.theme)});
if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}
d.setAttribute("data-theme",t);
var l=localStorage.getItem(${JSON.stringify(STORAGE_KEYS.locale)});
if(${JSON.stringify(locales)}.indexOf(l)>-1){d.setAttribute("lang",l);}
}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme="light" className={inter.variable} suppressHydrationWarning>
      <head>
        <InlineScript html={preHydrationScript} />
      </head>
      <body>
        {children}
        <DevCorner />
      </body>
    </html>
  );
}
