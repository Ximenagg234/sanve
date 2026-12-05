# Envío de diseños y taller privado

Propuesta para validar (5 de diciembre de 2026). Nada de esto está construido. Amplía la sección 3 de [vision.md](vision.md).

## 1. Qué pasa hoy
El botón abre WhatsApp con el resumen en texto. No lleva imagen, no queda guardado y, si el cliente no oprime "enviar", Julián no se entera. Un enlace de WhatsApp solo puede llevar texto: no puede adjuntar archivos por sí solo.

## 2. Cómo debería llegar

**Cliente**
1. Termina su diseño y toca **"Enviar mi idea a Julián"**.
2. Deja nombre, WhatsApp, barrio o municipio y, si quiere, un comentario y fotos de su espacio actual.
3. Autoriza el tratamiento de sus datos.
4. Ve la confirmación con su código (por ejemplo `SV-0042`) y el botón **"Avisar por WhatsApp"**.

**Sistema**
1. Guarda las elecciones del diseño y tres imágenes: cerrado, abierto y de frente.
2. Crea el cliente. Si el número ya existe, agrega el envío a su ficha.
3. Lo pone en el embudo como "Nuevo" y avisa a Julián.

**Julián** recibe en WhatsApp:

> Hola, Julián. Te envié mi idea de cocina desde la página. Código SV-0042.
> Ver diseño: sanve…/taller/solicitud/SV-0042

Toca el enlace, inicia sesión y llega a la ficha. El enlace no lleva datos personales y sin la clave no muestra nada.

Ventaja: como el diseño se guarda como elecciones y no solo como foto, Julián puede **abrirlo en 3D**, girarlo, cambiarlo con el cliente y guardar una versión 2, sin perder la original.

Entregables por solicitud: imágenes, 3D editable y ficha en PDF (medidas, necesidades, herrajes, acabados).

## 3. Taller privado
Se usa sobre todo en el celular, instalado como app. Menú inferior: **Hoy · Solicitudes · Clientes · Cotizar · Más**.

| Pantalla | Contenido | Acciones |
|---|---|---|
| Hoy | Solicitudes sin responder, visitas del día, seguimientos vencidos, pagos pendientes | Abrir, escribir, posponer |
| Solicitudes | Diseños recibidos, con miniatura, espacio, zona y antigüedad | Ver ficha, descartar |
| Ficha del cliente | Datos, envíos, fotos, notas, historial, cotizaciones, próximo paso | WhatsApp, llamar, agendar visita, cotizar |
| Embudo | Nuevo → Contactado → Visita → Render → Cotizado → Aprobado → En obra → Entregado / Perdido | Mover de etapa, anotar por qué se perdió |
| Cotizar | Insumos + mano de obra + margen; la visita y render ($20.000) se descuentan | Generar PDF, guardar versiones |
| Insumos | Nombre real del material, unidad, precio, proveedor, fecha | Actualizar, ver precios viejos |
| Agenda | Visitas, instalaciones, entregas | Recordatorios |
| Proyectos | Etapa, pagos, fotos, autorización de publicación | Publicar en el portafolio solo si hay autorización |
| Ajustes | Opciones que ve el cliente: herrajes, acabados, neveras | Activar y desactivar |

Cada cliente debe tener siempre **un próximo paso con fecha**; sin eso aparece en "Hoy".

El costo, el margen y los precios de insumos nunca se muestran al cliente.

## 4. Mensajes y avisos
- **Primera versión:** botones que abren WhatsApp con el mensaje escrito (primer contacto, confirmar visita, enviar cotización, hacer seguimiento). Julián revisa y envía.
- **Avisos:** notificación de la app instalada. En iPhone requiere instalarla en la pantalla de inicio.
- **Más adelante:** integración oficial de WhatsApp. Antes hay que verificar requisitos, costos y efecto sobre su número.

## 5. Qué se necesita
- Base de datos, almacenamiento de imágenes, inicio de sesión y publicación con https. Candidato: Supabase. Verificar costos y condiciones vigentes.
- Texto de autorización y política de datos personales (en Colombia, Ley 1581 de 2012); conviene revisión de alguien que conozca el tema.
- Protección contra envíos basura en el formulario.
- Copias de respaldo.

## 6. Orden propuesto
1. **Maqueta navegable del taller** con datos ficticios marcados como ejemplo, para que Julián la pruebe.
2. Envío real: guardar diseño, crear cliente, enlace y ficha.
3. Embudo, "Hoy" y avisos.
4. Insumos y cotizaciones en PDF.
5. Proyectos, portafolio y WhatsApp oficial.

## 7. Preguntas para Julián
1. ¿Cómo le llegan hoy los clientes y dónde los anota?
2. ¿En cuánto tiempo quiere responder una solicitud?
3. ¿Cómo cotiza: por metro, por pieza, por materiales más mano de obra? Un ejemplo real.
4. ¿Qué anticipo pide y en cuántos pagos cobra?
5. ¿Alguien más usará el taller?
6. ¿Qué tipos de nevera, herrajes y acabados quiere ofrecer en la página?
