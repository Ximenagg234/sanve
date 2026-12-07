-- Datos de contacto opcionales para el directorio de clientes.
alter table public.clientes add column if not exists correo text check (char_length(correo) <= 120);
alter table public.clientes add column if not exists direccion text check (char_length(direccion) <= 160);
