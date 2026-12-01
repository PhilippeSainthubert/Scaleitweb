---
title: "Plantilla de mapa de keywords y URLs: la skill para montarlo"
description: "Cómo montar el mapa de keywords a URLs de un sitio B2B: una skill que asigna una keyword a cada página y marca huecos, duplicados y páginas sin keyword."
nombre: "Mapa de keywords a URLs"
tema: seo
pubDate: 2026-12-02
necesita:
  - "Listado de páginas: sitemap XML, export de un crawler o lista pegada"
  - "Lista de keywords, pegada o en CSV"
  - "Qué vende la empresa y a quién, en una frase"
  - "Export de Search Console con consulta y página, si lo tienes"
entrega: "El mapa completo en tabla, con una fila por página indexable y su keyword principal, más las listas de huecos, duplicados, páginas sin keyword y URLs fuera del mapa, cada una con su acción y su prioridad."
herramientas: ["Sitemap XML", "Export de keywords", "Google Search Console", "Hoja de cálculo"]
preguntas:
  - p: "¿Qué es un mapa de keywords a URLs?"
    r: "Es la tabla que dice qué keyword ataca cada página indexable del sitio, con una regla: una URL, una keyword principal, y esa keyword en una sola URL. Sirve para ver de un vistazo qué está cubierto, qué falta y qué se pisa."
  - p: "¿Una página puede atacar varias keywords?"
    r: "Sí, pero solo las que puede responder sin cambiar de enfoque, y van como secundarias. La skill las limita a cinco: si necesitas más, normalmente es que ahí dentro hay un hueco que merece su propia página."
  - p: "¿Hace falta Search Console para montar el mapa?"
    r: "No, pero cambia mucho el resultado. Con el export de consulta y página las asignaciones salen de datos reales; sin él se deducen del contenido y la skill marca esas filas como confianza baja o supuesto."
  - p: "¿Cada cuánto se actualiza el mapa?"
    r: "Una vez al trimestre y siempre antes de publicar un bloque de contenido nuevo o de tocar la arquitectura. Guarda las dos cifras de cobertura de cada pasada: son lo que te dice si el sitio está avanzando."
---

Esta skill monta el mapa de keywords a URLs de un sitio B2B a partir de dos cosas que ya tienes: el listado de páginas y la lista de keywords. Devuelve la tabla con una fila por página indexable y su keyword principal asignada, y aparte las cuatro listas que de verdad se trabajan: los huecos (keywords sin página), los duplicados (dos páginas para la misma keyword), las páginas que se han quedado sin keyword y las URLs que no deberían estar en el mapa.

Compensa cuando el sitio ha crecido a trozos, nadie sabe ya qué página ataca qué, y antes de escribir nada más hace falta ver el estado real de la cobertura.

## Para qué sirve

La mayoría de los sitios B2B no tienen un problema de keywords, tienen un problema de asignación. Hay cuarenta páginas, treinta keywords y nadie puede decir qué responde a qué. El resultado es siempre el mismo: tres artículos rondando el mismo tema, una consulta comercial importante sin ninguna página, y una docena de URLs que existen sin que nadie recuerde para qué.

Hecho a mano, el mapa se cae por dos sitios. El primero es el inventario: se vuelca el sitemap entero en una hoja, entran paginaciones, filtros, páginas legales y URLs con noindex, y acabas con un mapa donde la mayoría de las filas aparecen sin keyword. Eso no es un diagnóstico, es ruido. El segundo es el title: se asigna la keyword por lo que pone el título de la página, que dice lo que alguien quiso que fuera esa página, no lo que responde.

Con un prompt suelto sale algo peor todavía. El asistente recibe la lista de URLs, le pone una keyword a cada una para no dejar huecos en la tabla, y entrega un mapa completo y falso. Lo valioso de un mapa no son las filas rellenas, son las vacías.

## Cómo trabaja

El orden importa porque cada paso limpia el siguiente.

Primero decide qué URL entra en el mapa y cuál no, con su motivo escrito. Esa exclusión es lo que hace que las filas sin keyword signifiquen algo.

Después asigna una keyword principal por página, por orden de evidencia: lo que dice Search Console, luego el contenido real, y el title solo cuando no hay nada más. Cada fila sale con su nivel de confianza, así que sabes cuánto puedes apoyarte en ella.

Solo entonces aparecen los tres hallazgos, que son consecuencia del mapa y no una búsqueda aparte: las keywords que no han encontrado página son los huecos, las que han encontrado dos son los duplicados, y las páginas que no han recibido ninguna son las que hay que reenfocar, dejar como apoyo o retirar.

Y al final, para cada hallazgo, la decisión barata antes que la cara: ampliar una página que ya existe antes que crear una nueva, y reenfocar antes que consolidar con una redirección.

## Un ejemplo

```text
Usa la skill de mapa de keywords a URLs.

Te paso el sitemap de ejemplo.com, la lista de keywords que
trabajamos (CSV con keyword y volumen) y el export de Search
Console de los últimos 6 meses con consulta y página. Vendemos
software de gestión de almacén a empresas industriales en España.
Las páginas comerciales son /producto, /sectores y /precios.
```

Lo que devuelve es el mapa en tabla, listo para copiar a una hoja de cálculo, con la keyword principal, las secundarias, la intención, el estado y la acción de cada URL; las tablas de huecos, duplicados y páginas sin keyword, cada una con su decisión; las URLs excluidas con su motivo; un orden de trabajo en tres olas; y las dos cifras de cobertura, qué porcentaje de páginas tiene keyword y qué porcentaje de keywords tiene página, que son las que compararás en la siguiente revisión.

## Cuándo no usarla

Si todavía no tienes la lista de keywords, el mapa solo podrá describir lo que hay, no señalar lo que falta: antes conviene agrupar la investigación con la skill de [clusters de keywords e intención B2B](/skills/clusters-keywords-b2b). Si lo que sospechas es que dos páginas se están pisando y quieres el diagnóstico con datos, el mapa se queda en la sospecha y lo que necesitas es la skill de [canibalización con Search Console](/skills/canibalizacion-search-console). Y si el problema es que las secciones y las rutas del sitio no tienen sentido, el mapa te lo va a enseñar pero no lo resuelve: eso se decide en la [arquitectura web para SEO en B2B](/blog/arquitectura-web-seo-b2b).
