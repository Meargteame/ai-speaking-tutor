import type { Instrumentation } from "next";

/*
 * Every uncaught server error (pages, route handlers, server actions) goes to
 * the error log, shown in the admin console under Errors. Errors the code
 * already handles (e.g. an AI provider failing) are tracked in the AI log instead.
 */
export const onRequestError: Instrumentation.onRequestError = async (err, request, context) => {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  const { logError } = await import("@/lib/errorLog");
  const e = err as { message?: unknown; stack?: unknown; digest?: unknown };
  await logError({
    kind: "server",
    message: typeof e?.message === "string" ? e.message : String(err),
    stack: typeof e?.stack === "string" ? e.stack : undefined,
    digest: typeof e?.digest === "string" ? e.digest : undefined,
    where: context.routePath,
    routeType: context.routeType,
    path: request.path,
  });
};
