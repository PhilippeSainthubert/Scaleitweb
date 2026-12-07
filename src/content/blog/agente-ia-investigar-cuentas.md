---
title: "Agente de IA para investigar empresas antes de una reunión"
description: "Cómo montar un agente que investiga una cuenta antes de la reunión: piezas, pasos, coste con precios de hoy de treg, Firecrawl, Perplexity y Claude, y dónde falla."
pubDate: 2026-12-07
author: "Philippe Saint-Hubert"
cluster: "agentes-de-ia"
tags: ["agentes de IA", "ventas B2B", "investigación de cuentas", "Perplexity", "Firecrawl"]
---

Un agente de IA para investigar empresas coge la cuenta de tu próxima reunión, busca qué ha pasado en esa empresa, lee sus páginas, cruza lo que ya hay en el CRM y entrega un dossier de una cara con cada afirmación enlazada a la fuente de donde sale. Lo que no hace es decidir qué vas a proponer ni hablar con el cliente: el dossier lo lee una persona cinco minutos antes de entrar.

La parte cara no es la investigación, que sale por céntimos. Es distinguir lo comprobado de lo supuesto, porque un dossier con un dato falso es peor que no llevar dossier. Abajo están las piezas, los pasos, el coste con precios sacados hoy, 7 de diciembre de 2026, de las webs oficiales, y los sitios donde esto se rompe.

## ¿Qué trabajo hace exactamente el agente?

Escríbelo en cuatro frases antes de elegir herramienta. Si no te salen, lo que tienes es una intención, no un proyecto.

- **Qué entra**: un evento del calendario con fecha y asistentes, el dominio de la empresa, los perfiles de LinkedIn de quien asiste y lo que ya tengas en el CRM de esa cuenta.
- **Qué decide**: qué fuentes merece la pena leer para esa empresa concreta, qué hechos son relevantes para lo que tú vendes, qué es hipótesis y qué está comprobado, y qué preguntas confirman o tumban cada hipótesis.
- **Qué sale**: un dossier de una cara con el contexto de la cuenta, de tres a cinco hechos recientes con enlace y fecha, el papel de cada asistente en la decisión, dos o tres hipótesis de dolor marcadas como hipótesis, las preguntas que las verifican y las objeciones esperables.
- **Quién revisa**: el comercial que entra a la reunión, siempre, antes de usar un solo dato delante del cliente.

Ojo con la frontera: traer la ficha de la empresa desde una API y pegarla en una plantilla es una automatización, no un agente. Lo que de verdad necesita modelo es decidir que una oferta de empleo de "responsable de datos" significa algo para tu producto y que la nota de prensa del premio no significa nada. Esa distinción cambia el presupuesto y está [explicada aquí](/blog/agente-o-automatizacion).

## ¿Qué piezas necesita?

Cinco capas, en este orden.

