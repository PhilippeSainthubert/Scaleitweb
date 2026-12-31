---
title: "Análisis de logs SEO: herramientas y cómo leerlos en una web B2B"
description: "Search Console, Screaming Frog Log File Analyser, JetOctopus, Oncrawl y Botify comparados con precios de diciembre de 2026, y qué mirar en los logs de una web B2B."
pubDate: 2026-12-31
author: "Philippe Saint-Hubert"
cluster: "seo"
tags: ["SEO técnico", "logs", "Search Console", "rastreo", "bots de IA"]
---

Para el análisis de logs SEO de una web B2B de unos pocos miles de URLs bastan dos herramientas: el informe de Estadísticas de rastreo de Search Console, gratis, y Screaming Frog Log File Analyser, que cuesta 99 £ al año por usuario. Las plataformas como JetOctopus, Oncrawl o Botify tienen sentido cuando hay cientos de miles de URLs o quieres vigilar el rastreo todos los días sin subir ficheros a mano.

En B2B el objetivo casi nunca es el "presupuesto de rastreo". Es comprobar tres cosas: que Google pide las páginas que venden, que no encuentra errores ni redirecciones por el camino y que los bots de IA que te pueden citar llegan a leer el contenido. Los precios de abajo están sacados hoy, 31 de diciembre de 2026, de las páginas oficiales.

## Tabla comparativa de herramientas de análisis de logs

