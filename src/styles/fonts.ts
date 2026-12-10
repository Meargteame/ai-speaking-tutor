import { Instrument_Sans } from "next/font/google";

// ENQOR: one family, Instrument Sans, for everything. next/font needs literal options.
// Instrument Sans has no Vietnamese subset; vi falls back to system-ui for missing glyphs.
export const display = Instrument_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-display-face",
  display: "swap",
});
