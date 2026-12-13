---
name: auditoria-logs-servidor-seo
description: Analiza un export de logs de servidor, o en su defecto el informe de estadísticas de rastreo de Search Console, para saber qué URLs rastrea de verdad Googlebot, cuántas peticiones se van en páginas sin valor (parámetros, redirecciones, errores, buscador interno, filtros) y qué plantillas importantes quedan sin visitar. Cruza los logs con un export de crawl y con los clics por URL para separar el desperdicio real del ruido, y entrega acciones priorizadas por plantilla. Úsala cuando pidan analizar logs de servidor para SEO, auditar el presupuesto de rastreo, saber qué rastrea Googlebot, entender por qué Google no visita ciertas páginas o revisar las estadísticas de rastreo.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/auditoria-logs-servidor-seo
---

# Auditoría de logs de servidor para SEO

Esta skill entrega un diagnóstico del rastreo de Googlebot por plantilla, con el desperdicio cuantificado y las acciones ordenadas. No rastrea la web, no accede al servidor y no hace la auditoría técnica completa: trabaja con los ficheros que le den.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Logs de acceso del servidor** de al menos dos semanas seguidas, mejor cuatro o más. Basta con las líneas cuyo user agent contenga "Googlebot": pide al usuario que las filtre antes, porque el log completo trae IPs de visitantes reales y suele pesar demasiado. Campos mínimos: fecha y hora, IP, método, URL solicitada, código de respuesta y user agent. Útiles: bytes, tiempo de respuesta y host.
2. **Export de crawl** de la web (cualquier crawler) con URL, código, indexabilidad, canonical y profundidad.
3. **Qué páginas generan negocio**: plantillas o carpetas que importan (servicios, productos, casos, contacto).

Opcional y muy útil: clics e impresiones por URL de Search Console de los mismos meses, el sitemap, y si hay CDN o caché delante del servidor.

Si no hay logs, trabaja con el informe de estadísticas de rastreo de Search Console (lo que el usuario exporte o copie) y avisa en la primera línea: ese informe da totales y una muestra de URLs, no el listado completo, así que las cifras por plantilla serán aproximadas. Si no hay export de crawl, no podrás detectar plantillas sin visitar: dilo y limita la entrega al desperdicio.

## Proceso

### Paso 1. Comprueba que el log cuenta toda la historia

Antes de contar nada, revisa:

- **Periodo**: fechas de inicio y fin, y días sin líneas. Un hueco de tres días suele ser rotación de logs, no que Google dejara de venir.
- **Origen**: si hay CDN, el log del servidor de origen solo ve lo que no se sirvió desde caché. Una plantilla puede parecer poco rastreada porque la caché responde por ella. Pregunta o márcalo como límite.
- **Hosts**: si llegan varios dominios o subdominios en el mismo fichero, sepáralos.

Si el log no sirve para la pregunta, dilo y no sigas con cifras inventadas a partir de él.

### Paso 2. Quédate solo con Googlebot verificado

Cualquiera puede poner "Googlebot" en el user agent. Google documenta dos formas de comprobarlo: DNS inverso de la IP (debe resolver a un dominio de Google y volver a la misma IP) o comparar con los rangos de IP que publica. Si no puedes comprobarlo, pide al usuario que lo haga sobre la lista de IPs únicas, que suele ser corta.

Separa:

- Googlebot smartphone y Googlebot escritorio. En un sitio con indexación móvil, el grueso debería ser smartphone.
- Otros rastreadores de Google (imágenes, anuncios y similares). Se cuentan aparte y no entran en el presupuesto de páginas.
- Impostores: se excluyen y se informa cuántos hay.

Si no hay verificación posible, trabaja con el user agent y marca todas las cifras como "sin verificar".

### Paso 3. Normaliza y asigna plantilla a cada URL

- Separa ruta y parámetros en columnas distintas. Cuenta qué parámetros aparecen y cuántas peticiones arrastra cada uno.
- Asigna cada URL a una plantilla por patrón de ruta: `/blog/*`, `/servicios/*`, `/productos/*`, paginación, filtros, buscador interno, etiquetas, autor, recursos (JS, CSS, imágenes, fuentes), API y otros. Enseña los patrones que usas para que el usuario los corrija.
- Los recursos no son desperdicio por definición: Google los necesita para renderizar. Solo lo son si dan error o hay versiones duplicadas por parámetros de caché.

Error típico: analizar URL a URL. Diez mil filas suelen ser ocho plantillas y cuatro parámetros.

### Paso 4. Mide el desperdicio

Clasifica cada petición de Googlebot a páginas (sin recursos) en una sola categoría, por este orden de prioridad:

