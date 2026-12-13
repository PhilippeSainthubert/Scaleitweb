---
title: "Optimizar ficha de Google Business para ChatGPT e IA: skill"
description: "Skill que reescribe descripción, categorías, servicios y preguntas de tu ficha de Google Business con tus reseñas y datos reales, para que la IA la use bien."
nombre: "Optimizar ficha de Google Business para respuestas IA"
tema: geo
pubDate: 2026-12-13
necesita:
  - "El contenido actual de tu ficha de Google Business Profile"
  - "Qué vendes, a quién y en qué zona"
  - "La URL de tu web o el texto de la home y de contacto"
  - "Entre 15 y 50 reseñas recientes con fecha y nota"
  - "Opcional: preguntas frecuentes de clientes y datos verificables de la empresa"
entrega: "Los textos nuevos de la ficha listos para pegar (descripción, categorías, servicios y preguntas frecuentes), las discrepancias con la web, lo que dicen las reseñas y la lista de datos pendientes de confirmar."
herramientas: ["Google Business Profile", "Google Maps", "Reseñas de clientes"]
preguntas:
  - p: "¿Una ficha optimizada hace que ChatGPT recomiende mi empresa?"
    r: "No hay garantía. Lo que consigue la skill es que la información de la ficha sea correcta, concreta y coherente con tu web, de modo que si un asistente la usa, diga lo que es verdad sobre ti."
  - p: "¿Sirve una ficha de Google Business para una empresa B2B sin local abierto al público?"
    r: "Sí, si atiendes a clientes en una zona concreta. En ese caso la skill propone mostrar zona de servicio en vez de dirección pública y centra la ficha en servicios y sectores atendidos."
  - p: "¿Puedo meter palabras clave en el nombre de la ficha?"
    r: "La skill lo desaconseja: Google pide que el nombre sea el real del negocio y añadir términos puede acabar en suspensión. Las palabras clave van en categorías, servicios y descripción, siempre que sean ciertas."
  - p: "¿La skill elige las categorías por mí?"
    r: "Propone una categoría principal y varias secundarias justificadas por servicios reales, pero tienes que confirmar en tu panel que existen con ese nombre exacto, porque solo se pueden elegir de la lista de Google."
---

Optimizar la ficha de Google Business para ChatGPT y otros asistentes de IA consiste en que cada dato de la ficha sea concreto, comprobable y coherente con tu web y tus reseñas. Esta skill toma el texto actual de tu ficha, tus reseñas y los datos de tu empresa y devuelve la descripción, las categorías, los servicios y las preguntas frecuentes reescritos, listos para pegar, con cada afirmación respaldada.

Compensa cuando tu empresa atiende a clientes en una zona concreta y la ficha lleva años igual, tiene una descripción genérica o una categoría que no corresponde a lo que más vendes. También cuando ves que Google Maps o un asistente describen tu negocio con datos viejos o equivocados.

## Para qué sirve

La ficha de Google Business Profile es una de las pocas fuentes estructuradas sobre una empresa local: categoría, servicios, zona, horario y reseñas en un solo sitio. Google la usa en Maps y en sus resultados, y lo que diga puede acabar en un resumen generado por IA. Si dice poco, o dice algo distinto de tu web, el resumen sale pobre o contradictorio.

Hecho a mano suele fallar de tres maneras. Se rellena la descripción con elogios ("líderes en calidad y compromiso") que no informan de nada. Se añaden categorías de servicios marginales para salir en más búsquedas, y la ficha deja de estar clara sobre qué hace la empresa. Y nadie lee las reseñas para ver qué servicios mencionan los clientes, así que la ficha calla justo lo que ellos valoran.

Con un prompt suelto, el asistente escribe una descripción correcta y llena de adjetivos. Suele inventar años de experiencia o certificaciones para que suene mejor, propone categorías que no existen en la lista de Google y no compara nada con tu web.

## Cómo trabaja

Empieza por los datos básicos: nombre, zona o dirección, teléfono, horario y web, comparados con lo que dice tu sitio. Si hay dos versiones de la empresa, ningún texto bonito lo arregla, y por eso va primero. Si sospechas que el problema se extiende a LinkedIn y directorios, la [auditoría de consistencia de la entidad](/skills/auditoria-consistencia-entidad) hace esa revisión completa.

Después lee las reseñas y cuenta qué servicios, atributos, sectores y quejas se repiten. Solo lo que aparece en varias reseñas pasa a la ficha. De ahí salen dos listas: lo que los clientes mencionan y la ficha no dice, y lo que la ficha promete y nadie menciona.

Con eso elige la categoría principal según lo que más vende la empresa, añade secundarias solo si hay un servicio real detrás, y redacta los servicios con qué es, para quién y un dato comprobable. La descripción va después, porque resume lo anterior: quién es, qué hace, para quién y dónde en la primera frase, y luego hechos verificables. Cierra con preguntas frecuentes en el lenguaje del cliente y la lista de lo que falta confirmar.

## Un ejemplo

```text
Usa la skill de optimizar ficha de Google Business para respuestas IA.

Somos una empresa de mantenimiento de climatización industrial
en la provincia de Valencia. Trabajamos para naves logísticas y
fábricas medianas, no para particulares. Te pego el contenido
actual de la ficha (categoría "Empresa de climatización",
descripción de 2019, cuatro servicios), el texto de nuestra home
y de contacto, 32 reseñas copiadas con fecha y nota, y las
preguntas que más nos hacen por teléfono. Fundada en 2008,
certificación en gases fluorados, atendemos en castellano y
valenciano.
```

Lo que devuelve es un diagnóstico corto, la tabla de datos básicos con lo que hay que cambiar en la ficha o en la web, la tabla de temas de las reseñas con cuántas veces aparece cada uno, la propuesta de categorías marcada para confirmar en el panel, la lista de servicios con su descripción y el dato que la respalda, la descripción en versión completa y recortada, entre seis y diez preguntas frecuentes y los datos pendientes, escritos en el texto como `[confirmar: ...]`.

## Cuándo no usarla

Si tu empresa no atiende a clientes en una zona física y vende solo en remoto a todo el país, la ficha local pesa poco: dedica el esfuerzo a tu web y a las fuentes que citan los asistentes, como se explica en [cómo puede una empresa B2B aparecer en ChatGPT](/blog/aparecer-en-chatgpt-b2b).

Tampoco consigue reseñas ni las responde. Si tienes pocas o muy antiguas, primero hace falta un [plan de reseñas para la reputación en IA](/skills/plan-resenas-para-reputacion-ia).

No resuelve suspensiones, verificaciones ni fichas duplicadas: eso se gestiona con el soporte de Google. Y no publica nada: los cambios los aplicas tú en el panel.
