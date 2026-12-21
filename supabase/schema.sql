-- Ejecutar una vez en Supabase SQL Editor.
-- Cada cuenta autenticada puede acceder únicamente a su propia fila.
create table if not exists public.gym_state (
 user_id uuid primary key references auth.users(id) on delete cascade,
 revision bigint not null default 0 check (revision >= 0),
 data jsonb not null check (jsonb_typeof(data) = 'object'),
 updated_at timestamptz not null default now()
);
alter table public.gym_state enable row level security;
revoke all on public.gym_state from anon, authenticated;
grant select, insert, update on public.gym_state to authenticated;
drop policy if exists "own state select" on public.gym_state;
drop policy if exists "own state insert" on public.gym_state;
drop policy if exists "own state update" on public.gym_state;
create policy "own state select" on public.gym_state for select to authenticated using (auth.uid() = user_id);
create policy "own state insert" on public.gym_state for insert to authenticated with check (auth.uid() = user_id);
create policy "own state update" on public.gym_state for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
