-- Ramp: Airport, günün vardiyası. Supabase'de SQL Editor'a yapıştırıp bir kez çalıştır.
-- Yalnızca yeni tablolar açar, var olan tablolara ve kayıtlara dokunmaz. İkinci kez çalıştırmak bir şey değiştirmez.
-- Geri almak için: drop table gifts, daily, days;
create table if not exists days(day date primary key,level int not null,seed bigint not null);
create table if not exists daily(day date not null references days,player bigint not null references players on delete cascade,
  started_at timestamptz not null default now(),done_at timestamptz,score int,primary key(day,player));
create index if not exists daily_player on daily(player);
alter table days enable row level security;
alter table daily enable row level security;
-- günlük giriş hediyesi: hangi gün kaçıncı hediye alındı
create table if not exists gifts(day date not null,player bigint not null references players on delete cascade,n int not null,primary key(day,player));
create index if not exists gifts_player on gifts(player);
alter table gifts enable row level security;
