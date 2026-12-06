-- Sanvé: base de datos del envío de ideas y del taller privado (fase 1).
-- Se ejecuta una sola vez en Supabase: SQL Editor > New query > pegar > Run.
-- Seguro de repetir: usa "if not exists" y "create or replace".

-- 1. Tablas ---------------------------------------------------------------

create table if not exists public.clientes (
  id            uuid primary key default gen_random_uuid(),
  nombre        text not null check (char_length(nombre) between 2 and 60),
  telefono      text not null unique,            -- solo dígitos, 10 (sin el 57)
  zona          text check (char_length(zona) <= 60),
  etapa         text not null default 'Nuevo'
                check (etapa in ('Nuevo','Contactado','Visita','Render','Cotizado',
                                 'Aprobado','En obra','Entregado','Perdido')),
  proximo_paso  text,
  proximo_fecha date,
  creado        timestamptz not null default now()
);

create table if not exists public.envios (
  id         uuid primary key default gen_random_uuid(),
  codigo     text not null unique,               -- SV-0101, SV-0102, ...
  cliente_id uuid not null references public.clientes(id) on delete cascade,
  idea       jsonb not null,                     -- elecciones del diseño (config 3D)
  nota       text check (char_length(nota) <= 300),
  autorizo   boolean not null default false,     -- aceptó el tratamiento de datos
  creado     timestamptz not null default now()
);
create index if not exists envios_cliente_idx on public.envios(cliente_id, creado desc);

create sequence if not exists public.envio_seq start 101;

-- Quién puede entrar al taller (se llena a mano, ver guía).
create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);

-- 2. Seguridad ------------------------------------------------------------

alter table public.clientes enable row level security;
alter table public.envios   enable row level security;
alter table public.admins   enable row level security;

-- La clave pública de la página (anon) no puede leer ni escribir tablas.
revoke all on public.clientes, public.envios, public.admins from anon;
revoke all on public.clientes, public.envios, public.admins from authenticated;
revoke all on sequence public.envio_seq from anon, authenticated;

create or replace function public.es_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;
revoke all on function public.es_admin() from public, anon;
grant execute on function public.es_admin() to authenticated;

-- Solo las personas de la tabla admins ven y editan.
grant select, insert, update, delete on public.clientes, public.envios to authenticated;
drop policy if exists clientes_admin on public.clientes;
create policy clientes_admin on public.clientes for all to authenticated
  using (public.es_admin()) with check (public.es_admin());
drop policy if exists envios_admin on public.envios;
create policy envios_admin on public.envios for all to authenticated
  using (public.es_admin()) with check (public.es_admin());

-- 3. Función que usa la página para enviar una idea ------------------------
-- Es la única puerta pública. Valida, crea o reutiliza al cliente por teléfono
-- y guarda el envío. Devuelve el código (por ejemplo SV-0101).

create or replace function public.enviar_idea(
  p_nombre text, p_tel text, p_zona text, p_nota text, p_idea jsonb, p_autorizo boolean
) returns text
language plpgsql security definer set search_path = public as $$
declare
  v_tel text := regexp_replace(coalesce(p_tel, ''), '\D', '', 'g');
  v_id  uuid;
  v_cod text;
begin
  if left(v_tel, 2) = '57' and char_length(v_tel) = 12 then v_tel := substr(v_tel, 3); end if;
  if char_length(v_tel) <> 10 then raise exception 'telefono_invalido'; end if;
  if char_length(btrim(coalesce(p_nombre, ''))) < 2 or char_length(p_nombre) > 60 then
    raise exception 'nombre_invalido'; end if;
  if char_length(btrim(coalesce(p_zona, ''))) < 2 or char_length(p_zona) > 60 then
    raise exception 'zona_invalida'; end if;
  if char_length(coalesce(p_nota, '')) > 300 then raise exception 'nota_larga'; end if;
  if p_autorizo is not true then raise exception 'sin_autorizacion'; end if;
  if p_idea is null or jsonb_typeof(p_idea) <> 'object'
     or char_length(p_idea::text) > 20000 then raise exception 'idea_invalida'; end if;

  -- Freno básico contra envíos basura: máximo 5 por teléfono cada hora.
  if (select count(*) from public.envios e join public.clientes c on c.id = e.cliente_id
      where c.telefono = v_tel and e.creado > now() - interval '1 hour') >= 5 then
    raise exception 'demasiados_envios';
  end if;

  -- Si el teléfono ya existe se reutiliza el cliente y no se cambian sus datos.
  insert into public.clientes (nombre, telefono, zona)
  values (btrim(p_nombre), v_tel, btrim(p_zona))
  on conflict (telefono) do update set telefono = excluded.telefono
  returning id into v_id;

  v_cod := 'SV-' || lpad(nextval('public.envio_seq')::text, 4, '0');
  insert into public.envios (codigo, cliente_id, idea, nota, autorizo)
  values (v_cod, v_id, p_idea, nullif(btrim(coalesce(p_nota, '')), ''), true);
  return v_cod;
end $$;

revoke all on function public.enviar_idea(text, text, text, text, jsonb, boolean) from public;
grant execute on function public.enviar_idea(text, text, text, text, jsonb, boolean) to anon, authenticated;
