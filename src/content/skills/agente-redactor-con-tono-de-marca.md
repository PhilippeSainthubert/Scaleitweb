---
title: "Prompt para escribir con el tono de tu marca: skill de agente"
description: "Skill que convierte tus textos publicados en un agente redactor con el tono de tu marca: prompt de sistema, ejemplos buenos y malos y checklist."
nombre: "Agente redactor con el tono de la marca"
tema: agentes
pubDate: 2026-12-13
necesita:
  - "Entre 5 y 15 textos publicados que gusten al equipo"
  - "Algunos textos que no gusten, con el motivo"
  - "Qué vende la empresa y quién lee"
  - "Qué piezas y canales va a redactar el agente"
  - "Guía de estilo y glosario, si existen"
entrega: "Un prompt de sistema listo para pegar en tu asistente, con reglas de voz citadas de tus textos, pares de ejemplos buenos y malos, una lista de verificación de tono y tres encargos de prueba para validarlo."
herramientas: ["Artículos de blog", "Newsletters", "Guía de estilo"]
preguntas:
  - p: "¿Por qué la IA no escribe con el tono de mi marca aunque le pegue la guía de estilo?"
    r: "Porque la mayoría de guías describen el tono con adjetivos que un modelo no puede comprobar. El agente funciona mejor con reglas verificables, ejemplos de lo que sí y de lo que no, y una lista para revisarse antes de entregar, que es lo que monta esta skill."
  - p: "¿Cuántos textos de ejemplo hacen falta?"
    r: "Entre 5 y 15, mejor de canales distintos. Con menos la skill trabaja igual pero marca las reglas como hipótesis, y si todos son de la misma persona avisa de que el agente imitará a esa persona y no a la marca."
  - p: "¿En qué asistente se puede usar el agente?"
    r: "En cualquiera que acepte instrucciones: un proyecto de Claude, un GPT personalizado, un Gem de Gemini o un mensaje inicial en cualquier chat. Si la herramienta solo admite un mensaje inicial, la skill entrega además una versión condensada del prompt."
  - p: "¿Qué diferencia hay con hacer una guía de tono?"
    r: "La guía de tono es un documento para personas. Esta skill produce las instrucciones para un modelo: prompt, ejemplos pareados, qué preguntar antes de escribir y qué no inventar nunca, más una prueba para ver si funciona."
---

Si buscas un prompt para escribir con el tono de tu marca, esta skill te lo construye a partir de los textos que ya has publicado y que al equipo le gustan. Devuelve un agente redactor completo: prompt de sistema con reglas de voz comprobables, ejemplos buenos y malos sacados de tu propio material, una lista de verificación de tono y tres encargos de prueba para ver si funciona antes de usarlo en serio.

Compensa cuando ya usas ChatGPT, Claude o Gemini para redactar y cada borrador necesita media hora de reescritura para que deje de sonar a cualquier otra empresa, o cuando varias personas del equipo le piden textos a la IA y cada una obtiene una voz distinta.

## Para qué sirve

El problema habitual no es el modelo, es lo que se le da. Pegar la guía de estilo con "cercanos, expertos y directos" no le dice nada que pueda aplicar: no sabe cuánto mide una frase cercana ni qué palabra sustituye a "solución". Así que vuelve a su registro por defecto, con aperturas vacías, triples de adjetivos y cierres que resumen lo que acabas de leer.

Hecho a mano suele fallar de tres formas. La primera es pegar artículos enteros como ejemplo: el modelo copia el tono, pero también los temas y las cifras, y acaban apareciendo en piezas donde no pintan nada. La segunda es dar solo ejemplos buenos: sin el contraste con lo que no se quiere, el modelo no sabe qué evitar. La tercera es no probarlo nunca con un encargo incompleto, que es justo cuando la IA rellena los huecos inventando datos.

## Cómo trabaja

Primero separa en tus textos lo que es voz de lo que es contenido, y descarta los párrafos que pasarían por los de un competidor si tapas el logo. Solo lo que queda sirve como referencia.

Después mide rasgos observables: longitud de frase, persona gramatical, cómo empiezan y acaban las piezas, cuántas cifras y ejemplos concretos hay, qué jerga se usa y cuál se evita. Un rasgo solo se convierte en regla si aparece en al menos la mitad de los textos; si sale en uno, es estilo de su autor.

Con eso escribe entre 8 y 12 reglas en imperativo, cada una con la cita que la demuestra, más el vocabulario propio y una lista negra donde cada palabra prohibida lleva su sustituto. Luego monta pares de antes y después que cubran los tipos de pieza que va a redactar el agente, no solo artículos.

El prompt de sistema se ensambla en un orden fijo: rol y lector, reglas, vocabulario, ejemplos, qué preguntar antes de escribir, qué no inventar nunca y una autocomprobación final. El orden importa: las reglas van antes que los ejemplos para que el modelo los lea como ilustración de algo, no como plantillas a copiar.

Por último, tres encargos de prueba: uno fácil, uno en un canal poco representado en tus textos y uno con datos incompletos, para comprobar si el agente pregunta o se inventa lo que falta.

## Un ejemplo

```text
Usa la skill de agente redactor con el tono de la marca.

Te pego 9 textos que nos gustan: 4 artículos del blog,
3 newsletters y 2 emails a clientes. Y 3 que no: dos
artículos que escribió una agencia y una landing antigua,
porque suenan a folleto.

Somos una consultora de ciberseguridad para pymes
industriales. Leen responsables de IT y gerentes. El agente
va a escribir artículos, newsletters y posts de LinkedIn,
y lo vamos a usar como proyecto en Claude. Adjunto también
nuestra guía de estilo.
```

Lo que devuelve es un diagnóstico corto del material (cuántos textos sirven, cuáles se descartan y en qué contradice la guía a los textos que gustan), la tabla de rasgos medidos, el prompt de sistema en un bloque listo para pegar, los pares de ejemplos marcando cuáles son reales y cuáles construidos, la lista de verificación de tono, los tres encargos de prueba con lo que debería pasar en cada uno y las decisiones que tus textos no resuelven, con la pregunta exacta para el equipo.

## Cuándo no usarla

Si todavía no tienes textos que te gusten, no hay de dónde deducir la voz y el agente saldría con un tono inventado. Empieza por definirla con [la guía de tono de marca B2B](/skills/guia-tono-de-marca-b2b) y vuelve aquí con ella.

Si lo que necesitas es arreglar un texto concreto que ya está escrito, no hace falta montar un agente: [la reescritura de un texto al tono de marca](/skills/reescribir-texto-a-tono-de-marca) lo hace pieza a pieza y justifica cada cambio.

Tampoco decide qué decir. El agente se ocupa de cómo suena el texto; si el mensaje o la propuesta de valor no están claros, el prompt no lo arregla.

Y no es un trabajo de una vez. Un agente redactor se desvía cuando cambia el posicionamiento o cuando nadie revisa lo que produce, algo que se explica en [por qué tu agente de IA falla en el mes dos](/blog/por-que-falla-tu-agente-de-ia). Cuenta con revisarlo tras las primeras piezas y añadir un par de ejemplos cada vez que una salida no te convenza.
