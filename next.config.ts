import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Let phones on the same Wi-Fi open the dev server via its LAN IP
  // (e.g. http://192.168.1.20:3000). Next 16 blocks dev assets for any
  // hostname other than localhost unless it's listed here. Dev-only setting.
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*"],
  // Hide the idle "N" badge: on a phone it sits on top of the mic dock.
  // Compile and runtime errors still show up.
  devIndicators: false,
  cacheComponents: true,
  partialPrefetching: true,
  async headers() {
    return [
      {
        // The offline service worker: always fetch the latest, only run our own code.
        source: "/sw.js",
        headers: [
          { key: "Content-Type", value: "application/javascript; charset=utf-8" },
          { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
          { key: "Content-Security-Policy", value: "default-src 'self'; script-src 'self'" },
        ],
      },
      {
        // Course recordings are named after their content (scripts/make-audio.mjs), so they never change.
        source: "/audio/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
