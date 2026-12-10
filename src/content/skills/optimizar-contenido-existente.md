---
title: "Cómo optimizar un artículo ya publicado para SEO: skill"
description: "Skill que audita un artículo publicado frente a su keyword, sus consultas de Search Console y la SERP, y dice qué añadir, mover y recortar."
nombre: "Optimización de contenido ya publicado"
tema: seo
pubDate: 2026-12-10
necesita:
  - "El texto de la página con sus encabezados, o la URL"
  - "La keyword objetivo de esa página"
  - "Qué vende la empresa y a quién"
  - "País e idioma del público"
  - "Export de Search Console de esa URL, si lo tienes"
entrega: "Un veredicto sobre si la página merece optimizarse, la tabla de consultas con su cobertura, la estructura nueva de encabezados y la lista priorizada de secciones a añadir, partes a recortar y datos a revisar."
herramientas: ["Contenido de la página", "Google Search Console", "SERP de la keyword"]
preguntas:
  - p: "¿Es mejor actualizar un artículo antiguo o escribir uno nuevo?"
    r: "Si la página ya recibe impresiones por la keyword o por consultas cercanas, casi siempre compensa actualizarla en la misma URL. Si los cambios necesarios pasan de la mitad del texto, la skill lo dice y propone reescribirla sin cambiar la URL."
  - p: "¿Funciona sin datos de Search Console?"
    r: "Sí, pero a medias. Sin el export solo puede comparar la página con la keyword y la primera página de resultados, y deja sin hacer el análisis de las consultas que ya recibe, que suele ser la parte que más cambios útiles da."
  - p: "¿La skill reescribe el artículo?"
    r: "No, salvo que se lo pidas. Entrega el plan de cambios con el motivo de cada uno, para que decidas qué aplicar y quién lo redacta."
---

Para optimizar un artículo ya publicado para SEO hay que compararlo con tres cosas: la keyword que debería ganar, las consultas por las que Google ya lo enseña y lo que tiene hoy la primera página de resultados. Esta skill hace esa comparación sobre una sola página y devuelve los cambios concretos: qué secciones añadir y qué deben responder, qué subir, qué recortar y qué dejar como está.

Compensa cuando tienes contenido con impresiones pero estancado, artículos de hace uno o dos años que han ido perdiendo clics, o una página importante que nunca terminó de entrar en los primeros puestos.

## Para qué sirve

Actualizar contenido suele hacerse de dos maneras, y las dos fallan. La primera es cambiar la fecha, añadir un párrafo y dar la página por refrescada. La segunda es leer el primer resultado de Google y copiar sus encabezados, con lo que acabas con una versión peor de lo que ya existe.

Con un prompt suelto el resultado tiende a ser otro: el asistente alarga el texto, mete variantes de la keyword en encabezados nuevos y propone una lista de mejoras genéricas que valdrían para cualquier artículo. No mira qué consultas recibe ya la página, no detecta si el problema real es que otra URL tuya compite por lo mismo y no propone quitar nada, cuando a menudo lo que sobra pesa tanto como lo que falta.

La skill parte de los datos de la página. Si Google ya la enseña por "cuánto cuesta X" y el texto no lo responde, eso es una sección nueva con motivo. Si lo responde en el penúltimo párrafo, el cambio es subirlo, no escribir más.

## Cómo trabaja

Primero decide si el texto es la palanca. Si la página no aparece por nada, puede ser un problema de indexación. Si otra URL del sitio responde la misma intención, hay que resolver la [canibalización con Search Console](/skills/canibalizacion-search-console) antes de tocar nada. Y si las posiciones son buenas y solo falla el CTR, el trabajo está en el [title y la meta descripción](/skills/optimizar-titles-metas), no en el cuerpo.

Después compara la intención con la primera página de resultados: qué tipo de página gana y qué subtemas tratan la mayoría. Si gana un formato que no es el tuyo, lo dice antes de proponer ajustes que no lo van a compensar.

Luego lee las consultas que ya recibe la página, las agrupa por intención y comprueba si el texto responde cada grupo, dónde y cómo de rápido. De ahí salen las secciones nuevas, las respuestas que hay que subir y las consultas que piden otra página.

Al final audita la estructura bloque a bloque, propone qué recortar o fusionar y ordena todos los cambios por impacto. El orden importa: sin saber primero si la página es la correcta y qué intención tiene, cualquier lista de mejoras es ruido.

## Un ejemplo

```text
Usa la skill de optimización de contenido ya publicado.

Te pego el texto de nuestro artículo "Guía de control de
inventario para almacenes" con sus H2 y H3. La keyword objetivo
es "control de inventario almacén". Vendemos software de gestión
de almacén a empresas industriales en España. Adjunto el export
de Search Console de esa URL de los últimos 6 meses y del mismo
periodo del año pasado. El artículo se publicó hace dos años y
no se ha tocado desde entonces.
```

Lo que devuelve es un veredicto corto sobre si la página merece el trabajo, una tabla con los grupos de consultas y si el texto los responde bien, mal situados o no los responde, el esquema de encabezados nuevo marcando qué se mantiene, qué se mueve y qué es nuevo, las secciones a añadir con lo que deben responder en sus dos primeras frases, los bloques a recortar con el motivo y la lista de cambios ordenada por impacto y esfuerzo. Aparte, las consultas que no encajan en esa página y los datos que hay que revisar porque pueden haber caducado.

## Cuándo no usarla

Si quieres revisar muchas páginas a la vez para ver cuáles tienen más margen, empieza por las [oportunidades en posiciones 4 a 20](/skills/oportunidades-posicion-4-20) y usa esta skill después, con las páginas que salgan arriba. Si la página es nueva o todavía no tiene datos, la skill tiene poco que leer y solo podrá compararla con los resultados de búsqueda. Y si el tráfico de todo el sitio ha caído de golpe, el problema rara vez está en el texto de una página: conviene diagnosticar la caída antes de reescribir nada.
