import { betterAuth } from "better-auth";
import { pool } from "./db";

/*
 * Better Auth rejects sign-in/sign-up from any origin it doesn't trust ("Invalid origin").
 * BETTER_AUTH_URL is trusted automatically; add others (LAN IP for phone testing, a custom
 * domain) as a comma-separated BETTER_AUTH_TRUSTED_ORIGINS. Vercel deployment URLs are added too.
 */
const trustedOrigins = [
  ...(process.env.BETTER_AUTH_TRUSTED_ORIGINS ?? "").split(",").map((o) => o.trim()).filter(Boolean),
  ...[process.env.VERCEL_URL, process.env.VERCEL_BRANCH_URL, process.env.VERCEL_PROJECT_PRODUCTION_URL]
    .filter(Boolean)
    .map((host) => `https://${host}`),
];
if (process.env.NODE_ENV !== "production") {
  // Local dev: any port on localhost/127.0.0.1, and private-network IPs so a phone on the same Wi-Fi can sign in.
  trustedOrigins.push("http://localhost:*", "http://127.0.0.1:*", "http://192.168.*.*:*", "http://10.*.*.*:*");
}

export const auth = betterAuth({
  database: pool,
  emailAndPassword: { enabled: true },
  trustedOrigins,
});
