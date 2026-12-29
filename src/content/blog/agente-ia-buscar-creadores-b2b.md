---
title: "Agente de IA para buscar influencers B2B: cómo montarlo con n8n"
description: "Cómo montar un agente que busca creadores B2B en LinkedIn y YouTube, los puntúa por encaje con tu comprador y te deja una lista corta, con Apify, Claude y n8n."
pubDate: 2026-12-29
author: "Philippe Saint-Hubert"
cluster: "influencers"
tags: ["agentes de IA", "influencers B2B", "creadores", "Apify", "n8n"]
---

Un agente de IA para buscar influencers B2B hace la lista larga por ti: lanza búsquedas por temas en LinkedIn y YouTube, lee lo que publica cada candidato y lo puntúa contra tu comprador con un criterio escrito. No decide a quién se paga ni escribe al creador: eso lo hace una persona con la lista corta delante.

Lo que cuesta no son las herramientas, que se pagan por uso, sino escribir bien qué es un buen creador para tu marca. Abajo tienes qué hace el agente, las piezas, los pasos, los precios vistos hoy, 29 de diciembre de 2026, en las webs oficiales, y dónde se rompe.

## ¿Qué trabajo hace exactamente un agente que busca creadores B2B?

Antes de conectar nada, escribe estas cuatro líneas. Si no te salen, el problema no es técnico.

- **Qué entra**: una frase con qué vendes y a quién (cargo, sector, tamaño de empresa, país), entre cinco y diez temas o hashtags del nicho, los competidores con los que no quieres que el creador tenga relación y, si los tienes, nombres de creadores que ya conoces.
- **Qué decide**: qué perfiles hablan de verdad de tu tema, si publican con constancia, si lo que cuentan suena a alguien que ha hecho el trabajo, si ya colaboran con tu competencia y cuánto contenido patrocinado meten. Con eso pone una puntuación y un veredicto: revisar, guardar para más adelante o descartar.
- **Qué sale**: una hoja con diez o quince candidatos ordenados, con el enlace a cada perfil, las tres publicaciones que justifican la nota y una lista aparte de lo que no pudo comprobar.
- **Quién lo revisa**: quien lleva la campaña con creadores. Abre los perfiles de la lista corta, mira quién comenta y decide con quién se habla.

Lo que el agente no puede decidir es si la audiencia del creador es tu comprador: eso se ve leyendo quién comenta, el primer criterio para [elegir un creador B2B sin mirar el número de seguidores](/blog/elegir-creador-b2b-sin-mirar-seguidores).

## ¿Por qué no basta con una plataforma de influencers?

