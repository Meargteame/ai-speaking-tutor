import type { MetadataRoute } from "next";
import { pwaColors } from "@/styles/pwaColors";

// The installed app. Its service worker (public/sw.js, registered by
// AppServices) keeps lessons working offline and shows the daily reminder.
// On iPhone and iPad, push reminders and the badge work only once it's installed.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Voquilo",
    short_name: "Voquilo",
    description: "Practise speaking out loud with an AI tutor.",
    start_url: "/home",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: pwaColors.light,
    theme_color: pwaColors.light,
    icons: [
      // Placeholder artwork; replace with real PNGs (192, 512, maskable) later.
      { src: "/icons/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
      { src: "/icons/icon-maskable.svg", sizes: "any", type: "image/svg+xml", purpose: "maskable" },
    ],
  };
}
