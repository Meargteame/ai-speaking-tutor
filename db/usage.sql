-- Daily AI usage per learner (or per guest IP hash), so one person can't run up the bill.
create table if not exists "aiUsage" (
  "subject" text not null,
  "day" date not null default CURRENT_DATE,
  "calls" integer not null default 0,
  primary key ("subject", "day")
);
