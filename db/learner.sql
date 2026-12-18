-- Everything a learner builds outside the main progress document (sound clinic,
-- stories, translations, free talk, checkpoint attempts, memory), one JSON
-- document per account per area. Last write wins, by updatedAt (ms since epoch).
create table if not exists "learnerData" (
  "userId" text not null references "user" ("id") on delete cascade,
  "namespace" text not null,
  "data" jsonb not null,
  "updatedAt" bigint not null,
  primary key ("userId", "namespace")
);
