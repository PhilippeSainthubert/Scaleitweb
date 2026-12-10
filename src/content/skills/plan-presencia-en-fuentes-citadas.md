---
title: "En qué webs aparecer para que te cite la IA: skill de plan"
description: "Skill que convierte las fuentes que citan Perplexity, ChatGPT y Gemini en un plan priorizado de directorios, medios, foros y comparadores para tu marca B2B."
nombre: "Plan de presencia en las fuentes que cita la IA"
tema: geo
pubDate: 2026-12-10
necesita:
  - "Qué vendes, a quién y en qué país"
  - "Tu dominio y tres a seis competidores"
  - "Las citas recogidas: consulta, motor, fecha y URLs citadas"
  - "Dónde está ya tu marca y qué recursos tienes, si lo sabes"
entrega: "Una tabla con cada fuente citada, su peso, tu estado en ella y la acción que toca, más un plan por fases con un máximo de cinco acciones para las primeras cuatro semanas."
herramientas: ["respuestas de Perplexity", "ChatGPT con búsqueda", "Reddit", "directorios de software", "medios sectoriales"]
preguntas:
  - p: "¿En qué webs debo aparecer para que me cite la IA?"
    r: "En las que la IA ya está citando para las preguntas de tu comprador, no en una lista genérica. Por eso la skill parte de las citas reales de tus consultas y ordena esas fuentes por cuántas consultas y motores pesan y por lo que te cuesta estar en ellas."
  - p: "¿Me sirve para Reddit y foros?"
    r: "Sí, con límites claros: propone participar en hilos reales con una cuenta identificada como parte de la empresa y respetando las normas de cada comunidad. No propone cuentas falsas ni mensajes que simulen ser un cliente."
  - p: "¿Garantiza que la IA me citará después?"
    r: "No. Te dice dónde tiene más sentido estar según los datos que le das y cómo comprobar el cambio repitiendo las mismas consultas. Lo que haga cada motor después no depende de ti."
---

Esta skill responde a una pregunta concreta: en qué webs tienes que aparecer para que la IA te cite cuando tu comprador le pregunta por tu categoría. Parte de las fuentes que Perplexity, ChatGPT con búsqueda o Gemini ya están citando en tus consultas clave, y te devuelve qué medios, directorios, foros y comparadores priorizar, con la acción concreta en cada uno.

Compensa cuando ya sabes que la IA responde a tus compradores con fuentes de terceros y no sabes por dónde empezar, o cuando tienes una lista de cuarenta sitios "donde habría que estar" y ninguna forma de ordenarla.

## Para qué sirve

Cuando un asistente busca en la web antes de responder, lo que dice sale en buena parte de páginas que no son tuyas: la categoría de un directorio de software, un artículo de "mejores herramientas", un hilo de Reddit, una pieza de un medio del sector. Si no estás en esas páginas, es difícil que te nombre, por bien escrita que esté tu web.

Hecho a mano suele salir mal por tres motivos. Se cuenta por citas y no por consultas, así que un sitio citado diez veces en una sola respuesta parece más importante de lo que es. Se da por hecho que la marca está o no está en un sitio sin abrir la página que cita la IA, y muchas veces tienes perfil en el directorio pero no sales en la categoría que importa. Y se aplica la misma receta a todo: mandar una nota de prensa al comparador, o pedir reseñas a un foro.

Con un prompt suelto es peor: el asistente te devuelve una lista de directorios y medios que suenan bien, sin que ninguno salga de tus datos. Para el contexto de por qué esto importa y qué otros caminos hay, está [cómo puede una empresa B2B aparecer en ChatGPT](/blog/aparecer-en-chatgpt-b2b).

## Cómo trabaja

Primero normaliza las citas, una fila por cita, y separa dominio de página: en un directorio cuenta la categoría concreta, en un medio el artículo. Después clasifica cada fuente por tipo, porque el tipo decide qué acción es posible.

Luego mide el peso de cada fuente: en cuántas consultas distintas aparece, en cuántos motores y en qué etapa del embudo. Una fuente que sale en una consulta de decisión puede valer más que otra que se repite en consultas de problema.

Con eso comprueba tu estado en cada fuente que importa: ausente, en el sitio pero no en la página citada, presente con datos malos, o bien. Si no puede ver la página, lo marca como sin comprobar en lugar de suponerlo.

Solo entonces asigna la acción. Un directorio pide perfil completo y reseñas de clientes reales; un comparador, escribir al autor con información útil; un medio, un dato propio o un análisis que no tenga; un foro, participar en hilos reales sin esconder quién eres. Y la web de un competidor no tiene acción ahí: si gana las comparativas, la respuesta es una página propia.

El orden final pondera peso, hueco y control. Lo que depende solo de ti va antes que lo que depende de que un periodista publique, y el plan de las primeras cuatro semanas no pasa de cinco acciones.

## Un ejemplo

```text
Usa la skill de plan de presencia en las fuentes que cita la IA.

Vendemos software de control horario a pymes en España.
Dominio: ejemplo.com. Competidores: A, B, C y D.

Te pego una hoja con 20 consultas sin nuestra marca dentro,
lanzadas en Perplexity y ChatGPT con búsqueda el mismo día:
consulta, motor, fecha, URLs citadas y si salíamos.

Tenemos perfil en dos directorios, nada en foros, unas 10 horas
al mes y unos quince clientes que podrían dejar reseña.
```

Lo que devuelve es un resumen de cinco líneas, la tabla de fuentes con tipo, consultas, motores, competidores presentes, tu estado, acción, esfuerzo, control y prioridad, y el plan por fases. Cierra con las fuentes descartadas y su motivo, cómo repetir la medición y lo que queda pendiente de verificar, como las normas de reseñas de cada plataforma.

## Cuándo no usarla

Si todavía no has recogido las citas, esta no es la primera skill. Antes necesitas un conjunto de preguntas fijo ([set de prompts para medir visibilidad en IA](/skills/set-prompts-seguimiento-geo)) y una medición de dónde apareces y qué se cita ([auditoría de menciones de marca en IA](/skills/auditoria-menciones-ia-marca)). Esta skill empieza donde termina esa auditoría.

Tampoco ayuda mucho si tus consultas casi no citan fuentes externas: en ese caso la respuesta sale del propio modelo y el trabajo con terceros tarda más en notarse. La skill te lo dirá. Y no ejecuta nada: no escribe a medios, no crea perfiles ni redacta los mensajes de foro.
