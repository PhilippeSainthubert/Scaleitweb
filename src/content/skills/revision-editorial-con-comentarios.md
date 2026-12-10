---
title: "Cómo revisar un artículo antes de publicar: skill de editor con IA"
description: "Cómo revisar un artículo antes de publicar: una skill que hace de editor y devuelve comentarios numerados y priorizados, sin reescribir tu texto."
nombre: "Revisión editorial con comentarios"
tema: contenido
pubDate: 2026-12-10
necesita:
  - "El borrador completo, con título y encabezados"
  - "Para quién es y qué tiene que conseguir"
  - "La guía de estilo, si la tienes"
  - "Las fuentes de los datos que cita, si las tienes"
  - "Cuánto margen hay hasta publicar"
entrega: "Un veredicto de si el texto está listo, el esquema inverso del borrador y una tabla de comentarios numerados por prioridad, cada uno con su cita, el problema y lo que tiene que conseguir el arreglo, más las afirmaciones pendientes de verificar."
herramientas: ["Borrador de artículo", "Guía de estilo"]
preguntas:
  - p: "¿La skill corrige el texto o solo lo comenta?"
    r: "Solo lo comenta. Cada comentario dice dónde está el problema, por qué importa al lector y qué tiene que conseguir el cambio, pero el arreglo lo escribe el autor. En titulares puede dar una dirección de ejemplo, marcada como tal."
  - p: "¿Qué diferencia hay entre bloqueante, importante y menor?"
    r: "Bloqueante es lo que impide publicar: no hay tesis, el título promete algo que el texto no da, una afirmación central no tiene prueba o un dato no cuadra. Importante cambia mucho cómo se lee o cuánto se cree. Menor mejora el texto, pero funciona sin ello."
  - p: "¿Comprueba que los datos del artículo son ciertos?"
    r: "Comprueba que cuadran entre sí y que cada afirmación importante tiene respaldo. Si no tiene acceso a las fuentes, no las da por buenas ni por falsas: las deja en una tabla de pendientes de verificar con lo que falta."
  - p: "¿Necesito una guía de estilo para usarla?"
    r: "No. Sin guía revisa estructura, pruebas, claridad y titulares, y en estilo solo mira que el texto sea coherente consigo mismo. Con guía, cita la regla concreta en cada comentario de estilo."
---

Para revisar un artículo antes de publicar, lo útil es leerlo como un editor: primero si tiene una tesis clara y cumple lo que promete el título, después si cada afirmación tiene prueba, y solo al final la claridad de las frases. Esta skill hace esa revisión y te devuelve comentarios numerados y priorizados sobre estructura, pruebas, claridad y titulares, sin reescribir tu texto.

Compensa cuando tienes un borrador terminado y nadie con criterio editorial para leerlo, cuando revisas textos de otras personas del equipo y quieres un feedback ordenado, o cuando un artículo ha pasado tantas manos que ya nadie sabe si se sostiene.

## Para qué sirve

La revisión casera falla casi siempre por el mismo sitio: empieza por las frases. Se corrigen comas, se cambia alguna palabra, se señala un párrafo largo, y el problema de verdad sigue ahí, porque el artículo tarda media página en responder a lo que promete el título o porque su argumento principal descansa en un "la mayoría de empresas" que nadie ha comprobado.

El otro fallo es el feedback sin orden. Veinte comentarios con el mismo peso, mezclados los que impiden publicar con los que son cuestión de gusto, hacen que el autor resuelva primero los fáciles y deje los importantes para luego.

Pedirle a un asistente "revisa este artículo" con un prompt suelto suele dar algo peor: te devuelve el texto reescrito. Pierdes la voz del autor, no sabes qué ha cambiado ni por qué, y a veces el asistente ha rellenado un hueco de datos con una cifra que no estaba en ninguna parte. Esta skill tiene prohibido reescribir: señala, explica y deja la decisión a quien escribe.

## Cómo trabaja

El orden va de lo grande a lo pequeño, porque los comentarios de frase no sirven de nada si luego hay que mover secciones enteras.

Primero lee el borrador completo sin anotar y escribe en una frase la tesis y la promesa del título. Si no puede escribir la tesis, ese es el primer comentario y no baja al detalle. Después hace un esquema inverso, una línea por sección con lo que afirma de verdad, que deja a la vista las secciones que no aportan, las que se repiten y si la respuesta llega tarde.

Luego inventaria las afirmaciones que sostienen el argumento y separa datos con fuente, datos sin fuente, generalizaciones y opiniones. Revisa la claridad pensando en el lector concreto que le has dicho, agrupando en un solo comentario los problemas que se repiten. Repasa título, entradilla y encabezados, y si hay guía de estilo la aplica citando la regla.

Al final prioriza cada comentario como bloqueante, importante o menor, los numera y recorta la lista para que no pase de lo que un autor puede resolver en una vuelta. Lo que depende de la intención del autor va aparte, como preguntas.

## Un ejemplo

```text
Usa la skill de revisión editorial con comentarios.

Te pego el borrador de "Cómo elegir un software de gestión de
flotas", unas 1.800 palabras, para el blog. Lo lee el responsable
de operaciones de una empresa de transporte de entre 20 y 100
vehículos, que ya usa hojas de cálculo. Queremos que acabe
pidiendo una demo.

Adjunto la guía de estilo. Las cifras de la sección 3 salen de un
informe sectorial que no tengo a mano. Se publica el jueves.
```

Devuelve un veredicto en tres líneas con los tres comentarios que más cambian el texto, el esquema inverso en tabla, la tabla de comentarios numerados con prioridad, tipo, la cita exacta de dónde está cada problema y lo que tiene que conseguir el arreglo, las afirmaciones de la sección 3 en la lista de pendientes de verificar, las preguntas que solo el autor puede responder y dos o tres cosas que conviene no tocar al corregir.

## Cuándo no usarla

Si el texto todavía no existe, revisarlo no tiene sentido: empieza por el [esquema de artículo con ángulo propio](/skills/esquema-articulo-con-angulo-propio). Si lo que quieres es un texto más corto y no una lista de comentarios, la herramienta es la [edición anti relleno](/skills/edicion-anti-relleno), que sí recorta. Y si el artículo ya está publicado y lo que te preocupa es su rendimiento en búsqueda, mira la [optimización de contenido ya publicado](/skills/optimizar-contenido-existente), que trabaja con Search Console y los resultados que compiten.

Tampoco sustituye la verificación de datos: la skill te dice qué afirmaciones necesitan fuente, pero comprobarlas sigue siendo trabajo de alguien. Y no es una corrección ortotipográfica: no va a marcar cada coma.
