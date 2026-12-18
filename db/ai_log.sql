-- One row per AI call (each provider attempt), for cost, speed and error tracking.
-- Holds no learner text and no user id: only the feature, the model, tokens, time and outcome.
create table if not exists "aiCall" (
  "id" bigserial primary key,
  "at" timestamptz not null default now(),
  "feature" text not null,
  "provider" text not null,
  "model" text not null,
  "inputTokens" integer not null default 0,
  "outputTokens" integer not null default 0,
  "ms" integer not null default 0,
  "ok" boolean not null,
  "error" text,
  "costUsd" numeric(12, 6)
);
create index if not exists "aiCall_at" on "aiCall" ("at");
