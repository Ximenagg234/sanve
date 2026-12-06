# Crear la base de datos en Supabase (fase 1)

Para hacer con tu propia cuenta (6 de diciembre de 2026). Plan gratuito, $0. Los nombres de menú de Supabase pueden cambiar; busca el equivalente si algo no coincide.

## 1. Crear el proyecto
1. Entra a `supabase.com`, crea una cuenta y elige **New project**.
2. Nombre: `sanve`. Región: la más cercana a Colombia que ofrezca (São Paulo o Estados Unidos este).
3. Inventa una clave de base de datos y **guárdala en tu gestor de claves**. No la pegues en el repositorio ni en el chat.
4. Espera a que termine de crearse.

## 2. Crear las tablas
1. Menú **SQL Editor** → **New query**.
2. Pega todo el contenido de [esquema.sql](esquema.sql) y pulsa **Run**.
3. Debe decir que terminó sin errores. Si aparece uno, cópialo y pásamelo tal cual.

## 3. Crear el acceso de Julián
Julián necesita un correo para entrar (hoy no tiene; puede crearse uno gratuito solo para el taller).
1. **Authentication → Users → Add user**: su correo y una clave que él elija. Marca el correo como confirmado.
2. Copia el **User UID** que aparece en la lista.
3. En **SQL Editor** ejecuta, cambiando el valor:
   ```sql
   insert into public.admins (user_id) values ('PEGA-AQUI-EL-USER-UID');
   ```
4. Lo mismo para ti si quieres entrar al taller.

Solo quienes estén en `admins` ven clientes y envíos. Cualquier otra persona, aunque tenga cuenta, no ve nada.

## 4. Conectar la página
1. **Project Settings → API** (o **Data API**): copia la **Project URL** y la clave **anon / publishable**.
2. Pégalas en [supabase-config.js](../prototipo/supabase-config.js):
   ```js
   window.SUPABASE={url:'https://xxxx.supabase.co',key:'la-clave-anon-o-publishable'};
   ```
3. Esa clave es pública por diseño; la protección está en las reglas del esquema. **Nunca pegues la clave `service_role` ni `secret`.**

## 5. Probar
1. Abre la página, diseña una idea y envíala con datos inventados.
2. En Supabase, **Table Editor**: debe aparecer un cliente en `clientes` y su envío en `envios` con código `SV-0101`.
3. Envía otra con el mismo teléfono: debe reutilizar el cliente y crear el envío `SV-0102`.
4. Revisa que, sin iniciar sesión, la página no pueda leer las tablas (la clave pública solo puede ejecutar `enviar_idea`).

## 6. Después de probar
- Borra los datos de prueba (Table Editor) antes de usarlo con clientes reales.
- Publica la carpeta de nuevo en Cloudflare Pages.
- Mientras sea gratuito, el proyecto se pausa si pasa una semana con poca actividad. Está pendiente un robot diario o pasar al plan de pago.
- Antes de recibir clientes reales: política de datos personales (Ley 1581 de 2012) y texto de autorización revisados por alguien que conozca el tema.

## Qué falta en las siguientes fases
- Pantalla de entrada y lectura real en el taller privado (hoy es una maqueta con datos de ejemplo).
- Imágenes del diseño (cerrado, abierto y de frente).
- Botón "Abrir en 3D" desde la ficha usando los datos guardados.
- Notas, historial, cotizaciones y avisos.
