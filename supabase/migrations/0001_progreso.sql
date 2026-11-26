-- 0001_progreso.sql
-- Seguimiento del campus: qué sesiones ha marcado como hechas cada persona.
-- Ver docs/DATOS.md.

create table public.session_progress (
  user_id      uuid        not null references auth.users (id) on delete cascade,
  session_id   text        not null,
  completed_at timestamptz not null default now(),
  primary key (user_id, session_id)
);

comment on table public.session_progress is
  'Sesiones del campus marcadas como hechas. session_id referencia content/campus.json.';

alter table public.session_progress enable row level security;

create policy "cada uno ve su progreso"
  on public.session_progress for select
  using (auth.uid() = user_id);

create policy "cada uno marca su progreso"
  on public.session_progress for insert
  with check (auth.uid() = user_id);

create policy "cada uno desmarca su progreso"
  on public.session_progress for delete
  using (auth.uid() = user_id);

create index session_progress_user_idx on public.session_progress (user_id);
