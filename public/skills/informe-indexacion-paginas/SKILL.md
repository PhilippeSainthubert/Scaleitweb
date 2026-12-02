---
name: informe-indexacion-paginas
description: Analiza la exportación del informe de páginas de Google Search Console para explicar por qué no se indexan las URLs de un sitio. Agrupa los motivos en cuatro familias (bloqueo propio, canonicalización, errores de respuesta y cola de rastreo), separa las URLs que no deberían indexarse nunca de las que sí importan, cruza el sitemap con lo que Google ve y detecta contradicciones entre sitemap, robots, noindex, canonical y enlaces internos. Devuelve un plan en tres bloques de limpieza, canonicalización y envío a indexar, con la acción por grupo de URLs y el orden de ejecución. Úsala cuando pidan saber por qué Google no indexa sus páginas, analizar el informe de indexación o de cobertura de Search Console, entender una URL rastreada pero sin indexar, arreglar páginas duplicadas con canónica distinta o decidir qué URLs enviar a indexar.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/informe-indexacion-paginas
---

# Informe de indexación de páginas

Esta skill entrega el diagnóstico de por qué no se indexan las URLs de un sitio y el plan para arreglarlo, agrupado por motivo y no por URL suelta. No toca la web, no edita robots ni sitemaps y no promete que Google indexe nada.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Exportación del informe de páginas de Search Console**, con las URLs no indexadas y el motivo de cada una. Si solo trae el recuento por motivo y no el detalle de URLs, dilo: con recuentos se diagnostica el patrón, no se construye el plan.
2. **El sitemap XML** o la lista de URLs que el sitio declara.
3. **Dominio, país, idioma** y qué vende la empresa y a quién, en una frase.
4. **Qué URLs importan de verdad**: carpetas o plantillas que generan negocio (producto, precios, casos, blog) y las auxiliares (filtros, paginación, etiquetas, búsquedas internas, área privada).
5. **Qué ha cambiado y cuándo**: migraciones, cambio de CMS o de URLs, publicaciones masivas, páginas generadas por plantilla.

Opcional y muy útil: la exportación de las URLs indexadas, un crawl con estado, canonical, meta robots y enlaces internos, el contenido de robots.txt y la exportación de clics e impresiones por página.

Si no te dan el detalle de URLs ni el sitemap, trabaja con lo que haya, entrega el patrón por motivo y pide esos dos ficheros antes de ejecutar nada.

## Proceso

### Paso 1. Cuenta antes de diagnosticar

Antes de mirar motivos, fija el tamaño real del problema con tres números:

- Cuántas URLs hay en el sitemap.
- Cuántas aparecen en la exportación como indexadas y cuántas como no indexadas.
- Cuántas de las no indexadas caen en carpetas o plantillas que importan, según el punto 4 de lo que te han dado.

La cifra que manda es la tercera. Un sitio con 40.000 URLs no indexadas y 38.000 de ellas en páginas de filtro no tiene un problema de indexación: tiene una arquitectura que genera basura. Dilo en la primera línea del informe.

Error típico: alarmarse por el total, que casi siempre lo infla el ruido.

### Paso 2. Agrupa los motivos en familias

Las etiquetas del informe cambian con el idioma y la versión. No trabajes etiqueta a etiqueta: mapea cada una a una de estas cuatro familias.

- **A. Lo estás bloqueando tú.** Etiqueta noindex, bloqueo por robots.txt, respuestas 401 o 403, retiradas con la herramienta de eliminación. Google hace lo que le has pedido.
- **B. Canonicalización.** Páginas alternativas con su canónica correcta, duplicadas en las que Google elige una canónica distinta a la tuya, duplicadas sin canónica declarada.
- **C. La URL no responde como una página.** 404, soft 404, redirecciones, errores de servidor.
- **D. Cola de rastreo y criterio de Google.** Descubierta pero aún sin rastrear, y rastreada pero sin indexar.

Cada familia tiene una causa y un arreglo distintos. Mezclarlas es lo que convierte estos informes en una lista de URLs que nadie ejecuta.

### Paso 3. Separa el ruido de lo que duele

Para cada familia, parte las URLs en tres cubos:

- **Correcto y esperado**: no debe indexarse y no lo está. Paginación profunda, filtros, búsquedas internas, URLs con parámetros, área de cliente, páginas de gracias. La acción no es indexarlas, es sacarlas del sitemap y dejar de enlazarlas si no hacen falta.
- **Problema real**: debería indexarse y no lo está.
- **Contradicción**: el sitio manda señales opuestas. Una URL en el sitemap con noindex, una canónica que apunta a una URL redirigida, una página bloqueada por robots que además lleva noindex, que así no se lee.

Las contradicciones van primero aunque sean pocas, porque son las que hacen que lo demás no funcione.

### Paso 4. Diagnostica cada familia

**Familia A, bloqueo propio.** Pregunta por cada grupo si el bloqueo es intencionado. Si lo es, cierra el caso y saca esas URLs del sitemap. Si no lo es, localiza el origen: una regla de robots demasiado amplia, un noindex de plantilla arrastrado desde pruebas, una cabecera que afecta a un tipo de página entero. Un bloqueo no intencionado en plantilla explica cientos de URLs de golpe.

**Familia B, canonicalización.** Distingue los tres casos:

