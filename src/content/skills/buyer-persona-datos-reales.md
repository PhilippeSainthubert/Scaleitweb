---
title: "Cómo crear un buyer persona B2B con datos reales: skill para IA"
description: "Skill que documenta tus buyer personas B2B con citas de llamadas transcritas y notas de ventas, y marca cada campo como patrón, indicio o hipótesis."
nombre: "Buyer persona a partir de datos reales"
tema: estrategia
pubDate: 2026-12-13
necesita:
  - "Las fichas de persona actuales o, al menos, la lista de roles"
  - "Transcripciones de llamadas o, si no hay, notas de ventas"
  - "Export del CRM que liga cada conversación con su operación y resultado"
  - "Qué vende la empresa, a qué precio y a quién"
  - "Opcional: LinkedIn Sales Navigator para comprobar cargos dudosos"
entrega: "Una ficha por persona en la que cada campo lleva cita, operaciones de origen y nivel de evidencia, el contraste con las fichas actuales, un banco de citas y el plan de preguntas para cubrir los huecos en las próximas llamadas."
herramientas: ["Export de CRM", "Transcripciones de llamadas", "Notas de ventas", "LinkedIn Sales Navigator"]
preguntas:
  - p: "¿Cuántas llamadas hacen falta para crear un buyer persona con datos?"
    r: "La skill pide al menos ocho conversaciones. Con menos sigue trabajando, pero marca todo el resultado como hipótesis y devuelve las preguntas que hay que hacer en las próximas llamadas para confirmarlo."
  - p: "¿Qué diferencia hay entre esta skill y la de definir el ICP?"
    r: "La de definir el ICP saca los criterios de empresa que separan a los buenos clientes y añade dos o tres fichas de persona como parte de ese trabajo. Esta skill no define el ICP ni elige los roles: coge esas fichas, o las que ya tenga el equipo, y comprueba cada campo contra las llamadas, con cita y nivel de evidencia."
  - p: "¿Sirven las notas de ventas si no grabamos las llamadas?"
    r: "Sí, pero son la interpretación del comercial, no la voz del cliente. La skill las usa y marca cada frase sacada de ellas como paráfrasis, con un nivel de evidencia más bajo que una cita literal."
---

Para crear un buyer persona B2B que sirva, cada campo de la ficha tiene que salir de lo que dicen tus clientes en las llamadas, no de una plantilla con edad y aficiones. Esta skill hace esa parte: coge los roles o las fichas que ya tienes, recorre las transcripciones y las notas de ventas, y devuelve cada ficha con la cita, las operaciones de las que sale y si es patrón, indicio o hipótesis.

Compensa cuando el equipo trabaja con unas personas escritas hace tiempo y nadie sabe qué parte está demostrada, cuando marketing y ventas discuten sobre lo que le importa a un rol, o cuando tienes decenas de llamadas grabadas y nadie ha sacado de ellas la voz del cliente ordenada por persona.

## Para qué sirve

La mayoría de fichas de buyer persona B2B se escriben en una reunión. Salen "María, directora de marketing, 42 años, le gusta el running", con unos dolores que podría firmar cualquier empresa del sector. Suenan bien y no cambian ni el primer mensaje ni la demo.

Hecho a mano con llamadas, también falla en sitios previsibles: se toma por patrón una frase dicha una vez, se cuenta como voz del cliente lo que el comercial resumió después, se da por bueno un "sí, claro" a una pregunta cerrada y nadie deja constancia de qué se descartó.

Con un prompt suelto es peor: el asistente rellena cada campo con lo típico del sector y lo presenta con la misma seguridad que si viniera de tus datos.

## Cómo trabaja

La skill no decide qué roles hay. Eso viene de antes: de tus fichas actuales, de la [definición del ICP y buyer persona](/skills/definir-icp-b2b) o del [mapa del comité de compra](/skills/mapa-comite-de-compra), que es el que cuenta qué roles aparecen en las operaciones ganadas y perdidas y qué función tiene cada uno. Esta skill empieza donde termina ese mapa: comprueba con citas lo que se ha escrito de cada rol.

Primero liga cada conversación con su operación, su resultado y el rol del interlocutor, usando el export del CRM. Si un interlocutor no encaja en ningún rol, no inventa una persona nueva: lo anota como hallazgo.

Después recorre las conversaciones y etiqueta las frases del cliente por categoría: problema, desencadenante, criterios, objeciones, prueba que pide, alternativas y vocabulario. Antes de contar nada, filtra lo que no es evidencia: frases del comercial, cortesías, hipotéticos y quejas sobre algo que el producto no resuelve, y deja la lista de descartes a la vista.

Con eso pone a cada campo una etiqueta: patrón si aparece en tres o más operaciones, indicio si aparece en dos, hipótesis si solo hay una. Cuenta operaciones, no menciones. Luego contrasta tus fichas actuales campo por campo y separa lo que ya se puede usar en materiales de lo que hay que probar en las próximas llamadas.

El orden importa: si se filtra después de contar, las cortesías y las frases del comercial inflan los patrones.

## Un ejemplo

```text
Usa la skill de buyer persona a partir de datos reales.

Te paso las tres fichas de persona que usa hoy marketing, las
transcripciones de 11 llamadas de descubrimiento, las notas de
ventas de otras 15 operaciones y el export del CRM con el cargo
del interlocutor y el resultado de cada operación. Vendemos
software de planificación de turnos para cadenas de clínicas,
unos 6.000 euros al año.
```

Devuelve un veredicto corto con las conversaciones usadas y descartadas, la tabla del corpus, una ficha por persona con cada campo etiquetado y referenciado, el contraste con las tres fichas actuales (qué se confirma, qué contradicen los datos, qué no tiene evidencia y qué aparece de nuevo), el banco de citas y el plan de preguntas para las próximas llamadas.

Si lo que tienes son entrevistas de investigación y no llamadas de venta, el [análisis de entrevistas de clientes](/skills/analisis-entrevistas-clientes) agrupa los hallazgos por tema en lugar de por persona.

## Cuándo no usarla

Si todavía no sabes qué roles intervienen en tus ventas, esta skill no te lo va a decir: empieza por el mapa del comité de compra o por el ICP. Si no tienes conversaciones registradas, solo te devolverá el plan de qué preguntar y en cuántas llamadas. Si has cambiado hace poco de mercado o de producto, tus llamadas describen a un comprador que ya no es el tuyo y el resultado hay que tratarlo como punto de partida. Y si las personas ya están claras y lo que falta es el mensaje o la secuencia, esta skill no los escribe.
