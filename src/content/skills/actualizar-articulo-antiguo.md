---
title: "Cómo actualizar un artículo antiguo del blog: skill con plan"
description: "Skill que compara un artículo publicado con datos nuevos y su tráfico y devuelve qué mantener, reescribir y eliminar en cada sección."
nombre: "Actualización de un artículo antiguo"
tema: contenido
pubDate: 2026-12-12
necesita:
  - "El texto del artículo con sus encabezados, o la URL"
  - "La información y los datos nuevos"
  - "Qué vende la empresa y qué papel tiene el artículo"
  - "Métricas de tráfico de la página, si las tienes"
entrega: "Un veredicto sobre si actualizar, fusionar o retirar el artículo y un plan por secciones con qué se mantiene, qué se reescribe y qué se elimina, priorizado y con lo pendiente de confirmar."
herramientas: ["Artículo publicado", "Datos nuevos", "Google Search Console", "Analítica web"]
preguntas:
  - p: "¿Conviene cambiar la URL al actualizar un artículo antiguo?"
    r: "No, si el tema sigue siendo el mismo. La skill mantiene la URL para no perder lo que la página ya tenía ganado y solo propone fusionar y redirigir cuando otra página del sitio responde lo mismo."
  - p: "¿Basta con cambiar la fecha de publicación?"
    r: "No. La skill solo propone cambiar la fecha visible cuando hay cambios reales en datos, secciones o recomendaciones, y sugiere una nota honesta con lo que ha cambiado."
  - p: "¿Qué pasa si no tengo datos nuevos?"
    r: "La skill no los inventa. Detecta lo que probablemente ha caducado, como cifras, precios o pasos de herramientas, y te devuelve la lista de lo que tienes que confirmar antes de tocar el texto."
---

Para actualizar un artículo antiguo del blog hay que contrastar cada afirmación con lo que sabes hoy y decidir, sección por sección, qué se mantiene, qué se reescribe y qué sobra. Esta skill hace ese contraste con el texto publicado, la información nueva que le das y las métricas de tráfico de la página, y devuelve un plan ordenado por prioridad en lugar de un artículo reescrito sin criterio.

Compensa cuando tienes artículos de hace uno o más años que siguen recibiendo visitas pero dicen cosas que ya no son ciertas: precios que han cambiado, herramientas con otros pasos, cifras de un estudio viejo o recomendaciones que tu propio equipo ya no haría.

## Para qué sirve

Un artículo desactualizado es un problema doble. El lector encuentra datos que no cuadran y desconfía del resto, y el equipo comercial acaba con clientes que llegan con ideas que la empresa ya no defiende.

Hecho a mano, lo habitual es una de dos cosas: cambiar la fecha y un par de cifras, o reescribirlo entero sin mirar qué partes traían el tráfico. La primera deja errores dentro. La segunda puede tirar justo la sección que posicionaba.

Con un prompt suelto pasa algo parecido: el asistente reescribe todo con un tono más pulido, añade secciones para alargar, sustituye cifras antiguas por otras que suenan plausibles pero no tienen fuente y casi nunca propone eliminar nada. La skill está pensada para evitar justo eso: no inventa datos de reemplazo, marca lo que no puede comprobar y justifica cada eliminación igual que cada añadido.

## Cómo trabaja

Primero decide si el artículo merece el trabajo. Con las métricas lo clasifica: tráfico estable, caída sostenida, sin tráfico nunca o duplicado de otra página más reciente. Según el caso propone una actualización conservadora, una a fondo, fusionarlo con otro o retirarlo. Si otra página tuya compite por lo mismo, conviene revisar antes la [canibalización con Search Console](/skills/canibalizacion-search-console).

Después saca un inventario de todo lo que caduca: cifras, precios, nombres de menús, referencias a "este año", normativa y enlaces. Cada elemento queda como vigente, desactualizado, sin comprobar o eliminable, contrastado con la información nueva.

Con eso da un veredicto por sección (mantener, actualizar, reescribir, fusionar, eliminar o añadir) protegiendo las partes que concentran el tráfico. Luego revisa título, introducción y llamada a la acción, que suelen ser lo que más envejece, y cierra con enlaces, fecha de actualización y prioridades.

El orden importa: si no sabes primero qué papel tiene el artículo y qué partes funcionan, cualquier lista de cambios puede romper más de lo que arregla.

## Un ejemplo

```text
Usa la skill de actualización de un artículo antiguo.

Te pego nuestro artículo "Cómo elegir un software de control
horario", publicado hace tres años, con sus H2 y H3. Vendemos
software de RR. HH. a pymes en España. Desde entonces hemos
cambiado de planes de precio, hemos añadido una app móvil y el
equipo ya no recomienda el método de fichaje que explica la
tercera sección. Adjunto el export de Search Console de la URL
de los últimos 12 meses y de los 12 anteriores.
```

Lo que devuelve es un veredicto corto sobre el tipo de actualización y su esfuerzo, una tabla con cada sección, su acción, qué cambia exactamente, el motivo y la prioridad, otra tabla con las afirmaciones que caducan y su estado, la estructura de encabezados resultante marcando qué es igual, nuevo o movido, los cambios en título, introducción y llamada a la acción, los enlaces a revisar con una nota de actualización propuesta y la lista de lo que tienes que confirmar.

## Cuándo no usarla

Si el artículo está vigente pero no termina de posicionar, el problema no es que haya caducado: usa la [optimización de contenido ya publicado](/skills/optimizar-contenido-existente), que trabaja con las consultas y la primera página de resultados. Si el tráfico de todo el blog ha caído de golpe, empieza por el [diagnóstico de caída de tráfico orgánico](/skills/caida-trafico-organico) antes de tocar textos. Y si quieres revisar decenas de artículos a la vez, esta skill va de uno en uno: prioriza primero cuáles merecen el trabajo y pásala sobre esos.
