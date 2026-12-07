-- Fase 3: taller nuevo. Espacio y enlace secreto por cliente, ajustes y página de seguimiento.
alter table public.clientes add column if not exists espacio text check (char_length(espacio) <= 30);
alter table public.clientes add column if not exists token uuid not null default gen_random_uuid();
create unique index if not exists clientes_token_idx on public.clientes(token);

create table if not exists public.ajustes (id int primary key default 1 check (id = 1), datos jsonb not null default '{}'::jsonb);
alter table public.ajustes enable row level security;
revoke all on public.ajustes from anon, authenticated;
grant select, insert, update on public.ajustes to authenticated;
drop policy if exists ajustes_admin on public.ajustes;
create policy ajustes_admin on public.ajustes for all to authenticated using (public.es_admin()) with check (public.es_admin());

-- Lo que ve un cliente con su enlace secreto. Sin teléfono, zona, notas ni costos.
create or replace function public.seguimiento(p_token uuid) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'codigo', e.codigo, 'nombre', split_part(c.nombre, ' ', 1), 'etapa', c.etapa,
    'espacio', c.espacio, 'idea', e.idea - 'texto')
  from public.clientes c
  left join lateral (select codigo, idea from public.envios where cliente_id = c.id order by creado desc limit 1) e on true
  where c.token = p_token;
$$;
revoke all on function public.seguimiento(uuid) from public;
grant execute on function public.seguimiento(uuid) to anon, authenticated;
