---
title: "Cómo saber si tu página responde a la intención de búsqueda: skill"
description: "Skill que detecta qué consultas de Search Console piden otro tipo de página que tu URL y decide si separarlas, reenfocarla o crear una página nueva."
nombre: "Detección de intención mal servida por URL"
tema: seo
pubDate: 2026-12-18
necesita:
  - "La URL a analizar"
  - "Export de Search Console con las consultas de esa página, de tres a seis meses"
  - "El texto de la página, o acceso a la URL"
  - "Qué vende la empresa y a quién"
  - "Lista de URLs del sitio, si la tienes"
entrega: "Las consultas de la URL agrupadas por intención y, para cada grupo que pide otra intención u otro formato, una decisión de estructura: separar, enviar a otra página, crear una nueva, reenfocar o ignorar."
herramientas: ["Google Search Console", "Contenido de la URL", "Hoja de cálculo"]
preguntas:
  - p: "¿Cómo sé si mi página responde a la intención de búsqueda?"
    r: "Agrupando las consultas que le trae Search Console por lo que quiere quien las escribe y comprobando, grupo a grupo, si hay un bloque de la página que lo responde. Las señales de alerta son grupos con buena posición y CTR más bajo que el resto de la misma página, o muchas impresiones atascadas en segunda y tercera página."
  - p: "¿En qué se diferencia de un análisis de canibalización?"
    r: "La canibalización mira varias URLs del sitio que compiten por la misma consulta. Esta skill mira una sola URL y las intenciones que atrae sin resolver. Si al analizarla descubre que otra página ya cubre un grupo, recomienda enlazar hacia ella en lugar de crear otra."
  - p: "¿Siempre hay que añadir secciones para cubrir las consultas que faltan?"
    r: "No. Añadir un H2 por cada consulta no resuelta acaba en una página que no responde bien a nada. Esta skill no amplía contenido: los grupos que encajan con la promesa de la página los deja listados como fuera de alcance, y para los que no encajan propone separar, enlazar a otra URL, reenfocar o ignorar."
---

Esta skill te dice si tu página responde a la intención de búsqueda de quien llega a ella o si está atrayendo búsquedas que piden otra página: agrupa por intención las consultas que Search Console atribuye a una URL, las contrasta con lo que el contenido dice de verdad y aparta las que necesitan otro tipo de página. Para cada una de esas decide si separar el tema en otra URL, enlazar a una página que ya existe, reenfocar la página o dejarlo estar.

Es una decisión de estructura, no de redacción. Compensa con artículos que han ido creciendo a base de añadidos hasta mezclar varias intenciones, con guías que reciben búsquedas de precio o de comparativa, y con páginas de servicio que de repente reciben consultas informativas que nadie esperaba.

## Para qué sirve

Una página atrae más búsquedas de las que se escribieron pensando en ella. Algunas las resuelve, otras las roza con una frase y otras llegan porque el buscador la está probando para algo que no responde. Desde fuera todo eso se ve igual: impresiones que suben y un CTR que no acompaña.

Hecho a mano, el análisis suele fallar de dos formas. La primera es agrupar por palabras en lugar de por intención: "precio de X" y "cuánto cuesta X" acaban separadas, y "X gratis" junto a la consulta comercial. La segunda es la respuesta automática de añadir una sección por cada consulta que falta, hasta que la página intenta ser guía, comparativa y precios a la vez y deja de ser la mejor respuesta para cualquiera de las tres.

Con un prompt suelto, el asistente lee el CSV, ve consultas que no aparecen en el texto y propone diez H2 nuevos sin haber comprobado si ya hay otra página del sitio que los cubre. Eso es fabricar canibalización. El problema de fondo lo tienes explicado en [canibalización de keywords: cómo detectarla y arreglarla](/blog/canibalizacion-de-keywords).

## Cómo trabaja

Primero lee la página y escribe qué promete según su cuerpo, no según el title. Lo hace antes de mirar los datos para no leer el contenido buscando lo que quiere encontrar.

Después limpia el export, aparta las consultas de marca y agrupa el resto por intención, con impresiones, clics, CTR y posición de cada grupo. Avisa si las consultas exportadas explican una parte pequeña del tráfico total, porque Search Console no las muestra todas.

Luego contrasta cada grupo con la página y le asigna un estado: resuelto, parcial, no resuelto o formato equivocado, siempre citando el bloque que lo demuestra. Las señales de los datos se leen dentro de la propia URL: un grupo con CTR muy por debajo del de sus vecinos a posición parecida dice más que cualquier CTR de referencia.

Después separa los grupos que comparten intención y formato con la página, que son trabajo de contenido y quedan solo listados, de los que piden otra página. Sobre estos decide, de lo más barato a lo más caro: ignorar, enlazar a otra página, separar, crear página nueva y, solo si compensa, reenfocar. El reenfoque va al final porque es lo único que puede costarte los clics que ya tienes, y la skill nunca propone más de uno por URL.

## Un ejemplo

```text
Usa la skill de detección de intención mal servida.

URL: ejemplo.com/blog/que-es-un-erp-para-distribucion
Adjunto el export de Search Console de los últimos 6 meses
filtrado por esa página, y pego el texto del artículo debajo.
Vendemos un ERP para distribuidores de material eléctrico,
a empresas de 20 a 200 empleados. También adjunto la lista
de URLs del blog y de las páginas de producto.
```

Lo que devuelve es un veredicto de tres líneas, la promesa real de la página, una tabla con cada grupo de consultas, su estado y la evidencia en el texto, y una ficha por decisión de estructura. En un caso así podría salir, por ejemplo, que el artículo resuelve bien la definición, que un grupo de consultas sobre precio llega a una página que no tiene ni una cifra y conviene enviarlo a la página de precios, y que otro grupo de comparativas merece su propia URL. Cierra con los grupos que ignora, los que quedan fuera de alcance por ser trabajo de contenido, y qué medir en cada caso.

## Cuándo no usarla

Si la página tiene pocas impresiones, no hay grupos con los que decidir. Si las consultas que le faltan comparten la intención de la página y solo pide más profundidad, lo que necesitas es [optimizar el contenido existente](/skills/optimizar-contenido-existente). Si sospechas que dos o más URLs se pisan la misma consulta, usa la skill de [canibalización con Search Console](/skills/canibalizacion-search-console).
