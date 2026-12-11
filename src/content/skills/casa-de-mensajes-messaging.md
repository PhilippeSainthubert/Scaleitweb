---
title: "Messaging house aplicada: skill para revisar materiales de ventas"
description: "Skill que fija el vocabulario común de tu messaging house y revisa frase a frase deck, emails y web contra ese mensaje, con la corrección de cada fallo."
nombre: "Vocabulario común y auditoría de materiales de ventas"
tema: estrategia
pubDate: 2026-12-11
necesita:
  - "Tu messaging house o, como mínimo, frase núcleo, pilares y pruebas aprobadas"
  - "Los materiales a revisar: deck, one-pager, emails, textos de la web"
  - "Quién ve cada material y con qué frecuencia"
  - "Opcional: transcripciones, reviews o notas de llamadas de clientes"
  - "Opcional: competidores y las palabras que usan"
entrega: "El vocabulario común del mensaje con la lista de palabras vetadas, y la revisión frase a frase de tus materiales con el tipo de fallo, su gravedad y la frase corregida, ordenada por prioridad."
herramientas: ["Investigación de clientes", "Posicionamiento actual", "Materiales de ventas"]
preguntas:
  - p: "¿Qué es una messaging house?"
    r: "Es el documento que ordena el mensaje de una empresa en tres niveles: un mensaje paraguas arriba, los pilares que lo sostienen en medio y las pruebas de cada pilar en la base. Esta skill no la crea: parte de ella y comprueba que tus materiales la cumplen."
  - p: "¿En qué se diferencia de las skills de propuesta de valor?"
    r: "La skill de propuesta de valor crea la frase núcleo y los pilares, y la de propuesta de valor por segmento los adapta a cada cargo. Esta hace lo que viene después: decide qué palabras usa todo el equipo y encuentra, frase a frase, dónde el deck, los emails o la web se salen del mensaje aprobado."
  - p: "¿Puedo usarla sin tener una messaging house formal?"
    r: "Sí, si tienes al menos una frase núcleo, los pilares y las pruebas aprobadas, aunque sea en un párrafo. Si no hay nada aprobado, la skill se para: deducir el mensaje de los propios materiales convertiría el error más repetido en la norma."
  - p: "¿Sirve si no tengo entrevistas con clientes?"
    r: "Sí, pero el vocabulario se elegirá con la referencia y los materiales, no con la palabra del cliente, que es el criterio más fuerte. La skill lo avisa y te deja preguntas para validarlo en las próximas llamadas."
---

Esta skill aplica la messaging house que ya tienes: fija el vocabulario común que usa todo el equipo y revisa frase a frase tus materiales de ventas y marketing contra ese mensaje. Devuelve la lista de discrepancias ordenada por gravedad, con la frase corregida de cada una. Compensa cuando la casa de mensajes está aprobada pero el deck, los emails tipo y la web siguen diciendo cosas distintas, o después de un cambio de posicionamiento, cuando nadie sabe qué materiales se quedaron atrás.

## Para qué sirve

Escribir el mensaje es la mitad del trabajo. La otra mitad es que llegue a las piezas que ve el cliente, y ahí es donde se pierde. La casa vive en un documento que leyó dirección, mientras el deck de la primera reunión sigue con la frase de hace dos años, cada comercial ha afinado sus emails a su manera y la web llama a la categoría con una palabra que el cliente no usa.

Revisarlo a mano suele salir mal por tres motivos. Se revisa "a ojo" pieza por pieza, sin una lista numerada de qué está aprobado, y cada revisor corrige hacia su propia idea del mensaje. Las cifras que se repiten en varios materiales se dan por buenas aunque nadie sepa de dónde salieron. Y el glosario, si existe, crece hasta las cien entradas y nadie lo consulta.

Un prompt suelto tiende a reescribir el deck entero con un tono nuevo. Lo que necesitas es saber qué frases fallan, por qué y cuál es la mínima corrección.

## Cómo trabaja

Primero fija la referencia: numera el paraguas, los pilares y cada prueba aprobada tal como se los das, sin mejorarlos. Todo se compara con esa lista. Si ve un problema en la propia casa, lo anota aparte, pero no corrige los materiales hacia un mensaje que no has aprobado.

Después despieza cada material en afirmaciones y monta el mapa de términos: cuántos nombres distintos tiene la categoría, el problema o el resultado en tus piezas y en boca de tus clientes. Con eso decide el vocabulario común, priorizando la palabra literal del cliente, y la lista de palabras vetadas con su alternativa. El tono y el estilo no entran aquí: eso es trabajo de una [guía de tono de marca](/skills/guia-tono-de-marca-b2b).

Solo entonces revisa frase a frase. Cada afirmación queda como promete sin prueba, contradice, desfasada, fuera de vocabulario o correcta, y cada material, con los pilares que no menciona nunca. La prioridad cruza gravedad con exposición: una promesa sin prueba en el deck de primera reunión va antes que una palabra suelta en un email poco usado. El vocabulario va antes que la revisión porque sin él cada discrepancia de palabras sería una opinión.

## Un ejemplo

```text
Usa la skill de vocabulario común y auditoría de materiales.

Te pego nuestra messaging house aprobada: frase núcleo, tres
pilares y las pruebas que podemos sostener en cada uno.

Materiales: el deck de primera reunión (lo usa todo el equipo
en cada demo), el one-pager, los seis emails tipo de ventas y
los textos de la home y de la página de producto.

Te adjunto también diez transcripciones de llamadas para que
saques cómo llaman los clientes a lo que vendemos.
```

Devuelve la referencia numerada, una tabla de vocabulario con el término canónico de cada concepto, su definición y las variantes que sustituye, la lista de palabras vetadas, la tabla de revisión con material, ubicación, frase actual, tipo de fallo, gravedad y corrección, y el estado de cada material con los pilares que le faltan. En un caso así es habitual que aparezcan cifras repetidas en varias piezas que no están entre las pruebas aprobadas: la skill las marca como pendientes de prueba, no las da por buenas.

Si lo que falta es el mensaje en sí, empieza por la skill de [propuesta de valor](/skills/propuesta-de-valor-b2b). Si necesitas adaptar los pilares a cada segmento y cargo para el outbound, eso lo hace la de [propuesta de valor por segmento y rol](/skills/propuesta-valor-por-segmento). Esta skill entra cuando ese mensaje ya existe y hay que comprobar que tus piezas lo cumplen.

## Cuándo no usarla

No sirve si no hay un mensaje aprobado. Sin referencia no hay contra qué revisar, y la skill se para en lugar de deducirlo de tus materiales.

No reescribe materiales completos. Propone la corrección de las frases marcadas y deja el resto como está; rediseñar el deck es otro trabajo.

Y no sustituye a la investigación. Si no le das voz del cliente, el vocabulario saldrá de tus propios textos y conviene validarlo en llamadas antes de cambiar la web.
