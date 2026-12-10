/**
 * The web app manifest and <meta name="theme-color"> need literal colours:
 * they can't read CSS variables. These MUST mirror --color-bg in tokens.css
 * (light and dark). This is the only place outside tokens.css with colour values.
 */
export const pwaColors = {
  light: "#f1ecff", // = --color-bg (light)
  dark: "#15102b", // = --color-bg (dark)
} as const;
