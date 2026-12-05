# Visión de la plataforma Sanvé

Propuesta para validar (5 de diciembre de 2026). Nada construido ni instalado. Si se aprueba, reemplaza la estructura y la tecnología de [plan.md](plan.md). Los bocetos anteriores se descartaron por planos.

## 1. Dos partes
- **Sitio público:** presentar a Julián, mostrar obras y ayudar al cliente a aclarar lo que quiere.
- **Taller privado:** gestión del negocio, solo para Julián.

## 2. Sitio público
| Sección | Contenido |
|---|---|
| Entrada | Fondo nogal, sello, eslogan, transición hacia la galería |
| Galería "El recorrido" | Al bajar, se avanza por una sala en penumbra; cada obra es una pieza iluminada con profundidad. Al tocarla: fotos, materiales reales, zona general, render y resultado |
| Diseña tu espacio | Configurador 3D |
| Cómo trabajamos | Recorrido paso a paso: conversación, visita y medidas reales, render, cotización personalizada, fabricación, instalación, acompañamiento y entrega |
| Julián | Quién es y qué hace |
| Preguntas frecuentes | Visita y render, zonas, materiales |
| Contacto | WhatsApp, Instagram, zonas |
| Básicos | Aviso de datos personales, buen posicionamiento en buscadores, accesibilidad, carga rápida |

### Galería: niveles de 3D
1. Fotos con profundidad, luz y movimiento (posible con las fotos actuales).
2. Recorridos 360° (requiere capturarlos en obra).
3. Modelos 3D navegables (requiere el modelo de cada proyecto; depende del programa que use Julián).

Recomendación: empezar en 1. Debe haber vista simple para celulares lentos y para quien prefiera menos movimiento.

### Diseña tu espacio
1. Espacio: cocina, clóset, sala de TV, habitación.
2. Forma y medidas aproximadas (lineal, en L, en U, con isla).
3. Estilo base.
4. Necesidades, que cambian los módulos. Cocina: muchas ollas → gavetas profundas; muchos platos → platero; especias → especiero extraíble; además electrodomésticos, quién cocina y estatura.
5. Colores y materiales por parte: muebles bajos, altos, mesón, salpicadero, manijas, luz.
6. Resumen "Mi idea" y botón: abre WhatsApp con el texto y un enlace al diseño.

Reglas: solo materiales que Julián pueda suministrar, con su nombre real; sin precio automático; aclarar que es una idea orientativa y que el render con medidas reales lo hace Julián. Calidad esperada: realista y elegante, no fotográfica.

Empezar solo con cocina.

### Ideas para el portafolio
- **Deslizable en 3D** con guía, filtros y miniaturas (en el prototipo, opción principal).
- **Recorrido 3D** por una sala (guardado en el prototipo; falta confirmar si los clientes lo entienden).
- **Casa en miniatura:** tocar cocina, sala o habitación y ver sus obras.
- **Del render a la realidad:** deslizador que descubre la obra terminada; requiere renders y fotos desde el mismo ángulo.
- **Muestrario de materiales:** tocar un acabado y ver obras que lo usan; requiere materiales confirmados.
- **Revista:** pasar páginas, una obra por doble página.

El configurador del prototipo ya incluye cocina, clóset, sala de TV, habitación y baño. Necesidades y herrajes son ejemplos: Julián debe confirmar cuáles ofrece.

## 3. Taller privado
Dirección aparte (por ejemplo `/taller`), con inicio de sesión de un solo usuario y verificación en dos pasos.

| Módulo | Qué hace |
|---|---|
| Hoy | Pendientes, visitas y seguimientos vencidos |
| Clientes y embudo | Nuevo → contactado → visita → render → cotizado → aprobado → en obra → entregado, o perdido |
| Insumos | Precios, proveedor y fecha de actualización |
| Cotizaciones | Armadas desde los insumos, mano de obra y margen; PDF |
| Proyectos | Etapas, pagos, fotos, autorización de publicación; publicar en la galería |
| Avisos | Recordatorios de seguimiento |
| WhatsApp | Primero enlaces con mensajes listos; después integración oficial |

Lo que el cliente diseñe puede entrar al embudo, con su autorización de datos.

La integración oficial de WhatsApp (plataforma de Meta) requiere verificación y puede tener costo por mensaje y efectos sobre el uso del número: investigar antes.

## 4. Tecnología candidata (no instalada)
Next.js; three.js con React Three Fiber (3D); GSAP (movimiento); Supabase (base de datos, usuarios, fotos). Antes de decidir: verificar condiciones y costos vigentes, incluido el alojamiento para uso comercial.

## 5. Etapas
0. Prototipo de la sensación: entrada, galería y una cocina configurable básica.
1. Sitio público con galería, proceso y WhatsApp.
2. Configurador de cocina completo; luego los demás espacios.
3. Taller: clientes, embudo, insumos y cotizaciones.
4. Avisos y WhatsApp integrado.

Si lo que más urge a Julián es cotizar, la etapa 3 puede ir antes que la 2.

## 6. Por responder
1. ¿Con qué programa hace los renders? ¿Guarda los modelos?
2. Materiales y colores que más usa, con proveedor.
3. Medidas y módulos habituales de cocina.
4. ¿Cómo cotiza hoy? ¿Tiene lista de precios? Un ejemplo.
5. ¿Qué le duele más hoy?
6. ¿Presupuesto mensual posible para herramientas y quién dará soporte?
