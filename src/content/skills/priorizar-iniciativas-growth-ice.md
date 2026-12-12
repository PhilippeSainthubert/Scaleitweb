---
title: "Cómo priorizar iniciativas de growth con ICE: skill para IA"
description: "Skill que puntúa tus ideas de growth por impacto, confianza y facilidad con datos por canal y devuelve la hoja de ruta trimestral y los descartes."
nombre: "Priorizar iniciativas de growth"
tema: estrategia
pubDate: 2026-12-12
necesita:
  - "La lista de ideas del equipo, aunque esté desordenada"
  - "El objetivo principal del trimestre"
  - "Datos de rendimiento por canal de los últimos trimestres"
  - "Capacidad del equipo: personas, dedicación y presupuesto"
  - "Opcional: conversión por etapa e iniciativas ya en marcha"
entrega: "Una tabla ICE con cada puntuación justificada, la hoja de ruta del trimestre por meses ajustada a la capacidad real y la lista de iniciativas descartadas, aparcadas o pendientes de datos, cada una con su motivo."
herramientas: ["Lista de ideas del equipo", "Datos de rendimiento por canal", "Export del CRM"]
preguntas:
  - p: "¿Qué significa ICE en growth?"
    r: "Son las iniciales de impacto, confianza y facilidad (ease, en inglés). Cada idea se puntúa de 1 a 10 en las tres dimensiones y se ordena por la media. La facilidad es la inversa del esfuerzo: cuanto menos cuesta, más alta."
  - p: "¿ICE o RICE: cuál uso?"
    r: "RICE añade el alcance como dimensión aparte, útil cuando las ideas afectan a públicos de tamaños muy distintos. En B2B, con volúmenes pequeños, el alcance suele quedar dentro del impacto, así que esta skill trabaja con ICE y lo cuenta dentro de la estimación de impacto."
  - p: "¿Cómo evito que todas las ideas salgan con un 7?"
    r: "Fijando los anclajes antes de puntuar: qué significa un 9, un 5 y un 2 en cada dimensión para tu caso. La skill los escribe primero y avisa si más de la mitad de las ideas sale con impacto alto, porque eso indica que la escala no se está aplicando."
  - p: "¿Sirve para un equipo de una sola persona?"
    r: "Sí, y ahí es donde más se nota, porque la capacidad es lo que más recorta. La hoja de ruta saldrá con pocas iniciativas, y la lista de aparcadas será larga: es lo esperable."
---

Priorizar iniciativas de growth con ICE consiste en puntuar cada idea por impacto, confianza y facilidad y quedarte con las que más rinden por el trabajo que cuestan. Esta skill lo hace con tu lista real de ideas y tus datos por canal, y termina en una hoja de ruta trimestral que cabe en tu equipo, no en un ranking que luego nadie ejecuta.

Compensa cuando el backlog de marketing se ha llenado de ideas de todo el mundo, el trimestre empieza y hay que decidir qué se hace, qué se aparca y qué se tira, con un criterio que se pueda explicar a dirección.

## Para qué sirve

Casi todos los equipos de growth tienen más ideas que manos. La lista mezcla una campaña nueva, "mejorar el SEO", un cambio de botón y algo que pidió el director comercial en un pasillo. Compararlas tal cual es imposible: unas son tareas, otras son temas enteros y otras ni siquiera dicen qué métrica deberían mover.

Cuando se prioriza a mano, el ICE suele fallar en tres sitios. Primero, todo sale entre 6 y 8, porque nadie definió qué es un 9. Segundo, la confianza la pone quien propuso la idea, y nadie puntúa bajo su propia idea. Tercero, el ranking ignora la capacidad: se aprueban doce iniciativas para tres personas y a final de trimestre hay doce cosas a medias.

Con un prompt suelto pasa algo parecido: el asistente devuelve una tabla ordenada y convincente con puntuaciones sin justificar, sin mirar dónde se rompe tu embudo y sin decir qué se queda fuera.

## Cómo trabaja

Empieza limpiando la lista: separa iniciativas de tareas, temas y obligaciones, fusiona duplicados y reescribe cada idea con la métrica que pretende mover. Lo que no tiene métrica no se puntúa todavía.

Después localiza el cuello de botella con tus datos por canal y por etapa. Ese paso va antes de puntuar a propósito: una idea que trae más leads vale mucho o poco según dónde se pierda el valor en tu embudo. Si tienes las tasas por etapa, la skill de [modelo de crecimiento de pipeline](/skills/modelo-crecimiento-pipeline) te ayuda a verlo con más detalle.

Luego fija los anclajes de la escala para tu caso y puntúa cada idea con una línea de justificación por número, marcando lo que es supuesto. Las ideas con impacto alto y poca confianza no se tiran: se convierten en pruebas pequeñas al principio del trimestre.

Por último encaja el ranking en la capacidad declarada, con una reserva para imprevistos, respetando dependencias, y reparte por meses. Todo lo que no entra queda en una lista con su motivo: descartada, aparcada o pendiente de datos.

## Un ejemplo

```text
Ayúdame a priorizar el backlog de growth para el primer trimestre.
Objetivo: subir las oportunidades creadas. Te pego la lista de 23 ideas
que salieron de la reunión de equipo, el export de leads por canal de los
dos últimos trimestres con su paso a oportunidad, y el gasto por canal.
Somos dos personas en marketing, una al 100% y otra al 50%, y unos
6.000 euros al mes de inversión. Ya está en marcha el rediseño de la
página de precios, que termina en febrero.
```

Con eso devuelve un resumen con el cuello de botella y sus números, la escala de anclajes usada, la tabla ICE con estado por iniciativa, la hoja de ruta por meses con su señal de éxito, el balance de capacidad y la lista de lo que queda fuera con su motivo. Si con lo que cabe no parece suficiente para el objetivo, lo dice.

## Cuándo no usarla

Si todavía no tienes objetivo para el trimestre, empieza por ahí: sin objetivo, el impacto no se puede puntuar. La skill de [OKR de marketing para el trimestre](/skills/okr-marketing-trimestral) cubre ese paso y encaja justo antes de esta.

Tampoco sirve para decidir el detalle de una sola iniciativa ni para montar la cola de experimentos de una plataforma concreta: para pruebas dentro de Google Ads está el [plan de pruebas en Google Ads](/skills/plan-pruebas-google-ads).

Y no esperes precisión de las estimaciones de impacto. ICE es un método para comparar ideas entre sí y discutirlas con un criterio común, no una previsión. Si tus datos por canal son escasos, la tabla saldrá con mucha confianza baja, y eso es información útil, no un fallo.
