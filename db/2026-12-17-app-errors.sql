-- Server and browser errors, grouped: one row per distinct error ("fingerprint"),
-- with how often and when it happened. Paths are stored without query strings.
create table if not exists "appError" (
  "fingerprint" text primary key,
  "kind" text not null,            -- 'server' | 'client'
  "message" text not null,
  "where" text not null,           -- route file (server) or page path (client)
  "routeType" text,                -- render | route | action | proxy (server)
  "digest" text,
  "stack" text,
  "lastPath" text,
  "count" integer not null default 1,
  "firstAt" timestamptz not null default now(),
  "lastAt" timestamptz not null default now(),
  "resolvedAt" timestamptz
);
create index if not exists "appError_lastAt" on "appError" ("lastAt");
