# speaking-tutor-ui

UI and design-system **playground** for an AI speaking tutor (PWA).

> This repo is a UI playground only. There's no backend, auth, database,
> payments, real AI or voice APIs. Every screen runs on mock data and fake,
> timed states so we can look at, compare and iterate on the design.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
```

Open **http://localhost:3000** first. It's an index page that links to every
screen and to the component gallery (`/gallery`).

Other scripts:

```bash
npm run lint         # ESLint
npm run typecheck    # Next route types + tsc
npm run build && npm start   # production build (faster on a phone)
```

**On your phone:** run `npm run dev`, then open the "Network" URL Next prints
(e.g. `http://192.168.1.20:3000`) on a phone on the same Wi-Fi. On Windows,
allow Node through the firewall the first time it asks.

## Where things live

```
src/
  app/
    layout.tsx           fonts, theme/lang pre-hydration script, dev corner
    page.tsx             index linking to every screen + gallery
    gallery/             every token and component, light + dark side by side
    (screens)/…          welcome, level-test, conversation, report, install,
                         open-in-browser, home, paywall
    manifest.ts          PWA manifest (preview only)
  components/
    ui/                  design-system primitives (Button, Card, …)
    voice/               mic, waveform, transcript, inline correction
    feedback/            scores, progress ring, feedback card, minutes meter
    dev/DevCorner.tsx    theme + language switcher (dev only)
    layout/              ScreenShell, InlineScript
  styles/
    tokens.css           ALL design tokens (light + dark)
    pwaColors.ts         manifest/theme-color hex values (mirror tokens.css)
  lib/
    mock/                JSON mock data + types
    i18n/                en, pt, es, id, vi dictionaries (no library)
  hooks/                 useTheme, useLocale, useMockConversation
```

## Design tokens

- **Every** colour, font, type size, spacing step, radius, shadow and motion
  value is a CSS variable in [`src/styles/tokens.css`](src/styles/tokens.css).
  Light values sit on `:root` / `[data-theme="light"]`, dark overrides on
  `[data-theme="dark"]`.
- Tailwind is mapped to those variables in
  [`src/app/globals.css`](src/app/globals.css) with
  `@theme inline reference`. Tailwind's default palette, type scale, radii
  and shadows are **cleared**, so `bg-blue-500` won't compile. Use token
  names: `bg-surface`, `text-ink-muted`, `rounded-lg`, `shadow-md`,
  `text-2xl`, `duration-fast`, `min-h-tap`, `max-w-app`, …
- Spacing uses Tailwind's normal numbers on a 4px grid (`p-4` = 16px), driven
  by `--space-unit`.
- To add a token: add it to `tokens.css` (light **and** dark if it's a
  colour), map it in the `@theme` block in `globals.css`, and show it in the
  gallery.
- The theme lives in `data-theme` on `<html>` and the language in `lang`, both
  saved to localStorage. An inline script applies them before first paint (no
  flash). Because overrides are attribute-scoped, any element can force a theme
  for its subtree, which is how the gallery shows light and dark side by side.
- The only colour values outside `tokens.css` are in `src/styles/pwaColors.ts`,
  because the manifest can't read CSS variables. Keep them in sync.

## Adding a component

1. Pick the folder: `ui/` (generic primitive), `voice/` (speaking & listening)
   or `feedback/` (scores & progress).
2. One component per file, PascalCase name (`MicButton.tsx`). Expose states
   and variants as props (`state="listening"`, `variant="secondary"`).
3. Style only with token-backed Tailwind classes or `var(--token)`. No raw hex,
   px font sizes or ad-hoc shadows.
4. Accessibility: tap targets ≥ 44px (`min-h-tap`), visible labels or
   `aria-label`, captions/transcripts for any audio, and no essential
   motion (durations collapse under `prefers-reduced-motion`).
5. Put user-facing text in the dictionaries: add the key to `src/lib/i18n/en.ts`
   first, and TypeScript will flag the other four locales until you add it there too.
6. Add it to `/gallery` with **every** state, so it shows in light and dark.

## Dev corner

The ⚙ button on the right edge of every page switches **theme** (light/dark)
and **language** (en/pt/es/id/vi), so you can test long translated strings.
Set `NEXT_PUBLIC_DEV_CORNER=off` to hide it.

## PWA (preview only)

`src/app/manifest.ts` sets `display: "standalone"` so we can preview installed
mode. There's no service worker, offline mode or push. Browsers only offer
"Install" over HTTPS or on `localhost`, so test installs on a desktop with
`localhost`, or on a phone through an HTTPS preview URL.

## Notes

- Next.js 16 (App Router, Turbopack, `cacheComponents` on by default). APIs
  differ from older versions. See `AGENTS.md` and the bundled docs in
  `node_modules/next/dist/docs/`.
- Tailwind CSS 4 (CSS-first config, no `tailwind.config.js`).
