---
title: "Por qué Google no indexa mis páginas: skill de diagnóstico"
description: "Cómo saber por qué Google no indexa tus páginas: una skill que clasifica los motivos del informe de Search Console y entrega el plan de arreglo."
nombre: "Informe de indexación de páginas"
tema: seo
pubDate: 2026-12-02
necesita:
  - "Exportación del informe de páginas de Search Console con las URLs no indexadas y su motivo"
  - "El sitemap XML o la lista de URLs que declara el sitio"
  - "Qué carpetas o plantillas generan negocio y cuáles son auxiliares"
  - "Dominio, país, idioma y qué vende la empresa"
  - "Qué ha cambiado en la web y cuándo"
entrega: "El reparto de las URLs no indexadas por familia de motivo, separando el ruido esperado del problema real, y el plan en tres bloques: limpieza, canonicalización y envío a indexar, con la acción por grupo de URLs."
herramientas: ["Google Search Console informe de páginas", "Exportación CSV", "Sitemap XML", "Hoja de cálculo"]
preguntas:
  - p: "¿Es malo tener muchas páginas sin indexar?"
    r: "Depende de cuáles sean. Un sitio puede tener decenas de miles de URLs no indexadas y estar perfectamente, si son filtros, paginación o búsquedas internas. Lo que importa es cuántas de las páginas que generan negocio están fuera del índice."
  - p: "¿Qué significa rastreada: actualmente sin indexar?"
    r: "Que Google ha visitado la página y ha decidido no incluirla. No es un fallo técnico que se arregle con un botón: suele ser contenido que no responde a ninguna búsqueda real o que repite lo que ya hay en el sitio."
  - p: "¿Sirve de algo pedir la indexación de cada URL a mano?"
    r: "Solo si la página ya es indexable y antes no lo era. Si Google la rastreó y la descartó, volver a pedirlo no cambia su criterio. Por eso la skill deja el envío para el final, después de limpiar y canonicalizar."
  - p: "¿Puedo usarla sin el detalle de URLs, solo con los recuentos?"
    r: "Se puede, y la skill lo avisa en la primera línea. Con recuentos por motivo se ve el patrón, pero no se puede agrupar por carpeta ni decidir acciones concretas, así que el plan se queda en recomendaciones genéricas."
---

Esta skill analiza la exportación del informe de páginas de Google Search Console y explica por qué no se indexan tus URLs, motivo a motivo y con un plan para arreglarlo. Lo primero que hace es separar las páginas que no deberían indexarse nunca de las que sí importan, porque la mayoría de los sustos con este informe vienen de contar las dos cosas juntas.

Compensa cuando abres el informe, ves miles de URLs excluidas repartidas en una lista de motivos que no dicen lo mismo, y no sabes por dónde empezar ni qué es grave. Lo que devuelve no es una lista de URLs: es el reparto por familia de motivo y las acciones agrupadas, en el orden en que hay que ejecutarlas.

## Para qué sirve

El informe de páginas mezcla situaciones que no tienen nada que ver entre sí. Una página con noindex puesto a propósito, una variante que apunta a su canónica, una URL que devuelve 404 y un artículo que Google ha rastreado y ha decidido descartar aparecen como no indexadas, y cada una se arregla de una forma distinta. Una de ellas ni siquiera hay que arreglarla.

Hecho a mano, pasa casi siempre lo mismo. Se mira el total y se interpreta como un problema del sitio entero, cuando el 90% son filtros y paginación. Se intenta arreglar URL a URL algo que es un fallo de plantilla que afecta a miles. Se piden indexaciones manuales de páginas que Google ya vio y descartó. Y se dejan sin tocar las contradicciones que hacen que lo demás no funcione: URLs en el sitemap con noindex, canónicas que apuntan a páginas redirigidas, bloqueos de robots sobre páginas que además llevan un noindex que así nunca se lee.

Con un prompt suelto el resultado es peor: el asistente recibe un CSV, resume cuántas URLs hay en cada motivo y recomienda "mejorar el contenido y enviar a indexar". Eso ya lo pone el informe.

## Cómo trabaja

Primero cuenta: URLs del sitemap, indexadas, no indexadas y, sobre todo, cuántas de las no indexadas caen en carpetas que generan negocio. Ese tercer número es el que define si hay un problema o no.

Después agrupa cada motivo en una de cuatro familias: lo estás bloqueando tú, es canonicalización, la URL no responde como una página, o está en la cola de rastreo y Google aún no ha decidido o ya ha decidido que no. Se trabaja por familia porque las etiquetas del informe cambian con el idioma y la versión, y porque cada familia tiene un arreglo propio.

Luego parte cada familia en tres cubos: correcto y esperado, problema real y contradicción. Las contradicciones van primero aunque sean pocas. Y solo al final monta el plan en tres bloques, en este orden: limpieza, canonicalización y envío a indexar. El envío es lo último porque enviar una URL que sigue bloqueada, duplicada o rota no sirve de nada.

Si lo que encuentras es que el problema está en el rastreo y la estructura, el siguiente paso natural es una [auditoría técnica desde el export de crawl](/skills/auditoria-tecnica-crawl).

## Un ejemplo

```text
Usa la skill de informe de indexación de páginas.

Adjunto la exportación del informe de páginas de Search Console
con las URLs no indexadas y su motivo, y el sitemap.xml.

El dominio es ejemplo.com, España y español. Vendemos software de
gestión documental a despachos profesionales. Las carpetas que
importan son /producto, /precios, /casos y /blog. Las de /buscar,
/tag y las URLs con ?filtro= las genera el CMS y no las queremos
indexadas. En septiembre migramos de CMS y cambiaron las URLs
del blog.
```

Lo que devuelve es el veredicto con las cifras, la tabla por motivo con su familia y su diagnóstico, la tabla por grupo de URLs con la acción de cada grupo, las contradicciones detectadas, el plan en tres bloques con responsable y riesgo, la lista de páginas de negocio no indexadas una a una y lo que no se puede concluir con esos ficheros.

## Cuándo no usarla

Si solo tienes los recuentos por motivo y no el detalle de URLs, el diagnóstico sale, pero el plan no baja al nivel de carpeta. Si lo que ha pasado es que el tráfico ha bajado y las páginas siguen indexadas, esto no es lo tuyo: lo que toca es [diagnosticar la caída](/skills/caida-trafico-organico). Si el problema es que dos páginas tuyas se alternan para la misma consulta, tampoco: eso es [canibalización](/skills/canibalizacion-search-console). Y si el sitio acaba de publicarse o de migrar hace unos días, espera: parte de lo que ves es una cola normal de rastreo, no un fallo.
