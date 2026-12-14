-- Learner progress, one row per account. Run after the better-auth migration
-- (it references the "user" table that migration creates).
create table if not exists "progress" (
  "userId" text not null primary key references "user" ("id") on delete cascade,
  "data" jsonb not null,
  "updatedAt" timestamptz default CURRENT_TIMESTAMP not null
);
