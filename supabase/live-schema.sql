-- ============================================================================
-- Mode téléphone (« comme Kahoot ») — schéma Supabase
-- À exécuter une fois : Supabase → SQL Editor → New query → coller → Run.
-- Peut être relancé sans risque.
--
-- Inspiré du kit createur-de-quiz. Principe de sécurité :
-- - le navigateur n'utilise que la clé publique (anon / publishable) ;
-- - secrets (formateur, joueurs), réponses et corrigés sont dans des tables
--   sans politique RLS : aucun accès direct ;
-- - tout passe par des fonctions `security definer` qui vérifient les secrets
--   et calculent les points côté serveur ;
-- - les téléphones ne reçoivent jamais la bonne réponse avant la révélation.
--
-- Une « session » = une séance de formation (un code à 6 caractères).
-- Une « activité » = un nuage de mots, un sondage ou une question de quiz,
-- ouverte par le formateur quand la slide s'affiche.
-- ============================================================================

create extension if not exists pgcrypto;

-- ---------- tables ----------
create table if not exists public.live_sessions (
  id            uuid primary key default gen_random_uuid(),
  code          text unique not null,
  activity_id   text,
  activity_kind text check (activity_kind in ('words', 'poll', 'quiz')),
  options       jsonb not null default '[]'::jsonb,
  prompt        text,
  started_at    timestamptz,
  duration      int not null default 20,
  accepting     boolean not null default false,
  revealed      boolean not null default false,
  created_at    timestamptz not null default now()
);

create table if not exists public.live_hosts (
  session_id uuid primary key references public.live_sessions(id) on delete cascade,
  secret     uuid not null default gen_random_uuid()
);

create table if not exists public.live_players (
  id         uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.live_sessions(id) on delete cascade,
  name       text not null check (char_length(name) between 1 and 20),
  score      int not null default 0,
  created_at timestamptz not null default now()
);
create unique index if not exists live_players_name_idx on public.live_players(session_id, lower(name));

create table if not exists public.live_player_secrets (
  player_id uuid primary key references public.live_players(id) on delete cascade,
  secret    uuid not null default gen_random_uuid()
);

create table if not exists public.live_answers (
  id          bigserial primary key,
  session_id  uuid not null references public.live_sessions(id) on delete cascade,
  player_id   uuid not null references public.live_players(id) on delete cascade,
  activity_id text not null,
  value       text,
  choice      int,
  correct     boolean,
  points      int not null default 0,
  ms          int,
  created_at  timestamptz not null default now()
);
create index if not exists live_answers_activity_idx on public.live_answers(session_id, activity_id);
create index if not exists live_answers_player_idx on public.live_answers(player_id, activity_id);

-- Corrigé d'une question de quiz, envoyé par le formateur à l'ouverture.
create table if not exists public.live_keys (
  session_id  uuid not null references public.live_sessions(id) on delete cascade,
  activity_id text not null,
  correct     int not null,
  primary key (session_id, activity_id)
);

-- Présentation à laquelle appartient la séance (ex. 'ia-generative-v2') : permet de
-- réutiliser ce même projet Supabase pour toutes les présentations sans les mélanger.
alter table public.live_sessions add column if not exists deck text not null default 'default';
create index if not exists live_sessions_deck_idx on public.live_sessions(deck, created_at);

-- ---------- droits ----------
alter table public.live_sessions       enable row level security;
alter table public.live_hosts          enable row level security;
alter table public.live_players        enable row level security;
alter table public.live_player_secrets enable row level security;
alter table public.live_answers        enable row level security;
alter table public.live_keys           enable row level security;

-- Les téléphones lisent l'état de la séance (activité en cours, options), jamais les réponses.
drop policy if exists "live sessions lisibles" on public.live_sessions;
create policy "live sessions lisibles" on public.live_sessions for select using (true);
-- live_hosts, live_players, live_player_secrets, live_answers, live_keys : aucune politique.

-- ---------- fonctions utilitaires ----------
create or replace function public.live_server_now() returns timestamptz
language sql stable as $$ select now() $$;

create or replace function public.live_check_host(p_session uuid, p_secret uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from live_hosts h where h.session_id = p_session and h.secret = p_secret) then
    raise exception 'Accès formateur refusé';
  end if;
