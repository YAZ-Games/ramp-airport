-- Ramp: Airport, günün vardiyası. Supabase'de SQL Editor'a yapıştırıp bir kez çalıştır.
-- Yeni tablolar açar, players tablosuna boş bir ord sütunu ekler. Var olan kayıtlara dokunmaz. İkinci kez çalıştırmak bir şey değiştirmez.
-- Geri almak için: drop table ach, gifts, daily, days; alter table players drop column ord;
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
-- Market ve başarılar: ord son can siparişinin numarası (aynı sipariş iki kez prim düşmesin), ach primi ödenmiş yıldızlar
alter table players add column if not exists ord text;
create table if not exists ach(player bigint not null references players on delete cascade,ach text not null,star int not null,at timestamptz not null default now(),primary key(player,ach,star));
alter table ach enable row level security;
