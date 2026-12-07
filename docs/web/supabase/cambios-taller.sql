-- Fase 2: notas e historial del cliente, y aviso en el taller cuando llega un envío nuevo.
alter table public.clientes add column if not exists notas text not null default '';
alter table public.clientes add column if not exists historial jsonb not null default '[]'::jsonb;

create or replace function public.al_llegar_envio() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  update public.clientes set
    etapa = case when etapa in ('Entregado','Perdido') then 'Nuevo' else etapa end,
    proximo_paso = 'Responder la solicitud',
    proximo_fecha = (now() at time zone 'America/Bogota')::date,
    historial = jsonb_build_array('Idea recibida desde la página: ' || new.codigo) || historial
  where id = new.cliente_id;
  return new;
end $$;
revoke all on function public.al_llegar_envio() from public, anon, authenticated;

drop trigger if exists envio_nuevo on public.envios;
create trigger envio_nuevo after insert on public.envios
for each row execute function public.al_llegar_envio();
