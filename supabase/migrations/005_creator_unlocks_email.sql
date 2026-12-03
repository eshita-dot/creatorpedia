alter table creator_unlocks add column email text;
create index on creator_unlocks(email);
