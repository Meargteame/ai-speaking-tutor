-- Daily reminders: one row per browser that turned them on (guests too).
-- Run after db/progress.sql (it references the "user" table from the
-- better-auth migration).
--
-- The push endpoint is the row's key and also its credential: only the
-- browser that subscribed (and the push service) knows it.
create table if not exists "reminder" (
  "endpoint" text not null primary key,
  -- The browser's encryption keys for this subscription: { "p256dh": "...", "auth": "..." }
  "keys" jsonb not null,
  -- Set when the learner is signed in, so practice on any of their devices counts
  -- and they get one reminder a day however many devices have it on.
  "userId" text references "user" ("id") on delete cascade,
  -- When to remind: a local hour (0–23) in the learner's IANA time zone.
  "hour" smallint not null check ("hour" between 0 and 23),
  "timeZone" text not null,
  -- The learner's local dates (YYYY-MM-DD) of their last practice and of the last reminder.
  "practisedOn" text,
  "sentOn" text,
  -- Review phrases due, counted by local date, for the message: { "2026-12-14": 5, ... }
  "due" jsonb not null default '{}',
  -- What's next on the course path: 'lesson', 'checkpoint', or null once the course is finished.
  "next" text check ("next" in ('lesson', 'checkpoint')),
  "createdAt" timestamptz default CURRENT_TIMESTAMP not null,
  "updatedAt" timestamptz default CURRENT_TIMESTAMP not null
);

create index if not exists "reminder_userId_idx" on "reminder" ("userId");
