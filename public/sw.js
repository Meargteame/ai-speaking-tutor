/*
 * Voquilo's service worker: keeps the app and the course recordings on the
 * device, so lessons, review and the guidebooks work offline.
 *
 * - Pages: from the network if it answers within a few seconds, otherwise
 *   the saved copy (or a short "you're offline" page).
 * - /_next/static: build files never change under the same name, so a saved
 *   copy is always right.
 * - /cast: the lesson characters, under the same rule: a redrawn one gets a new name.
 * - /audio: course recordings. The app asks for the current and next unit
 *   (AppServices posts a "save" message); others are saved as they play.
 * - /api and Next's own navigation data: always live. When that data can't
 *   load offline, Next falls back to a normal page load, which lands here.
 *
 * Page copies hold no personal data: every page is a static shell, and the
 * learner's progress lives in the browser and the account, not in HTML.
 *
 * It also shows the daily reminder (push) and opens the app when it's tapped.
 * In development it's registered as /sw.js?cache=off: reminders only, no
 * saved copies, so `next dev` always serves fresh code.
 */

const PAGES = "talkly-pages-v1";
const FILES = "talkly-files-v1";
const AUDIO = "talkly-audio-v1";
const CURRENT = [PAGES, FILES, AUDIO];
const MAX_FILES = 400;
const PAGE_WAIT_MS = 4000;
// The installed app opens at /home, which online redirects to the landing page. Offline, open the lessons.
const OFFLINE_START = { "/home": "/course" };
const CACHING = new URL(self.location.href).searchParams.get("cache") !== "off";

self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const old = (await caches.keys()).filter((name) => name.startsWith("talkly-") && (!CACHING || !CURRENT.includes(name)));
    await Promise.all(old.map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

if (CACHING) {
  self.addEventListener("fetch", (event) => {
    const req = event.request;
    if (req.method !== "GET") return;
    const url = new URL(req.url);
    if (url.origin !== self.location.origin) return;
    if (url.pathname.startsWith("/api/") || req.headers.get("RSC") || url.searchParams.has("_rsc")) return;

    if (req.mode === "navigate") event.respondWith(page(req, url));
    else if (url.pathname.startsWith("/_next/static/") || url.pathname.startsWith("/cast/")) event.respondWith(file(req));
    else if (url.pathname.startsWith("/audio/")) event.respondWith(audio(req, url));
  });

  self.addEventListener("message", (event) => {
    const msg = event.data;
    if (msg && msg.type === "save") event.waitUntil(save(msg.pages || [], msg.audio || []));
  });
}

/* ---------- daily reminder ---------- */

// Every push shows a notification: Safari stops delivering to sites whose pushes show nothing.
self.addEventListener("push", (event) => {
  let data = {};
  try {
    data = (event.data && event.data.json()) || {};
  } catch {
    data = {};
  }
  const text = (v, fallback) => (typeof v === "string" && v ? v.slice(0, 200) : fallback);
  const url = typeof data.url === "string" && /^\/(?!\/)/.test(data.url) ? data.url : "/course";
  event.waitUntil(Promise.all([
    self.registration.showNotification(text(data.title, "Time for Spanish!"), {
      body: text(data.body, "Your next lesson is ready."),
      icon: "/icons/icon.svg",
      tag: "daily-reminder", // a newer reminder replaces an unread one
      data: { url },
    }),
    setBadge(data.due),
  ]));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const target = new URL((event.notification.data && event.notification.data.url) || "/course", self.location.origin).href;
  event.waitUntil((async () => {
    // If Voquilo is already open, bring it forward as it is (it may be mid-lesson); otherwise open the page the reminder is about.
    const open = (await self.clients.matchAll({ type: "window", includeUncontrolled: true }))
      .find((client) => new URL(client.url).origin === self.location.origin);
    if (open) await open.focus();
    else await self.clients.openWindow(target);
  })());
});

// The push service replaced the subscription: move the reminder to the new one. If this can't, the app does it when it next opens.
self.addEventListener("pushsubscriptionchange", (event) => {
  event.waitUntil((async () => {
    const old = event.oldSubscription;
    let sub = event.newSubscription;
    const key = old && old.options && old.options.applicationServerKey;
    if (!sub && key) sub = await self.registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: key });
    if (!old || !sub) return;
    await fetch("/api/reminders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ oldEndpoint: old.endpoint, subscription: sub.toJSON() }),
    });
  })().catch(() => {}));
});

/** The app icon's badge: review phrases due. */
function setBadge(count) {
  const nav = self.navigator;
  if (!nav || typeof nav.setAppBadge !== "function") return Promise.resolve();
  const n = Number(count);
  return (n > 0 ? nav.setAppBadge(n) : nav.clearAppBadge()).catch(() => {});
}

/* ---------- pages ---------- */

