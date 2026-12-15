/*
 * A rough per-address request limit, kept in this server instance's memory.
 * Serverless instances each keep their own count, so it is a ceiling for
 * abuse, not an exact quota.
 */

export function rateLimiter(perHour: number) {
  const hits = new Map<string, { n: number; reset: number }>();
  return function allowed(address: string) {
    const now = Date.now();
    if (hits.size > 5000) for (const [k, v] of hits) if (v.reset < now) hits.delete(k);
    const h = hits.get(address);
    if (!h || h.reset < now) {
      hits.set(address, { n: 1, reset: now + 3_600_000 });
      return true;
    }
    h.n++;
    return h.n <= perHour;
  };
}

/** The caller's address, as the hosting proxy reports it. */
export function clientAddress(request: Request) {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
}
