# Arquitectura

## Panorama
```
Visitante ──► Cloudflare Pages (sitio estático) ──► Supabase (RPC con clave publicable)
Julián   ──► /taller (PWA, login) ───────────────► Supabase (tablas, solo admins)
Cliente  ──► mi-proyecto.html?t=<token> ─────────► Supabase (RPC seguimiento)
GitHub (main) ──auto-deploy──► Cloudflare Pages
```

## Pila
- **Front:** HTML, CSS y JavaScript sin paso de compilación. three.js por CDN para el 3D.
- **Alojamiento:** Cloudflare Pages, proyecto `sanve-interiores`, rama `main`, carpeta de salida `docs/web/prototipo`. Cada push a `main` publica en 1 a 2 minutos. Las ramas tienen vista previa en `<rama>.sanve-interiores.pages.dev`.
- **Datos:** Supabase (proyecto `gqhcjqmeljcrzdiepqjq`). La clave publicable es pública por diseño; nunca va una clave secreta en el repositorio.
- **PWA:** `sw.js` con red primero; no guarda respuestas de `*.supabase.co`. Al cambiar archivos estáticos, subir la versión de `CAJA`.
- **Mensajería:** enlaces `wa.me/573205827678`. No hay API de WhatsApp.

## Estructura del repositorio
| Ruta | Contenido |
|---|---|
| `docs/marca/` | Diagnóstico, ADN, nombre, manual, tokens, logo, mood board |
| `docs/web/prototipo/` | **Lo que se publica**: `index.html`, `enlaces.html`, `taller.html`, `mi-proyecto.html`, `privacidad.html`, scripts, íconos y fotos |
| `docs/web/supabase/` | `esquema.sql`, cambios y guía |
| `docs/web/propuesta/` | Vista previa de propuestas (no se publica) |
| `docs/proyecto/` | Documentos base de este proyecto |
| `docs/fotos/obras/` | Fotos de trabajo (hasta 2576 px) |

## Base de datos
Tablas: `clientes` (con `token`, notas, historial), `envios`, `admins`, `ajustes`, `obras`, `sitio`. Funciones: `enviar_idea` (devuelve código SV-xxxx), `seguimiento(p_token)`, `es_admin`; disparador `al_llegar_envio`. Seguridad por filas: el público solo entra por funciones; solo administradores escriben.

## Flujos clave
1. **Enviar idea:** formulario → `enviar_idea` → se abre WhatsApp con nombre, código y resumen.
2. **Quiero algo así:** abre WhatsApp con el enlace `/?obra=<id>&ref=1`; la página abre esa ficha.
3. **Seguimiento:** Julián pulsa "Saludar por WhatsApp" y el mensaje lleva el enlace del cliente.

## Pruebas locales
Servidor "propuesta" en `.claude/launch.json` (puerto 8766, sirve `docs/web`). Ver `/prototipo/` y `/propuesta/`. Si algo se ve viejo: desregistrar el service worker y recargar sin caché.

## Decisión pendiente
`docs/web/plan.md` proponía Astro y un repositorio aparte; lo construido es estático plano en este repositorio. Si el sitio crece, reevaluar.
