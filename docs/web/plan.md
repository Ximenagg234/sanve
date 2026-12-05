# Plan de la web Sanvé

Estado: **plan aprobado** (4 de diciembre de 2026). Antes de construir falta definir el diseño con el negocio y revisar referentes. No se ha construido nada.

Instagram a enlazar: [@sanve.interiores](https://www.instagram.com/sanve.interiores/).

## 1. Decisiones del negocio
| Tema | Decisión |
|---|---|
| Formato | Una sola página, pensada primero para celular |
| Objetivo | Conseguir cotizaciones y servir de portafolio |
| Contacto | WhatsApp 320 582 7678. Sin correo por ahora |
| Proyectos | Los clientes autorizan publicar; las fotos se entregan después |
| Foto de Julián | No por ahora |
| Visita y render | Inicialmente $20.000 por los dos juntos, abonables al total del proyecto |
| Precios de proyectos | No se publican |
| Idioma | Español |
| Dominio | Se decide más adelante |
| Actualización | Julián agrega cada proyecto nuevo |
| Lanzamiento | Lo antes posible |

Zonas: Cali, Yumbo y alrededores.

## 2. Estructura y textos
1. **Portada.** Sello Sanvé. "Interiores a tu medida". "Se ve antes. Se vive después." Botón: "Escríbenos por WhatsApp".
2. **Proyectos.** "Espacios hechos a la medida de quien los vive." Cuadrícula; cada ficha lleva nombre, zona general, material real, fotos y, si existe, render y resultado.
3. **Qué hacemos.** Cocinas, vestieres y clósets, salas, puertas, baños, carpintería a medida (confirmar la lista).
4. **Cómo trabajamos.** Conversamos por WhatsApp. Visitamos el espacio. Lo ves en render. Acordamos materiales y cotización. Fabricamos e instalamos. Revisamos contigo la entrega.
5. **Visita y render.** "La visita y el render tienen un valor inicial de $20.000 por ambos, que se abona al total de tu proyecto."
6. **Sobre Julián.** "Soy Julián Sánchez. Empecé renovando mi propia casa y llevo cinco años en el oficio. Me mueve ver cómo cambia un espacio, del antes al después."
7. **Contacto.** "¿Qué espacio quieres transformar?" Botón de WhatsApp, zonas y enlace a Instagram.

Mensaje prellenado: "Hola, Julián. Vi la página de Sanvé y quiero cotizar un espacio." Enlace: `https://wa.me/573205827678`.

No se publican garantías, promesas de plazos, testimonios ni cifras sin respaldo.

## 3. Tecnología propuesta
| Pieza | Propuesta | Motivo |
|---|---|---|
| Sitio | Astro (sitio estático) con `docs/marca/tokens.css` | Rápido y sencillo de mantener |
| Edición | Pages CMS: un formulario para crear proyectos y subir fotos | Julián publica desde el celular sin tocar código |
| Alojamiento | Cloudflare Pages, plan gratuito | Sin costo mensual al inicio |
| Dirección | Subdominio gratuito hasta elegir dominio | No hay que comprar nada ahora |
| Repositorio | Uno aparte (`sanve-web`), privado | Quien edita la web no ve los documentos internos |

Antes de construir el editor: comprobar condiciones y límites vigentes de Pages CMS y Cloudflare Pages. Crear cuentas lo hace el negocio.

## 4. Etapas
1. Construir la página con espacios de proyecto marcados como ejemplo, y revisarla en local.
2. Conectar el editor y probar la carga de un proyecto desde el celular.
3. Cargar proyectos reales (mínimo sugerido: 3; ideal: 6).
4. Publicar, solo con autorización explícita y sin ejemplos visibles.

## 5. Lo que falta del negocio
Por proyecto:
- [ ] Fotos originales (general, medio, detalle) y antes, si existe.
- [ ] Render, si existe.
- [ ] Materiales reales y zona general (nunca la dirección).
- [ ] Autorización del cliente, idealmente por escrito (un mensaje de WhatsApp guardado).

Generales:
- [x] Cobro de visita y render: $20.000 por ambos.
- [x] Lista de servicios y pasos del proceso, confirmados.
- [x] Instagram: @sanve.interiores.
- [ ] Dónde se fabrica (solo si se va a mencionar).

Al publicar fotos, quitar los metadatos de ubicación.
