---
title: "Cómo versionar prompts de IA: skill de registro de versiones"
description: "Cómo versionar prompts de IA: una skill que monta el registro de tu equipo con ficha por versión, motivo, resultado medido y cómo volver atrás."
nombre: "Registro de versiones de prompts y agentes"
tema: agentes
pubDate: 2026-12-12
necesita:
  - "Los prompts en uso, con su texto literal"
  - "Dónde vive cada uno y quién usa su salida"
  - "Quién los edita hoy"
  - "Hoja de cálculo o repositorio donde llevar el registro"
  - "Resultados de evaluación y modelo usado, si los tienes"
entrega: "Un inventario de prompts con dueño y criticidad, la convención de versiones, la ficha de la versión actual de cada prompt, la estructura del registro en hoja o repositorio y la rutina para cambiar y volver atrás."
herramientas: ["Prompts en uso", "Resultados de evaluación", "Hoja de registro o repositorio"]
preguntas:
  - p: "¿Cambiar de modelo cuenta como una versión nueva aunque el prompt sea el mismo?"
    r: "Sí. El mismo texto puede comportarse distinto con otro modelo u otros parámetros, así que la skill lo registra como versión mayor y pide repetir las pruebas antes de darlo por bueno."
  - p: "¿Hoja de cálculo o repositorio para versionar prompts?"
    r: "Hoja si los prompts los editan personas no técnicas en herramientas sin código. Repositorio si viven en código o en automatizaciones que se despliegan. Lo importante es que haya una sola fuente de verdad y que lo que corre en producción coincida con ella."
  - p: "¿Necesito tener evaluaciones para empezar?"
    r: "No. La versión actual se registra como línea base sin medir y la skill propone un conjunto mínimo de pruebas con entradas reales. Sin ese conjunto no se puede decir si la siguiente versión es mejor."
---

Versionar prompts de IA es guardar cada cambio con su motivo, su resultado medido y la forma de volver a la versión anterior, igual que se hace con el código. Esta skill monta ese registro a partir de los prompts que tu equipo ya usa: los inventaría, fija cómo se numeran las versiones, congela lo que está en producción como versión 1.0 y crea una ficha por versión.

Compensa cuando hay varios prompts o agentes en marcha, más de una persona los toca y ya ha pasado eso de que algo dejó de funcionar y nadie sabe qué se cambió ni cuál era el texto que iba bien.

## Para qué sirve

Los prompts suelen vivir repartidos: uno en una automatización, otro en un asistente personalizado, varias copias del mismo en documentos de distintas personas. Cada uno se retoca cuando algo sale mal, directamente en producción, y el texto anterior se pierde.

El resultado es predecible. Cuando un agente empieza a fallar, no hay forma de saber si fue el último retoque, un cambio de modelo o una variable que llega distinta. Cuando alguien quiere volver al prompt que funcionaba, no existe. Y cuando se discute si la versión nueva es mejor, se decide por impresión, mirando dos o tres salidas.

Hacerlo con un prompt suelto tipo "ayúdame a versionar mis prompts" suele dar una plantilla genérica con columnas de fecha y comentario. Le falta lo que importa: qué cuenta como cambio, cómo se compara una versión con la anterior y qué más hay que revertir además del texto.

## Cómo trabaja

Empieza por el inventario, porque no se puede versionar lo que no se sabe que existe. Cada prompt sale con su ubicación, su dueño, quién consume su salida y su criticidad, y aparecen las copias divergentes y los prompts sin dueño.

Después fija qué cuenta como versión. No es solo el texto: el modelo, los parámetros, las herramientas y las variables que inserta la automatización también cambian el comportamiento. Distingue versiones mayores, que cambian lo que reciben otros sistemas o personas, de menores, que solo cambian la redacción.

Luego congela lo que hay en uso como línea base, sin retocarlo, y registra cómo rinde hoy. Si no hay ninguna evaluación, lo marca como sin medir y propone un conjunto mínimo de pruebas con entradas reales. Ese conjunto es el que se usará para comparar cada versión futura; si quieres desarrollarlo a fondo, la skill de [banco de pruebas para respuestas de un agente](/skills/banco-de-pruebas-respuestas-agente) lo hace.

Con eso define la ficha por versión: motivo con un fallo concreto, qué se cambió, resultado frente a la anterior con las mismas pruebas y la vuelta atrás escrita antes de publicar. El orden importa: sin línea base no hay con qué comparar, y sin la vuelta atrás escrita de antemano, el día que falla se improvisa.

Cierra con el soporte, hoja o repositorio según quién edite los prompts, y la rutina de cambio con quién aprueba cada cosa.

## Un ejemplo

```text
Usa la skill de registro de versiones de prompts y agentes.

Tenemos cuatro prompts en uso: el que resume llamadas y rellena
el CRM (en una automatización de n8n), el del agente que responde
dudas en la web, uno para redactar posts de LinkedIn y otro para
cualificar leads. Te pego los cuatro textos.

Los tocan dos personas de marketing y una de operaciones. No hay
evaluaciones, solo sabemos que el del CRM a veces inventa el
presupuesto. Queremos llevarlo en una hoja de Google.
```

Lo que devuelve es el inventario con la criticidad de cada prompt (el del CRM y el del agente de la web saldrían como altos, porque escriben en un sistema o hablan con clientes), la convención de versiones, la ficha 1.0 de cada uno marcada como sin medir, un conjunto de pruebas propuesto empezando por los críticos, las columnas de la hoja con una fila de ejemplo, la plantilla de vuelta atrás y la lista de pendientes, como el prompt de LinkedIn si hay copias distintas en varios documentos.

## Cuándo no usarla

No arregla prompts. Si ya sabes que uno falla y quieres corregirlo, usa primero la skill para [arreglar un prompt que da malos resultados](/skills/refactor-de-prompt-que-falla) y registra el arreglo como versión nueva.

No evalúa por ti. Propone las pruebas y dónde anotar el resultado, pero pasarlas y revisar las salidas lo tiene que hacer alguien con los prompts reales.

Tampoco documenta todo lo que rodea a un agente en producción, como métricas, rutina semanal o qué hacer ante una incidencia. Eso es un manual operativo, y el registro de versiones es una de sus piezas.

Y si solo tienes un prompt que usas tú de vez en cuando, el sistema completo sobra: basta con guardar el texto anterior antes de tocarlo y apuntar por qué lo cambiaste.
