# PRD: Sanvé (documento de requisitos del producto)

Actualizado: 21 de diciembre de 2026. Se reescribe cuando cambie una decisión. Lo que no está confirmado dice "pendiente"; no se inventan datos.

## 1. Qué es
Sanvé es la marca de renovaciones y carpintería a medida de Julián Sánchez (Cali, Yumbo y alrededores). Antes: JUSA. Descriptor: **Interiores a tu medida**. Idea central: lujo cercano. Valores: palabra cumplida, claridad, detalle, cercanía.

## 2. Problema
- El cliente no puede imaginar el resultado antes de decidir.
- Las ideas llegan por mensajes sueltos y Julián no las tiene ordenadas ni con seguimiento.

## 3. Personas
| Persona | Necesita |
|---|---|
| Cliente potencial (hogar en Cali o Yumbo) | Ver ejemplos, diseñar su idea y escribir sin fricción |
| Cliente en proceso | Saber en qué etapa va su proyecto |
| Julián | Recibir ideas ordenadas, hacer seguimiento y responder rápido desde el celular |
| Ximena | Mantener y mejorar el sistema |

## 4. Objetivos
1. Conseguir cotizaciones (objetivo principal de la web).
2. Servir de portafolio.
3. Dar a Julián un taller privado para gestionar clientes.

## 5. Alcance actual (en producción: sanve-interiores.pages.dev)
- **Web pública:** portada, portafolio (carrusel, revista y galería 3D), configurador "Diseña tu espacio", proceso, nosotros, redes, política de datos.
- **Enlaces para Instagram:** `/enlaces`.
- **Envío de ideas:** un solo botón guarda la idea y abre WhatsApp. "Quiero algo así" manda a Julián el enlace de la obra elegida.
- **Seguimiento del cliente:** `mi-proyecto.html` con enlace secreto.
- **Taller privado (PWA):** `/taller`, con usuario y clave. Hoy, embudo de clientes, directorio, calendario, mensajes de WhatsApp por etapa, portafolio editable, avisos.
- **Datos:** Supabase.

## 6. Fuera de alcance por ahora
Respuestas automáticas desde el número de Julián (exigen WhatsApp Business API de pago), cotizador completo, notificaciones push, pagos en línea.

## 7. Requisitos no negociables
- Primero celular. Español. Rápido, sin construir nada pesado.
- No inventar cifras, testimonios ni años de experiencia.
- Nombrar el material real; no llamar madera maciza a tableros.
- No publicar promesas de plazos o garantía sin respaldo escrito.
- Fotos de obras solo con autorización de los clientes (según Ximena, dada por escrito; guardar las constancias).
- Datos personales: política publicada, consentimiento a nombre de Sanvé, borrado a los 365 días.

## 8. Medidas de éxito (pendiente definir metas)
Ideas enviadas, clics a WhatsApp, cotizaciones pedidas, tiempo de primera respuesta. No hay metas numéricas aprobadas.

## 9. Riesgos abiertos
Registrabilidad de "Sanvé" (sanve.com ya está registrado); garantía solo verbal y negocio sin registro mercantil; qué representan los $600.000 de ticket promedio; dónde se fabrica; compromisos escritos; logo por refinar con diseñador; el "taller de autor" del ADN no debe sugerir un local o equipo que no existan.
