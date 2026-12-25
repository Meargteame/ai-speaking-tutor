/*
 * Browser errors go to the error log (admin console → Errors). Only errors from
 * Voquilo's own scripts, at most 5 per page load, each different one once.
 * Never sends query strings, form contents or anything the learner typed.
 */
const sent = new Set<string>();

function report(message: string, stack: string | undefined, file: string | undefined) {
  try {
    if (sent.size >= 5 || !message || message === "Script error.") return; // cross-origin: no detail, nothing to fix
    if (file && !file.startsWith(location.origin)) return; // browser extensions, other sites
    const key = message.slice(0, 200);
    if (sent.has(key)) return;
    sent.add(key);
    const body = JSON.stringify({ message: key, stack: stack?.slice(0, 2000), path: location.pathname });
    if (!navigator.sendBeacon?.("/api/client-error", new Blob([body], { type: "application/json" }))) {
      void fetch("/api/client-error", { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: true }).catch(() => {});
    }
  } catch { /* reporting must never break the app */ }
}

window.addEventListener("error", (e) => report(e.message, (e.error as Error | undefined)?.stack, e.filename));
window.addEventListener("unhandledrejection", (e) => {
  const r = e.reason as { message?: unknown; stack?: unknown } | undefined;
  if (typeof r?.message === "string") report(r.message, typeof r.stack === "string" ? r.stack : undefined, undefined);
});
