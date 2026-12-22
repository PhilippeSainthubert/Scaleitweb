---
title: "API SEO: alternativas a DataForSEO, Ahrefs y Semrush con precios"
description: "DataForSEO y sus alternativas (treg, SE Ranking, SerpApi, Ahrefs, Semrush, Sistrix) con precios de diciembre de 2026 y cuál elegir según el dato que necesitas."
pubDate: 2026-11-27
updatedDate: 2026-12-22
author: "Philippe Saint-Hubert"
cluster: "seo"
tags: ["SEO", "API", "herramientas", "automatización", "B2B"]
---

Si necesitas SERPs, volúmenes y backlinks a granel para un informe, un dashboard o un agente, lo más barato es pagar por llamada: DataForSEO o treg, sin cuota, y una pasada de miles de consultas cuesta unos pocos dólares. Si necesitas una métrica con marca (el Domain Rating de Ahrefs, el Authority Score de Semrush o el Índice de Visibilidad de Sistrix), esa API la vende el dueño del índice dentro de una suscripción que va de 129 $ a 599 $ al mes.

La decisión real no es la marca, es **cómo te cobran el acceso**. Los precios de abajo los saqué hoy, 22 de diciembre de 2026, de las páginas oficiales. Ahrefs y Semrush me los sirvieron en dólares, así que en tu país la cifra puede salir en otra moneda.

## Tabla comparativa