| Herramienta | Para qué sirve | Precio de entrada (dic. 2026) | Punto fuerte | Punto débil |
|---|---|---|---|---|
| [Google Search Console](https://support.google.com/webmasters/answer/9679690?hl=es) | Resumen del rastreo de Google sin tocar el servidor | Gratis | Estado del host (robots.txt, DNS, servidor) de los últimos 90 días | Solo muestra el rastreo de Google, con una muestra de URLs y no todas las peticiones |
| [Screaming Frog Log File Analyser](https://www.screamingfrog.co.uk/log-file-analyser/pricing/) | Importar logs y ver qué pide cada bot, URL a URL | Gratis hasta 1.000 eventos y un proyecto; licencia de 99 £ al año por usuario | Verifica Googlebot, Bingbot y bots de IA contra sus IPs publicadas | Los ficheros los consigues e importas tú |
| [JetOctopus](https://jetoctopus.com/pricing/) | Crawler y análisis de logs en la nube | Plan Growth: 299 € o 399 € al mes según la facturación | Todos los módulos en todos los planes, sin cobro por usuario | Caro para una web pequeña; el plan de entrada trae 2M de líneas de log al mes |
| [Oncrawl](https://www.oncrawl.com/platform/log-analyzer/) | Plataforma de crawl y logs para webs grandes | Sin precio público, solo demo | Sigue a Googlebot, Bingbot y bots de OpenAI, Perplexity, Claude, Gemini y Mistral | No sabes lo que cuesta hasta la reunión |
| [Botify](https://www.botify.com/platform/visibility/loganalyzer-feature) | Plataforma enterprise con LogAnalyzer | Sin precio público, solo demo | Ingesta los logs desde la CDN y los refresca a diario | Sin precio ni prueba a la vista: hay que pasar por la demo |

## ¿Qué te da gratis Search Console sin tocar los logs?

El informe de Estadísticas de rastreo es la primera parada y, en muchas webs B2B, la única necesaria. Está en "Configuración de la propiedad" > "Estadísticas de rastreo", y muestra el total de solicitudes de rastreo, el tamaño total de la descarga y el tiempo medio de respuesta, con desglose por respuesta, tipo de archivo, objetivo del rastreo (descubrimiento o actualización) y tipo de robot de Google ([ayuda de Search Console](https://support.google.com/webmasters/answer/9679690?hl=es)).

Lo más útil es el "Estado del host", que separa tres problemas: información de robots.txt, resolución de DNS y conectividad del servidor. La señal de alarma es que el gráfico pase la línea roja de puntos; el ejemplo que da Google es que la resolución de DNS falle en más del 5 % de las solicitudes de un día ([misma ayuda](https://support.google.com/webmasters/answer/9679690?hl=es)). Si el robots.txt devuelve 429 o 5XX, Google deja de rastrear las primeras 12 horas.

Sus límites, según la propia ayuda:

- Solo funciona en propiedades de nivel raíz, no en una propiedad de subdominio suelta.
- "Las URLs de ejemplo no son todas las opciones posibles, sino tan solo una muestra representativa."
- Reconoce que, de las peticiones, "es posible que algunas no se contabilicen por diversos motivos".
- Y lo dice claro: "Si tu sitio tiene menos de mil páginas, no hace falta que utilices este informe".

**Para quién es:** cualquier web, como primer diagnóstico, y la única opción si no te dan acceso a los logs. **Para quién no:** quien necesite la lista completa de URLs pedidas, o saber qué hacen Bingbot o los bots de IA, porque el informe solo cubre los robots de Google. Si la propiedad es de un cliente, primero [tienen que darte acceso a Search Console](/blog/dar-acceso-search-console).

## Screaming Frog Log File Analyser: para quién sí y para quién no

Es la herramienta de escritorio de referencia para leer logs de verdad. La versión gratuita analiza hasta 1.000 eventos de log en un solo proyecto, y la licencia quita ese límite por 99 £ o 129 € al año por persona; de 5 a 9 licencias, 89 £ cada una ([FAQ](https://www.screamingfrog.co.uk/log-file-analyser/faq/) y [licencias](https://www.screamingfrog.co.uk/log-file-analyser/licence/)). Cuando caduca, vuelve a la versión gratuita.

Lee los formatos habituales: Apache y NGINX, W3C Extended de IIS, Amazon Elastic Load Balancing, HAProxy, JSON y CSV ([guía general](https://www.screamingfrog.co.uk/log-file-analyser/user-guide/general/)). Verifica Googlebot y Bingbot contra las IPs que publican esos buscadores y marca como suplantadas las peticiones que usan su user agent sin pasar la comprobación.

Para GEO es lo que más ha cambiado: desde la versión 6.4, del 20 de agosto de 2025, trae preajustes para GPTBot, ClaudeBot, OAI-SearchBot, ChatGPT-User, Claude-User, PerplexityBot y Perplexity-User, y la 7.0, del 29 de abril de 2026, añadió la verificación de los bots de IA que publican sus IPs y el grupo "All AI Bots" ([tutorial de bots de IA](https://www.screamingfrog.co.uk/log-file-analyser/tutorials/monitor-ai-bots-in-the-log-file-analyser/) e [historial de versiones](https://www.screamingfrog.co.uk/log-file-analyser/release-history/)). Ojo: por defecto solo importa bots de buscadores, así que los de IA hay que marcarlos al crear el proyecto.

**Para ti si** tienes una web de hasta decenas de miles de URLs, haces el análisis puntual (antes y después de una migración, una vez al trimestre) y alguien de sistemas te pasa los ficheros. **No para ti si** quieres alertas diarias sin intervención: cada análisis empieza por conseguir e importar los logs.

## JetOctopus: para quién sí y para quién no

Es una plataforma en la nube que junta crawler y análisis de logs. Su plan más barato, Growth, aparece a 299 € o 399 € al mes según la modalidad de facturación (la tabla anuncia un ahorro del 25 % en una de ellas), con 500.000 URLs rastreadas y 2M de líneas de log al mes ([precios](https://jetoctopus.com/pricing/)). La misma página dice "All modules included in every plan. No artificial limits. No per-seat fees." y ofrece cuenta de prueba después de una demo.

**Para ti si** tienes muchas URLs (catálogos, documentación, filtros) y quieres el rastreo de Google cruzado con el crawl de forma continua. **No para ti si** tu web tiene unos cientos de páginas: un mes de Growth cuesta más que dos años de licencia de Screaming Frog.

## Oncrawl y Botify: para quién sí y para quién no

Las dos son plataformas enterprise sin precio publicado: sus webs solo ofrecen pedir una demo ([Oncrawl](https://www.oncrawl.com/platform/log-analyzer/), [precios de Botify](https://www.botify.com/pricing)). Oncrawl anuncia que sigue la actividad de bots de IA de OpenAI, Perplexity, Claude, Gemini y Mistral además de Googlebot y Bingbot. Botify dice que su LogAnalyzer toma los logs "accessible via your content delivery network (CDN)" y que "refreshes this data daily", con GPTBot, ChatGPT-User, OAI-SearchBot, PerplexityBot y ClaudeBot entre los bots que nombra ([LogAnalyzer](https://www.botify.com/platform/visibility/loganalyzer-feature)).

**Para quién son:** webs con cientos de miles o millones de URLs y un equipo SEO que trabaja el rastreo todas las semanas. **Para quién no:** casi ninguna web B2B corporativa. Si tu problema cabe en una licencia de escritorio, no pagues una plataforma para resolverlo.

## ¿Cuándo importa el presupuesto de rastreo en una web B2B?

Casi nunca. La guía de Google sobre presupuesto de rastreo es para webs de más de un millón de páginas únicas que cambian cada semana, o de más de 10.000 que cambian a diario, y Google aclara que son estimaciones, no umbrales exactos ([gestión del presupuesto de rastreo](https://developers.google.com/search/docs/crawling-indexing/large-site-managing-crawl-budget)). Una web B2B con servicios, casos y blog está muy lejos.

Lo que sí sacas de los logs en B2B:

1. **Páginas de negocio que Google no pide.** Una página de servicio nueva que lleva semanas sin una visita de Googlebot suele tener un problema de enlazado interno o de [arquitectura](/blog/arquitectura-web-seo-b2b), no de presupuesto.
2. **Errores y redirecciones que ve el bot y tú no.** 404 en URLs antiguas que siguen recibiendo peticiones, cadenas de 301 tras una migración, 5XX en horas de carga.
3. **Peticiones a URLs sin valor.** Parámetros de UTM, buscador interno o versiones de staging que se colaron.
4. **Bots de IA bloqueados sin querer.** Un WAF o una regla de CDN que devuelve 403 a los rastreadores que alimentan las citas.

## Cómo leer los logs de una web B2B paso a paso

1. **Pide los logs de acceso de dos semanas o más** a quien lleve el servidor o la CDN, y comprueba que traen IP, fecha, URL, código de respuesta y user agent.
2. **Verifica que Googlebot es Googlebot.** Google indica hacer una búsqueda DNS inversa de la IP, comprobar que el dominio es `googlebot.com`, `google.com` o `googleusercontent.com`, y hacer la búsqueda directa para confirmar que devuelve la misma IP; para volumen, publica rangos como `common-crawlers.json` ([verificar Googlebot](https://developers.google.com/search/docs/crawling-indexing/verifying-googlebot)). Screaming Frog lo hace por ti.
3. **Agrupa por plantilla o carpeta:** servicios, casos, blog, recursos, parámetros. Las URLs sueltas no dicen nada.
4. **Cruza con un crawl y con Search Console.** Las URLs indexables que Google no pide y las que pide sin ser indexables son tu lista de trabajo; el informe de páginas no indexadas completa el cuadro.
5. **Separa los bots de IA por función.** OpenAI documenta que OAI-SearchBot es el de búsqueda, GPTBot el de entrenamiento, y que en ChatGPT-User, al ser acciones del usuario, "`robots.txt` rules may not apply" ([bots de OpenAI](https://developers.openai.com/api/docs/bots)). Anthropic distingue ClaudeBot, Claude-User y Claude-SearchBot ([ayuda de Anthropic](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler)), y Perplexity dice que Perplexity-User "generally ignores robots.txt rules" ([bots de Perplexity](https://docs.perplexity.ai/guides/bots)).
6. **Convierte lo que salga en pocas acciones** con responsable, dentro del orden de una [auditoría SEO técnica que sirva](/blog/auditoria-seo-tecnica).

Si quieres que un asistente haga el trabajo pesado, la skill [Auditoría de logs de servidor para SEO](/skills/auditoria-logs-servidor-seo) agrupa las peticiones de Googlebot por plantilla y calcula cuánto rastreo se va en URLs sin valor; la de [Auditoría de acceso de los bots de IA](/skills/auditoria-rastreo-bots-ia) cruza robots.txt, CDN y logs para cada bot; y la de [Informe de indexación de páginas](/skills/informe-indexacion-paginas) clasifica los motivos de no indexación. Se instalan como cualquier skill en [Claude](/blog/skills-en-claude) o en [ChatGPT](/blog/skills-en-chatgpt). Filtra antes las líneas de bots: el log completo trae IPs de visitantes reales que no hace falta pasar a ningún asistente.

## Cómo elegir herramienta de análisis de logs según tu caso

- **Web corporativa B2B de menos de mil páginas:** Search Console. Abre los logs solo si ves errores en el estado del host o páginas clave sin rastrear.
- **Migración, rediseño o caída de tráfico:** Screaming Frog Log File Analyser con los logs de antes y después. Con la versión gratuita, limitada a 1.000 eventos, solo podrás hacer una prueba.
- **Saber si los bots de IA leen tu web:** Screaming Frog con los preajustes de IA, y después mide si eso se traduce en citas con lo que explicamos en [cómo medir si la IA te está citando](/blog/medir-si-la-ia-te-cita).
- **Decenas o cientos de miles de URLs con cambios frecuentes:** JetOctopus si quieres precio publicado; Oncrawl o Botify si ya trabajas con presupuestos enterprise.

## Preguntas frecuentes

**¿Qué es el análisis de logs en SEO?**
Es leer los registros del servidor para ver qué URLs pide de verdad cada bot, con qué frecuencia y qué código de respuesta recibe. A diferencia de un crawler, no simula: muestra las peticiones reales de Googlebot y de los bots de IA.

**¿Search Console sustituye al análisis de logs?**
No del todo. Estadísticas de rastreo da totales, desgloses y una muestra de URLs solo de los robots de Google, y la propia ayuda admite que algunas peticiones no se cuentan. Para la lista completa o para otros bots necesitas los logs.

**¿Cuánto cuesta Screaming Frog Log File Analyser?**
Es gratis hasta 1.000 eventos de log y un proyecto. La licencia cuesta 99 £ o 129 € al año por usuario; dura un año y, al caducar, vuelve a la versión gratuita.

**¿Cómo veo en los logs si GPTBot o ClaudeBot visitan mi web?**
Filtra por su user agent y verifica la IP contra los rangos que publica cada empresa, porque cualquiera puede copiar el nombre. Screaming Frog trae preajustes y verificación para varios bots de IA desde sus versiones de 2025 y 2026.

**¿Necesito analizar logs si mi web B2B es pequeña?**
Para presupuesto de rastreo, no. Sí compensa tras una migración o si una página clave tarda en indexarse, para ver si Google la pide y qué respuesta recibe.

Es parte de nuestro trabajo de [SEO y GEO](/servicios/seo). [Media hora y vemos qué te dicen tus logs](/#contacto).
