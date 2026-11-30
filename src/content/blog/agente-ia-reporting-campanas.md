---
title: "Agente de IA para el reporting de marketing: cómo montarlo"
description: "Las piezas, los pasos y el coste de un agente que recoge los datos de tus campañas y redacta el informe, con precios de n8n, Claude, treg y Metricool de hoy."
pubDate: 2026-11-30
author: "Philippe Saint-Hubert"
cluster: "agentes-de-ia"
tags: ["agentes de IA", "reporting", "paid media", "n8n", "B2B"]
---

Un agente de IA para el reporting de marketing llama por API a tus plataformas de anuncios y de analítica, calcula las métricas del periodo y redacta el informe explicando qué cambió y con qué datos. Lo que no hace es decidir qué se toca en las campañas ni enviar el informe sin que una persona lo firme.

La parte cara no es la técnica: es cerrar qué métrica significa qué y conseguir que los números del informe coincidan con los de la plataforma. Abajo están las piezas, los pasos, el coste con precios sacados hoy, 30 de noviembre de 2026, de las webs oficiales, y los puntos donde esto se rompe.

## ¿Qué trabajo hace exactamente el agente?

Escríbelo en cuatro frases antes de elegir herramienta.

- **Qué entra**: las cuentas de cada plataforma, el periodo, el presupuesto previsto, los objetivos que se pactaron, los datos del CRM y el informe del mes anterior.
- **Qué decide**: qué variaciones merecen comentario, qué explicación aguantan los datos que tiene y qué va al apartado de dudas por falta de datos.
- **Qué sale**: una tabla por campaña con gasto, resultados y coste por resultado, un párrafo por campaña, una lista de cambios propuestos y una lista aparte de lo que no pudo comprobar.
- **Quién revisa**: una persona lee el informe y lo firma antes de que salga al cliente o al comité.

Sé honesto con lo que montas: casi todo esto es automatización, y el trozo de agente es la redacción y la decisión de qué llamada hacer después. Esa distinción cambia el presupuesto y está [explicada aquí](/blog/agente-o-automatizacion).

## ¿Qué piezas necesita?

Cinco capas, en este orden.