async function page(req, url) {
  const cache = await caches.open(PAGES);
  const key = url.pathname + url.search;
  const network = fetch(req).then(async (res) => {
    if (res.ok && res.type === "basic" && !res.redirected) await cache.put(key, res.clone());
    return res;
  });
  network.catch(() => {}); // a late failure after we answered from the cache is fine
  const slow = new Promise((resolve) => setTimeout(() => resolve(null), PAGE_WAIT_MS));
  try {
    const res = await Promise.race([network, slow]);
    if (res) return res;
  } catch {
    // offline: fall through to the saved copy
  }
  const saved = (await cache.match(key)) || (await cache.match(url.pathname, { ignoreSearch: true }));
  if (saved) return saved;
  if (OFFLINE_START[url.pathname]) return Response.redirect(new URL(OFFLINE_START[url.pathname], self.location.origin).href, 302);
  try {
    return await network;
  } catch {
    return offlinePage();
  }
}

function offlinePage() {
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Offline · Voquilo</title>
<style>body{margin:0;min-height:100dvh;display:grid;place-items:center;font:18px/1.5 system-ui,sans-serif;background:#fff;color:#1f1d2b;padding:24px}main{max-width:26rem;text-align:center}a{display:inline-block;margin-top:16px;padding:12px 20px;border-radius:14px;background:#6a3fd8;color:#fff;font-weight:700;text-decoration:none}@media(prefers-color-scheme:dark){body{background:#17151f;color:#f2f0f8}}</style></head>
<body><main><h1>You’re offline</h1><p>This page isn’t saved on this device yet. Your lessons, review and guidebooks are.</p><a href="/course">Go to my lessons</a></main></body></html>`;
  return new Response(html, { status: 200, headers: { "Content-Type": "text/html; charset=utf-8" } });
}

/* ---------- build files ---------- */

async function file(req) {
  const cache = await caches.open(FILES);
  const saved = await cache.match(req);
  if (saved) return saved;
  const res = await fetch(req);
  if (res.ok && res.status === 200) await cache.put(req, res.clone());
  return res;
}

/* ---------- recordings ---------- */

async function audio(req, url) {
  const cache = await caches.open(AUDIO);
  let res = await cache.match(url.pathname);
  if (!res) {
    try {
      const net = await fetch(url.pathname); // the whole file, without the player's Range header
      if (!net.ok || net.status !== 200) return net;
      await cache.put(url.pathname, net.clone());
      res = net;
    } catch {
      return Response.error(); // offline and not saved: the app falls back to the browser's voice
    }
  }
  const range = req.headers.get("Range");
  return range ? partial(res, range) : res;
}

/** Safari's audio player asks for byte ranges and needs a 206 answer, even from a saved copy. */
async function partial(res, range) {
  const body = await res.arrayBuffer();
  const size = body.byteLength;
  const m = /bytes=(\d*)-(\d*)/.exec(range);
  let start = m && m[1] ? Number(m[1]) : 0;
  let end = m && m[2] ? Number(m[2]) : size - 1;
  if (m && !m[1] && m[2]) { start = Math.max(0, size - Number(m[2])); end = size - 1; } // "bytes=-500": the last 500
  end = Math.min(end, size - 1);
  if (!m || start >= size || end < start) {
    return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
  }
  return new Response(body.slice(start, end + 1), {
    status: 206,
    headers: {
      "Content-Type": res.headers.get("Content-Type") || "audio/mpeg",
      "Content-Range": `bytes ${start}-${end}/${size}`,
      "Content-Length": String(end - start + 1),
      "Accept-Ranges": "bytes",
    },
  });
}

/* ---------- saving ahead ---------- */

/** Save these pages (and the build files they load) and recordings, skipping what is already saved. */
async function save(pages, audioPaths) {
  const [pageCache, fileCache, audioCache] = await Promise.all([caches.open(PAGES), caches.open(FILES), caches.open(AUDIO)]);
  for (const path of pages) {
    try {
      const res = await fetch(path, { credentials: "same-origin" });
      if (!res.ok || res.redirected) continue;
      const html = await res.clone().text();
      await pageCache.put(path, res);
      const files = [...new Set(html.match(/\/_next\/static\/[^"'\\\s)]+/g) || [])];
      await inBatches(files, async (f) => {
        if (await fileCache.match(f)) return;
        const r = await fetch(f);
        if (r.ok && r.status === 200) await fileCache.put(f, r);
      });
    } catch {
      // offline or a failed page: try again next time
    }
  }
  await inBatches(audioPaths, async (a) => {
    if (await audioCache.match(a)) return;
    const r = await fetch(a);
    if (r.ok && r.status === 200) await audioCache.put(a, r);
  });
  // Keep the build-file cache from growing forever across releases: drop the oldest entries.
  const keys = await fileCache.keys();
  await Promise.all(keys.slice(0, Math.max(0, keys.length - MAX_FILES)).map((k) => fileCache.delete(k)));
}

async function inBatches(items, run, size = 4) {
  for (let i = 0; i < items.length; i += size) {
    await Promise.all(items.slice(i, i + size).map((item) => run(item).catch(() => {})));
  }
}
