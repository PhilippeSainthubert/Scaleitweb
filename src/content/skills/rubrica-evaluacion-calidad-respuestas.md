---
title: "Skill de rúbrica para evaluar respuestas de ChatGPT"
description: "Cómo evaluar respuestas de ChatGPT con una rúbrica: una skill que define dimensiones, escala y anclajes, y puntúa tu lote de respuestas."
nombre: "Rúbrica para puntuar respuestas de IA"
tema: agentes
pubDate: 2026-12-02
necesita:
  - "Qué tarea hace el asistente y para quién"
  - "Ejemplos de respuestas buenas y malas, con el motivo"
  - "El lote de respuestas, cada una con su entrada"
  - "Qué es inaceptable pase lo que pase"
  - "La guía de estilo o la fuente de datos, si la tienes"
entrega: "Una rúbrica con dimensiones, escala de 0 a 3, anclajes por nivel, reglas eliminatorias y umbral de aceptación, más la hoja con tu lote ya puntuado, la prueba que justifica cada nota y la lectura de los resultados."
herramientas: ["Lote de respuestas", "Criterios del equipo", "Hoja de puntuación"]
preguntas:
  - p: "¿Qué escala conviene usar para puntuar respuestas de IA?"
    r: "Una escala corta, de 0 a 3 y sin medios puntos. Con 1 a 5 la mayoría de las notas acaban en el 3 y el resultado no distingue unas respuestas de otras. Con cuatro niveles hay que decidir si la respuesta se usa tal cual, se retoca, se rehace o se tira."
  - p: "¿Cuántas dimensiones debe tener la rúbrica?"
    r: "Entre cuatro y seis, y que sean independientes entre sí. Si no puedes imaginar una respuesta que saque un 3 en una dimensión y un 0 en otra, esas dos miden lo mismo y sobra una. Por encima de seis, quien puntúa deja de leer los anclajes."
  - p: "¿En qué se diferencia de un banco de casos de prueba?"
    r: "El banco responde sí o no: el caso aprueba o falla. La rúbrica puntúa en una escala y sirve para lo que admite grados, como la cobertura, el tono o la accionabilidad. Para lo que no admite término medio, como un dato falso, la rúbrica usa una regla eliminatoria, no una nota."
  - p: "¿Puede puntuar el lote otro modelo de IA?"
    r: "Sí, si los anclajes están escritos como comportamientos observables y le pides la frase que justifica cada nota. Lo que conviene es calibrarlo primero con las mismas respuestas que una persona ya puntuó, y revisar a mano todo lo que marque como dudoso."
---

Esta skill convierte lo que tu equipo llama una buena respuesta en una rúbrica de evaluación con dimensiones, escala de 0 a 3 y anclajes por nivel, y la aplica a un lote de respuestas que le pegues. Devuelve la rúbrica y la hoja de puntuación con la frase que justifica cada nota.

Compensa cuando revisas salidas de IA a menudo y cada persona del equipo aprueba y rechaza con un listón distinto, o cuando tienes que decidir entre dos versiones de un prompt y no quieres hacerlo a ojo.

## Para qué sirve

Evaluar respuestas de IA se suele hacer leyendo unas cuantas y diciendo que esta está mejor que aquella. El problema aparece cuando hay que explicar por qué, repetir la medición dentro de un mes o justificar un cambio de modelo delante de alguien que no estuvo leyendo.

Cuando se hace a mano o con un prompt suelto fallan casi siempre las mismas cosas. La primera es escribir criterios con adjetivos: clara, útil, profesional. Cada uno los entiende a su manera y la nota acaba midiendo quién puntuó, no la respuesta. La segunda es poner demasiadas dimensiones, o varias que miden lo mismo con otro nombre, con lo que un defecto cuenta tres veces. La tercera es promediarlo todo: una respuesta con un dato falso y buen formato sale con nota alta, cuando lo que había que hacer era descartarla directamente.

Y hay un cuarto fallo menos visible: puntuar sabiendo qué modelo contestó. Si sabes cuál es el nuevo, le pones mejor nota.

## Cómo trabaja

Empieza por los ejemplos, no por los adjetivos. Pone al lado una respuesta que el equipo considera buena y otra mala y pregunta qué habría que cambiar en la mala para que pasara a buena. Cada diferencia que se sabe explicar en una frase es candidata a dimensión, y las que no cambiarían la decisión de usar la respuesta se caen.

Con eso elige entre cuatro y seis dimensiones independientes y escribe los anclajes: qué se ve en la respuesta en cada nivel. Primero el 3 y el 0, que son los fáciles, y luego la frontera entre 1 y 2, donde se decide casi todo, porque es la línea de lo aceptable.

Lo que no admite término medio sale de la escala y pasa a reglas eliminatorias. El umbral de aceptación se define antes de ver ninguna nota, para que no se ajuste al resultado.

Antes de tocar el lote, calibra con cinco respuestas. Si dos personas se separan más de un punto en la misma dimensión, lo que está mal es el anclaje, no la puntuación. Y al puntuar el lote va por columnas, una dimensión en todas las respuestas antes de pasar a la siguiente, para que una respuesta bien escrita no arrastre al resto de sus notas.

## Un ejemplo

```text
Usa la skill de rúbrica para puntuar respuestas de IA.

Tenemos un asistente que redacta las respuestas de primera
línea a emails de clientes. Te pego tres respuestas que el
equipo dio por buenas y tres que devolvió, con el motivo de
cada una.

Debajo van 30 respuestas con el email original de cada una,
15 del prompt actual y 15 de la versión nueva. Queremos
decidir cuál dejamos y qué le falta a la que gane.
```

Lo que devuelve es la rúbrica en tabla con sus anclajes, las reglas eliminatorias, el umbral propuesto, la hoja con las 30 respuestas puntuadas dimensión a dimensión y la prueba de cada nota, la lectura de qué dimensión va peor y en qué tipo de email, y tres respuestas explicadas que sirven para calibrar a quien puntúe la próxima vez.

## Cuándo no usarla

No ejecuta el modelo ni genera las respuestas: puntúa lo que le pegues. Si el lote llega sin las entradas que lo provocaron, solo se puede juzgar la forma.

Si lo que necesitas es decidir si un agente sale a producción, la pregunta no es de grados sino de aprobado o fallado, y eso se resuelve mejor con un [banco de pruebas para respuestas de un agente](/skills/banco-de-pruebas-respuestas-agente). La rúbrica es para lo que sí admite escala.

Tampoco mide negocio. Una media alta dice que las respuestas gustan según tus criterios, no que el asistente esté ahorrando trabajo, que es otra conversación y suele ser [por donde fallan estos proyectos en el mes dos](/blog/por-que-falla-tu-agente-de-ia).
