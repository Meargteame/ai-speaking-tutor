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
