-- فُتات: حسابات اللاعبين. الجداول في مخطط مغلق لا يصل إليه أحد من الخارج،
-- واللعبة تتعامل فقط مع الدوال العامة futat_* في الأسفل.
create extension if not exists pgcrypto with schema extensions;
create schema if not exists game;
revoke all on schema game from public, anon, authenticated;

create table game.players (
  id uuid primary key default gen_random_uuid(),
  key text not null unique check (char_length(key) between 3 and 16),
  name text not null check (char_length(name) between 3 and 16),
  pin text not null,
  save text not null check (char_length(save) <= 200000),
  rev int not null default 1,
  dev text not null default '',
  old text, old_at timestamptz,
  fails int not null default 0,
  lock_until timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table game.sessions (
  hash bytea primary key,
  player uuid not null references game.players(id) on delete cascade,
  created_at timestamptz not null default now(),
  seen_at timestamptz not null default now()
);
create index sessions_player on game.sessions(player);
create table game.hits (who bytea not null, kind text not null, at timestamptz not null default now());
create index hits_who on game.hits(who, kind, at);
create index hits_at on game.hits(at);
create table game.cfg (one boolean primary key default true check (one), salt bytea not null default extensions.gen_random_bytes(32));
insert into game.cfg default values;
alter table game.players enable row level security;
alter table game.sessions enable row level security;
alter table game.hits enable row level security;
alter table game.cfg enable row level security;
revoke all on all tables in schema game from public, anon, authenticated;

-- بصمة المتصل: لا نحفظ عنوانه نفسه، وتُمحى بعد يوم
create function game.who() returns bytea language plpgsql stable set search_path = '' as $$
declare h json; ip text;
begin
  h := nullif(current_setting('request.headers', true), '')::json;
  ip := coalesce(h->>'cf-connecting-ip', trim(split_part(h->>'x-forwarded-for', ',', 1)), '?');
  return extensions.hmac(convert_to(ip, 'UTF8'), (select salt from game.cfg), 'sha256');
end $$;
create function game.busy(p_kind text, p_max int) returns boolean language sql stable set search_path = '' as $$
  select count(*) >= p_max from game.hits where who = game.who() and kind = p_kind and at > now() - interval '1 hour' $$;
create function game.hit(p_kind text) returns void language sql set search_path = '' as $$
  delete from game.hits where at < now() - interval '1 day';
  insert into game.hits(who, kind) values (game.who(), p_kind) $$;
create function game.weak(p text) returns boolean language sql immutable set search_path = '' as $$
  select p !~ '^[0-9]{6,8}$' or p ~ '^(.)\1+$' or position(p in '01234567890') > 0 or position(p in '09876543210') > 0 $$;
create function game.save_ok(p text) returns boolean language plpgsql immutable set search_path = '' as $$
declare j jsonb;
begin
  if p is null or char_length(p) > 200000 then return false; end if;
  j := p::jsonb;
  return coalesce(jsonb_typeof(j->'st') = 'object' and jsonb_typeof(j->'cafe') = 'object', false);
exception when others then return false;
end $$;
create function game.open(p_player uuid) returns text language plpgsql set search_path = '' as $$
declare t text := encode(extensions.gen_random_bytes(32), 'hex');
begin
  insert into game.sessions(hash, player) values (extensions.digest(t, 'sha256'), p_player);
  -- أحدث 10 أجهزة فقط
  delete from game.sessions where player = p_player and hash not in
    (select hash from game.sessions where player = p_player order by seen_at desc, created_at desc limit 10);
  return t;
end $$;
create function game.me(p_token text) returns uuid language sql set search_path = '' as $$
  update game.sessions set seen_at = now() where hash = extensions.digest(coalesce(p_token, ''), 'sha256') returning player $$;
create function game.doc(p game.players) returns jsonb language sql immutable set search_path = '' as $$
  select jsonb_build_object('ok', true, 'n', p.name, 'save', p.save, 'rev', p.rev, 'dev', p.dev,
    'at', floor(extract(epoch from p.updated_at) * 1000)) $$;
revoke all on all functions in schema game from public, anon, authenticated;

create function public.futat_new(p_key text, p_name text, p_pin text, p_save text, p_dev text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare k text := lower(normalize(btrim(p_key), NFKC)); r game.players;
begin
  if k is null or char_length(k) not between 3 and 16 or k ~ '[[:cntrl:]<>&"'']' or p_name is null or p_name ~ '[[:cntrl:]<>&"'']'
     or char_length(p_name) not between 3 and 16 then return '{"ok":false,"e":"name"}'; end if;
  if p_pin is null or game.weak(p_pin) then return '{"ok":false,"e":"weak"}'; end if;
  if not game.save_ok(p_save) then return '{"ok":false,"e":"off"}'; end if;
  if game.busy('new', 30) then return '{"ok":false,"e":"lock"}'; end if;
  perform game.hit('new');
  insert into game.players(key, name, pin, save, dev)
    values (k, p_name, extensions.crypt(p_pin, extensions.gen_salt('bf', 10)), p_save, left(coalesce(p_dev, ''), 16))
    on conflict (key) do nothing returning * into r;
  if r.id is null then
    -- أُنشئ قبل قليل من الجهاز نفسه وانقطع الاتصال قبل وصول الرد
    select * into r from game.players where key = k and rev = 1 and dev = p_dev and dev <> '' and fails = 0
      and created_at > now() - interval '10 minutes' for update;
    if r.id is null or r.pin <> extensions.crypt(p_pin, r.pin) then return '{"ok":false,"e":"taken"}'; end if;
  end if;
  return game.doc(r) || jsonb_build_object('tk', game.open(r.id));
end $$;

create function public.futat_in(p_key text, p_pin text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare r game.players; f int;
begin
  if game.busy('bad', 40) then return '{"ok":false,"e":"lock"}'; end if;
  select * into r from game.players where key = lower(normalize(btrim(p_key), NFKC)) for update;
  if r.id is null then perform game.hit('bad'); return '{"ok":false,"e":"none"}'; end if;
  if r.lock_until > now() then return '{"ok":false,"e":"lock"}'; end if;
  if p_pin is null or r.pin <> extensions.crypt(p_pin, r.pin) then
    perform game.hit('bad');
    f := r.fails + 1;
    -- بعد 5 أخطاء: دقيقة، ثم ضعفها كل مرة، حتى ساعة
    update game.players set fails = f, lock_until = case when f >= 5
      then now() + least(interval '1 hour', interval '1 minute' * power(2, least(f - 5, 6))) end where id = r.id;
    return '{"ok":false,"e":"pin"}';
  end if;
  update game.players set fails = 0, lock_until = null where id = r.id;
  return game.doc(r) || jsonb_build_object('tk', game.open(r.id));
end $$;

create function public.futat_get(p_token text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare r game.players;
begin
  select * into r from game.players where id = game.me(p_token);
  if r.id is null then return '{"ok":false,"e":"out"}'; end if;
  return game.doc(r);
end $$;

-- لا يُكتب إلا فوق النسخة التي رآها الجهاز. إن سبقه جهاز آخر يُرفض ولا يضيع شيء.
create function public.futat_put(p_token text, p_save text, p_rev int, p_dev text, p_keep boolean default false) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare u uuid := game.me(p_token); n int;
begin
  if u is null then return '{"ok":false,"e":"out"}'; end if;
  if not game.save_ok(p_save) then return '{"ok":false,"e":"bad"}'; end if;
  update game.players p set
    old = case when p_keep or p.old_at is null or p.old_at < now() - interval '1 day' then p.save else p.old end,
    old_at = case when p_keep or p.old_at is null or p.old_at < now() - interval '1 day' then now() else p.old_at end,
    save = p_save, rev = p_rev, dev = left(coalesce(p_dev, ''), 16), updated_at = now()
    where p.id = u and p.rev = p_rev - 1;
  get diagnostics n = row_count;
  return case when n = 1 then '{"ok":true}'::jsonb else '{"ok":false,"e":"rev"}'::jsonb end;
end $$;

create function public.futat_pin(p_token text, p_pin text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare u uuid := game.me(p_token);
begin
  if u is null then return '{"ok":false,"e":"out"}'; end if;
  if p_pin is null or game.weak(p_pin) then return '{"ok":false,"e":"weak"}'; end if;
  update game.players set pin = extensions.crypt(p_pin, extensions.gen_salt('bf', 10)), fails = 0, lock_until = null where id = u;
  -- الأجهزة الأخرى تدخل من جديد بالرمز الجديد
  delete from game.sessions where player = u and hash <> extensions.digest(p_token, 'sha256');
  return '{"ok":true}';
end $$;

create function public.futat_out(p_token text) returns jsonb
language sql security definer set search_path = '' as $$
  delete from game.sessions where hash = extensions.digest(coalesce(p_token, ''), 'sha256');
  select '{"ok":true}'::jsonb $$;

create function public.futat_del(p_token text, p_pin text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare r game.players;
begin
  select * into r from game.players where id = game.me(p_token) for update;
  if r.id is null then return '{"ok":false,"e":"out"}'; end if;
  if r.lock_until > now() then return '{"ok":false,"e":"lock"}'; end if;
  if p_pin is null or r.pin <> extensions.crypt(p_pin, r.pin) then
    update game.players set fails = fails + 1, lock_until = case when fails >= 4 then now() + interval '5 minutes' end where id = r.id;
    return '{"ok":false,"e":"pin"}';
  end if;
  delete from game.players where id = r.id;
  return '{"ok":true}';
end $$;

revoke all on function public.futat_new(text,text,text,text,text), public.futat_in(text,text), public.futat_get(text),
  public.futat_put(text,text,int,text,boolean), public.futat_pin(text,text), public.futat_out(text), public.futat_del(text,text) from public, authenticated;
grant execute on function public.futat_new(text,text,text,text,text), public.futat_in(text,text), public.futat_get(text),
  public.futat_put(text,text,int,text,boolean), public.futat_pin(text,text), public.futat_out(text), public.futat_del(text,text) to anon;
