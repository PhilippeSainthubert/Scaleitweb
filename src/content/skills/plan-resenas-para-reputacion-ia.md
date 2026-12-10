---
title: "Plan para conseguir reseñas B2B que repita la IA: skill"
description: "Skill que decide a quién pedir reseñas, cuándo y en qué plataforma, con mensajes y pauta de temas para que las opiniones B2B refuercen tus atributos."
nombre: "Plan de reseñas para la reputación en IA"
tema: geo
pubDate: 2026-12-10
necesita:
  - "Qué vendes y a quién"
  - "De tres a cinco atributos que quieres que se asocien a tu marca, con su prueba"
  - "La lista de clientes con segmento, caso de uso, fecha de alta y contacto"
  - "Tus perfiles actuales en plataformas de reseñas y las reseñas que ya tienes"
  - "Opcional: respuestas de asistentes de IA a consultas de tu categoría, con fuentes"
entrega: "Una matriz de petición por segmento y caso de uso con plataforma, momento y responsable, la pauta de temas de cada grupo, los mensajes de petición y recordatorio listos para enviar y la rutina mensual de revisión."
herramientas: ["G2", "Trustpilot", "Google Business Profile", "Email"]
preguntas:
  - p: "¿Puedo pedir reseñas solo a los clientes contentos?"
    r: "La skill no lo hace: pide a todos los clientes que ya han usado el producto lo bastante para opinar, estén contentos o no. Filtrar por satisfacción da una imagen que no se sostiene y muchas plataformas lo prohíben, así que revisa sus directrices antes de lanzar."
  - p: "¿Se puede decir a un cliente qué escribir en su reseña?"
    r: "No. La skill da preguntas abiertas que ayudan a contar la experiencia, como qué hacíais antes o cuánto tardasteis en tenerlo funcionando, pero nunca palabras sugeridas, puntuaciones ni textos de ejemplo."
  - p: "¿Más reseñas hacen que ChatGPT recomiende mi empresa?"
    r: "No hay garantía. Las plataformas de reseñas son una de las fuentes que pueden consultar los asistentes con búsqueda web, y lo que ayuda es que las opiniones sean recientes y concretas sobre lo que haces bien. Mide antes y después con las mismas consultas."
  - p: "¿Cuántas reseñas debería pedir al mes?"
    r: "Depende de cuántos clientes llegan a un hito de uso cada mes y de cuántos responden. La skill propone una primera ola de 20 a 30 clientes para medir tu tasa de respuesta real y fija el ritmo a partir de ahí."
---

Un plan para conseguir reseñas B2B tiene que decidir cuatro cosas: a quién pedir, en qué momento, en qué plataforma y qué ayuda darle para que su opinión sea concreta. Esta skill lo diseña por segmento de cliente y caso de uso, con los mensajes listos para enviar y una pauta de temas pensada para que las reseñas públicas hablen de los atributos que quieres que repitan ChatGPT, Perplexity o Gemini cuando describen tu categoría.

Compensa cuando tienes clientes satisfechos pero tus perfiles en G2, Trustpilot o Google Business Profile están casi vacíos o llevan meses sin movimiento, o cuando ves que un asistente describe tu empresa con atributos que no son los que te diferencian.

## Para qué sirve

Las reseñas son de los pocos textos públicos donde alguien que no eres tú explica qué haces y para quién. Si son pocas, viejas o genéricas ("muy buen servicio, recomendable"), no aportan nada a quien compara ni a un asistente que resume lo que se dice de ti.

Hecho a mano suele fallar de tres maneras. Se manda un email masivo a toda la base el mismo día, sin relación con ningún momento del cliente, y responden cuatro. Se pide solo a los que dieron buena nota en la última encuesta, lo que deja una imagen que no se parece a la realidad y que muchas plataformas no permiten. O se manda un texto de ejemplo "para ayudar", y salen reseñas que dicen lo mismo con las mismas palabras.

Con un prompt suelto, el asistente escribe un email de petición correcto y poco más. No mira qué dicen ya tus reseñas, no distingue qué cliente puede hablar de qué, no elige plataforma y, si le pides ayuda con el contenido, te redacta la reseña, que es justo lo que no hay que hacer.

## Cómo trabaja

Empieza por los atributos, no por los mensajes. Revisa los tres a cinco que quieres asociar a tu marca y descarta los que un cliente no puede confirmar desde su experiencia: "se implanta en dos semanas" se puede contar, "líder del sector" no.

Después lee las reseñas que ya tienes y mide qué atributos aparecen, en qué plataforma y con qué antigüedad. Ahí salen los huecos y también las quejas que se repiten, que van a producto o soporte y no se tapan con más reseñas.

Con los huecos claros elige plataforma por segmento, priorizando las que aparecen como fuente en las respuestas de los asistentes si se las pasas. Si no sabes cuáles son, la [auditoría de menciones de marca en IA](/skills/auditoria-menciones-ia-marca) te da esa lista antes.

Luego cruza segmentos y casos de uso: cada grupo de clientes recibe la petición cuando alcanza un hito objetivo (implantación terminada, primer resultado, renovación firmada) y con una pauta de tres o cuatro preguntas abiertas orientadas al atributo que mejor puede contar. Se pide a todos los que han usado el producto lo bastante para opinar, no solo a los contentos.

Cierra con los mensajes, un recordatorio único, una primera ola pequeña para medir tu tasa de respuesta real y la rutina de revisión mensual, que incluye responder todas las reseñas, las críticas primero.

El orden evita el error más caro: pedir mucho y bien escrito sobre lo que no te diferencia.

## Un ejemplo

```text
Usa la skill de plan de reseñas para la reputación en IA.

Somos ejemplo.com, software de gestión de mantenimiento para
plantas industriales medianas en España. Atributos que queremos
que se asocien a nosotros: implantación sin parar la planta,
funciona sin conexión en nave y soporte técnico en español.
Te paso el export del CRM con 140 clientes (sector, tamaño,
módulo, fecha de alta, fecha de fin de implantación, contacto
y responsable de cuenta), nuestras 11 reseñas de G2 y las de
Google, y seis respuestas de Perplexity y ChatGPT a "mejor
software de mantenimiento industrial" con sus fuentes.
```

Lo que devuelve es la tabla de atributos con su prueba y sus menciones actuales, el diagnóstico de las reseñas existentes por plataforma, la matriz de petición con cada combinación de segmento y módulo, su plataforma, su disparador y cuántos clientes entran, la pauta de temas de cada grupo, los emails de petición y recordatorio con variables, el calendario de la primera ola y la lista de lo pendiente de verificar, como las directrices de incentivos de cada plataforma.

## Cuándo no usarla

Si tienes muy pocos clientes que hayan usado el producto de verdad, no hay a quién pedir todavía: el plan saldrá casi vacío y lo honesto es esperar.

No sirve para tapar un problema de producto. Si las reseñas actuales repiten una queja, el plan lo señalará, pero más peticiones no la arreglan.

No optimiza el texto de tus perfiles en comparadores; para eso está la [optimización de fichas en comparadores](/skills/ficha-comparadores-software). Y si lo que buscas son testimonios para tu propia web, con cita y nombre en cada página, encaja mejor el [plan de prueba social para la web](/skills/prueba-social-conversion).

Tampoco consigue las reseñas por ti ni publica nada: el envío y el seguimiento siguen siendo trabajo de tu equipo.
