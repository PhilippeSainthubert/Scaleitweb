---
title: "Skill para saber por qué ha bajado el tráfico orgánico"
description: "Cómo diagnosticar una caída de tráfico orgánico: una skill que compara dos periodos de Search Console y GA4 y ordena las hipótesis con su comprobación."
nombre: "Diagnóstico de caída de tráfico orgánico"
tema: seo
pubDate: 2026-12-02
necesita:
  - "Export de Search Console por consulta y página de dos periodos"
  - "Export de Search Console por fecha, con clics e impresiones diarios"
  - "Export de GA4 de orgánico por página de destino, mismos periodos"
  - "Qué ha cambiado en la web y cuándo"
  - "Dominio, país, idioma y qué vende la empresa"
entrega: "El diagnóstico de la caída con su fecha de inicio y su tipo, la descomposición en impresiones, posición y CTR, la pérdida por sección y por URL, y las hipótesis ordenadas con la comprobación concreta de cada una."
herramientas: ["Google Search Console", "GA4", "Exports comparativos de dos periodos", "Hoja de cálculo"]
preguntas:
  - p: "¿Por qué empieza descartando que sea un problema de medición?"
    r: "Porque es la causa más frecuente de las caídas que llegan como urgentes y la más barata de descartar. Si Search Console mantiene los clics y GA4 pierde sesiones, no has perdido tráfico: has perdido la medición, y buscar causas de SEO durante dos semanas no habría encontrado nada."
  - p: "¿Me va a decir si ha sido una actualización del algoritmo?"
    r: "Solo si los datos lo sostienen: una fecha concreta, una caída con forma de acantilado y un patrón por secciones. Si no puede enseñar eso, lo marca como supuesto en vez de usarlo como conclusión cómoda."
  - p: "¿Vale con GA4 si no tengo exports de Search Console?"
    r: "Se puede hacer, pero el diagnóstico queda cojo y la skill lo dice en la primera línea. Con GA4 ves que baja; sin impresiones ni posiciones no puedes separar si te buscan menos, si has perdido ranking o si apareces igual y ya no te clican."
  - p: "¿Qué periodos conviene comparar?"
    r: "Dos tramos de la misma longitud y con un reparto parecido de días laborables, más la comparación con el mismo periodo del año anterior si el negocio tiene estacionalidad. Sin el interanual, cualquier bajada de agosto parece una crisis."
---

Esta skill diagnostica por qué ha bajado el tráfico orgánico de una web cruzando dos periodos de Google Search Console y de GA4. Separa cinco cosas que se confunden entre sí: que sea un problema de medición, que te busquen menos, que hayas perdido posiciones, que aparezcas igual y ya no te clican, o que algo técnico haya tumbado una sección concreta.

Compensa cuando ves la caída en un panel y lo siguiente que pasa es una reunión de hipótesis sin datos. Lo que devuelve no es una lista de posibles culpables, es la caída descompuesta, con fecha de inicio y con la comprobación que confirma o descarta cada hipótesis.

## Para qué sirve

Una caída de orgánico es un número que no dice nada por sí solo. Lo único que sabes es que el agregado baja, y el agregado suma consultas de marca, un blog entero, tres países y un formulario de contacto.

Hecho a mano, el diagnóstico falla casi siempre por los mismos sitios. Se mira solo GA4, así que no hay forma de saber si es tráfico o es etiquetado. Se compara contra el mes anterior sin mirar el año anterior, y la estacionalidad pasa por caída. Se mezclan marca y no marca, y una campaña que se apagó se interpreta como un problema de SEO. Y se salta la fecha de inicio, que es el dato que más acota: una caída de un día y una deriva de tres meses no comparten ni una sola causa.

Con un prompt suelto sale algo peor: el asistente recibe un CSV, encuentra que el tráfico baja un tanto por ciento y produce una lista genérica de veinte motivos posibles, con una actualización del algoritmo en primer lugar porque siempre encaja. Ninguno lleva número, ninguno tiene evidencia en contra y ninguno es comprobable.

## Cómo trabaja

El orden está pensado para descartar barato antes de investigar caro.

Primero cruza las dos fuentes. Si Search Console no ve la caída, no hay nada de SEO que diagnosticar y el trabajo pasa a revisar etiquetado, consentimiento o canales, que es otra tarea y se parece mucho a [limpiar las UTM mal etiquetadas](/skills/limpieza-utms-sucias).

Si la caída es real, la descompone: impresiones, posición media, CTR y número de consultas distintas. Esa última columna es la que separa "te buscan menos" de "apareces para menos consultas", que son dos problemas con soluciones opuestas.

Después lee la curva diaria para fijar la fecha de inicio y su forma, acantilado, escalón o deriva, porque cada forma deja fuera medio catálogo de causas. Y luego segmenta: por URL, por sección, por marca y no marca, por país y por dispositivo. Ahí se decide si es un problema de diez páginas o del sitio entero, y eso cambia a quién le toca arreglarlo.

Solo al final entra lo técnico, y solo lo que puede tumbar tráfico de golpe: indexación, robots, redirecciones de una migración, canonical, hreflang. Si hace falta ir más a fondo, el siguiente paso es una [auditoría SEO técnica](/blog/auditoria-seo-tecnica).

Cada hipótesis sale con evidencia a favor, evidencia en contra y la comprobación que la cierra. Las ordena por clics que explica, no por lo convincente que suena.

## Un ejemplo

```text
Usa la skill de diagnóstico de caída de tráfico orgánico.

Adjunto cuatro exports de Search Console: consulta y página de
septiembre a noviembre y del mismo tramo anterior, el diario de
clics e impresiones de todo el histórico que me deja descargar, y
el mismo tramo del año pasado. Adjunto también el export de GA4
de sesiones de orgánico por página de destino de los dos periodos.

El dominio es ejemplo.com, España y español. Vendemos software de
gestión documental a despachos profesionales. En octubre cambiamos
la plantilla del blog y migramos el banner de cookies. Las URLs
comerciales son /producto, /precios y /demo.
```

Lo que devuelve es el veredicto con la fecha de inicio y el tipo de caída, la tabla de descomposición de las dos fuentes, la descripción de la curva, la pérdida repartida por sección y por URL, el corte de marca contra no marca, la tabla de hipótesis con su evidencia y su confianza, el plan de comprobación en orden y la lista de lo que no se puede concluir con esos datos.

## Cuándo no usarla

Si la caída es de los últimos tres o cuatro días, espera: los datos aún no están consolidados y vas a diagnosticar un hueco de reporte. Si el sitio tiene muy poco tráfico orgánico, el ruido es mayor que la señal y cualquier variación parece una caída. Si lo que ves es que dos páginas tuyas se alternan para la misma consulta, no hay caída: hay [canibalización](/skills/canibalizacion-search-console), y se diagnostica de otra forma. Y si lo que buscas no es entender la bajada sino recuperar clics, esto solo es el paso previo al plan.
