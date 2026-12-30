-- الاسم محجوز لصاحبه نهائيًا (حتى لو حُذف الحساب)، والأسماء المتشابهة كتابةً تُعد اسمًا واحدًا.
-- الرمز: 8 خانات أو أكثر، فيه حروف وأرقام.
do $$ begin if exists (select 1 from game.players) then raise exception 'players exist: rehash first'; end if; end $$;

create table game.names (key text primary key, player uuid, at timestamptz not null default now());
alter table game.names enable row level security;
revoke all on game.names from public, anon, authenticated;
insert into game.names(key) select unnest(array['فتات','futat','admin','administrator','support','system','moderator','ادمن','الادمن','الدعم','المطور','الاداره','مشرف','المشرف','ضيف']) on conflict do nothing;

-- أحمد = احمد = أحـمد، وفاطمة = فاطمه، ومهدي_1 = مهدي 1 = مهدي١
create function game.canon(p text) returns text language sql immutable set search_path = '' as $$
  select translate(regexp_replace(lower(normalize(coalesce(p, ''), NFKC)), '[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640\u200B-\u200F\u202A-\u202E\u2060-\u2069\uFEFF[:space:]_.-]', '', 'g'),
    'أإآٱىیئؤةہھک٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹', 'اااايييوهههك01234567890123456789') $$;
create function game.pw(p text) returns text language sql immutable set search_path = '' as $$
  select encode(extensions.digest(convert_to(p, 'UTF8'), 'sha256'), 'hex') $$;
create or replace function game.weak(p text) returns boolean language sql immutable set search_path = '' as $$
  select p is null or char_length(p) not between 8 and 64 or p !~ '[0-9]' or p !~ '[A-Za-z\u00C0-\u1FFF\uFB50-\uFEFC]'
    or (select count(distinct c) from regexp_split_to_table(lower(p), '') c) < 5
    or lower(p) ~ '^(password|passw0rd|qwerty|abcdefg?h?|abcd|abc|iloveyou|admin|futat|فتات)[0-9!@#.]*$' or lower(p) ~ '^(12345678|123456789|1234567890|123456|1234567)[a-zء-ي]{1,2}$' $$;
revoke all on function game.canon(text), game.pw(text), game.weak(text) from public, anon, authenticated;

create or replace function public.futat_new(p_key text, p_name text, p_pin text, p_save text, p_dev text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare k text := game.canon(p_name); r game.players; n int;
begin
  if char_length(k) not between 3 and 16 or p_name is null or char_length(p_name) not between 3 and 16
     or p_name ~ '[[:cntrl:]<>&"'']' then return '{"ok":false,"e":"name"}'; end if;
  if game.weak(p_pin) or position(k in game.canon(p_pin)) > 0 then return '{"ok":false,"e":"weak"}'; end if;
  if not game.save_ok(p_save) then return '{"ok":false,"e":"off"}'; end if;
  if game.busy('new', 30) then return '{"ok":false,"e":"lock"}'; end if;
  perform game.hit('new');
  insert into game.names(key) values (k) on conflict (key) do nothing;
  get diagnostics n = row_count;
  if n = 1 then
    insert into game.players(key, name, pin, save, dev)
      values (k, p_name, extensions.crypt(game.pw(p_pin), extensions.gen_salt('bf', 10)), p_save, left(coalesce(p_dev, ''), 16)) returning * into r;
    update game.names set player = r.id where key = k;
  else
    -- أُنشئ قبل قليل من الجهاز نفسه وانقطع الاتصال قبل وصول الرد
    select * into r from game.players where key = k and rev = 1 and dev = p_dev and dev <> '' and fails = 0
      and created_at > now() - interval '10 minutes' for update;
    if r.id is null or r.pin <> extensions.crypt(game.pw(p_pin), r.pin) then return '{"ok":false,"e":"taken"}'; end if;
  end if;
  return game.doc(r) || jsonb_build_object('tk', game.open(r.id));
end $$;

create or replace function public.futat_in(p_key text, p_pin text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare r game.players; f int;
begin
  if game.busy('bad', 40) then return '{"ok":false,"e":"lock"}'; end if;
  select * into r from game.players where key = game.canon(p_key) for update;
  if r.id is null then perform game.hit('bad'); return '{"ok":false,"e":"none"}'; end if;
  if r.lock_until > now() then return '{"ok":false,"e":"lock"}'; end if;
  if p_pin is null or char_length(p_pin) > 64 or r.pin <> extensions.crypt(game.pw(p_pin), r.pin) then
    perform game.hit('bad');
    f := r.fails + 1;
    update game.players set fails = f, lock_until = case when f >= 5
      then now() + least(interval '1 hour', interval '1 minute' * power(2, least(f - 5, 6))) end where id = r.id;
    return '{"ok":false,"e":"pin"}';
  end if;
  update game.players set fails = 0, lock_until = null where id = r.id;
  return game.doc(r) || jsonb_build_object('tk', game.open(r.id));
end $$;

create or replace function public.futat_pin(p_token text, p_pin text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare u uuid := game.me(p_token); k text;
begin
  if u is null then return '{"ok":false,"e":"out"}'; end if;
  select key into k from game.players where id = u;
  if game.weak(p_pin) or position(k in game.canon(p_pin)) > 0 then return '{"ok":false,"e":"weak"}'; end if;
  update game.players set pin = extensions.crypt(game.pw(p_pin), extensions.gen_salt('bf', 10)), fails = 0, lock_until = null where id = u;
  delete from game.sessions where player = u and hash <> extensions.digest(p_token, 'sha256');
  return '{"ok":true}';
end $$;

create or replace function public.futat_del(p_token text, p_pin text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare r game.players;
begin
  select * into r from game.players where id = game.me(p_token) for update;
  if r.id is null then return '{"ok":false,"e":"out"}'; end if;
  if r.lock_until > now() then return '{"ok":false,"e":"lock"}'; end if;
  if p_pin is null or r.pin <> extensions.crypt(game.pw(p_pin), r.pin) then
    update game.players set fails = fails + 1, lock_until = case when fails >= 4 then now() + interval '5 minutes' end where id = r.id;
    return '{"ok":false,"e":"pin"}';
  end if;
  delete from game.players where id = r.id;
  return '{"ok":true}';
end $$;
