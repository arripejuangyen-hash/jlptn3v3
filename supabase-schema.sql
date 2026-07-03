-- ================================================================
-- JLPT Tryout Platform — Supabase Database Schema
-- Jalankan ini di: Supabase Dashboard → SQL Editor → New Query
-- ================================================================

-- 1. Tabel profiles — menyimpan info tambahan per user
--    (Supabase sudah punya tabel auth.users, ini tambahannya)
create table if not exists public.profiles (
  id         uuid primary key references auth.users(id) on delete cascade,
  full_name  text,
  role       text not null default 'student' check (role in ('student', 'teacher')),
  created_at timestamptz not null default now()
);

-- Aktifkan Row Level Security
alter table public.profiles enable row level security;

-- Policy: user bisa baca profile sendiri
create policy "Users can read own profile"
  on public.profiles for select
  using (auth.uid() = id);

-- Policy: user bisa update profile sendiri
create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- Policy: teacher bisa baca semua profile (untuk dashboard)
create policy "Teachers can read all profiles"
  on public.profiles for select
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'teacher'
    )
  );

-- ----------------------------------------------------------------

-- 2. Tabel attempts — menyimpan hasil tiap pengerjaan tryout
create table if not exists public.attempts (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null references auth.users(id) on delete cascade,
  test_id      text not null,          -- contoh: 'n3-original-2026-06'
  mode         text not null check (mode in ('practice', 'exam')),
  score        int not null,           -- jumlah jawaban benar
  total        int not null,           -- total soal
  percentage   int not null,           -- persentase (0-100)
  answers      jsonb not null,         -- array UserAnswer lengkap
  finished_at  timestamptz not null default now()
);

-- Index untuk query cepat
create index if not exists attempts_user_id_idx on public.attempts(user_id);
create index if not exists attempts_test_id_idx on public.attempts(test_id);
create index if not exists attempts_finished_at_idx on public.attempts(finished_at desc);

-- Aktifkan Row Level Security
alter table public.attempts enable row level security;

-- Policy: user bisa baca attempts sendiri
create policy "Users can read own attempts"
  on public.attempts for select
  using (auth.uid() = user_id);

-- Policy: user bisa insert attempts sendiri
create policy "Users can insert own attempts"
  on public.attempts for insert
  with check (auth.uid() = user_id);

-- Policy: teacher bisa baca semua attempts (untuk dashboard)
create policy "Teachers can read all attempts"
  on public.attempts for select
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'teacher'
    )
  );

-- ----------------------------------------------------------------

-- 3. Trigger: otomatis buat profile saat user baru mendaftar
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', '')
  );
  return new;
end;
$$ language plpgsql security definer;

create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ----------------------------------------------------------------
-- SETELAH MENJALANKAN SQL INI:
-- 1. Catat URL dan anon key dari Settings → API
-- 2. Buat file .env.local di root project dengan isi:
--    NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
--    NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJxxx...
-- ----------------------------------------------------------------
