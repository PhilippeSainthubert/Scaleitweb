---
title: "Contenido duplicado por parámetros: skill para auditar canonicals"
description: "Skill que agrupa tus URLs con parámetros, filtros y paginación y decide qué canonicalizar, qué poner noindex, qué bloquear y qué indexar."
nombre: "Auditoría de canonicals, parámetros y facetas"
tema: seo
pubDate: 2026-12-18
necesita:
  - "Export de crawl con canonical, meta robots e indexabilidad"
  - "El robots.txt actual"
  - "Clics e impresiones por página de Search Console"
  - "Ejemplos de URLs con motivos de duplicado del informe de indexación, si los tienes"
  - "Qué vende la web y qué tipos de página generan negocio"
entrega: "Una tabla de decisión por patrón de URL (indexar, canonicalizar, noindex o bloquear rastreo) con la regla técnica exacta, las contradicciones entre señales, los cambios de robots.txt y el orden en que aplicarlos."
herramientas: ["Export de crawl", "Google Search Console", "robots.txt", "Sitemap XML"]
preguntas:
  - p: "¿Canonical, noindex o robots.txt para las URLs con parámetros?"
    r: "Depende de lo que haga el parámetro. Si la URL es casi igual a otra, canonical a la limpia; si es distinta pero sin valor de búsqueda, noindex; y robots.txt solo para frenar el rastreo masivo, y siempre después de que lo ya indexado haya salido, porque una URL bloqueada no deja leer ni el canonical ni el noindex."
  - p: "¿Hay que canonicalizar la paginación a la página 1?"
    r: "No. Cada página paginada debe apuntarse a sí misma. Si la página 2 dice que su canónica es la 1, lo que solo se enlaza desde la 2 pierde su vía de descubrimiento."
  - p: "¿Qué filtros de una web B2B merecen ser indexables?"
    r: "Los que responden a una búsqueda que existe, tienen contenido suficiente y distinto y pueden tener URL limpia con title propio. Normalmente es un nivel de filtro, como sector o tipo de servicio; las combinaciones de varios filtros casi nunca lo justifican."
---

Para solucionar el contenido duplicado por parámetros hay que agrupar las URLs por patrón, saber qué hace cada parámetro y aplicar a cada grupo una sola señal coherente: canonical, noindex, bloqueo de rastreo o indexación propia. Esta skill hace ese trabajo desde un export de crawl o de URLs indexadas y te devuelve qué decidir para cada patrón, con la regla técnica y el orden en que aplicarla.

Compensa cuando el crawler te devuelve miles de URLs con `?orden=`, `?utm_source=`, filtros combinados o `/page/14`, Search Console avisa de canónicas elegidas por Google que no son las tuyas, o has heredado un robots.txt lleno de reglas que nadie sabe explicar.

## Para qué sirve

El problema no es detectar los duplicados: cualquier crawler los cuenta. El problema es decidir qué hacer con cada tipo sin que una corrección anule a otra.

A mano, suele fallar por los mismos sitios. Se bloquea en robots.txt lo que ya estaba indexado, y como el buscador no puede volver a leer esas URLs, se quedan dentro. Se pone noindex y canonical a otra URL en la misma página, dos señales que se contradicen. Se canonicaliza toda la paginación a la página 1 y las fichas antiguas dejan de descubrirse. Y se aplica un canonical impecable mientras el menú de filtros sigue enlazando cientos de veces a la versión con parámetro, de modo que la propia web contradice lo que declara.

Con un prompt suelto, el asistente suele responder con la teoría general (usa canonical, bloquea en robots.txt) sin mirar qué hace cada parámetro en tu web ni qué URLs tienen impresiones. El resultado es una recomendación uniforme para problemas que no lo son.

## Cómo trabaja

Primero valida el material: si el crawl excluyó las URLs con parámetros, respetó robots.txt o se cortó por límite, lo dice antes de sacar conclusiones, porque las URLs bloqueadas no muestran su canonical.

Después agrupa por patrón y clasifica cada parámetro por función: seguimiento, orden o vista, filtro, paginación, búsqueda interna o contenido real. Con eso, 20.000 filas se convierten en una docena de decisiones. Si no sabe qué hace un parámetro, lo marca como desconocido y te pide comprobarlo en lugar de suponer.

Luego lee el estado actual de cada patrón (canonical, meta robots, robots.txt, sitemap, enlaces internos, impresiones) y busca contradicciones entre señales. Solo entonces decide, con un árbol fijo: primero si la URL merece indexarse por demanda propia, después si es casi igual a otra, después si es distinta pero sin valor, y en último lugar si hay que frenar el rastreo. El orden importa porque el bloqueo en robots.txt es la decisión más difícil de deshacer y la que impide ver las demás.

Al final ordena la aplicación: primero enlaces internos y sitemap, luego canonical y noindex, y robots.txt cuando lo indexado ya ha salido. Si el crawl te sirve también para el resto de incidencias técnicas, la [auditoría técnica desde export de crawl](/skills/auditoria-tecnica-crawl) es el paso general; esta skill se centra solo en el duplicado por parámetros. Y si quieres confirmar cuánto rastreo se pierde de verdad en esas URLs, los datos están en los logs: [auditoría de logs de servidor para SEO](/skills/auditoria-logs-servidor-seo).

## Un ejemplo

```text
Usa la skill de auditoría de canonicals, parámetros y facetas.

Adjunto el export del crawl de ejemplo.com (sin renderizar JS,
sin respetar robots.txt, límite 50.000 URLs), el robots.txt
actual y el export de Search Console por página de 6 meses.
También pego 20 URLs del informe de indexación que aparecen
como duplicadas con canónica distinta.

Somos un directorio de proveedores industriales en España.
Los listados filtran por ?sector=, ?provincia=, ?certificacion=
y se ordenan con ?orden=. Lo que genera negocio son las fichas
de proveedor y las categorías por sector.
```

Devuelve el veredicto con la fiabilidad del crawl, una tabla con cada patrón (por ejemplo, `?orden=*` con canonical a la versión limpia, `?sector=*` candidato a ruta estática indexable si hay impresiones, combinaciones de tres filtros con noindex y bloqueo posterior), las contradicciones encontradas con una URL de ejemplo, las líneas de robots.txt con su condición previa y el plan por tandas con cómo comprobar cada una.

## Cuándo no usarla

Si no tienes un export de crawl ni una lista de URLs indexadas, la skill no puede diagnosticar: solo proponer en abstracto. Si el problema es que dos páginas distintas compiten por la misma búsqueda, eso es canibalización y se mira con [Search Console](/skills/canibalizacion-search-console), no con canonicals. Si la web tiene pocas decenas de URLs y ningún parámetro indexado, no hay nada que auditar. Y no sustituye a desarrollo: la skill dice qué regla aplicar, pero cómo se implementa en tu CMS o servidor lo tiene que comprobar quien lo mantenga.