Porque una herramienta genérica no conoce a tu comprador, y puede que ni siquiera cubra la red donde está. Lo vemos en un ejemplo de la propia tienda de Apify. Su [Influencer Discovery Agent](https://apify.com/apify/influencer-discovery-agent) genera palabras clave, busca perfiles y los evalúa con IA, pero su FAQ dice "For now, only TikTok is supported", y cobra "$100.00 / 1,000 profiles". Si tu comprador está en LinkedIn y YouTube, compensa montar el tuyo con tu criterio dentro.

## ¿Qué piezas necesita el agente?

Tres herramientas: una que trae los datos, un modelo que los lee y un orquestador que lo junta todo. En Scale It usamos estas tres.

**Apify: los datos de LinkedIn y YouTube.** [Apify](https://apify.com) es una tienda de scrapers listos, llamados actores, y los que usamos aquí se pagan por resultado. Para LinkedIn, [Linkedin Post Search Scraper](https://apify.com/harvestapi/linkedin-post-search) busca publicaciones por palabra clave y dice "No cookies or account required"; anuncia "from $1.50 / 1,000 posts", pero es el precio de partida y su README da 2 $ por 1.000 posts. Para YouTube, el [YouTube Scraper](https://apify.com/streamers/youtube-scraper) anuncia "from $2.40 / 1,000 videos", y en el plan Free su ficha marca 0,004 $ por vídeo, es decir, 4 $ por 1.000. En su [página de precios](https://apify.com/pricing), el plan Free incluye 5 $ de uso al mes y Starter cuesta 19 $ al mes con 19 $ de uso incluido; el saldo que no gastas no pasa al mes siguiente.

**Claude: leer y puntuar.** El modelo recibe las publicaciones de cada candidato y aplica tu criterio. Según la [documentación de precios](https://platform.claude.com/docs/en/about-claude/pricing), Claude Haiku 5.5 cuesta "$0.10 / MTok" de entrada y "$0.50 / MTok" de salida en prompts de hasta 100.000 tokens, y Claude Sonnet 5.6, "$2 / MTok" y "$10 / MTok". Haiku sirve para descartar a los que no hablan de tu tema; Sonnet, para la nota final y la justificación de la lista corta, que es lo que lee una persona.

**n8n: dónde corre.** [n8n](https://n8n.io/pricing/) cuesta "20€ /mo, billed annually" en Starter, con 2.500 ejecuciones al mes, y define la ejecución como "a single run of your entire workflow", da igual cuántos pasos tenga. El nodo [AI Agent](https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.agent/) conecta el modelo con herramientas, y Claude entra con el nodo [Anthropic Chat Model](https://docs.n8n.io/integrations/builtin/cluster-nodes/sub-nodes/n8n-nodes-langchain.lmchatanthropic/). Si dudas entre esto y programarlo, aquí está [cuándo elegir n8n, Make o código](/blog/n8n-make-o-codigo).

**Una fuente oficial para YouTube.** Si no quieres depender de un scraper en YouTube, la [API de datos de YouTube](https://developers.google.com/youtube/v3/determine_quota_cost) da por defecto 100 llamadas diarias a `search.list` y 10.000 unidades para el resto de endpoints, y leer canales con `channels.list` cuesta 1 unidad. Para descubrir creadores de un nicho, sobra.

## Pasos para montarlo

1. **Escribe el criterio de encaje.** Qué temas cuentan, qué cargos y sectores tiene que tocar el creador, cuántas publicaciones al mes como mínimo, qué peso tiene cada criterio y qué descarta sin discusión (competidores recientes, más de una de cada cuatro publicaciones patrocinadas). Este texto es el prompt del sistema. Nosotros partimos de la skill [seleccion-creadores](/blog/skill-influencers-para-ia), que ya puntúa encaje, engagement real y riesgo.
2. **Saca el vocabulario del nicho.** Tu comprador no busca "transformación digital", busca el nombre de su problema. La skill [buscar microinfluencers de nicho B2B](/skills/buscar-microinfluencers-nicho-b2b) convierte producto, buyer persona y hashtags en las consultas exactas que hay que lanzar en cada plataforma. Esas consultas son la entrada del agente.
3. **Instala el nodo de Apify en n8n.** Es un nodo de comunidad, `@apify/n8n-nodes-apify`, que se instala desde Settings > Community Nodes en n8n autoalojado o desde el registro de nodos de comunidad en n8n Cloud, según la [guía de Apify para n8n](https://docs.apify.com/platform/integrations/n8n). La operación que te interesa es "Run an Actor and get dataset".
4. **Lanza las búsquedas y agrupa por autor.** Una ejecución por tanda de consultas, no una por consulta. El flujo agrupa las publicaciones por autor y descarta a quien aparece una sola vez: un post suelto no hace a nadie creador del nicho.
5. **Primer filtro con Haiku.** Para cada autor, una pregunta de sí o no: ¿habla de forma habitual de este tema para este comprador?
6. **Puntuación con Sonnet.** Los que pasan reciben la nota con tu criterio y un formato fijo: nota, veredicto, tres enlaces que la justifican y lo que no pudo comprobar. Regla dura: si un dato no viene de Apify o de la API de YouTube, no hay cifra. El modelo no estima seguidores, engagement ni precio.
7. **Entrega la lista a una persona.** A una hoja o al CRM, con una columna para marcar hablar, esperar o no. Antes de pagar a nadie, pasa la lista corta por [la auditoría de un creador](/blog/auditar-un-creador-antes-de-pagar) y por la skill de [audiencia falsa](/skills/auditoria-audiencia-falsa-influencer).
8. **Devuelve los descartes al criterio.** Cada candidato con nota alta que la persona tira, con su motivo, entra en el prompt.

## ¿Cuánto cuesta y cuánto tiempo lleva?

| Pieza | Precio en diciembre de 2026 | Unidad de cobro |
|---|---|---|
| Apify | Free con 5 $ de uso al mes; Starter 19 $ al mes con 19 $ incluidos | Por resultado en estos actores: posts o vídeos |
| Claude | Haiku 5.5 a 0,10 $ y 0,50 $ por millón de tokens (prompts de hasta 100.000); Sonnet 5.6 a 2 $ y 10 $ | Por token |
| n8n | Starter a 20 € al mes facturado al año, con 2.500 ejecuciones | Por ejecución del flujo completo |
| API de YouTube | Sin coste dentro de la cuota diaria | Unidades de cuota |

No te doy un total porque depende de cuántas consultas lances y de cuántos autores pasen el primer filtro. Lo que sí controla la factura es el diseño: búsquedas por tandas, Haiku antes que Sonnet y pocas publicaciones por autor. Como el agente no corre a diario, Claude ofrece, según su [página de precios](https://platform.claude.com/docs/en/about-claude/pricing), una Batch API con "a 50 percent discount on both input and output tokens" que encaja con tandas que nadie espera en el momento.

En tiempo: una sesión para escribir el criterio y el vocabulario, una tarde para montar el flujo en n8n con dos o tres consultas de prueba, y varias tandas de ajuste hasta que la lista corta salga revisable sin rehacerla. Si quieres el cálculo general, está en [cuánto cuesta un agente de IA](/blog/cuanto-cuesta-un-agente-de-ia).

## ¿Dónde falla y qué no hay que delegarle?

**LinkedIn no permite el scraping.** Su [acuerdo de usuario](https://www.linkedin.com/legal/user-agreement), en el apartado 8.2, prohíbe "to scrape or copy the Services, including profiles and other data from the Services". La prohibición no depende del volumen, y que el actor no pida tu cuenta no cambia lo que dice ese acuerdo: el riesgo de incumplirlo lo asume quien lo use. Por eso la vía principal que recomendamos es YouTube con su API oficial.

**Ejecuciones que se cortan.** El plan Starter de n8n tiene una duración máxima de ejecución de 5 minutos, y si llamas a Apify por su API síncrona, la [documentación del endpoint](https://docs.apify.com/api/v2/act-run-sync-get-dataset-items-post) avisa: "If the Actor run exceeds 300 seconds, the HTTP response will return the 408 status code". Con búsquedas grandes, lanza el actor en asíncrono y recoge el dataset después.

**Delegarle la audiencia, el precio y el contacto.** Quién comenta, cuánto vale una colaboración y cómo se le escribe son decisiones de una persona. Lo que se negocia además del precio está en [cuánto cobra un creador](/blog/cuanto-cobra-un-creador-y-que-negociar).

**Cuándo no compensa.** Si vas a trabajar con tres o cuatro creadores al año en un nicho pequeño, buscarlos a mano con la skill de búsqueda tarda menos que montar y mantener el flujo. Compensa cuando repites campañas, cambias de nicho o país a menudo, o cuando la lista larga se te come días cada trimestre. Y si después no vas a [medir la campaña hasta la oportunidad](/blog/medir-campana-con-creadores), mejor no la escales.

Si prefieres usar el mismo criterio dentro de un asistente sin montar nada, la serie sobre [skills en Claude](/blog/skills-en-claude), [skills en ChatGPT](/blog/skills-en-chatgpt) y [skills en Gemini](/blog/skills-en-gemini) explica dónde se instala cada skill.

## Preguntas frecuentes

**¿Cómo encontrar influencers B2B en LinkedIn?**
Busca publicaciones por los términos que usa tu comprador, agrupa por autor y quédate con quien publica sobre el tema de forma habitual. Después revisa quién comenta sus publicaciones.

**¿Se puede usar la IA para buscar influencers?**
Sí, para la lista larga y la primera puntuación. La decisión de con quién trabajar, el precio y el contacto siguen siendo de una persona.

**¿Qué herramientas hacen falta para un agente que busque creadores?**
Apify o la API de YouTube para los datos, Claude para leer y puntuar, y n8n para orquestar el flujo y dejar la lista en una hoja o en el CRM.

**¿Es legal hacer scraping de LinkedIn para buscar influencers?**
El acuerdo de usuario de LinkedIn prohíbe el scraping de perfiles y datos. Si te preocupa, empieza por YouTube con su API oficial y consulta tu caso con un abogado.

## Cómo lo montamos

Primero el criterio de encaje escrito, después el vocabulario del nicho y la herramienta al final. En Scale It usamos Apify para los datos, Claude para puntuar y n8n para orquestar, con la lista corta como entregable que revisa una persona antes de hablar con nadie.

Es la primera parte de [influencers y creadores](/servicios/influencers). [Media hora y vemos cómo quedaría tu lista](/#contacto).
