---
title: "Pregunta cómo nos conociste en formularios: skill para medirla"
description: "Skill que diseña la pregunta de cómo nos conociste, su lista de respuestas y el método para cruzarla con GA4 y el CRM y ver los canales sin clic."
nombre: "Atribución autoreportada en formularios"
tema: analitica
pubDate: 2026-12-09
necesita:
  - "Qué formularios entran y cuántos envíos reciben al mes"
  - "Lista de canales activos, incluidos los que no dejan clic"
  - "Qué decisión va a cambiar con las respuestas"
  - "Campos ocultos del formulario y propiedades de origen del CRM"
  - "Export de GA4 con el canal de las sesiones que convierten"
entrega: "La pregunta con su texto exacto, la lista de respuestas lista para pegar, los campos donde se guarda cada dato y la tabla que cruza esas respuestas con el canal de GA4 y con el resultado en el CRM, con sus reglas de lectura."
herramientas: ["Formularios", "CRM", "GA4"]
preguntas:
  - p: "¿Qué opciones conviene poner en la pregunta de cómo nos conociste?"
    r: "Entre 6 y 9 opciones excluyentes, escritas como habla quien responde y no como habla marketing, más Otro con texto libre al final. La prioridad son los canales que la analítica no ve: eventos, podcasts, comunidades, newsletters ajenas y recomendaciones de personas."
  - p: "¿La pregunta debe ser obligatoria?"
    r: "No. Un campo obligatorio no da más información, da la primera opción de la lista elegida para poder enviar el formulario. La skill la coloca como campo opcional al final o en la pantalla de gracias, según el formulario."
  - p: "¿Esto sustituye a la atribución de GA4?"
    r: "No, y el método se basa justo en lo contrario: comparar las dos medidas. Lo interesante aparece en las diferencias, sobre todo cuando GA4 dice tráfico directo y la persona nombra un canal concreto."
  - p: "¿Cuántas respuestas hacen falta para sacar conclusiones?"
    r: "Depende del corte. La skill trabaja con criterios explícitos: por debajo de 30 registros en una celda de la tabla no saca conclusiones de reparto, y por debajo de 10 da el número absoluto en vez del porcentaje."
---

Esta skill diseña la pregunta de "cómo nos conociste" para tus formularios y el método para que las respuestas sirvan de algo: el texto exacto de la pregunta, la lista de opciones, dónde se guarda cada dato y cómo se cruza con lo que registran GA4 y el CRM. La pregunta en sí se escribe en cinco minutos, pero una lista mal hecha produce un dato que nadie se cree y que acaba sin usarse.

Compensa cuando sospechas que parte de tus leads llega por canales que no dejan clic, cuando el informe enseña demasiado tráfico directo, o cuando hay una discusión abierta sobre qué canal se lleva el mérito.

## Para qué sirve

En B2B hay canales que mueven la decisión y no aparecen en ninguna herramienta: la charla de un evento, un podcast del sector, el grupo privado donde alguien te menciona, el compañero que te recomienda. Todo eso llega al formulario como tráfico directo o como una búsqueda de marca, y el informe se lo acaba apuntando el buscador.

Preguntar directamente es la forma más barata de ver ese hueco. Lo que suele salir mal es la ejecución. La lista mezcla opciones que se solapan, como "Google", "Buscando en internet" y "Un anuncio", y el mismo caso se reparte en tres sitios. Está escrita en lenguaje de marketing, así que la gente elige la que menos le chirría. Se pone obligatoria y la primera opción se dispara. La respuesta sobrescribe el campo de origen del CRM y se pierde justo el dato con el que había que compararla. O se recoge durante un año, nadie la cruza con nada y acaba siendo una columna más que nadie mira.

## Cómo trabaja

El orden importa. Primero decide qué pregunta vas a hacer de verdad, porque "cómo nos conociste", "qué te ha hecho escribirnos hoy" y "dónde nos viste por última vez" miden tres cosas distintas, y solo la última se puede contrastar con GA4 de forma limpia. Luego elige dónde se muestra, con el coste de cada sitio a la vista: dentro del formulario responde más gente, en la pantalla de gracias no tocas la conversión pero hace falta arrastrar un identificador para ligar la respuesta al registro.

Después viene la lista, construida con una regla por encima de todas: cada opción tiene que cambiar una decisión y no solaparse con ninguna otra. A continuación, los campos, para que la respuesta conviva con el origen que ya calcula el CRM en vez de pisarlo, y el diccionario que codifica el texto libre.

El último bloque es el cruce: una tabla de respuesta por canal de GA4, con reglas de lectura para cada combinación, el cálculo del sesgo de quien no responde y la misma tabla filtrada por quién llegó a oportunidad. El contexto de por qué hace falta esto está en [por qué el último clic te miente](/blog/atribucion-ultimo-clic-miente), y si el problema es que las etiquetas están sucias conviene arreglar eso antes con [la skill de limpieza de UTMs](/skills/limpieza-utms-sucias).

## Un ejemplo

```text
Usa la skill encuesta-atribucion-autoreportada. Tenemos un formulario de
demo con unos 120 envíos al mes y uno de contacto con unos 40. En GA4
más de un tercio entra como directo. Hacemos dos eventos al año, un
podcast con invitados y bastante LinkedIn orgánico. El CRM guarda el
origen original y las UTM de la sesión. Quiero saber si merece la pena
seguir con los eventos. Dime qué pregunto, con qué opciones y cómo lo
cruzo después.
```

Lo que devuelve: la pregunta con su texto exacto y su ubicación, la lista de opciones lista para pegar con el código interno de cada una, la tabla de campos y dónde aterriza cada uno en el CRM, el diccionario para codificar el "Otro", la plantilla del cruce con sus reglas de lectura y el plan de revisión trimestral. Lo que no se pueda comprobar con los datos sale marcado como supuesto.

## Cuándo no usarla

Con pocos envíos al mes no vas a sacar un reparto, solo comentarios sueltos. Siguen siendo útiles, pero la skill te dirá que los leas como lo que son y no como porcentajes.

Tampoco es la herramienta para decidir el reparto del presupuesto entre canales: lo que se recuerda mal sale siempre infrarrepresentado, y para eso está [la skill de atribución multicanal pragmática](/skills/atribucion-multicanal-pragmatica). Y si lo que quieres es reducir el abandono del formulario, esta pregunta añade un campo más, así que esa conversación va antes y por otro lado.
