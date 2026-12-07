---
title: "Qué revisar después de una migración web: skill de SEO"
description: "Skill que audita una migración ya lanzada: redirecciones rotas, pérdida de clics por URL y páginas huérfanas, con el arreglo ordenado por tráfico en juego."
nombre: "Revisión post migración"
tema: seo
pubDate: 2026-12-07
necesita:
  - "Fecha del lanzamiento y qué cambió"
  - "Crawl del sitio nuevo"
  - "Crawl o listado del sitio antiguo"
  - "Search Console por página, antes y después"
  - "El mapa de redirecciones implementado"
  - "Informe de indexación y enlaces externos, si los tienes"
entrega: "Las incidencias de la migración ordenadas por clics en juego: estado real de cada redirección, pérdida de tráfico por URL con su causa clasificada, problemas de indexación, páginas huérfanas y perdidas, regresiones de contenido y el plan de arreglo con responsable."
herramientas: ["Google Search Console", "Export de crawl antes y después", "Mapa o reglas de redirecciones", "Google Analytics 4", "Hoja de cálculo"]
preguntas:
  - p: "¿Cuánto hay que esperar después de lanzar para hacer esta revisión?"
    r: "La parte técnica (redirecciones, indexación, huérfanas) se revisa el mismo día del cambio, y cuanto antes mejor. La parte de tráfico necesita que la indexación se haya asentado: con menos de dos semanas de datos la skill lo avisa y deja esa sección como pendiente."
  - p: "¿Sirve si no guardamos un crawl de la web antigua?"
    r: "Sirve a medias. Con Search Console y el crawl nuevo se puede revisar redirecciones, indexación y pérdida de clics por URL, pero sin inventario antiguo no hay forma de saber qué páginas desaparecieron sin que nadie se diera cuenta."
  - p: "¿Cómo distingue una caída causada por la migración de una caída normal?"
    r: "Compara periodos de la misma longitud descartando los días del cambio, mira el mismo periodo del año anterior cuando hay estacionalidad y obliga a descartar un problema de etiquetado antes de culpar al SEO. Lo que no se puede separar, lo marca como supuesto."
  - p: "¿Es lo mismo que una auditoría SEO técnica?"
    r: "No. Una auditoría técnica mira el sitio tal como está hoy. Esta skill compara dos estados, el de antes y el de ahora, y solo señala lo que cambió con el lanzamiento, que es donde está la causa cuando el tráfico se mueve."
---

Esta skill revisa una migración web que ya se ha lanzado y te dice qué se rompió, cuánto tráfico cuesta cada cosa y en qué orden arreglarlo. Cruza el crawl de antes, el crawl de ahora y los dos periodos de Search Console para localizar redirecciones que no funcionan, pérdida de clics URL por URL y páginas que se quedaron sin enlaces o directamente fuera de la web nueva.

Compensa en las semanas siguientes a un cambio de dominio, de CMS o de estructura de URLs, y también cuando la migración se hizo hace meses y el tráfico nunca volvió a su sitio. El trabajo que hace no es listar errores: es separar lo que se rompió de lo que solo lo parece, y poner delante lo que recupera más clics con menos esfuerzo.

## Para qué sirve

Después de una migración todo el mundo mira la misma gráfica y nadie sabe explicarla. El problema es que la mayoría de los fallos no se ven desde arriba: una regla de redirección que se aplica antes que su excepción y manda cien URLs a la categoría equivocada, un bloque de páginas que responde 200 pero muestra un "no encontrado" maquetado, el noindex del entorno de pruebas que quedó en una plantilla, o el listado que enlazaba a doscientas fichas y que en la web nueva se carga de otra forma.

Hecho a mano, lo habitual es comprobar veinte URLs a dedo, ver que redirigen y dar la migración por buena. Y luego comparar clics de URLs antiguas contra clics de URLs nuevas sin pasar por el mapa de redirecciones, lo que pinta un desastre falso: todo lo viejo a cero y todo lo nuevo empezando de cero.

Con un prompt suelto pasa algo parecido. El asistente te devuelve una lista de buenas prácticas de migración, no el estado real de tu sitio, y da por bueno el mapa que le enseñas en vez del destino final al que llegan las peticiones de verdad.

## Cómo trabaja

El orden está pensado para no diagnosticar sobre datos que no se pueden comparar.

Primero valida los periodos: descarta los días del cambio, iguala las ventanas, mira la estacionalidad y obliga a descartar un problema de medición o de propiedades separadas si cambió el dominio.

Después empareja cada URL antigua con su destino final real, el que responde 200 tras todos los saltos, no el que decía el plan. Sobre ese emparejamiento sí se puede leer la pérdida de clics.

Luego revisa la salud de cada redirección (404, cadenas, bucles, destinos no indexables, soft 404, 302, redirecciones en bloque a la home) y clasifica cada pérdida por causa: desindexación, caída de posición, caída de CTR o reasignación a otra URL del propio sitio. Cada causa lleva a un arreglo distinto.

Al final busca lo que no se ve en ninguna gráfica: páginas huérfanas sin enlaces internos, páginas perdidas que no están en el sitio nuevo, canonicals y sitemaps apuntando al pasado, y contenido que se quedó por el camino en el cambio de plantilla. Si el mapa que se implementó estaba mal planteado de origen, se rehace con [la skill de plan de migración SEO](/skills/plan-migracion-seo), y las huérfanas se arreglan con [un plan de enlazado interno](/skills/plan-enlazado-interno).

## Un ejemplo

```text
Usa la skill de revisión post migración.

Lanzamos la web nueva el 4 de noviembre: mismo dominio,
cambio de CMS y las rutas pasan de /servicios/x a /que-hacemos/x.
Desde entonces el tráfico orgánico está bastante por debajo.

Adjunto: crawl del sitio antiguo de octubre (1.800 URLs),
crawl de ahora (1.200 URLs), las reglas de redirección que
se implementaron, y dos exports de Search Console por página,
uno del 1 al 28 de octubre y otro del 10 de noviembre al 7
de diciembre. También el informe de indexación de páginas.

Somos una ingeniería industrial, España y español. El CMS
lo toca una agencia externa y el servidor nuestro equipo.
```

Lo que devuelve es el veredicto, la tabla de redirecciones con el destino final real de cada una y su fallo, la pérdida de clics por URL con la causa clasificada, las incidencias de indexación, la lista de huérfanas y perdidas con la acción de cada una, las regresiones de contenido y el plan ordenado por clics en juego.

## Cuándo no usarla

Si la migración todavía no se ha lanzado, aquí no hay nada que revisar: el trabajo es el mapa de redirecciones y el checklist de antes. Si el tráfico ha bajado pero no ha habido ninguna migración, el diagnóstico es otro y se hace con [la skill de caída de tráfico orgánico](/skills/caida-trafico-organico), porque las hipótesis a descartar no son las mismas. Si solo cambió el diseño y ninguna URL se movió, casi todo esto sobra y lo útil es revisar plantillas y contenido. Y si no tienes ni crawl antiguo ni mapa de redirecciones, la revisión se queda en la mitad: lo dirá en el veredicto en vez de rellenar los huecos con suposiciones.