end $$;

-- ---------- formateur ----------
drop function if exists public.live_create_session();
create or replace function public.live_create_session(p_deck text default 'default')
returns table (session_id uuid, code text, host_secret uuid)
language plpgsql security definer set search_path = public as $$
declare v_code text; v_id uuid; v_secret uuid; alphabet text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
begin
  loop
    v_code := '';
    for i in 1..6 loop v_code := v_code || substr(alphabet, 1 + floor(random() * length(alphabet))::int, 1); end loop;
    exit when not exists (select 1 from live_sessions s where s.code = v_code);
  end loop;
  insert into live_sessions (code, deck) values (v_code, left(coalesce(nullif(btrim(p_deck), ''), 'default'), 60)) returning id into v_id;
  insert into live_hosts (session_id) values (v_id) returning secret into v_secret;
  return query select v_id, v_code, v_secret;
end $$;

-- Ouvre une activité (appelé quand la slide s'affiche). Idempotent : rouvrir la même
-- activité ne relance pas le chrono et ne la « dé-révèle » pas.
create or replace function public.live_host_open(
  p_session uuid, p_secret uuid, p_activity text, p_kind text,
  p_options jsonb, p_prompt text, p_correct int, p_duration int
) returns void language plpgsql security definer set search_path = public as $$
begin
  perform live_check_host(p_session, p_secret);
  if p_kind not in ('words', 'poll', 'quiz') then raise exception 'Type d''activité inconnu'; end if;
  if exists (select 1 from live_sessions s where s.id = p_session and s.activity_id = p_activity) then
    return;
  end if;
  if p_kind = 'quiz' and p_correct is not null then
    insert into live_keys (session_id, activity_id, correct) values (p_session, p_activity, p_correct)
    on conflict (session_id, activity_id) do update set correct = excluded.correct;
  end if;
  update live_sessions set
    activity_id = p_activity,
    activity_kind = p_kind,
    options = coalesce(p_options, '[]'::jsonb),
    prompt = left(p_prompt, 200),
    started_at = now(),
    duration = greatest(5, least(coalesce(p_duration, 20), 300)),
    -- retour sur une activité déjà jouée : elle se rouvre, mais chacun ne répond qu'une fois
    accepting = true,
    revealed = false
  where id = p_session;
end $$;

-- Ferme les réponses et révèle (quiz) : les téléphones affichent leur résultat.
create or replace function public.live_host_reveal(p_session uuid, p_secret uuid, p_activity text)
returns void language plpgsql security definer set search_path = public as $$
begin
  perform live_check_host(p_session, p_secret);
  update live_sessions set accepting = false, revealed = true
  where id = p_session and activity_id = p_activity;
end $$;

-- Plus aucune activité en cours (slide sans interaction).
create or replace function public.live_host_idle(p_session uuid, p_secret uuid)
returns void language plpgsql security definer set search_path = public as $$
begin
  perform live_check_host(p_session, p_secret);
  update live_sessions set activity_id = null, activity_kind = null, options = '[]'::jsonb,
    prompt = null, accepting = false, revealed = false
  where id = p_session and activity_id is not null;
end $$;

-- Résultats d'une activité, pour l'écran projeté.
create or replace function public.live_host_results(p_session uuid, p_secret uuid, p_activity text)
returns json language plpgsql security definer set search_path = public as $$
declare v json;
begin
  perform live_check_host(p_session, p_secret);
  select json_build_object(
    'players', (select count(*) from live_players p where p.session_id = p_session),
    'answered', (select count(distinct a.player_id) from live_answers a where a.session_id = p_session and a.activity_id = p_activity),
    'choices', (select coalesce(json_object_agg(c.choice, c.n), '{}'::json) from (
        select a.choice, count(*) as n from live_answers a
        where a.session_id = p_session and a.activity_id = p_activity and a.choice is not null
        group by a.choice) c),
    'words', (select coalesce(json_agg(json_build_object('text', w.text, 'count', w.n) order by w.n desc), '[]'::json) from (
        select min(a.value) as text, count(*) as n from live_answers a
        where a.session_id = p_session and a.activity_id = p_activity and a.value is not null
        group by lower(a.value) order by count(*) desc limit 60) w)
  ) into v;
  return v;
end $$;

-- Classement (quiz) : les 10 premiers.
create or replace function public.live_host_leaderboard(p_session uuid, p_secret uuid)
returns json language plpgsql security definer set search_path = public as $$
declare v json;
begin
  perform live_check_host(p_session, p_secret);
  select coalesce(json_agg(json_build_object('name', t.name, 'score', t.score) order by t.score desc, t.created_at), '[]'::json)
  into v from (select p.name, p.score, p.created_at from live_players p where p.session_id = p_session
               order by p.score desc, p.created_at limit 10) t;
  return v;
end $$;

-- Suppression de la séance (bouton « Nouveau code », test de charge).
create or replace function public.live_host_delete(p_session uuid, p_secret uuid)
returns void language plpgsql security definer set search_path = public as $$
begin
  perform live_check_host(p_session, p_secret);
  delete from live_sessions where id = p_session;
end $$;

-- ---------- participants ----------
create or replace function public.live_join(p_code text, p_name text)
returns table (player_id uuid, player_secret uuid, session_id uuid)
language plpgsql security definer set search_path = public as $$
declare v_session uuid; v_player uuid; v_secret uuid; v_name text := left(btrim(coalesce(p_name, '')), 20);
begin
  select s.id into v_session from live_sessions s where s.code = upper(btrim(p_code));
  if v_session is null then raise exception 'Code introuvable'; end if;
  if v_name = '' then
    v_name := 'Joueur ' || (select count(*) + 1 from live_players p where p.session_id = v_session);
  end if;
  if exists (select 1 from live_players p where p.session_id = v_session and lower(p.name) = lower(v_name)) then
    raise exception 'Ce pseudo est déjà pris';
  end if;
  insert into live_players (session_id, name) values (v_session, v_name) returning id into v_player;
  insert into live_player_secrets (player_id) values (v_player) returning secret into v_secret;
  return query select v_player, v_secret, v_session;
end $$;

-- Une réponse : un mot (jusqu'à 3 par personne), un choix de sondage, ou une réponse de quiz.
create or replace function public.live_answer(p_player uuid, p_secret uuid, p_activity text, p_value text, p_choice int)
returns json language plpgsql security definer set search_path = public as $$
declare v_s live_sessions; v_ms int; v_correct boolean; v_points int := 0; v_word text;
begin
  if not exists (select 1 from live_player_secrets x where x.player_id = p_player and x.secret = p_secret) then
    raise exception 'Participant inconnu';
  end if;
  select s.* into v_s from live_sessions s join live_players p on p.session_id = s.id where p.id = p_player;
  if v_s.activity_id is distinct from p_activity or not v_s.accepting then
    return json_build_object('accepted', false, 'reason', 'closed');
  end if;

  if v_s.activity_kind = 'words' then
    v_word := left(btrim(regexp_replace(coalesce(p_value, ''), '\s+', ' ', 'g')), 30);
    if v_word = '' then return json_build_object('accepted', false, 'reason', 'empty'); end if;
    if (select count(*) from live_answers a where a.player_id = p_player and a.activity_id = p_activity) >= 3 then
      return json_build_object('accepted', false, 'reason', 'limit');
    end if;
    if exists (select 1 from live_answers a where a.player_id = p_player and a.activity_id = p_activity and lower(a.value) = lower(v_word)) then
      return json_build_object('accepted', false, 'reason', 'duplicate');
    end if;
    insert into live_answers (session_id, player_id, activity_id, value) values (v_s.id, p_player, p_activity, v_word);
    return json_build_object('accepted', true);
  end if;

  if p_choice is null or p_choice < 0 or p_choice >= jsonb_array_length(v_s.options) then
    return json_build_object('accepted', false, 'reason', 'invalid');
  end if;
  if exists (select 1 from live_answers a where a.player_id = p_player and a.activity_id = p_activity) then
    return json_build_object('accepted', false, 'reason', 'already');
  end if;

  if v_s.activity_kind = 'quiz' then
    v_ms := greatest(0, (extract(epoch from (now() - v_s.started_at)) * 1000)::int);
    if v_ms > v_s.duration * 1000 + 1500 then return json_build_object('accepted', false, 'reason', 'late'); end if;
    v_correct := exists (select 1 from live_keys k where k.session_id = v_s.id and k.activity_id = p_activity and k.correct = p_choice);
    if v_correct then
      v_points := round(1000 * (1 - least(v_ms, v_s.duration * 1000)::numeric / (v_s.duration * 1000) / 2));
    end if;
  end if;

  insert into live_answers (session_id, player_id, activity_id, choice, correct, points, ms)
  values (v_s.id, p_player, p_activity, p_choice, v_correct, v_points, v_ms);
  if v_points > 0 then update live_players set score = score + v_points where id = p_player; end if;
  return json_build_object('accepted', true);
end $$;

-- Après la révélation d'une question : résultat et rang du participant.
create or replace function public.live_my_result(p_player uuid, p_secret uuid)
returns json language plpgsql security definer set search_path = public as $$
declare v_s live_sessions; v_a live_answers; v_score int; v_rank int; v_total int;
begin
  if not exists (select 1 from live_player_secrets x where x.player_id = p_player and x.secret = p_secret) then
    raise exception 'Participant inconnu';
  end if;
  select s.* into v_s from live_sessions s join live_players p on p.session_id = s.id where p.id = p_player;
  if v_s.activity_kind is distinct from 'quiz' or not v_s.revealed then return json_build_object('ready', false); end if;
  select a.* into v_a from live_answers a where a.player_id = p_player and a.activity_id = v_s.activity_id limit 1;
  select p.score into v_score from live_players p where p.id = p_player;
  select count(*) + 1 into v_rank from live_players p where p.session_id = v_s.id and p.score > v_score;
  select count(*) into v_total from live_players p where p.session_id = v_s.id;
  return json_build_object('ready', true, 'answered', v_a.id is not null, 'correct', coalesce(v_a.correct, false),
    'points', coalesce(v_a.points, 0), 'score', v_score, 'rank', v_rank, 'total', v_total,
    'right', (select k.correct from live_keys k where k.session_id = v_s.id and k.activity_id = v_s.activity_id));
end $$;

-- ---------- droits d'exécution ----------
revoke execute on function public.live_check_host(uuid, uuid) from public, anon, authenticated;
grant execute on function public.live_server_now() to anon, authenticated;
grant execute on function public.live_create_session(text) to anon, authenticated;
grant execute on function public.live_host_open(uuid, uuid, text, text, jsonb, text, int, int) to anon, authenticated;
grant execute on function public.live_host_reveal(uuid, uuid, text) to anon, authenticated;
grant execute on function public.live_host_idle(uuid, uuid) to anon, authenticated;
grant execute on function public.live_host_results(uuid, uuid, text) to anon, authenticated;
grant execute on function public.live_host_leaderboard(uuid, uuid) to anon, authenticated;
grant execute on function public.live_host_delete(uuid, uuid) to anon, authenticated;
grant execute on function public.live_join(text, text) to anon, authenticated;
grant execute on function public.live_answer(uuid, uuid, text, text, int) to anon, authenticated;
grant execute on function public.live_my_result(uuid, uuid) to anon, authenticated;

-- ---------- temps réel : les téléphones suivent l'activité en cours ----------
do $$ begin
  begin alter publication supabase_realtime add table public.live_sessions; exception when duplicate_object then null; end;
end $$;

-- ---------- ménage : les séances de plus de 48 h sont supprimées (pseudos et réponses compris) ----------
-- 1. à chaque création de séance ; 2. toutes les heures par pg_cron (même sans nouvelle séance).
create or replace function public.live_cleanup() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  delete from live_sessions where created_at < now() - interval '48 hours';
  return new;
end $$;

do $$ begin
  create extension if not exists pg_cron;
  perform cron.schedule('live-purge', '0 * * * *',
    $job$delete from public.live_sessions where created_at < now() - interval '48 hours'$job$);
exception when others then
  raise notice 'pg_cron indisponible : seul le ménage à la création de séance s''applique (%)', sqlerrm;
end $$;
drop trigger if exists live_cleanup_trigger on public.live_sessions;
create trigger live_cleanup_trigger after insert on public.live_sessions
for each statement execute function public.live_cleanup();
