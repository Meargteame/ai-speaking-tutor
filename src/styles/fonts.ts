import { Baloo_2, Nunito } from "next/font/google";

// Talkly Play: Baloo 2 for big friendly headings, Nunito for everything you read.
// Both cover Latin, Latin-ext and Vietnamese. next/font needs literal options.
export const display = Baloo_2({
  subsets: ["latin", "latin-ext", "vietnamese"],
  weight: ["600", "700", "800"],
  variable: "--font-display-face",
  display: "swap",
});

export const body = Nunito({
  subsets: ["latin", "latin-ext", "vietnamese"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-body-face",
  display: "swap",
});
