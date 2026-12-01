---
title: "Skill para definir el tono de voz de una marca B2B con IA"
description: "Cómo definir el tono de voz de una marca B2B: una skill que analiza tus textos publicados y saca reglas, vocabulario propio y palabras prohibidas."
nombre: "Guía de tono de marca B2B"
tema: contenido
pubDate: 2026-12-02
necesita:
  - "Entre cinco y quince textos ya publicados, pegados"
  - "Quién escribió cada uno y si gusta cómo suena"
  - "Qué vende la empresa y a quién"
  - "Quién lee y qué decide"
  - "Para qué va a servir la guía"
entrega: "Una guía de tono con los rasgos medidos sobre tus textos, de 8 a 12 reglas comprobables, vocabulario propio, lista de palabras prohibidas con sustituto, variaciones por canal y ejemplos de antes y después sacados de tu propio material."
herramientas: ["Textos publicados", "Web", "Emails", "Posts de LinkedIn"]
preguntas:
  - p: "¿Cómo se define el tono de voz de una marca B2B sin inventárselo?"
    r: "Deduciéndolo de lo que ya has publicado en vez de elegir adjetivos en una reunión. La skill mide rasgos reales sobre tus textos (longitud de frase, persona, jerga, concreción) y convierte lo que se repite en reglas, con la cita que lo demuestra al lado."
  - p: "¿Cuántos textos hacen falta?"
    r: "Entre cinco y quince, mezclando canales. Con menos de cinco la guía sale igual, pero es una hipótesis y la skill lo marca como tal. Si todos son del mismo autor y del mismo canal, lo que describes es el tono de esa persona, no el de la marca."
  - p: "¿Sirve para que escriba ChatGPT o Claude con mi tono?"
    r: "Sí, es uno de los usos principales. Las reglas están escritas para poder comprobarse leyendo el texto, y la lista de palabras prohibidas va con su sustituto, que es lo que un modelo necesita para corregirse."
  - p: "¿Y si la empresa no tiene todavía un tono propio?"
    r: "La skill lo dice en lugar de fabricarlo. Si al tapar el logo los párrafos podrían estar en la web de cualquier competidor, lo que entrega es una propuesta de tono a validar, marcada como propuesta y separada de lo que sí está deducido de tus textos."
---

Esta skill define el tono de voz de una marca B2B a partir de entre cinco y quince textos que ya has publicado, y devuelve una guía utilizable: reglas que se pueden comprobar, vocabulario propio, palabras prohibidas con su sustituto y ejemplos de antes y después sacados de tu material. No elige adjetivos en una reunión, deduce de lo escrito.

Compensa cuando escriben varias personas, o cuando quieres que un modelo de IA redacte sin que se note, y lo que te falta no son ganas sino un documento que diga qué está bien y qué no con suficiente precisión como para resolver una duda concreta.

## Para qué sirve

El problema no es que no haya guía de estilo, es que la que hay no decide nada. "Cercanos pero profesionales, expertos pero accesibles" no resuelve si se tutea en un email de seguimiento, si el producto lleva mayúscula o si se puede decir "solución". Como no lo resuelve, cada persona improvisa y la empresa suena distinta en la web, en LinkedIn y en el email de un comercial.

Hecho a mano suele salir mal por dos sitios. El primero es que se hace al revés: se eligen los adjetivos primero y luego se intenta que los textos encajen, así que la guía describe a la empresa que a alguien le gustaría ser, no a la que escribe. El segundo es el promedio: se meten todos los textos en el mismo saco, incluidos los que no le gustan a nadie, y lo que sale es la media de un conjunto que nadie quiere repetir.

Con un prompt suelto el resultado es peor todavía, porque el modelo contesta con las mismas etiquetas de siempre y sin una sola cita que lo respalde. No hay forma de discutirlo ni de aplicarlo.

## Cómo trabaja

El orden está pensado para que nada se decida antes de mirar los textos.

Primero se separa el corpus en referencia, neutro y descartado, porque no todo lo publicado representa a la marca. Solo se mide sobre los de referencia; los descartados se guardan, que son la mina de los ejemplos de antes y después.

Después se miden rasgos observables con su número: longitud media de frase, persona gramatical, pasivas y nominalizaciones por cada 100 palabras, densidad de jerga, cuántas cifras y ejemplos reales hay, y cómo empiezan y acaban las piezas. Los números son lo que luego sostiene cada regla.

Luego viene la prueba del logo tapado: párrafo a párrafo, si eso mismo podría estar en la web de un competidor, no es tono, es relleno del sector. Lo que sobrevive suele ser poco, y es justo el material que vale.

Con eso se sitúa la marca en cuatro ejes, siempre con una cita que lo justifique y con el lado descartado explícito, y se escriben entre 8 y 12 reglas en imperativo. La condición es que se puedan verificar leyendo un texto: si no sabes decir cómo se comprueba, no entra. Al final, el vocabulario propio, la lista negra con sustitutos, las variaciones por canal y los pares de antes y después, cada uno con la regla que lo justifica.

## Un ejemplo

```text
Usa la skill de guía de tono de marca B2B.

Te pego 11 textos: 3 páginas de la web, 4 posts de LinkedIn
de nuestro CEO, 3 emails de seguimiento comercial y una
nota de incidencia. Los posts nos gustan, la web no.

Vendemos software de gestión de almacenes a empresas de
logística de 50 a 500 empleados. Lee un director de
operaciones. La guía es para que la usen dos redactores
externos y para pasársela a ChatGPT.
```

Lo que devuelve es el resumen en tres frases de cómo suena la marca y qué no es, la tabla de rasgos medidos con el valor observado en cada uno, la posición en los cuatro ejes con sus citas, las reglas numeradas con su ejemplo del corpus, el vocabulario propio, la tabla de palabras prohibidas con su sustituto, las variaciones por canal, los pares de antes y después, un checklist de siete comprobaciones para pasar a cualquier texto y la lista de decisiones que tus textos no resuelven, con la pregunta exacta para la empresa.

## Cuándo no usarla

No sirve para inventar una marca que todavía no ha publicado nada. Sin corpus no hay deducción, y lo que saldría es una propuesta disfrazada de análisis.

No decide el mensaje, solo cómo se dice. Si lo que falla es qué prometes en la portada, el orden correcto empieza por [la propuesta de valor del above the fold](/skills/propuesta-valor-above-the-fold), y si no tienes claro a quién le hablas, por [definir el ICP en B2B sin inventártelo](/blog/definir-icp-b2b).

Tampoco reescribe tu web. Entrega la guía y los ejemplos; aplicarla pieza a pieza es otro trabajo, y para el contenido con material propio encaja mejor [el artículo B2B desde entrevista a un experto](/skills/articulo-b2b-desde-entrevista-experto).

Y no esperes que resuelva una discusión interna sobre identidad. Si dentro de la empresa hay dos ideas enfrentadas de cómo hay que sonar, la guía las va a enseñar separadas en lugar de taparlas, que es útil, pero la decisión sigue siendo de alguien.
