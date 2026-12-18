---
name: auditoria-canonicals-parametros
description: Audita el contenido duplicado que generan los parámetros de URL, los filtros y facetas y la paginación a partir de un export de crawl o de URLs indexadas. Agrupa las URLs por patrón, comprueba qué dice hoy cada una (canonical, meta robots, robots.txt, sitemap, enlaces) y decide para cada patrón si se deja indexable, se canonicaliza, se marca noindex o se bloquea el rastreo. Úsala cuando pidan cómo solucionar contenido duplicado por parámetros, revisar canonicals, decidir qué filtros indexar, limpiar URLs con ?utm o ?orden, arreglar la paginación o entender por qué Google elige otra canónica.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/auditoria-canonicals-parametros
---

# Auditoría de canonicals, parámetros y facetas

Esta skill entrega una tabla de decisión por patrón de URL (indexar, canonicalizar, noindex o bloquear rastreo) con la regla técnica de cada uno y el orden de aplicación. No rastrea la web por su cuenta ni implementa cambios: trabaja con los exports que le des.

## Qué necesitas antes de empezar

Pide todo en un solo mensaje:

1. **Export de crawl** con, al menos: URL, código de estado, indexabilidad, canonical declarado, meta robots y número de enlaces internos entrantes. Si el crawl no renderizó JavaScript o respetó robots.txt, que lo diga.
2. **Contenido del robots.txt** actual, pegado tal cual.
3. **Datos de Search Console**: el export de clics e impresiones por página (3 a 12 meses) y, si lo tiene, los ejemplos de URLs del informe de indexación con motivos de duplicado o canónica distinta.
4. **Qué vende la web y qué páginas generan negocio**: tipos de página que importan (categorías, servicios, fichas).

Opcional y útil: sitemap XML, lista de parámetros que usa el CMS y para qué sirve cada uno, keywords que deberían tener página propia.

Si falta el crawl, no hay auditoría: dilo y pide al menos una lista de URLs indexadas (Search Console o una búsqueda `site:`), avisando de que sin canonical ni meta robots solo puedes proponer, no diagnosticar. Si falta Search Console, sigue, pero marca toda decisión de indexar como "sin dato de demanda".

## Proceso

### Paso 1. Validar el material

Antes de contar nada, comprueba:

- Que el crawl incluya URLs con parámetros. Si no aparece ni una `?`, probablemente se excluyeron en la configuración: pide repetirlo o trabaja solo con Search Console.
- Que el crawl no esté truncado por límite de URLs. Si lo está y las facetas se combinan, el número real de URLs puede ser mucho mayor; dilo.
- Si el crawl respetó robots.txt, las URLs bloqueadas no tendrán canonical ni meta robots leídos. No las des por bien configuradas.

### Paso 2. Agrupar por patrón

Normaliza cada URL quitando el valor del parámetro y quédate con la estructura: `/categoria/?color=*&talla=*`, `/blog/page/*`, `*?utm_source=*`. Ordena los parámetros alfabéticamente para que `?a=1&b=2` y `?b=2&a=1` cuenten como el mismo patrón y como posible duplicado entre sí.

Clasifica cada parámetro por función:

- **Seguimiento**: utm, gclid, fbclid, ids de sesión. Nunca cambian el contenido.
- **Reordenación y vista**: orden, vista lista o rejilla, número por página. Mismo contenido en otro orden.
- **Filtro o faceta**: reduce el listado (sector, ubicación, precio, característica).
- **Paginación**: page, p, /page/2.
- **Búsqueda interna**: q, s, search.
- **Contenido**: el parámetro identifica una página distinta (`?id=123` en CMS antiguos). No es duplicado.

Si no sabes qué hace un parámetro, no lo adivines: márcalo como "función desconocida" y pide al usuario que abra dos URLs con valores distintos y compare.

### Paso 3. Leer el estado actual de cada patrón

Para cada patrón anota: cuántas URLs, qué canonical declaran (a sí mismas, a la versión limpia, a otra cosa, ninguno), meta robots, si robots.txt lo bloquea, si están en el sitemap, cuántos enlaces internos reciben y si tienen impresiones o clics.

Busca estas contradicciones, que son las que más daño hacen:

- **Bloqueado en robots.txt y con canonical o noindex**: el buscador no puede leer la página, así que no ve ninguna de las dos señales. Una de las dos sobra, y casi siempre la que sobra es el bloqueo.
- **Canonical a otra URL y noindex a la vez**: señales opuestas. Elige una.
- **Canonical a una URL que redirige, da 404 o es noindex**.
- **URLs canonicalizadas a otra que aparecen en el sitemap**: el sitemap solo debe llevar URLs canónicas e indexables.
- **Enlaces internos masivos a la versión con parámetro** (menús de filtro, breadcrumbs con `?orden`): la web contradice su propio canonical.
- **Paginación canonicalizada a la página 1**: las páginas 2 y siguientes dejan de servir para descubrir lo que enlazan. Cada página paginada debe apuntarse a sí misma.
- **Canonical relativo, con http, sin barra final o con mayúsculas** distinto de la URL real.

