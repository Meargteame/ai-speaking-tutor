import type { MetadataRoute } from "next";
import { pwaColors } from "@/styles/pwaColors";

// PWA preview only: lets us test standalone (installed) mode.
// No service worker, offline logic or push yet.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Speaking Tutor",
    short_name: "Tutor",
    description: "Practise speaking English out loud with an AI tutor.",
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
