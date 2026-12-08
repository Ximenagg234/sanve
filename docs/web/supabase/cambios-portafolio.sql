-- Portafolio editable desde el taller.
create table if not exists public.obras (
  id uuid primary key default gen_random_uuid(),
  nombre text not null check (char_length(nombre) between 2 and 80),
  tipo text not null check (char_length(tipo) between 2 and 30),
  materiales text not null default '' check (char_length(materiales) <= 200),
  zona text not null default '' check (char_length(zona) <= 60),
  fotos text[] not null check (cardinality(fotos) between 1 and 20),
  render text check (char_length(render) <= 300),
  visible boolean not null default true,
  orden int not null default 0,
  creado timestamptz not null default now()
);
alter table public.obras enable row level security;
revoke all on public.obras from anon, authenticated;
grant select on public.obras to anon;
grant select, insert, update, delete on public.obras to authenticated;
drop policy if exists obras_publicas on public.obras;
create policy obras_publicas on public.obras for select to anon using (visible);
drop policy if exists obras_admin on public.obras;
create policy obras_admin on public.obras for all to authenticated using (public.es_admin()) with check (public.es_admin());

-- Fotos nuevas: lectura pública por enlace; solo el taller sube o borra.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('obras', 'obras', true, 5242880, array['image/jpeg'])
on conflict (id) do nothing;
drop policy if exists obras_fotos_ver on storage.objects;
create policy obras_fotos_ver on storage.objects for select to authenticated using (bucket_id = 'obras' and public.es_admin());
drop policy if exists obras_fotos_subir on storage.objects;
create policy obras_fotos_subir on storage.objects for insert to authenticated with check (bucket_id = 'obras' and public.es_admin());
drop policy if exists obras_fotos_borrar on storage.objects;
create policy obras_fotos_borrar on storage.objects for delete to authenticated using (bucket_id = 'obras' and public.es_admin());

-- Las siete obras que ya estaban en la página.
insert into public.obras (nombre, tipo, fotos, orden)
select * from (values
  ('Cocina roble claro', 'Cocina', array['obras/3124.jpg','obras/3129.jpg'], 10),
  ('Cocina antracita', 'Cocina', array['obras/7334.jpg','obras/7338.jpg'], 20),
  ('Clóset con luz', 'Clóset', array['obras/4932.jpg','obras/4934.jpg'], 30),
  ('Baño claro', 'Baño', array['obras/3357.jpg','obras/3354.jpg'], 40),
  ('Mueble de TV con listones', 'Sala', array['obras/9538.jpg'], 50),
  ('Cocina gris en zigzag', 'Cocina', array['obras/6470.jpg'], 60),
  ('Baño con ducha', 'Baño', array['obras/1023.jpg'], 70)
) v where not exists (select 1 from public.obras);
