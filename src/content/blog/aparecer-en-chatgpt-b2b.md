---
title: "Cómo puede una empresa B2B aparecer en ChatGPT: los tres caminos"
description: "Una empresa B2B aparece en ChatGPT de tres formas: citada tras una búsqueda, mencionada por lo que dicen otros sitios y como anuncio. Qué controlas de cada una."
pubDate: 2026-09-09
updatedDate: 2026-12-02
author: "Philippe Saint-Hubert"
cluster: "seo"
tags: ["GEO", "AEO", "ChatGPT", "B2B"]
---

Una empresa B2B puede aparecer en ChatGPT de tres formas distintas, y solo dos se trabajan con SEO. La primera es que el modelo busque en la web y cite tu página; la segunda es que te nombre sin enlazarte, a partir de lo que dicen de ti otros sitios; la tercera son los anuncios, que OpenAI muestra etiquetados y aparte de la respuesta.

Cada una se gana de una manera y tiene un plazo distinto. Esta es la tabla, y luego el detalle de qué toca en cada caso.

| Camino | Qué lo decide | Plazo realista |
|---|---|---|
| Que te cite con enlace | Que OAI-SearchBot pueda leer tu web y que tu página responda la pregunta | Semanas |
| Que te mencione sin enlace | Que te nombren comparativas, foros, directorios y medios de tu categoría | Meses |
| Que salgas como anuncio | Comprar en ChatGPT Ads, que solo se muestra a los planes Free y Go | Inmediato, pero no es la respuesta |

## ¿Qué tiene que pasar para que ChatGPT cite tu web?

