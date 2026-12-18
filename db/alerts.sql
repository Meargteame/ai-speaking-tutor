-- Admin alerts: one row per problem episode. Open while "resolvedAt" is null.
create table if not exists "adminAlert" (
  "id" bigserial primary key,
  "key" text not null,
  "level" text not null,
  "title" text not null,
  "detail" text not null,
  "firstAt" timestamptz not null default now(),
  "lastAt" timestamptz not null default now(),
  "resolvedAt" timestamptz,
  "notifiedLevel" text
);
-- At most one open alert per problem.
create unique index if not exists "adminAlert_open" on "adminAlert" ("key") where "resolvedAt" is null;
create index if not exists "adminAlert_first" on "adminAlert" ("firstAt");
