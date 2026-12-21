-- Which course a reminder is for, so its title names the right language
-- ("Time for French!"). The browser reports it with its activity.
alter table "reminder" add column if not exists "course" text not null default 'es';
