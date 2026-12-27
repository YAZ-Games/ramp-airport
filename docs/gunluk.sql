-- Ramp: Airport, günün vardiyası. Supabase'de SQL Editor'a yapıştırıp bir kez çalıştır.
-- Yalnızca iki yeni tablo açar, var olan tablolara ve kayıtlara dokunmaz. İkinci kez çalıştırmak bir şey değiştirmez.
-- Geri almak için: drop table daily, days;
create table if not exists days(day date primary key,level int not null,seed bigint not null);
create table if not exists daily(day date not null references days,player bigint not null references players on delete cascade,
  started_at timestamptz not null default now(),done_at timestamptz,score int,primary key(day,player));
create index if not exists daily_player on daily(player);
alter table days enable row level security;
alter table daily enable row level security;
