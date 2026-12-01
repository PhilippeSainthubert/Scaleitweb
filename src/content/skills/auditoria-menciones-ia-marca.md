---
title: "Skill para saber si ChatGPT menciona tu marca: auditoría GEO"
description: "Cómo saber si ChatGPT, Perplexity y Gemini mencionan tu marca: una skill que mide en qué porcentaje apareces, con qué competidores y qué fuentes se citan."
nombre: "Auditoría de menciones de marca en IA"
tema: geo
pubDate: 2026-12-01
necesita:
  - "Tu marca, su dominio y las variantes con las que se escribe"
  - "Qué vendes y a quién, en una frase"
  - "Las respuestas pegadas de ChatGPT, Perplexity y Gemini, con su pregunta y su fecha"
  - "País e idioma del público"
  - "La lista de competidores, si la tienes"
entrega: "La tasa de aparición, de recomendación y de cita de tu marca en las respuestas de IA, la tabla de competidores con los que compartes espacio, la tabla de fuentes que los asistentes citan y el diagnóstico de dónde está el hueco, con la línea base para repetir la medición."
herramientas: ["ChatGPT", "Perplexity", "Gemini", "Hoja de cálculo"]
preguntas:
  - p: "¿Cómo sé si ChatGPT menciona mi marca?"
    r: "Preguntándole por tu categoría sin nombrarte y contando en cuántas respuestas apareces. La skill convierte eso en una medición: define el set de preguntas, te dice cómo capturar las respuestas en sesión limpia y calcula el porcentaje de veces que sales, con quién y citando qué fuentes."
  - p: "¿Cuántas preguntas hacen falta para que la medición valga?"
    r: "Entre 15 y 25 preguntas repartidas en cuatro grupos, con tres repeticiones de cada una en cada asistente. Con menos de diez preguntas la skill lo hace igual, pero lo marca como indicativo: las respuestas cambian entre ejecuciones y una sola captura no distingue no aparecer de no haber aparecido esta vez."
  - p: "¿Por qué hay que usar un chat nuevo y sin memoria?"
    r: "Porque si el asistente recuerda conversaciones tuyas o arrastra el contexto de la pregunta anterior, te va a nombrar por eso y no porque recomiende tu marca. La medición solo sirve si cada pregunta se lanza limpia, una por chat."
  - p: "¿Esto sustituye a una herramienta de seguimiento de menciones en IA?"
    r: "No. Es una línea base manual y reproducible que puedes repetir cada trimestre con el mismo set de preguntas. Si necesitas seguimiento diario y automático, lo que quieres es una herramienta; esta skill sirve para saber qué medir y entender por qué sales o no sales."
---

Esta skill mide si ChatGPT, Perplexity y Gemini mencionan tu marca cuando alguien pregunta por tu categoría, y lo convierte en tres números: en qué porcentaje de respuestas apareces, en cuántas te recomiendan de verdad y en cuántas citan tu dominio como fuente. Trabaja con las respuestas que tú pegas, así que no depende de ninguna herramienta de pago.

Compensa cuando sospechas que los asistentes recomiendan a tus competidores y no a ti, o cuando alguien de dirección pregunta cómo vamos en IA y la única respuesta que tienes es una captura de pantalla suelta.

## Para qué sirve

El problema no es que no sepas si apareces: es que lo compruebas mal. Lo habitual es abrir ChatGPT, escribir el nombre de tu empresa y leer lo que dice. Eso no mide nada, porque le has dado la respuesta en la pregunta. El comprador no te busca por tu nombre, pregunta por su problema.

Hecho a mano, la auditoría se cae por tres sitios. El primero es la muestra: tres preguntas y una captura cada una no distinguen una ausencia real de una variación del modelo, que cambia la respuesta entre ejecuciones. El segundo es la sesión: si preguntas desde tu cuenta, con memoria activada y después de haber hablado de tu empresa en el mismo chat, el asistente te va a nombrar siempre. El tercero es que se mide la mención y se ignora la cita, que son cosas distintas y se arreglan por sitios distintos.

Con un prompt suelto sale un resumen amable que dice que apareces en algunas respuestas y que conviene mejorar tu autoridad. Sin tasas, sin repeticiones y sin la tabla de fuentes, eso no se puede ejecutar ni comparar con la medición del trimestre siguiente. Si quieres el contexto completo de qué se puede medir y qué no, está en [cómo medir si la IA te está citando](/blog/medir-si-la-ia-te-cita).

## Cómo trabaja

El orden importa porque cada paso limpia el siguiente.

Primero monta el set de preguntas, sin tu marca dentro, repartido en cuatro grupos: categoría, problema, comparativa y perfil de cliente concreto. Después define la captura: chat nuevo, una pregunta por chat, tres repeticiones y mismo idioma y país en las tres herramientas.

Con las respuestas pegadas, clasifica cada una por nivel de mención, de no aparecer a aparecer destacada, y añade dos columnas que casi nadie rellena: si se cita tu dominio y si lo que dicen de ti es correcto. Solo entonces calcula las tasas, con el crudo al lado del porcentaje.

Luego vienen las dos tablas que explican el resultado. La de competidores, para ver quién es el estándar de la categoría y en qué lista te están metiendo. Y la de fuentes, para encontrar las páginas que se citan una y otra vez, que son las que de verdad deciden quién sale.

De ahí sale el diagnóstico: si el hueco está en que no apareces en esas fuentes, en que apareces pero sin contexto útil, en que te citan y aun así no te recomiendan, o en que te mencionan con información equivocada.

## Un ejemplo

```text
Usa la skill de auditoría de menciones de marca en IA.

Somos Ejemplo (ejemplo.com), vendemos software de gestión de
almacén a empresas industriales de 50 a 500 empleados en España.
Dame primero el set de preguntas y cómo capturarlas.

[Después] Aquí van las 63 respuestas pegadas: cada bloque lleva
la pregunta, el asistente, la repetición y la fecha. Las de
Perplexity incluyen las fuentes.
```

Lo que devuelve es el resumen con las tres tasas, la tabla por asistente, la tabla de respuestas clasificadas una por una, la de competidores ordenada por apariciones, la de dominios citados con cuántas veces sale cada uno, el diagnóstico del tipo de hueco por grupo de preguntas y entre cinco y ocho acciones, cada una enganchada a la fila que la justifica. Y la línea base con el set de preguntas íntegro, que es lo que permite repetir en tres meses y comparar.

## Cuándo no usarla

Si lo que necesitas es seguimiento continuo y automático, esta skill no es eso: es una foto reproducible, no un panel. Si todavía no tienes contenido que responda a las preguntas de tu categoría, el diagnóstico te va a salir siempre igual y lo que toca antes es [escribir contenido que la IA pueda citar](/blog/escribir-para-que-la-ia-te-cite). Y si ya sabes que no apareces y lo que quieres es el plan para cambiarlo, empieza por [cómo conseguir que ChatGPT recomiende tu empresa B2B](/blog/aparecer-en-chatgpt-b2b) y usa esta skill después, para tener con qué comparar.
