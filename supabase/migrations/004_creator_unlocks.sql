create table creator_unlocks (
  id                  uuid primary key default gen_random_uuid(),
  device_token        text not null,
  creator_id          uuid not null references creators(id),
  razorpay_order_id   text not null unique,
  razorpay_payment_id text not null,
  created_at          timestamptz not null default now()
);

create index on creator_unlocks(device_token);
create index on creator_unlocks(device_token, creator_id);
