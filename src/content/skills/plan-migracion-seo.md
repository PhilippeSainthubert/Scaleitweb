---
title: "Skill de migración SEO: checklist y redirecciones 301"
description: "Checklist de migración SEO sin perder posiciones: una skill que genera el mapa de redirecciones 301 uno a uno y el plan de antes, durante y después."
nombre: "Plan de migración SEO y redirecciones"
tema: seo
pubDate: 2026-12-05
necesita:
  - "Listado de URLs actuales"
  - "Listado o sitemap de URLs de la web nueva"
  - "Qué cambia en la migración y cuándo se lanza"
  - "Export de Search Console por página"
  - "Enlaces externos por URL y export de crawl, si los tienes"
  - "Quién puede tocar servidor, CDN, CMS y analítica"
entrega: "Un mapa de redirecciones 301 uno a uno con su nivel de confianza y su método de emparejamiento, las reglas por patrón con sus excepciones, la decisión para cada URL sin destino, y el checklist de antes, del día del cambio y de después, con responsable, línea base y criterios de alarma."
herramientas: ["Listado de URLs actual y nuevo", "Google Search Console", "Export de crawl", "Google Analytics 4", "Hoja de cálculo"]
preguntas:
  - p: "¿Hace falta redirigir todas las URLs antiguas?"
    r: "No. Las facetas, los filtros, las paginaciones que desaparecen y las páginas con noindex sin tráfico se quedan fuera del mapa. La skill las separa y explica por qué, en vez de generar miles de redirecciones que nadie va a mantener."
  - p: "¿Puedo usarla si todavía no tengo el listado de URLs nuevas?"
    r: "Sí, pero solo entrega la mitad. Con el inventario antiguo y Search Console monta los tramos de prioridad y el checklist completo, y deja el mapa pendiente. Lo que no hace es inventarse las rutas de la web nueva."
  - p: "¿Qué pasa con las URLs que ya redirigían antes de la migración?"
    r: "Entran al mapa apuntando directamente al destino nuevo y final. Si una URL antigua va a otra y esa a la nueva, se encadenan saltos sin necesidad, así que la skill las revisa y las acorta a un solo salto."
  - p: "¿Garantiza que no se pierdan posiciones?"
    r: "No, y no debe prometerlo nadie. Lo que hace es eliminar las causas evitables (redirecciones que faltan, destinos rotos, cadenas, bloqueos) y dejar la línea base capturada para poder distinguir después una caída real de un problema de medición."
---

Esta skill monta el checklist de migración SEO y el mapa de redirecciones 301 uno a uno a partir de dos listados de URLs: el de la web actual y el de la nueva. Devuelve cada URL antigua con su destino, su nivel de confianza y el método con el que se emparejó, más las reglas por patrón, la decisión para las páginas que se quedan sin equivalente y las comprobaciones de antes, del día del lanzamiento y de las semanas siguientes.

Compensa cuando se cambia de dominio, de CMS o de estructura de URLs y hay tráfico orgánico que proteger. El trabajo que hace no es listar URLs, eso lo da cualquier export: es decidir qué hay que revisar a mano, qué se resuelve con una regla y qué conviene dejar morir con un 410.

## Para qué sirve

Las migraciones no suelen fallar por una decisión grande. Fallan por detalles que se descubren tarde: un bloque de URLs que nadie mapeó, redirecciones que llegan a páginas que a su vez redirigen, el entorno de pruebas que se publicó con el bloqueo de indexación puesto, o el menú de la web nueva apuntando todavía a rutas viejas.

Hecho a mano, lo habitual es emparejar por parecido de texto y dar por bueno el resultado. Así acaban redirigidas a una guía URLs que eran fichas de producto, y bloques enteros apuntando a la home porque no había tiempo de mirarlos uno a uno. También se olvida lo que no está en el crawl: páginas con impresiones o con enlaces externos que ya no se enlazan internamente, y que desaparecen sin que nadie se entere.

Y luego está lo que se nota semanas después: nadie guardó la línea base. Cuando el tráfico baja, no hay con qué comparar y la discusión se vuelve una cuestión de opiniones. Con un prompt suelto pasa algo parecido: el asistente empareja los dos listados por similitud de cadenas y devuelve una tabla que parece completa, sin saber qué URLs traían clics ni qué destinos existen de verdad.

## Cómo trabaja

El orden está pensado para que lo revisado a mano sea lo que importa y para que el mapa no nazca roto.

Primero clasifica qué cambia (dominio, estructura, CMS, contenido), porque de ahí sale el riesgo real y el aviso de cuándo conviene separar el lanzamiento en dos.

Después construye el inventario de URLs antiguas uniendo el crawl, Search Console y los enlaces externos, y normaliza todo antes de comparar. Luego reparte las URLs en tres tramos: el que se revisa fila a fila, el que se resuelve con reglas y muestreo, y el que va solo con reglas.

El emparejamiento va por métodos en orden (ruta exacta, patrón, title parecido, decisión manual) y cada fila guarda con cuál salió y con qué confianza. Para lo que no tiene destino hay cuatro salidas posibles, y cada una se justifica.

Antes de entregar, revisa el mapa contra sí mismo: destinos que existen y son indexables, cero cadenas, cero bucles, forma canónica única y qué pasa con los parámetros. Al final sale el checklist con responsable por punto, la línea base que hay que capturar antes de tocar nada y los criterios para dar la alarma o volver atrás. Si la web nueva cambia también de estructura, conviene tener decidida antes [la arquitectura](/blog/arquitectura-web-seo-b2b), y el enlazado interno nuevo se trabaja aparte con [un plan de enlaces internos](/skills/plan-enlazado-interno).

## Un ejemplo

```text
Usa la skill de plan de migración SEO y redirecciones.

Adjunto dos CSV: las 2.400 URLs actuales de ejemplo.com
(con código de respuesta, indexable y title) y el sitemap
de la web nueva en el entorno de pruebas, con 1.600 URLs.

Cambiamos de WordPress a un CMS a medida. El dominio se
mantiene. Las rutas pasan de /blog/categoria/articulo a
/recursos/articulo, y las fichas de servicio se agrupan en
seis páginas en vez de veinte. Lanzamos en tres semanas.

Adjunto el export de Search Console por página de los
últimos 6 meses y el de enlaces externos. Somos una
consultora industrial, España y español. El servidor lo
lleva un proveedor externo y el CMS lo toca nuestro
equipo interno.
```

Lo que devuelve es el veredicto de riesgo, el inventario por tramos, la tabla de redirecciones fila a fila con su confianza, las reglas por patrón con sus excepciones, la lista de URLs sin destino con su decisión, los tres checklists con responsable y la línea base que hay que guardar antes de lanzar.

## Cuándo no usarla

Si no hay listado de URLs nuevas, solo saldrá el inventario y el checklist: la skill no se inventa las rutas de una web que todavía no existe. Si la web tiene treinta páginas, el mapa se hace antes a mano que preparando los exports. Si el rediseño no cambia ninguna URL, aquí sobra casi todo y lo útil es revisar plantillas y contenido: para eso está [la auditoría técnica desde un crawl](/skills/auditoria-tecnica-crawl). Y si la migración ya se lanzó y el tráfico se ha caído, el camino es otro: primero [diagnosticar la caída](/skills/caida-trafico-organico) y luego corregir el mapa.
