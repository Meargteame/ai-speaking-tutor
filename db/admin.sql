-- Every change an admin makes from the console: who, what, to whom, when.
-- No foreign key on the learner, so the record outlives a deleted account.
create table if not exists "adminAction" (
  "id" bigserial primary key,
  "at" timestamptz not null default now(),
  "adminEmail" text not null,
  "action" text not null,
  "targetUserId" text,
  "targetEmail" text,
  "detail" jsonb
);
create index if not exists "adminAction_at" on "adminAction" ("at");
create index if not exists "adminAction_target" on "adminAction" ("targetUserId");
