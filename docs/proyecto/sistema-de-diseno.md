# Sistema de diseño de Sanvé

Fuente de verdad: [`docs/marca/tokens.css`](../marca/tokens.css) y [`manual-de-marca.md`](../marca/manual-de-marca.md). Si algo de aquí choca con ellos, ganan ellos.

## Principios
Lujo cercano: sobrio, cálido y claro. Mucho aire, poca decoración, detalle en lo pequeño. Primero celular.

## Color
| Nombre | Valor | Uso |
|---|---|---|
| Nogal | #2B211C | Fondo oscuro, texto, acción |
| Lino | #EDE6DB | Fondo claro, texto sobre oscuro |
| Marfil | #FBF8F3 | Superficies |
| Nuez | #6B4A35 | Texto secundario, hover, foco |
| Roble | #8A6A4F | Detalles |
| Arena | #B9AB98 | Bordes, etiquetas |
Estados (propuesta para el portal): éxito #3F5A44, alerta #7A5416, error #8E3B27. En las páginas se usa también el fondo muy oscuro #17110E.

## Tipografía
Títulos y logo: **Tinos**. Textos: **Jost** (300, 400, 500). Etiquetas en mayúscula con espaciado amplio (~0.2 a 0.3em).

## Logo
Sello "Firma alrededor". Por debajo de 120 px, versión reducida (dos aros y la S). Archivos en `docs/marca/logo/`. Pendiente refinarlo con diseñador.

## Componentes que ya existen
- **Barra de vidrio** flotante (desenfoque, bordes redondos).
- **Portada con grano** (degradados + ruido SVG).
- **Botón principal** (lleno, color lino sobre oscuro o nogal sobre claro) y **secundario** (borde).
- **Enlaces** como fichas con fondo suave; sin subrayado.
- **Tarjeta de vidrio** (borde fino, fondo translúcido, `backdrop-filter`).
- **Revelado al entrar** (`.rv`) y transiciones suaves entre secciones con degradados.
- **Cierre** (banda nuez con llamado a WhatsApp) y **pie editorial** de 3 columnas.
- **Página de enlaces** (`/enlaces`).

## Movimiento
Suave y corto. Respetar `prefers-reduced-motion`.

## Accesibilidad
Contraste suficiente, foco visible, etiquetas en iconos, objetivos táctiles cómodos, `alt` real en fotos.

## No hacer
Gigantes decorativos que tapen la marca, subrayados, plantillas genéricas, tableros llamados "maciza", textos que prometan plazos o garantía.
