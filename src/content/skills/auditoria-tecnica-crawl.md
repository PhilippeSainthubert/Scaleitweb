---
title: "Skill de auditoría SEO técnica paso a paso desde un crawl"
description: "Cómo hacer una auditoría SEO técnica paso a paso: una skill que convierte el export de tu crawler en incidencias priorizadas, con responsable y esfuerzo."
nombre: "Auditoría técnica desde export de crawl"
tema: seo
pubDate: 2026-12-02
necesita:
  - "Export CSV del crawl de URLs internas"
  - "Export de enlaces entrantes de las URLs con error"
  - "Cómo se configuró el crawl: inicio, robots, JavaScript, límites"
  - "Export de Search Console por página, si lo tienes"
  - "Dominio, idioma, qué vende la empresa y qué URLs generan negocio"
entrega: "Una lista de hasta quince incidencias técnicas agrupadas por causa y priorizadas por impacto en indexación y tráfico, cada una con responsable, esfuerzo en tallas, corrección concreta y forma de comprobarla, más el plan de ejecución por tandas."
herramientas: ["Screaming Frog", "Sitebulb", "Export CSV de crawl", "Google Search Console", "Hoja de cálculo"]
preguntas:
  - p: "¿Por qué empieza validando el crawl en vez de leer los errores?"
    r: "Porque un crawl truncado, sin renderizar JavaScript o que ignoró robots.txt genera cientos de incidencias que no existen. Si el crawler no vio el contenido, los títulos vacíos y el contenido fino son de la configuración, no de la web."
  - p: "¿Sirve con cualquier crawler o solo con Screaming Frog?"
    r: "Sirve con cualquiera que exporte un CSV de URLs internas. La skill identifica las columnas por lo que contienen y no por cómo se llaman, así que funciona igual con Sitebulb o con un export propio. Si falta alguna columna, lo dice y sigue."
  - p: "¿Puedo hacerla sin datos de Search Console?"
    r: "Sí, pero la priorización queda más débil y la skill lo avisa en la primera línea. Sin clics por URL no se sabe qué páginas afectadas traen negocio, y hay que recurrir a indicadores indirectos como la profundidad de clic o el tipo de página."
  - p: "¿Por qué corta la lista en quince incidencias?"
    r: "Porque una auditoría de ochenta puntos no la ejecuta nadie. El resto va a un anexo de higiene, y la tabla principal se queda con lo que de verdad bloquea indexación o desperdicia rastreo a escala."
---

Esta skill hace una auditoría SEO técnica paso a paso a partir del export de un crawler: coge el CSV de Screaming Frog, Sitebulb o el que uses y devuelve una lista corta de incidencias priorizadas por impacto en indexación y en tráfico, con responsable y esfuerzo. El trabajo que hace no es detectar errores, eso ya lo hace el crawler: es decidir cuáles importan, agruparlos por causa y dejarlos en un formato que desarrollo pueda ejecutar.

Compensa cuando tienes delante un export de miles de filas y la pregunta real es por dónde empezar el lunes. Lo que entrega es una tabla de quince incidencias como mucho, cada una con dónde se origina, qué se cambia y cómo se comprueba que está resuelta.

## Para qué sirve

El problema de una auditoría técnica no es encontrar fallos. Cualquier crawler te saca 3.000 títulos duplicados, 400 redirecciones encadenadas y un montón de páginas sin H1 en media hora. El problema es que ese listado no distingue entre lo que impide que una página se indexe y lo que solo queda feo en un informe.

Hecha a mano, falla casi siempre por los mismos sitios. Se audita sobre un crawl truncado o sin renderizar JavaScript, y la mitad de las incidencias son de la configuración del crawler. Se entrega una lista URL a URL cuando en realidad hay seis causas detrás de miles de filas. Se prioriza por volumen, así que el fallo que afecta a 5.000 páginas sin tráfico sube por encima del noindex que se coló en la plantilla de la sección que factura. Y se entrega sin responsable ni esfuerzo, así que desarrollo recibe un PDF de cuarenta páginas y no se hace nada.

Con un prompt suelto sale algo parecido: el asistente lee el CSV, cuenta por columnas y devuelve un resumen estadístico ordenado por número de URLs afectadas, sin saber cuáles de esas URLs reciben clics ni dónde se genera cada fallo.

## Cómo trabaja

El orden está pensado para no auditar ruido y para que lo que salga se pueda ejecutar.

Primero valida el crawl: cobertura, límites, renderizado, robots, alcance. Si el crawl no es fiable, la auditoría tampoco, y eso se dice antes de nada.

Después reparte todas las URLs en estados de indexación y cruza tres conjuntos: lo rastreado, lo que está en el sitemap y lo que recibe clics. Ahí aparecen las contradicciones que más daño hacen, como pedir que se indexe lo que la propia web bloquea, o una página con impresiones que ha dejado de ser indexable.

Luego agrupa por causa. Es el paso que convierte 12.000 filas en seis incidencias, porque un fallo de plantilla es un arreglo, no cuatro mil. Y es lo que permite estimar bien: el mismo síntoma cuesta S si se arregla en una plantilla y L si hay que corregir las páginas una a una.

Al final prioriza por lo que bloquea indexación y afecta a páginas con tráfico, asigna responsable por función y corta la lista en quince. Si lo que buscas no es una lista de fallos sino entender una bajada concreta, el camino es otro: [diagnosticar la caída de tráfico orgánico](/skills/caida-trafico-organico) primero y auditar después. Y si quieres el criterio completo de qué mirar y en qué orden, está en [cómo hacer una auditoría SEO técnica que sirva](/blog/auditoria-seo-tecnica).

## Un ejemplo

```text
Usa la skill de auditoría técnica desde export de crawl.

Adjunto el CSV del crawl interno de ejemplo.com (unas 18.000
URLs HTML) y el export de enlaces entrantes de las URLs con
error. El crawl salió de la home, respetó robots.txt, sin
renderizar JavaScript, sin subdominios, límite de 25.000 URLs.

Adjunto también el export de Search Console por página de los
últimos 3 meses y el sitemap.

Somos un fabricante industrial, España y español. Vendemos
maquinaria a medida. Las URLs que importan son /productos/*,
/sectores/* y /contacto. El CMS es a medida, las plantillas
las toca nuestro equipo de desarrollo y el servidor lo lleva
un proveedor externo.
```

Lo que devuelve es el veredicto con la validez del crawl y el porcentaje de URLs indexables, la tabla de estados cruzada con sitemap y clics, la tabla de incidencias priorizada con su origen y su responsable, el plan por tandas y la lista de lo que no se puede confirmar sin abrir la web o mirar los registros del servidor.

## Cuándo no usarla

Si no tienes un export de crawl, no sirve: la skill no rastrea el sitio, lee lo que le des. Si el sitio tiene veinte páginas, el crawl sobra y se revisa a mano más rápido. Si lo que te preocupa es que dos páginas tuyas compitan por la misma consulta, eso no se ve en un crawl: se ve en [Search Console](/skills/canibalizacion-search-console). Y si el export no trae indexabilidad ni canonical ni profundidad, lo que puedas sacar será tan parcial que conviene repetir el crawl antes de auditarlo.