| Herramienta | Para qué sirve su API | Precio de entrada (dic. 2026) | Punto fuerte | Punto débil |
|---|---|---|---|---|
| [DataForSEO](https://dataforseo.com/pricing) | SERP, keywords, backlinks, on-page y Google Shopping en crudo | Sin cuota: recarga mínima de 50 $ y el saldo no caduca | 0,0012 $ por SERP de 10 resultados en cola estándar | Ninguna métrica de autoridad conocida, y la cola estándar puede tardar |
| [treg](https://treg.to/pricing) | Catálogo que llama a muchos proveedores SEO con una clave | Prepago sin mínimo publicado y 1 $ gratis al empezar | Precio por endpoint a la vista, 0 % de recargo y MCP hecho | Capa intermedia: si el proveedor de debajo cambia, lo notas |
| [SE Ranking](https://seranking.com/api-pricing.html) | Keywords, backlinks, dominios, auditoría y búsqueda con IA | Wallet de 50 $ por 250.000 créditos, que no caducan | Seis APIs con un solo saldo y 14 días de prueba | Su web da tres cifras distintas de créditos para el plan anual |
| [SerpApi](https://serpapi.com/pricing) | SERPs parseadas, Google Shopping incluido | Gratis 250 búsquedas al mes; Production 150 $ por 15.000 | No cobra las búsquedas fallidas | Por búsqueda sale unas ocho veces más caro que la cola estándar de DataForSEO |
| [Ahrefs](https://ahrefs.com/seo-api) | Backlinks, keywords y posiciones con sus métricas | Lite 129 $/mes, impuestos aparte | API incluida desde el plan más bajo | Mínimo de 50 unidades por llamada y 100 filas por petición en Lite |
| [Semrush](https://www.semrush.com/pricing/semrush-api/) | Keywords, backlinks, dominios, tracking y auditoría | Plan SEO API 499,92 $/mes pagando al año (599 $ al mes) | 1M de unidades al mes y la suite dentro | El acceso más caro y las unidades sin usar caducan |
| [Sistrix](https://www.sistrix.es/precios/) | Índice de Visibilidad y datos de dominio y keyword | Start 149 € + IVA, pero los créditos de API empiezan en Plus (299 €) | Su Índice de Visibilidad con histórico | Su documentación pide Professional o Premium para usarla a fondo |

## ¿Qué cambia de verdad entre una API SEO y otra?

No son los endpoints: casi todas dan keywords, SERP y backlinks. Lo que cambia es **el modelo de cobro**, y eso decide cuál es barata en tu caso.

**Pago por llamada, sin suscripción.** DataForSEO, treg y la Wallet de SE Ranking. En DataForSEO, "Funds added to your DataForSEO account do not expire" ([precios](https://dataforseo.com/pricing)); treg cobra cada llamada "at the provider's own rate, with no markup" ([precios](https://treg.to/pricing)). Gana cuando el consumo es irregular o es una pasada grande al mes.

**Unidades incluidas en la suscripción.** Ahrefs: "API access is included in every Ahrefs plan from Lite up" ([su página de API](https://ahrefs.com/seo-api)). Gana si ibas a pagar la herramienta de todas formas.

**Suscripción alta más unidades aparte.** Semrush y Sistrix. En Semrush el acceso "is included in SEO Toolkit Business, Semrush Advanced, and SEO Enterprise plans" y las unidades se compran encima, desde 100 $ al mes por 1 millón hasta 1.300 $ por 20 millones ([su base de conocimiento](https://www.semrush.com/kb/1664-seo-api)), aunque esos nombres no coinciden con los de su [página de precios](https://www.semrush.com/pricing/). En Sistrix los cuatro planes anuncian "API y servidor MCP incluidos", pero el cupo semanal empieza en Plus con 10.000 créditos ([precios](https://www.sistrix.es/precios/)). Y su documentación es más estricta que esa tabla: para usar la API a fondo pide Professional o Premium ([documentación](https://www.sistrix.com/api/)).

La consecuencia: si tu informe necesita el Domain Rating o el Índice de Visibilidad, compras una suscripción, no una API. Si necesitas el dato de debajo, en el caso siguiente pagar por llamada sale casi 12 veces más barato que Ahrefs Lite y unas 46 veces más que el plan SEO API de Semrush, la misma cuenta que al [montar un agente de keyword research](/blog/agente-ia-keyword-research).

## ¿Cuánto cuesta seguir 300 keywords al día?

Caso típico de una empresa B2B: 300 keywords en Google España consultadas a diario (9.000 SERPs al mes) y el volumen de 2.000 candidatas una vez al mes.

| Opción | Lo que pagas al mes | Qué incluye además |
|---|---|---|
| DataForSEO, cola estándar | 10,80 $ de SERP + 0,12 $ de volumen = 10,92 $ | Nada: datos crudos en JSON |
| treg, `treg.google.serp.organic` | 9.000 × 0,00048 $ = 4,32 $, más el volumen aparte | Catálogo de proveedores y servidor MCP |
| SerpApi | Plan Production, 150 $ por 15.000 búsquedas | SERPs parseadas y su "U.S. Legal Shield" |
| Ahrefs Lite | 129 $, impuestos aparte | La suite y 200.000 unidades de API |
| Sistrix Plus | 299 € + IVA | La suite y 10.000 créditos de API a la semana |
| Semrush, plan SEO API | 499,92 $ pagando al año | 1M de unidades y "Includes SEO Business plan" |

Los 0,0012 $ son el precio de la primera SERP de 10 resultados en Standard Queue, frente a 0,0024 $ en Priority y 0,004 $ en Live; las páginas siguientes cuestan la mitad ([SERP API](https://dataforseo.com/apis/serp-api)). Ojo: la FAQ de esa misma página da 0,0006 $ como precio de la cola estándar, que en la tabla es el de las páginas siguientes. Los 0,06 $ son una tarea de hasta 1.000 keywords de la Google Ads API en Standard ([precios de Google Ads](https://dataforseo.com/pricing/keywords-data/google-ads)). Los 0,00048 $ por éxito son el endpoint `treg.google.serp.organic`, que el catálogo marca como "routed: best of 7 providers" ([su catálogo de Google](https://treg.to/catalog/google)), aunque su [documentación](https://treg.to/docs) dice que "it does not route between providers automatically".

La cola estándar es más lenta: su nota aclara que "The target turnaround time is 45 minutes". Las suscripciones, en cambio, traen interfaz, histórico y soporte.

## ¿Qué alternativas a DataForSEO hay?

Para SERP, keywords y backlinks con un solo saldo, SE Ranking o treg; para SERPs ya parseadas, SerpApi; y si lo que buscas es una métrica de autoridad con marca, Ahrefs o Semrush, que no son más baratas pero dan otra cosa.

### Alternativas a DataForSEO con datos de SERP, keywords y backlinks

SE Ranking es lo más parecido en cobertura: Backlinks, Domain Research, Keyword Research, Website Audit, AI Search y Project Management con un solo saldo ([precios de la API](https://seranking.com/api-pricing.html)). Su tabla de costes no lista endpoints de SERP ([primeros pasos](https://seranking.com/api/data/getting-started/)), así que para posiciones diarias necesitarás otra pieza. treg no compite con DataForSEO: lo incluye en su catálogo junto a otros, por ejemplo Serpstat para backlinks.

### Alternativas a DataForSEO para análisis de SERP y datos actualizados

SerpApi vende búsquedas ya parseadas, con plan gratuito de 250 búsquedas al mes y sin cobrar las que fallan: "Cached, errored, and failed searches are not" cuentan ([precios](https://serpapi.com/pricing)). Si quieres el dato al momento sin cambiar de proveedor, DataForSEO tiene modo Live a 0,004 $ por SERP.
### Alternativas a DataForSEO para ecommerce

Antes de cambiar, mira lo que ya tienes: DataForSEO tiene una Merchant API para Google Shopping y Amazon, a 0,001 $ por SERP de 40 productos en cola estándar ([precios de Google Shopping](https://dataforseo.com/pricing/merchant/google-shopping-api)). La alternativa directa es la [Google Shopping API de SerpApi](https://serpapi.com/google-shopping-api), que devuelve "Position, price, rating, source, link, and more".

### Alternativas a DataForSEO con precios flexibles

treg es la más flexible: sin mínimo publicado y con 1 $ gratis. La Wallet de SE Ranking cuesta 50 $ y "Purchased credits never expire". SerpApi tiene un plan gratuito de 250 búsquedas al mes.

### Alternativas a DataForSEO con documentación clara

Mi criterio: que diga cuánto cuesta cada llamada antes de hacerla. Ahrefs publica la fórmula `max(base_cost, per_row_cost * num_rows)` ([límites y consumo](https://docs.ahrefs.com/api/docs/limits-consumption.md)); SE Ranking tiene una tabla de créditos por endpoint y aclara que "Only successful HTTP 2xx responses consume credits" ([primeros pasos](https://seranking.com/api/data/getting-started/)); Sistrix pone el coste junto al nombre de cada función ([documentación](https://www.sistrix.com/api/)).

## ¿Qué API sirve para una auditoría SEO?

Para rastrear un sitio, DataForSEO On-Page cuesta 0,00015 $ por página rastreada, 0,15 $ por 1.000, y sube a 0,0051 $ si renderizas con navegador ([precios de On-Page](https://dataforseo.com/pricing/on-page/onpage-api)). La Website Audit API de SE Ranking no cobra por crear la auditoría: cobra 2 créditos por registro en la estándar y 20 en la avanzada ([primeros pasos](https://seranking.com/api/data/getting-started/)). El rastreo es la parte fácil; qué mirar después está en [cómo hacer una auditoría técnica que sirva](/blog/auditoria-seo-tecnica), y la skill [Auditoría técnica desde export de crawl](/skills/auditoria-tecnica-crawl) prioriza lo que salga.

## DataForSEO: para quién sí y para quién no

Compras volumen crudo a precio de mayorista: SERP desde 0,0012 $, la Google Ads API a 0,06 $ por tarea y backlinks solo en Live a 0,024 $ por tarea más 0,000036 $ por fila: "0.024 + 0.000036 × 1,000 = $0.06" por mil filas ([precios de Backlinks](https://dataforseo.com/pricing/backlinks/backlinks)). Hay 1 $ de crédito de prueba.

**Para ti si** vas a mover miles de consultas, construir un producto o alimentar un agente. **No para ti si** querías una métrica de autoridad reconocible para un informe de cliente, ni si 50 $ de recarga mínima te parecen mucho para una prueba.

## treg: para quién sí y para quién no

No es una herramienta SEO, es un catálogo que llama a muchas con una sola clave y un solo saldo. Hay que mirar la unidad: `dataforseo.web.backlinks.list` cuesta 0,024 $ por llamada, `serpstat.web.backlinks.list` 0,0005 $ por resultado y `serpstat.web.backlinks.summary` 0,0025 $ por éxito ([catálogo web](https://treg.to/catalog/web)). Si tu equipo registra su propia clave de un proveedor, treg la usa y la llamada no se mide. El servidor MCP está en `https://treg.to/mcp` ([documentación](https://treg.to/docs)).

**Para ti si** no quieres abrir cuenta en cinco proveedores o montas un agente que elige endpoint por precio. **No para ti si** quieres soporte de una sola empresa sobre un dato.

## Ahrefs: para quién sí y para quién no

Es la suite más transparente con el coste de la API: no te la cobra aparte y publica cuánto gasta cada petición, así que puedes calcular el consumo antes de lanzar nada. Lite cuesta 129 $/mes, impuestos aparte, con 200.000 unidades y 100 filas por petición; el plan Starter de 29 $ "includes free test queries only" ([API de Ahrefs](https://ahrefs.com/seo-api)).

Lo que decide si te llegan: "The minimum cost for any request is 50 units", así que 200.000 unidades son como mucho 4.000 llamadas al mes, menos si pides métricas que cuestan 5 o 10 unidades ([API de Ahrefs](https://ahrefs.com/seo-api)).

**Para ti si** ya pagas Ahrefs y quieres sus métricas en un informe automático. **No para ti si** tu plan era hacer volumen.

## Semrush: para quién sí y para quién no

Es la más cara. Su plan SEO de 139 $ al mes ([precios](https://www.semrush.com/pricing/)) no trae API. Para eso está el plan SEO API: 499,92 $ al mes pagando al año, en lugar de 599 $, con "1M API units/mo" ([precios de la API](https://www.semrush.com/pricing/semrush-api/)). Las unidades no se acumulan: "any unused units will expire at the start of each new billing cycle" ([base de conocimiento](https://www.semrush.com/kb/1664-seo-api)).

**Para ti si** el Authority Score es el estándar de tus informes y el presupuesto se cuenta en miles. **No para ti si** el dato es para uso interno: con un mes del plan SEO API pagas más de 400.000 SERPs en la cola estándar de DataForSEO.

## Sistrix: para quién sí y para quién no

Vende lo que no hay en otro sitio: su Índice de Visibilidad con histórico. Los paquetes SEO+GEO son Start 149 €, Plus 299 €, Professional 499 € y Premium 999 €, todos "+ IVA", y su FAQ añade que "hay paquetes SEO desde 119 €" ([precios](https://www.sistrix.es/precios/)).

**Para ti si** el Índice de Visibilidad va en tu entregable. **No para ti si** buscabas la API por precio: "To fully utilize the SISTRIX API, you'll need a SISTRIX Professional or Premium account", aunque con Plus ya tienes funciones básicas como el índice de visibilidad ([documentación](https://www.sistrix.com/api/)).

## SE Ranking: para quién sí y para quién no

Es la más parecida a una API vendida como API. La Wallet son 50 $ por 250.000 créditos, "without recurring fees"; la prueba son 14 días con 100.000 créditos ([precios de la API](https://seranking.com/api-pricing.html)).

Si además necesitas posiciones diarias, tendrás que combinarla con otra pieza, SerpApi o la cola estándar de DataForSEO, porque su tabla de costes no lista endpoints de SERP ([primeros pasos](https://seranking.com/api/data/getting-started/)).

**Para ti si** quieres prepago acumulable con keywords, backlinks y auditoría en un saldo. **No para ti si** vas a firmar el anual sin preguntar: la página de precios da al plan Standalone 179 $ al mes y 1M de créditos al año, la tabla de primeros pasos arranca en 12M al año por 179 $ al mes efectivos y la del [sistema de créditos](https://seranking.com/api/api-credits-system/) dice "Standalone access starts at 24M credits annually".

## La API que ya tienes y no estás usando

Antes de pagar datos de terceros, conecta la de Google. La API de Search Console devuelve clics, impresiones, CTR y posición por consulta, página, país, dispositivo y fecha, con un `rowLimit` de 1 a 25.000 filas ([Search Analytics: query](https://developers.google.com/webmaster-tools/v1/searchanalytics/query)). Es gratis y tiene cuotas: 1.200 consultas por minuto por sitio y 1.200 por usuario ([límites](https://developers.google.com/webmaster-tools/limits)).

Solo sirve para tus propiedades verificadas, y si el dominio es de un cliente [hay que darte acceso](/blog/dar-acceso-search-console). Además "does not guarantee to return all data rows but rather top ones". Aun así es donde están tus datos reales, y es el punto de partida para detectar [canibalización de keywords](/blog/canibalizacion-de-keywords): con ese export, la skill [Canibalización de keywords con Search Console](/skills/canibalizacion-search-console) encuentra URLs que compiten entre sí y la de [Oportunidades en posiciones 4 a 20](/skills/oportunidades-posicion-4-20) prioriza lo que está en segunda página.

## Cómo elegir en tu caso

- **Alimentar un agente o un producto:** DataForSEO por precio y cobertura, o treg si no quieres atarte a un proveedor.
- **Informes con una métrica reconocible:** Ahrefs desde Lite; Sistrix desde Professional si el entregable es su Índice de Visibilidad.
- **Presupuesto grande y el Authority Score como estándar de tus informes:** el plan SEO API de Semrush, sabiendo que las unidades sin usar caducan cada ciclo.
- **Solo posiciones diarias:** SerpApi si no quieres parsear nada, DataForSEO en cola estándar si quieres pagar unas ocho veces menos por búsqueda.
- **Empezar hoy con 50 $:** la Wallet de SE Ranking o la recarga mínima de DataForSEO; con treg, menos.
- **Probar antes de pagar:** los 14 días de prueba de SE Ranking con 100.000 créditos, las 250 búsquedas gratis al mes de SerpApi o el crédito de prueba de DataForSEO y treg.

Ninguna API decide qué preguntas: ese criterio lo tenemos escrito como skill y [está publicado entero](/blog/skill-seo-para-ia).

## Preguntas frecuentes

**¿Qué API SEO es más barata que Ahrefs o Semrush?**
DataForSEO y treg, por pago por llamada. Una SERP de 10 resultados sale a 0,0012 $ en la cola estándar de DataForSEO y a 0,00048 $ en `treg.google.serp.organic`, frente a 129 $ al mes de Ahrefs Lite o 499,92 $ del plan SEO API de Semrush. A cambio, no te dan sus métricas de autoridad.

**¿La API de Ahrefs se paga aparte?**
No. Va incluida desde el plan Lite, de 129 $ al mes con 200.000 unidades; el plan Starter solo trae consultas de prueba. El límite real es el mínimo de 50 unidades por llamada.

**¿Qué plan de Semrush hace falta para usar la API?**
La vía clara es el plan SEO API, 499,92 $ al mes pagando al año, con 1 millón de unidades. El plan SEO de 139 $ no da API.

**¿Puedo conectar estas APIs sin programar?**
Sí, por MCP desde Claude o ChatGPT: Sistrix, SE Ranking, treg y Semrush lo anuncian en sus páginas de precios o documentación. Si es la primera vez, mira cómo se instalan las [skills en Claude](/blog/skills-en-claude) y en [ChatGPT](/blog/skills-en-chatgpt), que es donde vas a usar esos datos. Para flujos desatendidos hace falta algo tipo n8n.

**¿Qué alternativa a DataForSEO tiene datos de SERP, keywords y backlinks?**
SE Ranking cubre keywords y backlinks con un solo saldo, pero su tabla de costes no lista endpoints de SERP. treg da las tres cosas porque llama a varios proveedores, DataForSEO incluido.

## Por dónde empezar

Empieza por la pregunta que quieres responder, no por la herramienta: qué dato necesitas, cada cuánto y quién lo va a leer. Con eso claro, primero la API de Search Console del dominio, para cruzar lo que trae el mercado con lo que ya recibe la web; después la capa de pago, y la suscripción solo si el entregable exige una métrica con marca.

Es parte de [SEO y GEO](/servicios/seo). [Media hora y vemos qué datos necesitas de verdad](/#contacto).
