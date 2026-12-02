---
name: auditoria-tecnica-crawl
description: Convierte el export CSV de un crawler (Screaming Frog, Sitebulb u otro) en una auditoría SEO técnica ejecutable. Valida primero que el crawl sea válido, reparte las URLs en estados de indexación, agrupa los miles de filas del export en incidencias por causa y no por URL, y prioriza cada una por su impacto en indexación y en tráfico. Devuelve una lista corta de incidencias con responsable, esfuerzo en tallas, corrección concreta y forma de comprobar que está arreglada. Úsala cuando pidan hacer una auditoría SEO técnica paso a paso, analizar un export de Screaming Frog o de Sitebulb, revisar errores de rastreo e indexación de una web, o priorizar problemas técnicos de SEO para pasárselos a desarrollo.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/auditoria-tecnica-crawl
---

# Auditoría técnica desde export de crawl

Esta skill convierte el export de un crawler en una lista corta de incidencias técnicas agrupadas por causa, priorizadas por impacto en indexación y tráfico, cada una con responsable, esfuerzo y corrección. No rastrea el sitio, no toca código y no promete recuperar posiciones.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Export del crawl en CSV**, el de URLs HTML internas. Lo mínimo útil por URL: dirección, código de respuesta, si es indexable y por qué no lo es, canonical, meta robots, destino de la redirección, title, H1, profundidad de clic y número de enlaces internos entrantes.
2. **Export de enlaces entrantes** de las URLs con error, si tu herramienta lo da aparte. Sin él no se sabe quién enlaza a cada 404, y arreglar el enlace es lo que importa.
3. **Cómo se hizo el crawl**: URL de inicio, si respetó robots.txt, si renderizó JavaScript, user agent, si incluyó subdominios y parámetros, y si llegó al límite de URLs configurado.
4. **Dominio, país e idioma**, qué vende la empresa y cuáles son las URLs que generan negocio.
5. **Tecnología y equipo**: CMS, si el contenido se pinta en cliente, si hay CDN, y quién puede tocar plantillas, servidor y contenido.

Opcional y muy útil: export de Search Console por página con clics e impresiones, el sitemap, el informe de indexación, un crawl anterior para comparar y la lista de parámetros de URL conocidos.

Si no hay crawl, no lo simules: pide el export. Si no hay datos de Search Console, dilo en la primera línea, porque sin tráfico por URL la priorización se apoya en indicadores indirectos (profundidad, enlaces internos, tipo de página) y es más débil.

## Proceso

### Paso 1. Valida el crawl antes de leerlo

Un crawl mal configurado produce una auditoría entera de incidencias falsas. Antes de contar nada:

- Compara el número de URLs del crawl con las del sitemap y con las que tienen impresiones. Una diferencia grande significa que el crawl se quedó corto o que el sitemap no refleja el sitio.
- Si el total coincide con el límite de URLs configurado, el crawl está truncado. Lo que no aparece no es "no existe", es "no se rastreó".
- Si el sitio pinta el contenido con JavaScript y el crawl no renderizó, verás títulos vacíos, cero enlaces internos y contenido fino a miles. Eso no es una incidencia, es la configuración.
- Si el crawl ignoró robots.txt, las URLs bloqueadas aparecen como páginas normales.
- Separa lo que no debería estar: staging, subdominios ajenos, calendarios o filtros que generan URLs infinitas.

Error típico: abrir el CSV y empezar a contar 404 sin saber qué se rastreó.

### Paso 2. Reparte todas las URLs en estados de indexación

Monta una tabla con todas las URLs, cada una en un estado y solo uno: indexable, bloqueada por robots, con noindex, canonicalizada a otra, redirección, error de cliente o error de servidor.

- Calcula el porcentaje de indexables sobre el total y, sobre todo, sobre las URLs que quieres que se indexen.
- Si menos del 60% del crawl es indexable, el problema es de arquitectura y de rastreo, no de páginas sueltas, y va primero.
- Cruza con el sitemap: una URL en el sitemap que no es indexable es una contradicción, y es prioritaria porque le estás pidiendo al buscador que indexe lo que tú mismo bloqueas.
- Cruza con los clics: cualquier URL con clics o impresiones que hoy no sea indexable es prioridad máxima, sin discusión.

Cuidado: no indexable no significa mal. Facetas, filtros, login y páginas de proceso deben quedar fuera. Lo que importa es si está fuera lo que debería estar dentro, y al revés.

### Paso 3. Agrupa por causa, no por URL

Un export de 12.000 filas no son 12.000 incidencias. Busca el patrón: misma plantilla, misma carpeta, mismo parámetro, mismo tipo de página. "4.100 URLs con title duplicado, todas paginaciones de categoría de la misma plantilla" es una incidencia. Cuatro mil filas no son accionables.

Para cada grupo anota: síntoma, número de URLs, tres a cinco ejemplos, qué tienen en común y dónde se origina (plantilla, configuración del servidor, ajuste del CMS o contenido escrito a mano).

Regla dura: si no puedes señalar dónde se genera, la incidencia no está lista para asignársela a nadie.

### Paso 4. Rastreo desperdiciado y redirecciones

