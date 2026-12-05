-- ======================================================
-- StudyFlow – Persediaan pangkalan data Supabase
-- Jalankan SEKALI dalam Supabase: SQL Editor → New query → tampal → Run
-- ======================================================

-- 1) Jadual: satu baris data untuk setiap akaun
create table if not exists public.studyflow_data (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  data       jsonb  not null default '{}'::jsonb,   -- jadual, tugasan, tetapan (tiada kata laluan)
  updated_at bigint not null default 0,             -- masa kemas kini (ms) dari peranti
  saved_at   timestamptz not null default now()
);

-- 2) Row Level Security: setiap pengguna hanya boleh baca/tulis baris SENDIRI
alter table public.studyflow_data enable row level security;

drop policy if exists "baca data sendiri"   on public.studyflow_data;
drop policy if exists "tambah data sendiri" on public.studyflow_data;
drop policy if exists "ubah data sendiri"   on public.studyflow_data;

create policy "baca data sendiri"   on public.studyflow_data for select using (auth.uid() = user_id);
create policy "tambah data sendiri" on public.studyflow_data for insert with check (auth.uid() = user_id);
create policy "ubah data sendiri"   on public.studyflow_data for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- 3) Simpan hanya jika versi peranti LEBIH BAHARU daripada awan
--    (elak data baharu tertindih oleh peranti yang lebih lama)
create or replace function public.sf_save(p_data jsonb, p_updated_at bigint)
returns table (updated_at bigint, applied boolean)
language plpgsql
security invoker
set search_path = public
as $$
begin
  if auth.uid() is null then
    raise exception 'not authenticated';
  end if;

  insert into public.studyflow_data as d (user_id, data, updated_at, saved_at)
  values (auth.uid(), p_data, p_updated_at, now())
  on conflict (user_id) do update
    set data = excluded.data, updated_at = excluded.updated_at, saved_at = now()
    where d.updated_at < excluded.updated_at;

  return query
    select d.updated_at, (d.updated_at = p_updated_at) as applied
    from public.studyflow_data d
    where d.user_id = auth.uid();
end;
$$;

grant execute on function public.sf_save(jsonb, bigint) to authenticated;
