-- Friend streaks. Run after db/progress.sql.
-- "friendCode": a short code each learner can share. "friendship": one row per
-- direction, so adding a friend by code inserts two rows (they are mutual).
create table if not exists "friendCode" (
  "userId" text not null primary key references "user" ("id") on delete cascade,
  "code" text not null unique
);
create table if not exists "friendship" (
  "userId" text not null references "user" ("id") on delete cascade,
  "friendId" text not null references "user" ("id") on delete cascade,
  "createdAt" timestamptz default CURRENT_TIMESTAMP not null,
  primary key ("userId", "friendId"),
  check ("userId" <> "friendId")
);

-- A nudge: "I haven't practised yet, come on". At most one per friend per day.
create table if not exists "nudge" (
  "fromId" text not null references "user" ("id") on delete cascade,
  "toId" text not null references "user" ("id") on delete cascade,
  "sentOn" date not null default CURRENT_DATE,
  "seen" boolean not null default false,
  primary key ("fromId", "toId", "sentOn")
);
