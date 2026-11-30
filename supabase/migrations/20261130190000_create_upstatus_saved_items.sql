create table public.upstatus_saved_items (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('text', 'link')),
  title text not null,
  content text not null default '',
  url text,
  url_key text,
  visibility text not null default 'public' check (visibility in ('public', 'private')),
  created_by text not null check (created_by in ('Ricardo', 'Lohan', 'Guilherme')),
  source text not null default 'manual' check (source in ('manual', 'auto')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint upstatus_saved_items_link_shape check (
    (kind = 'text' and url is null) or
    (kind = 'link' and url is not null)
  )
);

create index upstatus_saved_items_visibility_created_idx
  on public.upstatus_saved_items (visibility, created_at desc);
create index upstatus_saved_items_owner_created_idx
  on public.upstatus_saved_items (created_by, created_at desc);
create index upstatus_saved_items_kind_created_idx
  on public.upstatus_saved_items (kind, created_at desc);

create unique index upstatus_saved_items_auto_link_dedupe_idx
  on public.upstatus_saved_items (created_by, url_key)
  where kind = 'link' and source = 'auto' and url_key is not null;

alter table public.upstatus_saved_items enable row level security;
revoke all on table public.upstatus_saved_items from public, anon, authenticated;
grant select, insert, update, delete on table public.upstatus_saved_items to service_role;
