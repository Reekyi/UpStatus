create table if not exists public.upstatus_arcade_rooms (
  id uuid primary key default gen_random_uuid(),
  game text not null default 'tictactoe' check (game = 'tictactoe'),
  visibility text not null check (visibility in ('public', 'private')),
  status text not null default 'waiting' check (status in ('waiting', 'playing', 'finished')),
  created_by text not null,
  players text[] not null default '{}'::text[],
  invited_players text[] not null default '{}'::text[],
  state jsonb not null default '{"board":[null,null,null,null,null,null,null,null,null],"turn":0,"winner":null,"moves":0}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists upstatus_arcade_rooms_lobby_idx
  on public.upstatus_arcade_rooms (status, visibility, updated_at desc);
create index if not exists upstatus_arcade_rooms_invites_idx
  on public.upstatus_arcade_rooms using gin (invited_players);

alter table public.upstatus_arcade_rooms enable row level security;
revoke all on table public.upstatus_arcade_rooms from public, anon, authenticated;
grant all on table public.upstatus_arcade_rooms to service_role;