Que dejes entrar al rastreador correcto y que tu página responda la pregunta en un bloque que se sostenga solo. El rastreador se llama OAI-SearchBot y la [documentación de rastreadores de OpenAI](https://developers.openai.com/api/docs/bots) es tajante: "Sites that are opted out of OAI-SearchBot will not be shown in ChatGPT search answers, though can still appear as navigational links".

Aquí está el lío que casi todo el mundo tiene mal. OpenAI documenta varios rastreadores y no hacen lo mismo:

- **OAI-SearchBot** es el que te puede citar en una respuesta.
- **GPTBot** es el de entrenamiento: bloquearlo "indicates a site's content should not be used in training", según la misma página.
- **ChatGPT-User** cubre acciones del usuario dentro de ChatGPT, y OpenAI avisa de que no rastrea de forma automática y de que "robots.txt rules may not apply".
- **OAI-AdsBot** comprueba las páginas que se envían como anuncios y sus datos no se usan para entrenar.

Si bloqueas todo por miedo al entrenamiento, te has borrado de las respuestas sin ganar nada. Son controles separados y la decisión también lo es.

Hay un segundo bloqueo que no está en el robots.txt y se come muchas webs B2B: el firewall o el CDN. La [ayuda oficial de ChatGPT search](https://help.openai.com/en/articles/9237897-chatgpt-search) pide dos cosas, permitir que OAI-SearchBot rastree el sitio y "confirm that the website host or content delivery network allows traffic from OpenAI's published searchbot IP addresses". Esas IPs están publicadas en `https://openai.com/searchbot.json`, así que la comprobación es objetiva: se pasan al equipo que lleva el WAF y se verifica que no están filtradas. Ojo al plazo, porque la documentación avisa de que un cambio en el robots.txt tarda unas 24 horas en reflejarse en sus sistemas.

Un matiz que se repite mal en todas partes y que no es de OpenAI: `Google-Extended` no te saca de la búsqueda de Google. La [documentación de rastreadores de Google](https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers) lo dice literalmente: "Google-Extended does not impact a site's inclusion in Google Search nor is it used as a ranking signal in Google Search". Lo que controla es el uso de tu contenido para entrenar Gemini.

Con los bots resueltos, quedan dos cosas de tu web:

- **Sírvela en HTML.** Vercel y MERJ analizaron las peticiones de los principales bots de IA y concluyeron, el 17 de diciembre de 2024, que ["none of the major AI crawlers currently render JavaScript"](https://vercel.com/blog/the-rise-of-the-ai-crawler), OAI-SearchBot incluido. Si tu contenido se pinta en el cliente, para ellos tu página está en blanco. En una web renderizada en servidor ya lo tienes; en un SPA es probablemente tu mayor problema y ni lo sabes.
- **Escribe respuestas extraíbles.** La pregunta como encabezado y la respuesta completa justo debajo, en un párrafo que se entienda sin haber leído los tres anteriores. Con cifras, fechas y nombres propios: entre dos fuentes que dicen lo mismo, gana la concreta. Lo desarrollamos en [cómo escribir contenido que la IA pueda citar](/blog/escribir-para-que-la-ia-te-cite).

Una advertencia sobre expectativas de tráfico. Semrush analizó más de mil millones de líneas de datos de clickstream de Estados Unidos entre octubre de 2024 y febrero de 2026 y publicó en abril de 2026 que el tráfico de salida de ChatGPT hacia el resto de la web [creció un 206 % en 2025](https://www.semrush.com/blog/chatgpt-search-insights/), pero también que más del 30 % de ese tráfico va a diez dominios y que más del 20 % del total va a Google. Crece rápido y está muy concentrado: ser citado está bien, pero no esperes que sustituya a tu canal principal.

## ¿Y para que ChatGPT te recomiende cuando preguntan por proveedores?

Ahí tu web pinta poco. Cuando un comprador escribe "qué agencia de outbound B2B contrato en España", el modelo no consulta un ranking: compone la respuesta con lo que ha leído sobre tu categoría en sitios que no controlas, y a veces la completa con una búsqueda en vivo.

Lo que mueve la aguja en ese caso es aparecer donde se debate tu categoría: comparativas de terceros, hilos de comunidades, listados sectoriales, notas de prensa reales, perfiles en directorios que la gente cita de verdad. No es una novedad conceptual, es relaciones públicas y presencia medidas de otra manera. La diferencia es que ahora el efecto se lee directamente en la respuesta que ve tu comprador.

## ¿Se puede pagar para que ChatGPT te recomiende?

No para la respuesta, sí para un anuncio al lado. OpenAI [explicó su enfoque de publicidad](https://openai.com/index/our-approach-to-advertising-and-expanding-access/) el 16 de enero de 2026 con dos frases que conviene leer enteras: "Ads do not influence the answers ChatGPT gives you" y "Ads will be clearly labeled and separated from the organic answer".

Para una empresa B2B española hay un detalle que cambia el cálculo. En el anuncio de la [expansión de ChatGPT Ads a Europa](https://openai.com/index/chatgpt-ads-expands-across-europe/), del 18 de agosto de 2026, España está entre los 31 países europeos y la nota dice que los anuncios se muestran solo a los usuarios de los planes Free y Go, mientras que Plus, Pro y Enterprise siguen sin publicidad. Si tu comprador tiene Plus, Pro o un Enterprise de empresa, no verá tus anuncios. Decide con eso delante, no con el titular de que "ya se puede anunciar en ChatGPT".

## ¿Cómo sé si ChatGPT ya nombra a mi empresa?

Con la prueba de los diez prompts, y la haces tú en una tarde antes de contratar nada. Escribe las diez preguntas que haría tu comprador en el momento de buscar proveedor. No "qué es el outbound", sino "qué agencia de outbound B2B contrato en España para un SaaS con ticket de 20.000 euros".

Pásalas por ChatGPT, Perplexity y Gemini, y anota tres cosas: si sales, quién sale en tu lugar y qué fuentes cita el modelo. Ese último dato es el mapa, porque las fuentes citadas son exactamente los sitios donde necesitas estar. No hay que adivinarlo.

La prueba hay que repetirla, y ahí es donde se abandona. Si la haces siempre con el mismo guion, déjalo escrito como una skill y lánzala cuando toque, en vez de reescribir el prompt cada mes: tienes los pasos en [cómo crear una skill en ChatGPT](/blog/crear-una-skill-en-chatgpt). Para el guion en sí, nos sirve el mismo criterio que usamos en la [skill de SEO para IA](/blog/skill-seo-para-ia): preguntas de compra reales, no términos genéricos. Y cuando quieras pasar de capturas sueltas a seguimiento, está en [cómo medir si la IA te cita](/blog/medir-si-la-ia-te-cita).

## ¿Qué no te va a funcionar?

Publicar cuarenta artículos genéricos sobre tu categoría. Los modelos no premian volumen y ese contenido ya existe cien veces.

Pagar por aparecer en listados de baja calidad tampoco. Ese tipo de sitio pesa poco y cuesta dinero.

Y no esperes constancia: la misma pregunta hecha dos veces puede dar respuestas distintas. Esto se mide por tendencia a lo largo de semanas, no con una captura de pantalla.

## Preguntas frecuentes

**¿Cómo puede una empresa B2B aparecer en ChatGPT?**
Dejando que OAI-SearchBot y sus IPs lleguen a tu web, publicando respuestas que se entiendan fuera de contexto y consiguiendo que te nombren las fuentes que ChatGPT ya cita en tu categoría.

**¿Cuánto tarda en notarse?**
Los cambios técnicos, semanas. La presencia en fuentes de terceros, meses. Quien te prometa aparecer en ChatGPT en treinta días te está vendiendo humo.

**¿Sirve el SEO de siempre para esto?**
Bastante. ChatGPT y Perplexity buscan en la web en vivo, así que rankear sigue ayudando. [Qué cambia de verdad entre GEO y SEO](/blog/geo-y-seo-que-cambia).

**¿Hay que estar en Bing para salir en ChatGPT?**
La ayuda oficial dice que ChatGPT search se apoya a veces en proveedores de búsqueda de terceros, y nombra a Microsoft y a Shopify, pero no publica ningún requisito de indexación en Bing. Lo que sí pide es dejar pasar a OAI-SearchBot y a sus IPs.

**¿Y el archivo llms.txt?**
Menos de lo que te han contado. [Los datos, aquí](/blog/llms-txt-sirve-de-algo).

## Por dónde empezaríamos nosotros

Por la prueba de los diez prompts, porque cuesta una tarde y te dice si tienes un problema de visibilidad o uno de categoría. Después, lo técnico, que es rápido y barato: robots.txt, IPs del CDN y HTML servido. Y al final, lo lento, que es la presencia en las fuentes que el propio modelo te ha señalado.

Es parte de lo que hacemos en [SEO y contenido](/servicios/seo). Si quieres, [media hora y miramos qué responde la IA sobre ti](/#contacto).
