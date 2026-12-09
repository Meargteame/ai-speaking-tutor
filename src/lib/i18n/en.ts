// English is the source dictionary: its shape defines the keys every other
// locale must provide (TypeScript enforces this via `Dictionary`).
export const en = {
  app: {
    name: "Speaking Tutor",
    tagline: "UI playground: mock data only",
  },
  index: {
    title: "UI playground",
    intro:
      "Every screen and the component gallery. Nothing here talks to a server: all data is mocked.",
    screensHeading: "Screens",
    systemHeading: "Design system",
  },
  screens: {
    welcome: "Welcome & language",
    levelTest: "Voice level test",
    conversation: "Live conversation",
    report: "Session report",
    install: "Add to Home Screen",
    openInBrowser: "Open in Safari or Chrome",
    home: "Home & daily practice",
    paywall: "Plans & pricing",
  },
  gallery: {
    title: "Component gallery",
    intro: "Every token and component, light and dark side by side.",
    light: "Light",
    dark: "Dark",
  },
  common: {
    back: "Back",
    placeholder: "Placeholder screen. The visual design comes in the next step.",
    continue: "Continue",
    cancel: "Cancel",
  },
  dev: {
    open: "Dev tools",
    close: "Close dev tools",
    theme: "Theme",
    light: "Light",
    dark: "Dark",
    language: "Language",
  },
};

// Widen literal strings to `string` so translations can differ.
type Widen<T> = { [K in keyof T]: T[K] extends string ? string : Widen<T[K]> };
export type Dictionary = Widen<typeof en>;
