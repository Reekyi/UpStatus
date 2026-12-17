alter table public.upstatus_arcade_rooms
  add column if not exists min_players smallint not null default 2,
  add column if not exists max_players smallint not null default 2;

alter table public.upstatus_arcade_rooms
  drop constraint if exists upstatus_arcade_rooms_game_check;

alter table public.upstatus_arcade_rooms
  add constraint upstatus_arcade_rooms_game_check
  check (game in ('tictactoe','hangman','stop','draw','cards'));

alter table public.upstatus_arcade_rooms
  add constraint upstatus_arcade_rooms_player_limits_check
  check (min_players between 2 and 3 and max_players between min_players and 3);