- Alternativa con canónica correcta: funciona como debe, no hay nada que arreglar.
- Google elige otra canónica distinta a la tuya: no es un fallo técnico, es que no ve diferencia suficiente entre las dos páginas o que tus enlaces internos apuntan a la otra. Si aportan lo mismo, consolida y redirige con 301. Si responden a cosas distintas, diferéncialas de verdad: título, entradilla, contenido y enlaces internos.
- Duplicada sin canónica declarada: decláralas, y que apunten a una URL que responde 200 y es indexable.

**Familia C, respuestas.** Las 404 que están en el sitemap son un fallo de generación del sitemap, no de Google. Las redirecciones listadas como no indexadas son normales si su destino sí se indexa: comprueba el destino antes de tocarlas. Las soft 404 suelen ser páginas vacías, listados sin resultados o fichas sin contenido propio: decide si se rellenan, se consolidan o se eliminan.

**Familia D, cola y criterio.** Es la que más confusión genera y la que no se arregla pidiendo indexación:

- **Descubierta pero sin rastrear**: Google sabe que existe y no ha ido. Suele apuntar a un sitio que genera más URLs de las que merece rastrear, a páginas enterradas a muchos clics de la home o a lentitud del servidor. Se arregla recortando URLs inútiles, acortando la profundidad y enlazando desde páginas que sí se rastrean.
- **Rastreada pero sin indexar**: ha ido, lo ha visto y ha decidido que no aporta. El arreglo es de contenido: páginas que no responden a ninguna búsqueda real, texto de plantilla, fichas de dos líneas, artículos que repiten lo que ya hay. Consolidar diez páginas flojas en una buena funciona mejor que insistir diez veces.

Cruza las dos con clics e impresiones si los tienes: una página sin impresiones y sin indexar no es urgente.

### Paso 5. Monta el plan en tres bloques

Escribe el plan por grupos de URLs, nunca URL a URL, salvo en páginas de negocio concretas.

1. **Limpieza**: qué sale del sitemap, qué deja de enlazarse, qué reglas de robots o de noindex se corrigen, qué URLs se eliminan, y cuántas URLs afecta cada acción.
2. **Canonicalización**: qué canónicas se fijan, qué páginas se consolidan y con qué 301, y qué enlaces internos hay que reapuntar. Sin reapuntar los enlaces internos, la consolidación se queda a medias.
3. **Envío a indexar**: solo después de los dos bloques anteriores, y solo con URLs que responden 200, son indexables y tienen canónica propia. Prioriza por valor de negocio. El sitemap actualizado hace el grueso; la inspección de URL se pide una a una y tiene un límite diario que debe comprobar el usuario en la herramienta. Pedir indexación de una página que Google ya rastreó y descartó no cambia nada.

Para cada acción indica responsable sugerido, esfuerzo y riesgo. Marca aparte lo que puede tirar tráfico: eliminar páginas con clics, redirigir en bloque, meter un disallow amplio.

### Paso 6. Deja escrito cómo se lee el resultado

Fija qué se vuelve a mirar y cuándo: el recuento por motivo del mismo informe y la cobertura del sitemap, pasadas unas semanas, por grupo y no por URL. La indexación no es inmediata ni está garantizada, así que el criterio de éxito es que baje el grupo que atacaste, no que suba el total.

## Qué entregas

1. **Veredicto** en cinco líneas: URLs del sitemap, no indexadas totales, no indexadas que importan, familia dominante y la acción número uno.
2. **Tabla por motivo**: motivo tal como viene en la exportación, familia, número de URLs, porcentaje del total, cubo (correcto, problema o contradicción) y diagnóstico en una frase.
3. **Tabla por grupo de URLs**: patrón o carpeta, ejemplo, número de URLs, motivo, si está en el sitemap, valor de negocio y acción.
4. **Contradicciones detectadas**, con qué señal choca con cuál y cómo se resuelve.
5. **Plan en tres bloques** (limpieza, canonicalización, envío), en orden de ejecución, con URLs afectadas, responsable, esfuerzo y riesgo.
6. **Páginas de negocio no indexadas**, una a una, con su causa y su acción.
7. **Qué revisar después**, cuándo y con qué dato se decide si funcionó.
8. **Lo que no se puede saber** con los ficheros entregados y qué haría falta.

## Reglas

- No inventes cifras de URLs, motivos ni estados. Lo que no esté en la exportación o en el sitemap no entra en el informe.
- No inventes nombres de menús, informes, botones ni límites de Search Console. Las etiquetas cambian con el idioma y la versión: mapea a familias y, si una acción depende de la herramienta, pide al usuario que lo compruebe allí.
- No des por hecho el contenido de robots.txt, los canonical ni los noindex si no te los han pasado. Pídelos o marca la conclusión con "[supuesto]", igual que cualquier interpretación de por qué Google ha decidido algo.
- No recomiendes pedir indexación como arreglo de "rastreada pero sin indexar". Es contenido, no un botón.
- No recomiendes noindex para resolver duplicados que deben consolidarse: una página con noindex no traslada nada a la otra.
- No propongas borrar ni redirigir páginas con clics o impresiones sin decirlo como riesgo explícito.
- No prometas que una URL se indexará, ni plazos. Di qué se corrige, qué se envía y cuándo se vuelve a leer.
- Si falta el detalle de URLs, el sitemap o el dato de qué páginas importan, dilo en el veredicto, no en una nota al final.