**Datos de cada plataforma.** En Google Ads se consulta con su lenguaje propio: "you construct a query using the Google Ads Query Language (GAQL)", con `SearchStream` para traer el conjunto entero y `Search` para paginar ([Reporting overview](https://developers.google.com/google-ads/api/docs/reporting/overview)). Con token de acceso Basic tienes "15,000 API operations per day against both test and production accounts" y con Standard "Unlimited API operations per day" ([Quotas](https://developers.google.com/google-ads/api/docs/best-practices/quotas)). En Meta, la [Insights API](https://developers.facebook.com/docs/marketing-api/insights) cuelga de cada objeto de anuncio, pide "The ads_read permission" y por defecto "`GET` requests will return basic metrics for the ad object, typically from the past 30 days". En LinkedIn se pide por pivote y granularidad (`ALL`, `DAILY`, `MONTHLY`, `YEARLY`), con dos límites que condicionan el diseño: "Response is limited to 15,000 elements", "Pagination is not supported" y, si no nombras los campos, "only `impressions` and `clicks` are returned by default. Request up to 20 metrics" ([Ads reporting](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/ads-reporting)). GA4 va por su Data API, con 200.000 "Core Tokens Per Property Per Day" en propiedad estándar y 2.000.000 en 360 ([Quotas](https://developers.google.com/analytics/devguides/reporting/data/v1/quotas)).

**El atajo para no abrir cuenta de desarrollador en cada sitio.** [treg](https://treg.to/pricing) es un catálogo de APIs con una sola clave y pago por uso: "A prepaid balance, metered per call at the provider's own rate, with no markup. The first $1.00 is free." En su [catálogo](https://treg.to/catalog), la sección Advertising lista Google Ads con 49 endpoints "from $0.00188/call" y Meta Ads con 47 endpoints "from $0.0012/call". LinkedIn Ads no está en ese catálogo de anuncios: lo que aparece es LinkedIn en la sección Social, con 116 endpoints "from $0.00045/success", descrito como "People, companies, posts, comments and engagement data from LinkedIn", que no son datos de LinkedIn Ads. Su FAQ de precios añade que no se cobran las llamadas a "your own connected accounts (Google Analytics, Search Console, Google Ads, Business Profile and the rest)". Lo usamos en Scale It por eso, para no montar cinco integraciones antes de saber si el informe sirve.

**Lo que ya tienes a mano para redes y anuncios.** [Metricool](https://metricool.com/es/premium/) cubre la parte social y la de anuncios desde un panel, y sus informes salen de serie: Starter empieza en "Desde 16€/mes" pagando al año (20 €/mes en mensual) y lista "Informes en PDF y PPT"; Advanced empieza en "Desde 43€/mes" al año y añade "Plantilla informes personalizables", "Conector de Data Studio" y "API de Metricool (Zapier, Make)". La marca blanca solo aparece en el plan Custom. Un matiz antes de apoyar ahí el informe entero: su web dice "Gestiona anuncios en Google, Facebook y TikTok Ads desde un solo panel" ([página en español](https://metricool.com/es/)), así que LinkedIn Ads, que en B2B se come buena parte del presupuesto, hay que traerlo por otra vía.

**El modelo que redacta.** Claude cubre las dos tareas con modelos distintos. Según su [documentación de precios](https://platform.claude.com/docs/en/about-claude/pricing), Haiku 5.5 cuesta 0,10 $ por millón de tokens de entrada y 0,50 $ de salida en prompts de hasta 100.000 tokens, y 0,50 $ y 2,50 $ por encima de ese límite. Sonnet 5.5 cuesta 2 $ y 10 $, sin tramo por longitud del prompt. La limpieza y el cálculo van con el modelo barato; el comentario por campaña, con el bueno. Si procesas muchas cuentas de golpe, la Batch API aplica "a 50 percent discount on both input and output tokens".

**Dónde corre.** Desatendido, con [n8n](https://n8n.io/pricing/): Starter "20€/mo, billed annually" con 2.5K ejecuciones y Pro "50€/mo, billed annually" con 10K, "All plans include unlimited users and workflows and every integration", más una Community Edition autoalojada, "available on GitHub". Para un informe mensual de varias cuentas, 2.500 ejecuciones sobran de largo. Si dudas entre esto y escribirlo en código, [la comparación está aquí](/blog/n8n-make-o-codigo). Si prefieres preguntar en vez de recibir, treg expone su endpoint MCP en `https://treg.to/mcp` ([su referencia de API](https://treg.to/docs)) y las skills se instalan [así en Claude](/blog/skills-en-claude).

## ¿Cómo se monta, paso a paso?

1. **Haz el informe a mano una vez, entero.** Lo que salga es la plantilla, el orden de las secciones y el prompt del sistema. Sin esto el agente devuelve un resumen genérico que nadie lee.
2. **Cierra el diccionario de métricas antes de tocar una API.** Qué cuenta como lead, qué conversión entra, qué ventana de atribución. En Meta, su [referencia de Insights](https://developers.facebook.com/docs/marketing-api/reference/ad-account/insights/) dice que la opción por defecto de `action_attribution_windows` equivale a `["7d_click","1d_view"]`: si el informe no dice con qué ventana está mirando, no es comparable con nada.
3. **Pide los accesos de lectura, uno por plataforma.** Es la parte que más retrasa el proyecto cuando las cuentas son de un cliente. Para Google Ads, [los roles y los pasos están aquí](/blog/dar-acceso-google-ads).
4. **Conecta una sola plataforma y cuadra los números contra la interfaz.** Mismo periodo, misma zona horaria, misma ventana: Meta avisa de que "We report ad insights data in the ad account's timezone" ([límites y buenas prácticas](https://developers.facebook.com/docs/marketing-api/insights/best-practices)). Si no cuadra, para: automatizar un número mal calculado solo lo reparte más rápido.
5. **Elige el día de ejecución según la frescura de cada fuente, no según tu calendario.** Meta dice que "Insights refresh every 15 minutes and do not change after 28 days of being reported" y que "Insights metrics may continue to update for a couple of days after an ad has completed". Google Ads advierte de que, en una consulta horaria, "The only columns that are likely to change every hour are `metrics.clicks` and `metrics.impressions`" y que "All the other columns are updated infrequently or not at all" ([gestionar los datos de informes](https://developers.google.com/google-ads/api/docs/productionize/manage-data-efficiently)).
6. **Cruza con el CRM en el mismo informe.** Gasto y leads de la plataforma, oportunidades y cierres del CRM. Es lo que convierte el informe en una decisión, y el motivo por el que [el último clic te miente](/blog/atribucion-ultimo-clic-miente). Si no están conectados, [por aquí se empieza](/blog/conectar-crm-con-plataformas).
7. **Obliga al modelo a apoyar cada frase en un número de la tabla.** Regla dura en el prompt: si no hay dato, no hay causa, y eso pasa a una sección de pendiente de comprobar. Nuestro criterio para auditar campañas contra el CRM está [publicado entero aquí](/blog/skill-paid-media-para-ia).
8. **Monta la revisión y registra el tiempo.** Una persona firma y apunta cuántos minutos le llevó corregirlo. Esa cifra es la única forma de [saber si el agente ahorra dinero](/blog/medir-retorno-agente-de-ia).

## ¿Cuánto cuesta y cuánto tiempo lleva?

Supongamos tres cuentas de anuncios y una propiedad de GA4, con informe mensual y un repaso semanal.

| Pieza | Montarlo tú | Comprar la capa |
|---|---|---|
| Datos de anuncios | treg, Meta Ads "from $0.0012/call"; Google Ads sale por tu propia cuenta conectada, y esas llamadas no se miden; LinkedIn Ads, por su API de Ads reporting, integración aparte | Incluido |
| Analítica | GA4 Data API, 200.000 tokens de cuota al día en propiedad estándar; por treg es cuenta propia conectada y no se mide | Incluido |
| Redacción | Claude Sonnet 5.5, 2 $ y 10 $ por millón de tokens | Incluido en el plan |
| Orquestación | n8n Starter, "20€/mo, billed annually" | Incluida |
| Informe y envío | Metricool Starter desde 16 €/mes al año, o Data Studio gratis | Incluido |
| **Total aproximado** | **unos 36 €/mes de cuotas fijas, o 20 € si el informe vive en Data Studio** | **desde 17 € por cliente y mes** |

El consumo variable es calderilla: con los precios de arriba, las llamadas de datos de un mes se quedan en céntimos y un informe de unos 40.000 tokens de entrada y 3.000 de salida con Sonnet 5.5 sale por unos 0,11 $. Lo que pagas son las cuotas fijas.

La columna de la derecha son productos reales de reporting para agencias. [AgencyAnalytics](https://www.agencyanalytics.com/pricing) tiene hoy un solo plan, "€17EUR" "per client, per month" facturado al año, con "Unlimited data sources", "White-labeled client portal" y "MCP access (ChatGPT & Claude)"; el precio mensual sin compromiso anual no está publicado. [Swydo](https://www.swydo.com/pricing/) cobra por fuente de datos y no por cliente: "€69" al mes o "€62" "per month, billed annually", y su FAQ concreta "a flat fee of $69/month, which includes 10 data sources and an unlimited number of clients and users", con 4,50 € por fuente de la 11 a la 100 e impuestos aparte. Y el camino gratis sigue ahí, con un cambio de nombre que conviene saber: "In April 2026, the Looker Studio product name returned to its original name: Data Studio", y sigue siendo "a no-cost tool" ([documentación de Google](https://docs.cloud.google.com/data-studio/welcome)). Del precio de la versión Pro, Google remite a su página comercial: "For Data Studio Pro pricing, visit our Marketing page" ([Pro subscription overview](https://docs.cloud.google.com/data-studio/pro-subscription-overview)).

Toma posición: si gestionas más de diez cuentas de cliente, una herramienta de reporting sale más barata y más rápida que montarlo. Si tienes dos o tres cuentas propias y el problema es que el informe no explica nada, montarlo te sale por el precio de una cuota y te deja el criterio por escrito. El reparto completo de un presupuesto de agente está [aquí](/blog/cuanto-cuesta-un-agente-de-ia).

En plazos: una tarde para el informe a mano, uno o dos días para conectar las fuentes y cuadrar los números, y dos o tres ciclos de informe hasta que no haya que reescribir el comentario.

## ¿Dónde falla y qué no hay que delegarle?

**Los números que no coinciden con la plataforma.** Es el fallo que mata la confianza en el informe el primer día. La Data API de GA4 "can return sampled data, especially for large datasets or complex queries" y, frente a la interfaz, "the specific thresholds and algorithms can differ, leading to minor differences in reported values"; además agrupa valores poco frecuentes en una fila "(other)" cuando una dimensión tiene mucha cardinalidad, algo "more common in reports that include dimensions with more than 500 unique values per day", y estima los recuentos únicos con HyperLogLog++, así que "the results are approximations rather than exact counts" ([Reporting data expectations](https://developers.google.com/analytics/devguides/reporting/data/v1/reporting-data-expectations)). Meta etiqueta parte de sus métricas: "The Insights API can return several metrics which are estimated or in-development". Y LinkedIn dice que los datos demográficos "can be delayed by 24 to 48 hours" y que "professional demographic metrics are approximate". Nada de esto es un error del agente, pero tiene que salir escrito en el informe.

**Pedir el informe demasiado pronto.** Si lo generas el día 1 a las 00:00 con datos que siguen moviéndose, vas a explicar un bache que no existe. Cierra el mes con margen y deja fija la fecha de corte.

**Esperar dentro del mismo flujo.** Los informes grandes de Meta van por trabajo asíncrono: lanzas la petición, consultas hasta que "`async_status` is `Job Completed` and `async_percent_completion` is `100`", y eso "can take up to an hour to complete a request including retry attempts". En n8n, la tabla comparativa de planes da "5 min" de duración máxima de ejecución en Starter y "40 min" en Pro. Parte el flujo en dos: uno lanza, otro recoge.

**La causa inventada.** Un modelo te explica con total soltura cualquier subida y cualquier bajada, incluso cuando la variación es ruido de dos conversiones. Sin dato que la sostenga, el agente dice que no lo sabe.

**Delegarle los cambios en las campañas.** Que proponga, con el número delante, y que decida una persona. El orden de revisión que sí funciona está en [Meta Ads](/blog/optimizar-campanas-meta-ads-b2b) y en [LinkedIn Ads](/blog/optimizar-campanas-linkedin-ads), y no es el mismo que el orden del informe.

**Delegarle la conversación.** El informe automático no sustituye a la reunión donde se decide qué se para y qué se escala.

## ¿Cuándo no compensa montarlo?

Con una sola plataforma y una cuenta, esto lo hace una persona en veinte minutos al mes y el agente no se paga. Si nadie ha escrito qué significa cada métrica, el agente va a automatizar la ambigüedad. Y si el informe se envía pero no se usa para decidir nada, lo que hay que arreglar no es el reporting: son [los KPIs que estás mirando](/blog/kpis-ventas-b2b).

## Preguntas frecuentes

**¿Qué es un agente de IA para reporting de marketing?**
Un sistema que consulta por su cuenta las APIs de tus plataformas, calcula las métricas del periodo y redacta el informe con el comentario de cada campaña. No es un chat con instrucciones: decide qué llamada hacer según lo que va encontrando.

**¿Puedo automatizar los informes de campañas sin programar?**
Sí. Con n8n para el flujo, treg o los conectores nativos para los datos y Claude para la redacción no hace falta escribir código, aunque sí montar el flujo y la revisión. En conversación basta con conectar los servidores MCP.

**¿Cuánto cuesta un agente de IA para reporting de marketing?**
Las llamadas de datos y el modelo de un mes normal se quedan en céntimos. Lo que notas son las cuotas: n8n Starter son 20 €/mes pagando al año y Metricool Starter empieza en 16 €/mes al año. Comprado, AgencyAnalytics cuesta 17 € por cliente y mes facturado al año y Swydo 69 € al mes con 10 fuentes incluidas.

**¿Sustituye a Data Studio o a una herramienta de informes de agencia?**
No del todo. Un cuadro de mando vive mejor en Data Studio, que es gratis. El agente aporta lo que esas herramientas no hacen bien: escribir qué pasó, cruzarlo con el CRM y decir qué no puede comprobar.

**¿Puede analizar y no solo describir?**
Puede comparar contra el periodo anterior, contra el objetivo y contra el CRM, y proponer cambios. Pero cada afirmación tiene que apoyarse en un número del propio informe, o te está contando una historia.

## Cómo lo montamos

Primero el informe a mano, después el diccionario de métricas, y la herramienta al final. En Scale It usamos treg para traer los datos por API, n8n para el flujo, Claude como modelo y Metricool para la parte de redes y anuncios, con el informe firmado por una persona antes de salir.

Es trabajo de [agentes de IA](/servicios/agentes-de-ia) junto con [paid media](/servicios/paid). Si quieres, [media hora y lo vemos con tus cuentas](/#contacto).
