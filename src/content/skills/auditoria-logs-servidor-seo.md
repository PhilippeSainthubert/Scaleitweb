---
title: "Cómo analizar logs de servidor para SEO: skill de auditoría"
description: "Skill que analiza tus logs de servidor para SEO: qué rastrea Googlebot, cuánto rastreo se pierde en URLs sin valor y qué plantillas no visita."
nombre: "Auditoría de logs de servidor para SEO"
tema: seo
pubDate: 2026-12-13
necesita:
  - "Logs de acceso filtrados por Googlebot, de dos semanas o más"
  - "Export de crawl con código, indexabilidad y canonical"
  - "Qué plantillas o carpetas generan negocio"
  - "Clics por URL de Search Console, si los tienes"
  - "Estadísticas de rastreo de Search Console si no hay logs"
entrega: "Un diagnóstico del rastreo de Googlebot por plantilla, con el porcentaje de peticiones desperdiciadas y su origen, las páginas de negocio que Google no visita y un plan de hasta diez acciones con responsable, esfuerzo y forma de comprobarlas."
herramientas: ["Logs de servidor", "Google Search Console", "Export de crawl", "Hoja de cálculo"]
preguntas:
  - p: "¿Por qué hay que verificar que las visitas son de Googlebot?"
    r: "Porque cualquier bot puede poner Googlebot en su user agent. Si no se comprueba la IP, las cifras mezclan a Google con rastreadores que se hacen pasar por él, y el desperdicio que calculas puede no ser de Google."
  - p: "¿Sirve si solo tengo el informe de estadísticas de rastreo de Search Console?"
    r: "Sirve para una lectura aproximada, y la skill lo avisa al principio. Ese informe da totales y una muestra de URLs, no el listado completo de peticiones, así que el reparto por plantilla queda estimado."
  - p: "¿Tiene sentido analizar logs en una web B2B pequeña?"
    r: "Menos de lo que parece. En una web de pocos miles de URLs Google suele llegar a todo, y lo útil de los logs es ver errores, redirecciones y páginas de negocio que tardan en recibir visita, no recortar presupuesto de rastreo."
  - p: "¿Puedo pegar el log completo?"
    r: "Mejor no. Filtra antes las líneas de Googlebot: el log completo pesa mucho y trae IPs de visitantes reales, que no necesitas compartir con ningún asistente."
---

Para analizar logs de servidor para SEO hay que aislar las peticiones reales de Googlebot, agruparlas por plantilla y cruzarlas con un crawl de la web. Esta skill hace ese trabajo con los ficheros que le das: te dice qué rastrea Google, cuántas peticiones se van en URLs sin valor y qué plantillas importantes apenas visita, con las acciones ordenadas.

Compensa en webs con muchas URLs, filtros, parámetros o una migración reciente, y en cualquier web donde el contenido nuevo tarda en aparecer y no sabes si Google ni siquiera lo ha pedido.

## Para qué sirve

Un crawler te dice lo que hay en tu web. Search Console te dice lo que Google ha indexado. Ninguno de los dos te dice a qué dedica Google sus visitas, y eso solo está en los logs del servidor.

Cuando se hace a mano, el análisis suele torcerse en los mismos puntos. Se cuenta todo lo que dice "Googlebot" en el user agent sin comprobar que lo sea. Se analiza URL a URL y se acaba con una hoja de cincuenta mil filas que no lleva a ninguna decisión. Se mira el log de origen sin saber que hay una CDN delante sirviendo la mitad de las peticiones. Y se confunde rastreo con indexación: que Google pida una página no significa que la indexe.

Con un prompt suelto pasa algo parecido. El asistente cuenta códigos de respuesta y te da un resumen por estado, pero no sabe qué URLs son de negocio, no tiene el crawl para ver qué páginas nunca se visitan y no busca de dónde sale cada patrón de desperdicio. Sin el origen no hay arreglo.

## Cómo trabaja

Primero comprueba que el log sirve: periodo, días sin datos, hosts mezclados y si hay caché o CDN que oculte peticiones. Si los datos no responden a la pregunta, lo dice antes de dar ninguna cifra.

Después se queda solo con Googlebot verificado por IP, separa smartphone de escritorio y deja aparte el resto de rastreadores de Google y a los impostores.

Luego asigna cada URL a una plantilla por patrón de ruta y separa los parámetros. Es el paso que convierte miles de filas en ocho o diez grupos con los que se puede decidir algo.

Con eso clasifica cada petición en errores, redirecciones, parámetros sin valor, espacios infinitos, páginas no indexables y páginas de valor, y busca el origen de cada patrón: el menú, los filtros, el sitemap, redirecciones viejas. Después cruza logs, crawl y clics para encontrar las plantillas de negocio que Google apenas visita, que en webs pequeñas suele ser el hallazgo más útil.

El orden importa: si los datos no son fiables, todo lo demás sobra, y sin plantillas no hay forma de priorizar. Si después quieres revisar el resto de la parte técnica, el siguiente paso natural es la [auditoría técnica desde export de crawl](/skills/auditoria-tecnica-crawl), y si te preocupa que las páginas rastreadas no acaben en el índice, el [informe de indexación de páginas](/skills/informe-indexacion-paginas).

## Un ejemplo

```text
Usa la skill de auditoría de logs de servidor para SEO.

Adjunto los logs de acceso de las últimas cuatro semanas,
filtrados por user agent con "Googlebot". Formato combinado
de Apache, un solo host (www). Tenemos CDN delante, pero
estos logs son del servidor de origen.

Adjunto también el crawl completo de la web (unas 9.000
URLs) con indexabilidad y canonical, y el export de
Search Console por página de los últimos tres meses.

Somos una empresa de software B2B. Lo que importa es
/soluciones/*, /sectores/*, /casos/* y el blog. Tenemos
filtros en /recursos/ que generan URLs con parámetros.
```

Devuelve el veredicto con el porcentaje de peticiones que van a páginas de valor, una tabla con la calidad de los datos y el límite que pone la CDN, el reparto de peticiones por categoría, una tabla de rastreo por plantilla con cobertura y días desde la última visita, los patrones de desperdicio con su origen probable, la lista de páginas de negocio sin visitar y un plan de acciones con responsable y forma de comprobarlas en el siguiente log.

## Cuándo no usarla

Si no tienes acceso a los logs ni al informe de estadísticas de rastreo, no hay nada que analizar: la skill no se conecta a tu servidor. Si tu web tiene unas pocas decenas de páginas, revisar el informe de indexación te dará más que los logs. Si lo que quieres saber es si los bots de IA pueden leer tu web, la pregunta es otra y la resuelve la [auditoría de acceso de los bots de IA](/skills/auditoria-rastreo-bots-ia). Y no esperes que reducir el desperdicio traiga tráfico por sí solo: como mucho, hace que Google dedique más visitas a lo que importa.
