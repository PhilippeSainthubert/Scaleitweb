---
title: "Skill para medir el impacto de los cambios SEO con Search Console"
description: "Skill que mide el efecto de cada cambio SEO con su fecha y Search Console, contra un grupo de control, y separa lo que funcionó de lo que no."
nombre: "Registro y lectura de cambios SEO"
tema: seo
pubDate: 2026-12-19
necesita:
  - "Registro de cambios con fecha de publicación y URLs afectadas"
  - "Export diario de Search Console por página, desde ocho semanas antes"
  - "Dominio, país, idioma y páginas comerciales"
  - "Opcional: interanual, export por consulta y GA4 por página de destino"
entrega: "Una tabla con el efecto de cada cambio frente a un grupo de control, su veredicto y su confianza, los patrones por tipo de cambio y una plantilla para registrar los próximos."
herramientas: ["Google Search Console", "GA4", "Registro de cambios", "Hoja de cálculo"]
preguntas:
  - p: "¿Por qué hace falta un grupo de control?"
    r: "Porque el tráfico de las páginas que no tocaste también se mueve. Si las páginas cambiadas suben lo mismo que las demás, el cambio no explica la subida, y sin control no hay forma de saberlo."
  - p: "¿Cuánto tiempo hay que esperar para medir un cambio SEO?"
    r: "La skill deja un margen de una a dos semanas tras publicar y luego compara 28 días contra los 28 previos. Si aún no ha pasado ese tiempo, marca el cambio como pendiente y te da la fecha en la que se podrá leer."
  - p: "¿Puedo medir cambios en una sola página?"
    r: "Se puede, pero rara vez da una conclusión firme: una página con pocos clics oscila demasiado. La skill mide por grupos de URLs y, si el volumen no llega, lo dice en lugar de dar un veredicto."
---

Esta skill mide el impacto de los cambios SEO que ya hiciste: cruza tu registro de cambios con fecha con los datos diarios de Search Console y calcula el efecto de cada cambio frente a páginas que no tocaste. El resultado separa lo que funcionó, lo que no y lo que, con esos datos, no se puede saber.

Compensa cuando llevas meses haciendo cambios de titles, contenido, enlazado o técnica y nadie puede decir cuáles han servido. También cuando toca justificar ante dirección o un cliente si una tanda de optimizaciones valió la pena, y no quieres hacerlo con una captura de "antes y después" que no aguanta una pregunta.

## Para qué sirve

La forma habitual de medir un cambio SEO es abrir Search Console, poner el filtro de la página, comparar el mes antes con el mes después y celebrar si sube. Ese método falla casi siempre por los mismos sitios.

No hay comparación con nada: si todo el sitio sube por estacionalidad, el cambio se lleva el mérito. Se mide la métrica equivocada: un cambio de title se juzga por clics totales cuando lo que debería mover es el CTR a posición parecida. Se mezclan cambios: el contenido se reescribió una semana y el enlazado la siguiente, y los dos reclaman el mismo resultado. Y se mide demasiado pronto, antes de que el buscador haya recogido el cambio.

Con un prompt suelto pasa algo parecido: el asistente recibe dos CSV, calcula porcentajes y atribuye cada subida al cambio más cercano en el calendario. Sale una tabla muy limpia en la que todo ha funcionado, que es justo lo que hace sospechar.

## Cómo trabaja

Primero ordena el registro: cada cambio con su fecha de publicación real, sus URLs, su tipo y qué métrica debería mover. Si no hay fecha, no se mide.

Después agrupa las URLs que recibieron el mismo cambio el mismo día y busca para cada grupo un control: páginas parecidas que no se tocaron. Medir por grupo y no por URL es lo que permite tener volumen suficiente para leer algo.

Luego fija las ventanas: 28 días antes, un margen de espera tras publicar y 28 días después, con los mismos días de la semana. Calcula la variación del grupo y la del control, y el efecto es la diferencia entre ambas. Lo compara con la oscilación normal del grupo en las semanas previas: si el efecto cabe dentro de una semana normal, no es efecto.

Antes de dar el veredicto revisa estacionalidad, consultas de marca, cambios que se pisan y cualquier hecho que le hayas contado. Cada cambio sale como funcionó, no funcionó, empeoró, no concluyente, contaminado o pendiente de leer, con su confianza.

El orden importa: sin registro limpio no hay grupos, sin grupos no hay control, y sin control cualquier cifra es una coincidencia de calendario. Al final deja una plantilla de registro para que la próxima tanda se pueda medir desde el primer día.

Si el cambio que quieres medir es una reescritura de titles y metas, conviene hacerla con [la skill de reescritura de titles y meta descripciones](/skills/optimizar-titles-metas) y anotarla con la plantilla que deja esta.

## Un ejemplo

```text
Usa la skill de registro y lectura de cambios SEO.

Adjunto la hoja con los cambios de este semestre: reescritura de
titles en 40 fichas de producto (3 de junio), ampliación de 12
artículos del blog (julio, cada uno con su fecha), enlazado interno
desde el blog a las páginas de servicio (2 de septiembre) y cambio
de plantilla de las páginas de sector (14 de octubre).

Adjunto el export diario de Search Console por página desde marzo y
el mismo tramo del año pasado. El dominio es ejemplo.com, España y
español. Las páginas comerciales son /servicios/ y /contacto.
```

Lo que devuelve es un resumen de cinco líneas, la tabla de cambios con la variación del grupo, la del control, el efecto atribuible y el rango de ruido, el detalle de los cambios con veredicto claro, los patrones por tipo de cambio con el número de casos que los sostienen, qué repetir, revertir o volver a medir, la plantilla de registro y la lista de supuestos. En un caso así, es normal que el cambio de plantilla de octubre salga como pendiente de leer y que algún artículo ampliado quede como no concluyente por volumen.

## Cuándo no usarla

Si el tráfico ha caído y no sabes por qué, esto no es lo tuyo: no hay cambio que medir sino una causa que encontrar, y para eso está el [diagnóstico de caída de tráfico orgánico](/skills/caida-trafico-organico). Si el sitio tiene muy poco tráfico orgánico, casi todo saldrá como no concluyente y la skill te lo dirá; en ese caso el valor está en la plantilla de registro, no en la lectura. Si el cambio fue una migración completa, mídela con una [revisión post migración](/skills/revision-post-migracion), porque afecta a todas las URLs a la vez y no deja control interno. Y no esperes que convierta un efecto medido en una previsión: que un cambio funcionara en un grupo no garantiza que funcione en otro.
