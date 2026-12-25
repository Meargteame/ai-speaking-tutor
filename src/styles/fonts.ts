import { Baloo_2, Nunito } from "next/font/google";

// Voquilo Play: Baloo 2, the round, playful face, for headings and body text.
// Covers Latin, Latin-ext and Vietnamese. next/font needs literal options.
export const display = Baloo_2({
  subsets: ["latin", "latin-ext", "vietnamese"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display-face",
  display: "swap",
});

/** The left sidebar's menu: a rounded face that reads crisply in bold capitals. */
export const sidebar = Nunito({ subsets: ["latin", "latin-ext"], weight: "800", display: "swap" });
