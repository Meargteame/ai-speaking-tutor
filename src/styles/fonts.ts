import { Baloo_2 } from "next/font/google";

// Voquilo Play: Baloo 2, the round, playful face, for headings and body text.
// Covers Latin, Latin-ext and Vietnamese. next/font needs literal options.
export const display = Baloo_2({
  subsets: ["latin", "latin-ext", "vietnamese"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display-face",
  display: "swap",
});