**Lo que puede que ya pagues.** Antes de montar nada, mira tu CRM. HubSpot tiene un agente de investigación de empresas en el que "The agent consolidates company research from your CRM data, public web sources, and industry trends" ([documentación del company research agent](https://knowledge.hubspot.com/ai-tools/use-the-company-research-agent), actualizada el 16 de septiembre de 2026). Hay tres cosas que conviene saber antes de contar con él: está en beta (el botón para instalarlo es "Add beta agent"), consume créditos ("HubSpot Credits required") y para lanzarlo desde la ficha de una empresa "A Sales Hub Professional or Enterprise subscription is required to use the company research agent from company records". Instalarlo lo hace un administrador: "Super Admin permissions are required to set up the company research agent."

**La capa de búsqueda: qué ha pasado en esa empresa.** [Perplexity](https://www.perplexity.ai) expone una Search API que devuelve resultados sin redactar nada: "Ranked web results as JSON, with page text extracted into each result's `snippet`" y "No model, no generated answer, no token billing" ([precios de la API](https://docs.perplexity.ai/getting-started/pricing)). Eso es lo que quieres aquí: el resumen lo haces tú con tu criterio. Cuesta $5.00 por cada 1.000 peticiones en la fila "Search API" y $1.00 en la fila "Search API with Fast Search", y la unidad de facturación tiene un detalle que ahorra dinero: "Search API charges for each successful `POST /search` request, not for each query in the request", de modo que "A successful request containing an array of up to five queries is one billing unit". Agrupa cinco consultas por cuenta y pagas una.

Aviso para quien copie un tutorial viejo: la vía antigua ya no está. "Sonar Chat Completions support ended on September 27, 2026" ([guía de migración a la Agent API](https://docs.perplexity.ai/docs/agent-api/migrate-from-sonar/overview)). Si vas a usar Perplexity como asistente y no como API, [aquí está cómo funcionan sus skills](/blog/skills-en-perplexity).

**La capa de lectura: qué dice su web.** [Firecrawl](https://www.firecrawl.dev/pricing) convierte páginas en texto limpio para el modelo. Su tabla de créditos cobra un crédito por página en scrape y en crawl, un crédito por llamada en map y dos créditos por cada diez resultados de search. El plan Standard son "$99/month" con "100,000 per month" créditos, y hay uno gratuito de "1,000 per month" para probar. Dos avisos de su página de precios que cambian la cuenta: "Searches and pages scraped are alternatives that share one credit balance, not separate allowances", y una buena noticia, "A scrape that returns no result is not charged". Su endpoint de búsqueda también sirve si no quieres dos proveedores: "Search the web and get full content from results" ([documentación de search](https://docs.firecrawl.dev/features/search)).

**La capa de datos estructurados: financiación, plantilla y contrataciones.** Aquí es donde se nota la diferencia entre un dossier bonito y uno útil, porque la web de la empresa no te dice si acaban de levantar una ronda ni qué están contratando. [treg](https://treg.to/pricing) agrupa catálogos de muchos proveedores con un solo saldo: "A prepaid balance, metered per call at the provider's own rate, with no markup", "The first $1.00 is free" y, en su FAQ, "No. You top up a prepaid balance and each catalog call is metered against it, priced before you call". En su [catálogo de empresas](https://treg.to/catalog/companies) el enriquecimiento enrutado `treg.companies.enrich` figura a $0.0009/success, el endpoint de ofertas de empleo `treg.companies.jobs` figura como free, y `theirstack.companies.buying_intents`, que sirve para "Find technology buying signals in a company's recent hiring activity.", está a $0.06/success. Se conecta a un asistente por MCP: "The MCP endpoint is at `https://treg.to/mcp`." ([documentación](https://treg.to/docs)). Lo usamos en Scale It para esta capa.

**El modelo y el sitio donde corre.** [Claude](https://claude.com/product/overview) hace el juicio y la redacción. Según su [documentación de precios](https://platform.claude.com/docs/en/about-claude/pricing), la fila de Claude Sonnet 5.5 marca "$2 / MTok" en la columna de entrada base y "$10 / MTok" en la de salida, y Claude Haiku 5.5 en prompts de hasta 100.000 tokens está a "$0.10 / MTok" y "$0.50 / MTok". Si prefieres no montar la capa de búsqueda, el modelo trae las suyas: la herramienta de búsqueda web cuesta "$10 USD per 1,000 searches" y "Each web search counts as one use, regardless of the number of results returned. A web search that fails with an error is not billed" ([herramienta de búsqueda web](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool)), mientras que la de leer una URL concreta "is available on the Claude API at no additional cost" ([web fetch](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-fetch-tool)). Desatendido corre en un orquestador disparado por el calendario; si dudas entre n8n y escribirlo en código, [la comparación está aquí](/blog/n8n-make-o-codigo).

## ¿Cómo se monta, paso a paso?

1. **Escribe primero la plantilla del dossier, en papel.** Qué apartados tiene y cuántas líneas cada uno. Si no cabe en una cara, nadie lo lee cinco minutos antes de entrar. Nosotros publicamos la nuestra entera: es la skill [preparacion-reunion-comercial-b2b](/skills/preparacion-reunion-comercial-b2b/SKILL.md), que separa lo comprobado de lo supuesto y termina en las preguntas que verifican cada hipótesis.
2. **Define el disparador.** La reunión confirmada en el calendario, con 24 horas de antelación. No la creación del contacto: investigar cuentas que nunca van a reunirse contigo es tirar dinero y llenar el CRM de ruido.
3. **Fija la lista de fuentes.** Web y página de precios, ofertas de empleo abiertas, LinkedIn de la empresa y de los asistentes, noticias de los últimos doce meses y lo que ya tengas en el CRM. Cinco o seis fuentes, no veinte.
4. **Agrupa las búsquedas en una sola petición.** Con la Search API de Perplexity, hasta cinco consultas por petición cuentan como una unidad de facturación. Con Firecrawl, el `map` de un dominio cuesta un crédito por llamada y te dice qué páginas merece la pena leer antes de gastar un crédito por página.
5. **Obliga al agente a devolver la fuente de cada hecho.** Formato de salida fijo: hecho, fecha, URL y una etiqueta de comprobado o hipótesis. Si un hecho no trae URL, no entra en el dossier, y lo que buscó y no encontró va a un apartado de "no verificado". Un hueco declarado es información; un hueco rellenado por el modelo acaba dicho en voz alta delante del cliente.
6. **Añade el mapa de asistentes.** Quién decide, quién va a usarlo, quién bloquea. El criterio que usamos está publicado en la skill [mapa-comite-compra](/skills/mapa-comite-compra/SKILL.md), y el dossier conecta con el [guion-discovery-consultivo](/skills/guion-discovery-consultivo/SKILL.md) para que las preguntas no se queden en el papel.
7. **Entrégalo donde el comercial ya mira**, en la ficha del CRM y en un mensaje el día antes. Un dossier en una carpeta compartida no se lee.
8. **Mide la única cifra que importa el primer mes:** qué porcentaje de dossiers hay que corregir antes de la reunión. Si a las tres semanas sigue alto, el problema es la plantilla o la lista de fuentes, no el modelo. El resto de métricas, [aquí](/blog/medir-retorno-agente-de-ia).

## ¿Cuánto cuesta y cuánto tiempo lleva?

Un dossier típico: cuatro peticiones de búsqueda, ocho páginas leídas y una o dos llamadas de datos de empresa.

| Pieza | Herramienta | Precio publicado el 7 de diciembre de 2026 | Lo que gasta un dossier |
|---|---|---|---|
| Búsqueda | Perplexity Search API | "$5.00" por 1.000 peticiones, o "$1.00" con Fast Search | 4 peticiones, unos 0,02 $ |
| Lectura de páginas | Firecrawl Standard | "$99/month" con "100,000 per month" créditos | 8 créditos de scrape y 1 de map |
| Datos de empresa | treg, saldo prepago sin markup | `treg.companies.enrich` a $0.0009/success; ofertas de empleo, free | 1 o 2 llamadas, céntimos |
| Juicio y redacción | Claude Sonnet 5.5 | "$2 / MTok" entrada y "$10 / MTok" salida | unos 0,11 $ |
| CRM, si ya lo pagas | HubSpot company research agent | Créditos de HubSpot, y Sales Hub Professional o Enterprise desde la ficha | alternativa a montar esto |

El cálculo del modelo: la documentación de [web fetch](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-fetch-tool) da la referencia de consumo "Average webpage (10 kB): ~2,500 tokens", así que ocho páginas son unos 20.000 tokens, y con los resultados de búsqueda y las notas del CRM te plantas en unos 45.000 de entrada y 1.500 de salida. A los precios de Sonnet 5.5 son 0,09 $ de entrada y 0,015 $ de salida. Si la pasada es nocturna y no urge, la [Batch API](https://platform.claude.com/docs/en/about-claude/pricing#batch-processing) aplica "a 50 percent discount on both input and output tokens".

Conclusión incómoda para quien venda esto caro: el coste variable por reunión son céntimos. Lo que pagas de verdad es la cuota del scraper y las semanas de ajuste. El reparto completo de un presupuesto de agente está [aquí](/blog/cuanto-cuesta-un-agente-de-ia).

En plazos, cuenta una tarde para la plantilla y la lista de fuentes, uno o dos días para dejar el flujo en pie y pasarlo sobre diez cuentas conocidas (donde tú ya sabes la respuesta y puedes detectar el invento), y dos o tres semanas de reuniones reales hasta que el comercial deje de reescribir.

## ¿Dónde falla y qué no hay que delegarle?

**La empresa equivocada.** Es el fallo número uno y el más silencioso: empresas que se llaman "Grupo Delta" hay varias en España, y el agente te trae la facturación de otra. Ancla todo al dominio, no al nombre. Si una fuente no se puede atar al dominio de la cuenta, fuera del dossier.

**El hecho sin fecha.** Una ronda de 2021 presentada como noticia reciente te deja igual de mal que un dato falso. Cada hecho lleva su fecha visible, y lo que no la tenga va al apartado de no verificado.

**La hipótesis vestida de dato.** Un modelo escribe "están teniendo problemas de integración con su CRM" con total aplomo a partir de una oferta de empleo. Eso es una hipótesis, y en el dossier tiene que ir etiquetada como tal, con la pregunta que la confirma al lado. Lo comprobado y lo supuesto en columnas distintas.

**Creer que el catálogo se apaña solo cuando un proveedor cae.** treg lo dice en su documentación sin rodeos: "treg compares, but it does not route between providers automatically and does not fail over." Si tu flujo depende de un endpoint y ese endpoint falla, el agente tiene que entregar el dossier sin ese apartado y marcarlo, no quedarse colgado ni inventar.

**Confundir "no devuelve resultado" con "no existe".** Un scrape fallido no se cobra, pero tampoco te avisa. Si la web del prospecto bloquea el scraping, el dossier debe decir que no se pudo leer, no omitir el apartado en silencio.

**Lo personal del asistente.** Su trayectoria profesional pública y lo que publica en LinkedIn, sí. Su vida privada o cualquier cosa que no venga de una fuente profesional, no. Aparte del problema legal, un comercial que menciona algo demasiado personal pierde la reunión en treinta segundos.

**La estrategia de la reunión.** El agente te da contexto y preguntas. Qué vas a proponer, a qué precio y qué concedes no sale de un resumen de la web del cliente.

## ¿Cuándo no compensa montarlo?

Si tienes menos de cinco reuniones nuevas a la semana, esto lo hace una persona en quince minutos por cuenta y con mejor criterio. Si ya pagas HubSpot con Sales Hub Professional, prueba su agente nativo antes de montar nada. Si el equipo no lee la documentación que ya existe, tampoco va a leer el dossier. Y si vendes a treinta cuentas nombradas, no necesitas un agente: necesitas que alguien se las aprenda. El filtro general está en [qué procesos conviene dar a un agente](/blog/que-procesos-dar-a-un-agente), y el patrón por el que estos proyectos se caen al segundo mes, en [por qué tu agente de IA falla en el mes dos](/blog/por-que-falla-tu-agente-de-ia).

## Preguntas frecuentes

**¿Qué es un agente de IA para investigar empresas?**
Un sistema que, a partir del dominio de una empresa y de quién asiste a la reunión, decide qué fuentes leer, las lee, cruza lo que haya en tu CRM y entrega un resumen estructurado con cada hecho enlazado a su origen. Se diferencia de una automatización en que elige las fuentes y descarta lo irrelevante en vez de rellenar siempre la misma plantilla.

**¿Puedo usar ChatGPT o Perplexity directamente en vez de montar un agente?**
Para una reunión suelta, sí, y es lo sensato. La diferencia aparece cuando son veinte reuniones a la semana y quieres el mismo formato, las mismas fuentes y el dossier en el CRM sin que nadie lo pida. Si lo que buscas es repetir el mismo criterio en el chat, lo que necesitas es una skill, no un agente: [así se instalan en Claude](/blog/skills-en-claude) y [así se crea una en ChatGPT](/blog/crear-una-skill-en-chatgpt).

**¿Cuánto cuesta investigar una empresa con IA?**
Con los precios de hoy, el coste variable por cuenta son céntimos: cuatro peticiones a la Search API de Perplexity son unos 0,02 $ a $5.00 por 1.000, y la redacción con Claude Sonnet 5.5 ronda los 0,11 $. La partida que se nota es la cuota del scraper, por ejemplo los "$99/month" del plan Standard de Firecrawl.

**¿Cómo evito que el agente se invente datos de la empresa?**
Obligándole a devolver la URL y la fecha de cada hecho, descartando en el flujo lo que llegue sin ellas, y dejando un apartado de "no verificado" para lo que no encontró. Probarlo primero sobre diez cuentas que ya conoces es lo que te enseña dónde inventa.

**¿Me sirve el agente de investigación de empresas de HubSpot?**
Si ya tienes el CRM y quieres el resumen en la ficha, es el camino corto. Ten en cuenta que está en beta, que consume créditos de HubSpot y que lanzarlo desde la ficha de una empresa pide una suscripción a Sales Hub Professional o Enterprise.

## Cómo lo montamos

Primero la plantilla del dossier, después la lista de fuentes, y la herramienta al final. En Scale It usamos treg para la capa de datos de empresa, Firecrawl para leer páginas, Perplexity para buscar y Claude como modelo, con la regla de que ningún hecho entra en el dossier sin su enlace. Si lo que quieres resolver es lo que pasa antes de la reunión, está [el agente de prospección en LinkedIn](/blog/agente-ia-prospeccion-linkedin) y la lista [construida con señales](/blog/lista-prospeccion-con-senales); si es lo de después, [el agente de seguimiento de leads](/blog/agente-ia-seguimiento-leads) y [el de limpiar el CRM](/blog/agente-ia-limpiar-crm).

Es trabajo de [agentes de IA](/servicios/agentes-de-ia) junto con [outbound](/servicios/outbound). [Media hora y lo vemos con tu caso](/#contacto).