| Categoría | Cómo se detecta |
|---|---|
| Error de servidor | Código 5xx |
| No encontrada | 404 o 410 |
| Redirección | 3xx |
| Parámetros sin valor | URL con parámetros de orden, sesión, rastreo o filtro que no tiene versión indexable propia |
| Espacio infinito | Buscador interno, calendarios, combinaciones de filtros, paginación sin fin |
| No indexable | 200 pero con noindex o canonical a otra URL, según el crawl |
| Valor | 200 e indexable |

Calcula el porcentaje de cada categoría, en total y por plantilla. Para decidir si importa, mira el tamaño del sitio, no un umbral universal. En una web de pocos miles de URLs, Google suele llegar a todo y el desperdicio rara vez frena nada: ahí importan los errores y las páginas que no visita. En sitios grandes o con filtros, una categoría de desperdicio que se come más peticiones que las plantillas de negocio es el hallazgo principal.

Para cada patrón de desperdicio, busca su origen: enlace interno en el menú o en los filtros, sitemap desactualizado, redirecciones de una migración antigua, enlaces externos. Sin origen no hay arreglo.

### Paso 5. Encuentra lo que Google no visita

Cruza tres listas: URLs indexables del crawl, URLs con peticiones de Googlebot en el periodo y, si lo hay, URLs con clics.

Por plantilla calcula: URLs indexables conocidas, cuántas recibieron al menos una visita, porcentaje de cobertura, peticiones medias por URL y días desde la última visita (mediana).

Señales a interpretar:

- **Plantilla de negocio con cobertura baja**: revisa profundidad de clic, enlaces internos y si está en el sitemap. Suele ser un problema de descubrimiento, no de presupuesto.
- **URLs con clics y sin visitas en semanas**: prioridad alta, cualquier cambio en ellas tardará en verse.
- **URLs en logs que no aparecen en el crawl**: huérfanas o restos antiguos. Decide si deben existir.

No confundas "rastreada" con "indexada". El log dice que Google pidió la página, no que la indexara.

### Paso 6. Revisa la salud del servidor

- Picos de 5xx o de 429 por día: Google reduce el ritmo si el servidor falla o va lento. Cruza con despliegues o incidencias que conozca el usuario.
- Tiempo de respuesta por plantilla, si está en el log. Señala las plantillas claramente más lentas que la media del sitio.
- Si hay estadísticas de rastreo de Search Console, compara su tendencia con la de los logs. Si no cuadran, revisa CDN, hosts mezclados y periodo.

### Paso 7. Prioriza las acciones

Ordena por: afecta a plantillas de negocio, número de peticiones en juego, esfuerzo. Criterios para elegir el arreglo:

- El desperdicio que nace de enlaces internos se arregla quitando o cambiando el enlace. Es lo primero.
- `Disallow` en robots.txt para espacios infinitos que no deben indexarse. Advierte que una URL bloqueada no se rastrea, así que Google no verá un noindex que tenga, y puede seguir indexada si tiene enlaces.
- Un canonical no evita el rastreo: reduce duplicados en el índice, no peticiones.
- Redirecciones: actualizar los enlaces internos para que apunten al destino final.
- Sitemap solo con URLs 200 indexables y fechas de modificación reales.
- Plantillas sin visitar: enlaces internos desde páginas que sí se rastrean y reducir profundidad.

## Qué entregas

1. **Veredicto** en cuatro líneas: periodo y fuente, si Googlebot está verificado, porcentaje de peticiones a páginas de valor y el problema principal.
2. **Calidad de los datos**: tabla con comprobación, resultado y efecto en el análisis.
3. **Reparto de peticiones**: tabla con categoría, peticiones, porcentaje y ejemplo de URL.
4. **Rastreo por plantilla**: tabla con plantilla, URLs indexables, URLs visitadas, cobertura, peticiones, porcentaje de desperdicio y mediana de días desde la última visita.
5. **Patrones de desperdicio**: hasta diez, con patrón, peticiones, origen probable y arreglo.
6. **Páginas de negocio sin visitar**: lista con URL o patrón, clics si los hay y causa probable.
7. **Plan de acción**: hasta diez acciones con causa, plantilla, peticiones afectadas, responsable (contenido, desarrollo, sistemas), esfuerzo S, M o L y cómo comprobar en el siguiente log que funcionó.
8. **Pendiente de verificar**.

## Reglas

- No inventes cifras de peticiones, cobertura ni tiempos. Si un dato no está en los ficheros, no hay número.
- No afirmes que una URL está indexada o desindexada a partir del log.
- No prometas más tráfico por reducir desperdicio. Como mucho, más rastreo de lo que importa.
- No recomiendes bloquear en robots.txt nada que tenga clics sin avisar del efecto.
- Marca como "supuesto" cada patrón de plantilla y cada origen de desperdicio que no hayas confirmado con el crawl.
- Si el usuario pega logs con IPs de visitantes, no las repitas en la respuesta.
