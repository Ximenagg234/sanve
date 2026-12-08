-- Forma de ver el portafolio, elegida desde el taller.
create table if not exists public.sitio (
  id int primary key default 1 check (id = 1),
  vista text not null default 'carrusel' check (vista in ('carrusel','revista','recorrido'))
);
alter table public.sitio enable row level security;
revoke all on public.sitio from anon, authenticated;
grant select on public.sitio to anon;
grant select, update on public.sitio to authenticated;
drop policy if exists sitio_publico on public.sitio;
create policy sitio_publico on public.sitio for select to anon using (true);
drop policy if exists sitio_admin on public.sitio;
create policy sitio_admin on public.sitio for all to authenticated using (public.es_admin()) with check (public.es_admin());
insert into public.sitio (id) values (1) on conflict (id) do nothing;
