---
title: "Skill para saber si ChatGPT y Gemini mencionan tu marca"
description: "Cómo saber si ChatGPT, Perplexity y Gemini mencionan tu marca: una skill que mide en qué porcentaje apareces, con qué competidores y qué fuentes se citan."
nombre: "Auditoría de menciones de marca en IA"
tema: geo
pubDate: 2026-12-01
necesita:
  - "Marca, dominio y qué vendes"
  - "Lista de competidores con los que te comparan"
  - "Preguntas de categoría de tu comprador, o pídeselas a la skill"
  - "Las respuestas pegadas de ChatGPT, Perplexity y Gemini, con su pregunta y su fecha"
entrega: "La tasa de aparición de tu marca por motor y por pregunta, la cuota de voz frente a los competidores que salen, el mapa de fuentes que cita la IA y las brechas ordenadas con la acción que toca en cada una."
herramientas: ["ChatGPT", "Perplexity", "Gemini", "Hoja de cálculo"]
preguntas:
  - p: "¿Cómo sé si ChatGPT menciona mi marca?"
    r: "Preguntándole lo que preguntaría un comprador que no te conoce, varias veces y en chat nuevo, y contando en cuántas respuestas apareces. Una sola consulta no vale: las respuestas varían entre ejecuciones, así que la skill pide tres repeticiones por pregunta y motor antes de calcular ningún porcentaje."
  - p: "¿La skill consulta los asistentes por su cuenta?"
    r: "No. Trabaja con las respuestas que le pegues, indicando motor, pregunta, repetición y fecha. Eso la hace más lenta de alimentar, pero es lo que permite auditar los tres motores y saber exactamente de dónde salió cada dato."
  - p: "¿Para qué sirve mirar las fuentes que cita la IA?"
    r: "Son la única parte accionable a corto plazo. Si las respuestas en las que no apareces citan un comparador del sector o un artículo de terceros, el trabajo es estar ahí, no publicar otro post. Y si no citan nada, la respuesta viene del modelo y va mucho más despacio."
  - p: "¿Cada cuánto conviene repetirla?"
    r: "Entre uno y tres meses, con el mismo conjunto de preguntas y el mismo protocolo. Una auditoría suelta es una foto; la comparación entre dos pasadas es lo que te dice si vas mejor o peor."
---

Esta skill mide si ChatGPT, Perplexity y Gemini mencionan tu marca cuando alguien les pregunta por tu categoría, y te dice con qué competidores compartes espacio y de qué fuentes sale lo que la IA responde. Tú le pegas las respuestas, con su pregunta y su fecha, y ella las codifica una por una y calcula la tasa de aparición por motor, por pregunta y por etapa del embudo.

Compensa cuando sospechas que parte de tus compradores ya está preguntando a un asistente antes de llegar a tu web, y quieres saber qué le responde en lugar de imaginarlo.

## Para qué sirve

La duda de fondo es sencilla: ¿me nombra la IA o no? Lo difícil es contestarla sin engañarse. La prueba que hace casi todo el mundo es abrir ChatGPT, escribir "mejores herramientas de mi categoría", ver que no sale su marca y asumir lo peor. O verla salir y asumir lo contrario. Las dos conclusiones valen lo mismo, que es nada: las respuestas cambian entre ejecuciones, entre cuentas, entre idiomas y según si el asistente ha buscado en la web o no.

Hecho a mano se cae por tres sitios. El primero es la muestra: una pregunta y una ejecución no dan para un porcentaje. El segundo es meter el nombre de la marca en la pregunta, con lo que acabas midiendo si la IA sabe quién eres, no si te recomienda. Y el tercero es quedarse en el sí o no, sin apuntar qué citó la IA cuando no te citó a ti, que es justo la parte sobre la que puedes actuar.

Con un prompt suelto suele ser peor: el asistente te devuelve un informe con porcentajes redondos sin que nadie le haya pegado una sola respuesta real. Si quieres el contexto completo de qué se puede medir aquí y qué no, está en [cómo medir si la IA te está citando](/blog/medir-si-la-ia-te-cita).

## Cómo trabaja

El orden existe para que el número signifique algo.

Primero el conjunto de preguntas: entre 15 y 25, con la mitad de categoría pura y sin tu nombre dentro, más un bloque de problema, uno de comparativas y uno de marca propia para ver si te describe bien.

Después el protocolo de captura, antes de tocar un dato: tres ejecuciones por pregunta y motor, chat nuevo, el idioma y el país del comprador, el mismo modelo y modo en todas las repeticiones, y todo en el mismo día. Es la parte que la gente se salta y la que sostiene el resto.

Luego la codificación, respuesta a respuesta: si apareces, de qué forma (recomendada, en lista, de pasada o con una pega), qué otras marcas salen, qué dominios se citan y qué dice de ti que sea falso.

Y al final las métricas y la causa: tasa de aparición con el denominador siempre a la vista, cuota de voz incluyendo a los competidores que no estaban en tu lista, y el mapa de fuentes, que es lo que convierte la auditoría en un plan. Cada tipo de fuente tiene su acción: estar en el comparador, aparecer en el artículo de terceros, o reconocer que esa pregunta es de largo plazo.

## Un ejemplo

```text
Usa la skill de auditoría de menciones de marca en IA.

Somos ejemplo.com, vendemos software de gestión de almacén a
empresas industriales en España. Competidores: A, B, C y D.
No tengo lista de preguntas, propónmela tú y la reviso.

Cuando la validemos, te voy pegando las respuestas de ChatGPT,
Perplexity y Gemini con su pregunta, su número de repetición y
la fecha.
```

Lo que devuelve es un resumen de cinco líneas, la tabla por motor, la tabla por pregunta con las apariciones de 0 a 3 en cada uno, la tabla de cuota de voz, el mapa de dominios citados con el tipo de fuente que es cada uno, la lista de errores de hecho sobre tu marca con la respuesta donde apareció, las brechas ordenadas con su acción y el apartado de metodología. Ese último apartado es el que permite repetir la medición igual dentro de dos meses.

## Cuándo no usarla

No sirve para arreglar lo que encuentre. Si el diagnóstico es que tu web no responde la pregunta, lo siguiente es escribir contenido que la IA pueda citar, y eso va por otro lado: [cómo escribir contenido que la IA pueda citar](/blog/escribir-para-que-la-ia-te-cite). Si la conclusión es que faltas en los sitios donde la IA se informa, el trabajo está en [conseguir que ChatGPT recomiende tu empresa B2B](/blog/aparecer-en-chatgpt-b2b).

Tampoco es la herramienta si no puedes dedicar el rato de capturar y pegar las respuestas: con dos o tres pegadas a medias, la skill te lo va a decir y la salida será cualitativa, sin porcentajes. Y no la uses para presentar una cifra como si fuera cuota de mercado: lo que mide es la cuota de un conjunto de preguntas que has elegido tú, en una fecha concreta.