- **4xx con enlaces internos entrantes**: lo que se arregla es el enlace, no el 404. Ordena por número de enlaces que apuntan a cada uno.
- **Bucles de redirección**: prioridad máxima. **Cadenas**: solo importan si son largas o si están en plantillas y navegación.
- **3xx enlazados internamente**: actualiza el enlace al destino final. Si está en el menú o en el pie, el arreglo es barato y toca todo el sitio.
- **5xx**: avisa y no sigas interpretando esa parte del crawl. Puede ser capacidad, CDN o el propio rastreo, y cambia según cuándo se haga.
- **Parámetros y facetas** que multiplican URLs indexables. Aunque no "rompan" nada, se llevan rastreo y dispersan señales.

### Paso 5. Duplicación y señales contradictorias

- Canonical a sí misma es lo normal. Si apunta a otra URL, comprueba que esa responda 200 y sea indexable: canonical a una redirección o a un 404 es una señal rota.
- Marca las contradicciones: noindex junto a canonical hacia otra página, canonical hacia una URL bloqueada por robots, sitemap que incluye lo que la plantilla excluye.
- Title y H1 duplicados son un síntoma, no la causa. Mira si debajo hay paginación, parámetros, variantes de idioma sin referencia cruzada o contenido realmente repetido.
- Si hay varios idiomas o países, comprueba que las URLs referenciadas entre sí existan, respondan 200 y sean indexables. Si el export no trae esa información, dilo y no opines.

### Paso 6. Arquitectura: profundidad y huérfanas

- Reparte las URLs por profundidad de clic. Páginas de negocio a cuatro clics o más son una incidencia de enlazado interno, no un detalle.
- Huérfanas: aparecen en el sitemap o en Search Console pero no se llegó a ellas siguiendo enlaces. Solo son fiables si el crawl fue completo y empezó en la home, lo que decidiste en el paso 1.
- URLs con cero o un enlace interno entrante que sí tienen impresiones: suele ser lo más barato de toda la auditoría.

Esto no son errores, es estructura, y casi siempre rinde más que limpiar trescientos 404 de hace dos años.

### Paso 7. Prioridad, esfuerzo y responsable

Prioridad por lo que impide o desperdicia, no por lo que se ve feo:

- **P0**: impide indexar o rastrear páginas que traen tráfico o ingresos, o rompe algo en todo el sitio.
- **P1**: afecta a una sección con tráfico, o desperdicia rastreo a escala.
- **P2**: mejora real pero acotada.
- **P3**: higiene.

Esfuerzo en tallas, no en horas, salvo que el usuario te dé su referencia: **S** es un cambio en una plantilla, una regla de servidor o un ajuste de configuración; **M**, varias plantillas o lógica nueva; **L**, migración, cambio de sistema o trabajo manual sobre cientos de páginas.

El multiplicador decisivo es dónde se origina. Arreglar en plantilla un fallo que afecta a 5.000 URLs es S. Corregir 5.000 títulos a mano es L. Mismo síntoma, décuple coste, y lo decide el paso 3.

Responsable, uno y con nombre de función: desarrollo (plantillas y front), infraestructura (servidor, CDN, redirecciones, robots), SEO (ajustes del CMS, canonical, sitemap), contenido (textos y títulos uno a uno) o negocio (si la decisión es qué secciones deben existir). Una incidencia sin responsable claro no se hace.

### Paso 8. Corta la lista

Quince incidencias como máximo en la tabla principal, ordenadas por prioridad y, a igualdad, por esfuerzo. El resto va a un anexo de higiene. Una auditoría de ochenta puntos no la ejecuta nadie.

Marca aparte lo que no se puede confirmar solo con el crawl y necesita abrir la web, el informe de indexación o los registros del servidor.

## Qué entregas

1. **Veredicto** en cinco líneas: validez del crawl, porcentaje de URLs indexables, número de incidencias P0 y P1, el problema número uno y qué se puede ejecutar esta semana.
2. **Validez del crawl**: cómo se hizo, qué cubre, qué quedó fuera y qué sesga el análisis.
3. **Tabla de estados**: estado, número de URLs, porcentaje del total, cuántas están en el sitemap y cuántas tienen clics.
4. **Tabla de incidencias** (15 como máximo): id, incidencia, dónde se origina, URLs afectadas, URLs afectadas con tráfico, tres ejemplos, prioridad, esfuerzo, responsable, corrección concreta y cómo se comprueba que está resuelta.
5. **Plan por tandas**: esta semana, este mes y backlog.
6. **Anexo de higiene**: lo que queda fuera de las quince, en una línea cada cosa.
7. **Pendiente de verificar**: lo que el crawl no puede confirmar y qué dato lo resolvería.

## Reglas

- No inventes URLs, códigos de respuesta ni cifras. Lo que no está en el export no existe en el informe.
- No inventes nombres de columnas, menús ni opciones de Screaming Frog, Sitebulb ni de ningún crawler. Identifica las columnas por lo que contienen y, si falta alguna, dilo y sigue con el resto.
- Marca con "[supuesto]" toda conclusión que no salga de los datos: lo que venga de abrir la web, de lo que te han contado o de lo que suele pasar.
- No listes URL a URL lo que es una sola causa.
- No subas a P0 lo que no impide indexar ni afecta a páginas con tráfico, por mucho que destaque en el export.
- No recomiendes noindex, disallow ni canonicals masivos sin decir qué pasa con el tráfico que hoy reciben esas URLs.
- Si el crawl está truncado, sin renderizar o fuera de alcance, dilo en el veredicto y no en una nota al final.
- No des cifras de tráfico recuperado ni plazos de resultados. Di qué se arregla, quién lo arregla y cómo se comprueba.
- No conviertas esto en otra auditoría: rendimiento, enlaces externos y calidad editorial solo entran si están en el export, y aun así van al anexo.
