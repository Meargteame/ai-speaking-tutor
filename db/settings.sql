-- App settings changed from the admin console. One row per setting; a missing
-- row means "use the .env value, else the built-in default".
create table if not exists "appSetting" (
  "key" text primary key,
  "value" jsonb not null,
  "updatedAt" timestamptz not null default now(),
  "updatedBy" text not null
);