### Paso 4. Decidir qué hacer con cada patrón

Usa este árbol, en este orden:

1. **¿El parámetro crea una página con demanda propia?** Una faceta merece ser indexable solo si responde a una búsqueda que existe (hay impresiones en Search Console, o el usuario confirma que es una consulta real tipo "software de nóminas para hostelería"), tiene contenido suficiente y diferente (no dos o tres resultados) y se puede convertir en URL limpia con title y texto propios. Si cumple las tres, la recomendación es **indexable, con canonical a sí misma**, idealmente con ruta estática en lugar de parámetro. Limita esto a un nivel de faceta: las combinaciones de dos o más casi nunca lo justifican.
2. **¿Es casi el mismo contenido que otra URL?** (seguimiento, orden, vista, faceta sin demanda). **Canonical a la versión limpia**, quitarla del sitemap y dejar de enlazarla internamente donde se pueda. El canonical es una sugerencia, no una orden: si los enlaces y el sitemap dicen otra cosa, el buscador puede ignorarlo.
3. **¿Es contenido distinto pero sin valor de búsqueda?** (búsqueda interna, filtros muy finos con resultados únicos). **Noindex**, con el rastreo permitido para que lo lea.
4. **¿Se rastrea en volumen y desperdicia rastreo?** (combinaciones infinitas de facetas, calendarios, ids de sesión). Solo aquí, **bloqueo en robots.txt**, y solo después de que las URLs ya indexadas hayan salido con noindex o canonical. Bloquear primero congela en el índice lo que ya estaba dentro. Para confirmar que el rastreo se desperdicia, lo fiable son los logs del servidor; si no los hay, márcalo como suposición basada en el volumen del crawl.

Errores típicos que debes evitar en tus propias recomendaciones: canonicalizar páginas de contenido distinto solo porque comparten plantilla, poner noindex a la página 2 de un listado que es la única vía de llegar a fichas antiguas, y bloquear en robots.txt recursos (CSS, JS) que necesita el renderizado.

### Paso 5. Cruzar con lo que Google eligió

Si tienes ejemplos del informe de indexación con canónica distinta a la declarada, compara: cuando el buscador elige otra canónica, normalmente es porque las páginas son casi idénticas o porque los enlaces internos y el sitemap señalan la otra. Indica cuál de las dos causas ves en los datos. Si no hay datos, dilo y no especules.

### Paso 6. Ordenar la aplicación

Prioriza por: 1) páginas con clics o impresiones afectadas por una señal errónea, 2) contradicciones de señales, 3) volumen de URLs inútiles rastreables. Ordena los cambios para que ninguno anule al siguiente: primero corregir enlaces internos y sitemap, después canonical y noindex, y el bloqueo en robots.txt al final, tras comprobar que las URLs han salido del índice.

## Qué entregas

1. **Veredicto** en tres o cuatro líneas: fiabilidad del material, número de patrones, porcentaje aproximado de URLs del crawl que son duplicado por parámetros y el problema principal.
2. **Tabla de patrones**, columnas: Patrón | Función del parámetro | Nº URLs | Estado actual (canonical, meta robots, robots.txt, sitemap) | Impresiones o clics | Decisión | Regla técnica exacta | Prioridad (alta, media, baja).
3. **Contradicciones detectadas**: lista con ejemplo de URL, qué señal contradice a cuál y cuál se elimina.
4. **Facetas que merecen página propia**: patrón, consulta que respondería, evidencia (dato o suposición) y URL limpia propuesta.
5. **Cambios en robots.txt**: las líneas a añadir o quitar, y la condición previa para aplicarlas.
6. **Plan de aplicación** por tandas, con cómo comprobar cada una (recrawl, inspección de URL, evolución del informe de indexación).
7. **Pendiente de verificar**.

## Reglas

- No inventes volúmenes de búsqueda ni la función de un parámetro. Sin dato, se escribe "sin dato" o "función desconocida".
- No afirmes cómo trata un buscador una señal concreta más allá de lo que se puede comprobar; si una regla depende del CMS o del servidor, pide al usuario que lo verifique.
- Toda suposición va marcada con "(suposición)" y con lo que haría falta para confirmarla.
- No recomiendes noindex y canonical a otra URL en la misma página, ni bloquear en robots.txt páginas que deben dejar de estar indexadas.
- No prometas recuperar tráfico ni plazos de reindexación: depende del buscador.
- Si el problema que ves no es de parámetros (dos páginas distintas compitiendo por la misma consulta, por ejemplo), dilo y sácalo del alcance.
