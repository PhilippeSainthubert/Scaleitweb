---
title: "Plantilla de briefing para redactor freelance: skill para IA"
description: "Skill que convierte una idea de contenido en un encargo cerrado para un redactor freelance: tesis, fuentes, plazos y criterios de aceptación."
nombre: "Briefing de encargo para redactor externo"
tema: contenido
pubDate: 2026-12-19
necesita:
  - "Idea o ficha de contenido"
  - "Qué vende la empresa y a quién"
  - "Lector concreto de la pieza"
  - "Plazo de entrega y fecha de publicación"
  - "Guía de tono o textos propios de referencia"
  - "Opcional: brief SEO, material interno y fuentes vetadas"
entrega: "Un briefing de una a tres páginas listo para enviar al redactor, con tesis, estructura, fuentes, ejemplos obligatorios, calendario, criterios de aceptación y motivos de rechazo, más un veredicto previo sobre si la idea da para encargo externo."
herramientas: ["Idea o ficha de contenido", "Guía de tono", "Ejemplos de artículos propios", "Brief SEO"]
preguntas:
  - p: "¿Qué debe incluir un briefing para un redactor freelance?"
    r: "Como mínimo, el lector concreto, la tesis que defiende la pieza, la estructura con lo que debe decir cada parte, las fuentes permitidas y vetadas, la longitud, el calendario con las rondas de revisión y los criterios con los que se aceptará o rechazará el texto."
  - p: "¿En qué se diferencia de un brief SEO?"
    r: "El brief SEO decide qué pieza escribir para una búsqueda y con qué esquema. Este briefing convierte esa pieza, o cualquier idea, en un encargo para una persona de fuera: material, plazos, revisiones y condiciones de aceptación. Si ya tienes brief SEO, la skill lo respeta y lo envuelve."
  - p: "¿Cuántas rondas de revisión conviene pactar con un redactor externo?"
    r: "La skill no impone un número: recoge el que ya tengas pactado o deja el hueco para que lo decidas. Lo que sí fija es qué cuenta como ronda y qué no, porque un cambio de tesis o de lector después del encargo es un encargo nuevo."
---

Una plantilla de briefing para un redactor freelance sirve de poco si solo tiene huecos para el tema y la longitud: lo que evita las tres rondas de correcciones es dejar escritos el lector, la tesis, el material que hay que usar y los criterios con los que vas a aceptar el texto. Esta skill coge una idea de contenido, una ficha editorial o un brief SEO y la convierte en un encargo cerrado que alguien que no conoce tu empresa puede ejecutar sin preguntar. Compensa cuando trabajas con redactores externos y los textos llegan correctos pero genéricos, o cuando cada pieza acaba reescrita por alguien de dentro.

## Para qué sirve

Cuando un texto encargado fuera sale mal, casi nunca es porque el redactor escriba mal. Suele faltar algo en el encargo. No había tesis, así que llega un resumen ordenado de lo que ya dicen los primeros resultados de Google. No se dijo quién es el lector, así que el texto explica lo básico a un director que ya lo sabe. No se pasó material propio, así que los ejemplos son de manual o, peor, inventados. Y como no había criterios de aceptación, la revisión se convierte en una discusión de gustos.

Con un prompt suelto del tipo "hazme un briefing para un redactor sobre X" sale una plantilla rellena con frases que suenan bien: "tono cercano pero profesional", "aportar valor al lector", "unas 1.500 palabras". Nada de eso se puede comprobar al recibir el texto. La skill obliga a escribir criterios que se responden con sí o no, separa lo que se puede corregir de lo que provoca rechazo directo y pone por escrito los plazos de los dos lados, también el tuyo para devolver comentarios.

## Cómo trabaja

Primero comprueba si la idea da para un encargo externo. Si el lector no tiene que hacer nada distinto al terminar, si la empresa no sabe nada sobre el tema que no esté ya publicado o si la pieza depende de opiniones de alguien de dentro que nadie ha recogido, te lo dice al principio y propone qué conseguir antes, por ejemplo una entrevista corta con el experto. Prefiere avisarte ahí a entregarte un briefing impecable de una idea floja.

Después fija lector, tesis y ángulo, porque todo lo demás depende de ellos. Con eso monta la estructura sección a sección, indicando qué debe dejar claro cada parte, con qué material se sostiene y si es obligatoria o el redactor puede moverla. Luego separa el material propio, las fuentes permitidas y las vetadas, y los ejemplos obligatorios con quién los aporta. Si ya tienes un brief hecho con la [skill de brief desde la SERP](/skills/brief-articulo-desde-serp), lo respeta en lugar de rehacerlo.

Al final calcula el calendario hacia atrás desde la fecha de publicación, con una entrega intermedia del esquema si la pieza es larga, y cierra con los criterios de aceptación y los motivos de rechazo. Van al final porque solo se pueden escribir bien cuando ya está decidido todo lo anterior.

## Un ejemplo

```text
Necesito un briefing para un redactor freelance. Idea: artículo sobre por qué
fallan los proyectos de automatización de cuentas a pagar en empresas
medianas. Vendemos software de automatización financiera a empresas
industriales de 50 a 500 empleados. Lector: responsable de administración
que ya ha probado alguna herramienta. Te pego nuestra guía de tono, dos
artículos que nos gustan y las notas de tres llamadas con clientes.
Entrega del borrador el 15 de enero, publicación el 22. Dos rondas de
revisión pactadas.
```

La skill devuelve primero un veredicto corto para ti, por ejemplo que la idea se sostiene si el redactor puede usar las notas de llamadas y que falta saber si los clientes pueden nombrarse. Después, el briefing listo para enviar: resumen del encargo, lector y tesis, una tabla con la estructura, el material y las fuentes, reglas de tono con frase buena y frase mala, el calendario con fechas y responsables, la lista de criterios de aceptación y los errores que suponen rechazo. Lo que haya deducido sin que lo dijeras va marcado como supuesto en un apartado de pendientes.

## Cuándo no usarla

Si todavía no sabes qué artículo escribir para una búsqueda, empieza por el brief SEO y vuelve aquí después. Si tu marca no tiene tono definido y tampoco textos que te representen, la skill solo podrá proponer uno provisional; para fijarlo de verdad está la [guía de tono de marca B2B](/skills/guia-tono-de-marca-b2b). Tampoco sirve para revisar un texto que ya te han entregado: para eso tienes la [revisión editorial con comentarios](/skills/revision-editorial-con-comentarios), que puede usar los criterios de aceptación de este briefing como vara de medir.

Y si la pieza depende por completo de la voz de una persona concreta, como los posts de LinkedIn de un directivo, el encargo es otro y necesita una entrevista y un trabajo de voz que esta skill no hace. Un buen briefing reduce correcciones, pero no convierte una idea sin contenido propio en una pieza que merezca la pena leer.
