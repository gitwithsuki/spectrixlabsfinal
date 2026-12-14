-- SPECTRIX accounts: run this ONCE in Supabase -> SQL Editor -> New query -> Run.
-- One row = one lab the signed-in user has marked complete.

create table if not exists public.progress (
  user_id      uuid        not null references auth.users (id) on delete cascade,
  lab_id       text        not null check (lab_id ~ '^(analog|digital)-(1[a-d]|2[a-c])$'),
  completed_at timestamptz not null default now(),
  primary key (user_id, lab_id)
);

-- Row Level Security: every user can see and change ONLY their own rows.
alter table public.progress enable row level security;

drop policy if exists "progress_select_own" on public.progress;
drop policy if exists "progress_insert_own" on public.progress;
drop policy if exists "progress_update_own" on public.progress;
drop policy if exists "progress_delete_own" on public.progress;

create policy "progress_select_own" on public.progress for select using (auth.uid() = user_id);
create policy "progress_insert_own" on public.progress for insert with check (auth.uid() = user_id);
create policy "progress_update_own" on public.progress for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "progress_delete_own" on public.progress for delete using (auth.uid() = user_id);
