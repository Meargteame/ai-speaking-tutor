-- Who has paid for Premium (free talk with Lucía). Billing will insert/delete
-- rows here from its webhook. Until billing exists, rows can be added by hand.
create table if not exists "entitlement" (
  "userId" text not null primary key references "user" ("id") on delete cascade,
  "plan" text not null default 'premium',
  "until" timestamptz,
  "createdAt" timestamptz default CURRENT_TIMESTAMP not null
);
