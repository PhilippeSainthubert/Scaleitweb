---
title: "Skills de marketing para ChatGPT: catálogo por caso de uso"
description: "Los cinco catálogos de skills de marketing que puedes usar con ChatGPT, qué trae cada uno, qué cuesta y qué skill instalar para cada trabajo de un equipo B2B."
pubDate: 2026-12-09
author: "Philippe Saint-Hubert"
cluster: "agentes-de-ia"
tags: ["skills", "ChatGPT", "marketing B2B", "agentes de IA"]
---

Hay cinco catálogos públicos de donde sacar skills de marketing para ChatGPT: nuestra biblioteca, [mktgskills.ai](https://www.mktgskills.ai/), [graphed-inc/marketing-skills](https://github.com/graphed-inc/marketing-skills), [markentiq/skills-marketing-b2b](https://github.com/markentiq/skills-marketing-b2b) y el [repositorio de ejemplos de Anthropic](https://github.com/anthropics/skills). Lo que decide cuál te sirve no es cuántas skills tiene, sino para qué producto está escrito: ninguno de los cuatro ajenos documenta cómo subir la skill a la pestaña Skills de ChatGPT, tres están pensados para agentes de terminal o para un GPT personalizado, y el cuarto ni siquiera publica los archivos.

Debajo tienes la comparativa con los datos sacados hoy, 9 de diciembre de 2026, de la página oficial de cada catálogo, y después el catálogo por caso de uso: qué skill instalar para cada trabajo concreto de un equipo de marketing o ventas B2B.

## Tabla comparativa de catálogos de skills de marketing

| Catálogo | Qué trae | Precio de entrada (diciembre de 2026) | Punto fuerte | Punto débil |
|---|---|---|---|---|
| [Biblioteca de Scale It](/skills) | 196 skills de marketing y ventas B2B en español, en 15 temas | Gratis, sin registro ni email | Cada skill enseña su `SKILL.md` entero y trae el `.zip` listo para instalar | Solo B2B y solo en español; ninguna ejecuta scripts ni llama a APIs |
| [mktgskills.ai](https://www.mktgskills.ai/) | "400+ marketing markdown skills for AI tools", de varios autores | No publica precio; el pie dice "MIT License" y dos de los cinco autores destacados aparecen marcados como "some paid" | El catálogo más grande y el que más herramientas cubre | En inglés, y su [guía para ChatGPT](https://www.mktgskills.ai/agents/chatgpt) manda a un GPT personalizado: "ChatGPT Plus or Team required for Custom GPTs" |
| [graphed-inc/marketing-skills](https://github.com/graphed-inc/marketing-skills) | 18 skills en su índice de categorías: SEO y búsqueda con IA, ads, vídeo, outbound, analítica y agentes | No publica precio; licencia MIT, pero las skills que llaman a proveedores piden cuenta y créditos de Graphed | Se instala con una orden, `npx skills add graphed-inc/marketing-skills`, y se sincroniza cada pocos días | No documenta ChatGPT: "Works with Claude Code, OpenAI Codex, Cursor, Windsurf, Gemini CLI, and any agent that supports the Agent Skills spec" |
| [markentiq/skills-marketing-b2b](https://github.com/markentiq/skills-marketing-b2b) | "Index des 80 Skills MarkenTIQ", repartidas en cinco packs de marketing B2B, SEO y ads | No publica precio: "chaque pack se reçoit contre une adresse email" | El único además del nuestro que se centra solo en B2B | Está en francés, el repositorio no publica las skills ("Ce dépôt ne republie pas les packs"), y lleva 0 estrellas y dos commits desde el 30 de octubre |
| [anthropics/skills](https://github.com/anthropics/skills) | 19 skills de ejemplo del equipo que creó el formato, entre ellas `skill-creator`, `docx`, `pptx` y `xlsx` | Gratis: "Many skills in this repo are open source (Apache 2.0)" | Es la referencia de cómo se escribe una skill bien hecha | Ninguna es de marketing ni de ventas: lo más cercano son `brand-guidelines` e `internal-comms` |

La sexta opción es no descargar nada y escribirla tú con `skill-creator`, la skill que OpenAI incluye de serie. Su [ayuda](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) lo dice así: "Eligible accounts include one skill by default: skill-creator". Los pasos están en [cómo crear una skill en ChatGPT](/blog/crear-una-skill-en-chatgpt).

## ¿Cuánto cuesta usar skills de marketing en ChatGPT?

Las skills no se pagan; lo que se paga es el plan. Ninguno de los cinco catálogos publica un precio para descargar sus skills, así que el gasto depende de dónde las uses.

En ChatGPT, la [página de precios](https://chatgpt.com/pricing) incluye hoy una fila "Skills" marcada como incluida en Free, Go, Plus y Pro, mientras que la [ayuda oficial](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) dice que "Skills are available to eligible ChatGPT Business, Enterprise, Healthcare, and Edu users, subject to workspace settings and product availability". Esa contradicción está desglosada en [skills en ChatGPT](/blog/skills-en-chatgpt): compruébalo en tu cuenta antes de montar un proceso encima.

Dos cifras concretas para presupuestar:

- **ChatGPT Business**, el plan que la ayuda sí nombra, cuesta según su [página de facturación](https://help.openai.com/en/articles/8792536-managing-billing-and-seats-in-chatgpt-business) "$25 per user per month" en el asiento Standard mensual y "$20 per user per month, billed annually" en el anual.
- **La vía del GPT personalizado**, que es la que recomienda mktgskills.ai, no está en el plan gratuito: la página de precios lista "Projects, scheduled tasks, and custom GPTs" en Plus, y en Pro la línea equivalente es "Expanded projects, tasks, and custom GPTs".

## La biblioteca de Scale It: para quién sí y para quién no

196 skills en español, cada una para un trabajo concreto de marketing o ventas B2B, repartidas en 15 temas: [SEO](/skills/tema/seo), [visibilidad en IA](/skills/tema/geo), [Google Ads](/skills/tema/google-ads), [paid social](/skills/tema/paid-social), [outbound](/skills/tema/outbound), [LinkedIn](/skills/tema/linkedin), [email](/skills/tema/email), [CRM](/skills/tema/crm), [analítica](/skills/tema/analitica), [ventas](/skills/tema/ventas), [conversión](/skills/tema/cro), [contenido](/skills/tema/contenido), [estrategia](/skills/tema/estrategia), [influencers](/skills/tema/influencers) y [agentes de IA](/skills/tema/agentes). Cada página muestra el `SKILL.md` entero y enlaza el `.zip`, que es lo que pide la app de ChatGPT en Plugins, Plugin Directory, pestaña Skills, Add, Upload from your computer.

**Para ti si** trabajas en español, en B2B, y quieres leer la skill antes de instalarla. **No para ti si** necesitas skills que ejecuten código o llamen a una API: las nuestras son instrucciones, el `SKILL.md` y nada más. El dato lo pones tú, en un export o pegado en el chat. Y si vendes a consumidor final, casi ninguna te encaja.

## mktgskills.ai: para quién sí y para quién no

El catálogo más grande de los cinco. Anuncia "400+ marketing markdown skills for AI tools" en su portada, agrupa skills de muchos autores distintos y cubre Claude Code, Claude Cowork, Lovable, ChatGPT, Perplexity, GitHub Copilot, Replit, Cursor y Codex. Su pie indica licencia MIT y la instalación por defecto es `npx skills add`.

**Para ti si** trabajas en inglés y quieres variedad de autores y de enfoques. **No para ti si** tu equipo no sale de la app de ChatGPT: la ruta que documenta para ChatGPT no es la pestaña Skills, sino pegar el contenido en un GPT personalizado, en las instrucciones de un proyecto o en el primer mensaje. Un aviso más: dos de sus autores destacados llevan la etiqueta "some paid", así que no todo lo que enlaza es gratis.

## graphed-inc/marketing-skills: para quién sí y para quién no

El más vivo de los repositorios: 373 estrellas y un bot que sincroniza el contenido cada pocos días. Cubre seis bloques, de SEO y búsqueda con IA a vídeo, outbound y agentes, y se instala con `npx skills add`, como complemento de Claude Code o con la CLI de Graphed.

**Para ti si** tu equipo ya trabaja con Claude Code, Codex o Cursor y quiere skills que llamen a herramientas de verdad. **No para ti si** quieres algo que funcione dentro de la app de ChatGPT, porque no lo documenta, ni si buscas coste cero garantizado: su README avisa de que "The skills run on Graphed Tool Router" y de que varias cobran créditos, aunque promete que "Each skill tells your agent to say the cost in Graphed credits before any paid run". El precio de esos créditos no figura en el repositorio.

## markentiq/skills-marketing-b2b: para quién sí y para quién no

80 skills de marketing B2B, SEO, GEO y ads, en francés. El repositorio funciona como índice, no como descarga: solo publica una skill entera a modo de ejemplo y el resto se piden por email, pack a pack.

**Para ti si** trabajas en francés y te vale dejar tu correo a cambio de los packs. **No para ti si** quieres mirar lo que vas a instalar antes de instalarlo, que es justo lo que pide la ayuda de OpenAI para cualquier skill venida de fuera: "review it and make sure you trust its source". Dice que las skills "se lancent avec ChatGPT, Claude ou Vibe", pero no explica cómo.

## anthropics/skills: para quién sí y para quién no

No es un catálogo de marketing, y conviene saberlo antes de entrar: sus 19 skills son ejemplos de lo que permite el formato, de `algorithmic-art` a `webapp-testing`, más las de documentos (`docx`, `pdf`, `pptx`, `xlsx`) que están detrás de los archivos que genera Claude.

**Para ti si** vas a escribir las tuyas y quieres ver cómo las estructura quien creó el estándar, o si necesitas que la IA te devuelva un Excel o un PowerPoint bien montado. **No para ti si** esperabas skills de campañas, CRM o prospección: ahí no hay nada.

## El catálogo por caso de uso: qué skill para cada trabajo

La pregunta útil no es cuál es la mejor skill, sino cuál resuelve el trabajo que tienes hoy encima de la mesa.

| Trabajo que tienes delante | Skill | Qué te devuelve |
|---|---|---|
| Agrupar un export de keywords por intención | [Clusters de keywords e intención B2B](/skills/clusters-keywords-b2b) | Clusters con etapa de embudo y una página destino por cluster |
| Conseguir que ChatGPT o Perplexity citen tu página | [Reescribir una página para ser citada](/skills/reescribir-pagina-citable) | El texto reestructurado en bloques citables, listo para pegar en el CMS |
| Dejar de pagar clics que no son tu cliente | [Limpieza de términos de búsqueda B2B](/skills/limpieza-terminos-busqueda-b2b) | Cada término clasificado y las negativas con su nivel |
| Pasar tu ICP a audiencias de LinkedIn Ads | [Segmentación de audiencias en LinkedIn Ads](/skills/segmentacion-linkedin-ads-b2b) | Mapa de audiencias con filtros, tamaños, exclusiones y presupuesto |
| Saber a quién atacar antes de prospectar | [Definir el ICP y buyer persona B2B](/skills/definir-icp-b2b) | Criterios sacados de tus clientes actuales y de los motivos de pérdida |
| Escribir el primer email en frío | [Escribir el email en frío de primer contacto](/skills/email-frio-primer-contacto) | Tres variantes de menos de 120 palabras, con asunto y una sola petición |
| Preparar una reunión comercial | [Preparación de reunión comercial B2B](/skills/preparacion-reunion-comercial-b2b) | Un dossier con hipótesis y preguntas desde la web, LinkedIn y tus notas |
| Quitar duplicados del CRM | [Deduplicación de contactos y empresas](/skills/deduplicar-contactos-empresas-crm) | Los grupos de repetidos y el registro maestro de cada grupo |
| Comprobar la medición antes de fiarte de un informe | [Auditoría de eventos de GA4](/skills/auditoria-eventos-ga4) | Duplicados, nombres inconsistentes, eventos sin uso y conversiones mal marcadas |
| Montar el informe mensual sin pasar el día en hojas | [Informe mensual de marketing B2B](/skills/informe-mensual-marketing) | Variaciones, causas probables y acciones desde los exports de GA4, CRM y ads |
| Entender por qué una landing no convierte | [Auditoría heurística de landing B2B](/skills/auditoria-landing-b2b) | Hallazgos priorizados bloque a bloque, con la corrección concreta |
| Elegir creadores de UGC sin fiarte del número de seguidores | [Scorecard para elegir creadores de UGC](/skills/scorecard-seleccion-creadores-ugc) | Una puntuación por candidato y la decisión de contratar, probar o descartar |
| Decidir si un proceso aguanta un agente | [Especificación de un agente de IA](/blog/skill-disenar-agentes-de-ia) | La decisión razonada y, si procede, la especificación escrita |

Si tu trabajo no está en la tabla, el resto están ordenadas por tema en [la biblioteca](/skills).

## Cómo elegir el catálogo según tu caso

- **Marketing o ventas B2B en español, sin terminal:** nuestra biblioteca, porque el `.zip` entra directo en la pestaña Skills.
- **Equipo que trabaja en inglés y quiere volumen:** mktgskills.ai, asumiendo que tendrás que montarte tú la carpeta para subirla a ChatGPT.
- **Gente que ya vive en Claude Code, Codex o Cursor:** graphed-inc/marketing-skills, y revisa antes qué skills consumen créditos.
- **Equipos francófonos:** markentiq, si aceptas el muro de email.
- **Vas a escribir las tuyas:** anthropics/skills para ver el patrón, y `skill-creator` para dictarla sin escribir el archivo a mano.
- **Lo que necesitas no existe en ningún catálogo:** escríbela tú. Es un archivo de texto, no código.

Y la parte incómoda, que vale para los cinco: una skill descargada es texto que tu asistente va a obedecer. ChatGPT la escanea al subirla y puede marcarla como "Needs Review" o "Blocked", pero su propia ayuda avisa de que ese escaneo no sustituye tu revisión. Ábrela y léela antes de instalarla, sobre todo si incluye scripts.

## Lo que no arregla ningún catálogo

Que la skill no se active. La descripción es lo único que el modelo ve antes de cargarla entera, y la [guía de OpenAI](https://learn.chatgpt.com/docs/build-skills) lo resuelve con una regla clara: "Front-load the key use case and trigger words so a host can still match the skill if descriptions are shortened". Una descripción que diga "ayuda con marketing" no va a saltar nunca.

Y que una skill no es un agente: le das criterio y formato, pero sigue haciendo falta que alguien abra el chat y pida el trabajo. Cuando lo que quieres quitarte es el trabajo entero, la pregunta es otra, y está respondida en [qué procesos conviene dar a un agente de IA y cuáles no](/blog/que-procesos-dar-a-un-agente).

## Preguntas frecuentes

**¿Dónde descargo skills de marketing para ChatGPT?**
De cinco sitios: nuestra biblioteca en español, mktgskills.ai, graphed-inc/marketing-skills y anthropics/skills en GitHub, y markentiq por email. Solo los que publican el `SKILL.md` a la vista te dejan revisarlo antes de subirlo.

**¿Las skills de marketing para ChatGPT son gratis?**
Las nuestras y las de Anthropic sí, sin registro. mktgskills.ai y graphed no publican precio, pero en el primero hay autores marcados como de pago y en el segundo varias skills consumen créditos de Graphed. Lo que puede costarte dinero es el plan de ChatGPT, no la skill.

**¿Necesito ChatGPT Plus para usar skills?**
Según la página de precios, no: la fila "Skills" aparece incluida en Free, Go, Plus y Pro. Según la ayuda, están en Business, Enterprise, Healthcare y Edu. Compruébalo en Plugins, pestaña Skills. Para la vía del GPT personalizado sí hace falta plan de pago.

**¿Una skill de marketing para ChatGPT sirve en Claude o en Gemini?**
Sí. Es el mismo [formato abierto](https://agentskills.io), "a lightweight, open format for extending AI agent capabilities with specialized knowledge and workflows". Cambia dónde se guarda y cómo se llama; está todo en [la comparativa de asistentes con skills](/blog/comparativa-asistentes-ia-con-skills), con las rutas de [Claude](/blog/skills-en-claude) y [Gemini](/blog/skills-en-gemini).

**¿Cuántas skills puedo tener instaladas?**
OpenAI no publica un máximo para ChatGPT. El límite documentado, en la [guía de OpenAI](https://learn.chatgpt.com/docs/build-skills), es el del listado inicial en Codex: "By default, this list uses at most 2% of the model's context window, or 8,000 characters when the context window is unknown", y cuando hay muchas instaladas acorta primero las descripciones. El problema real no es el número, sino que dos descripciones se parezcan.

## Cómo lo vemos

Instalar veinte skills de golpe es la forma más rápida de no usar ninguna. El orden que seguimos es al revés: coges el trabajo que repites cada semana, buscas la skill que lo hace, la pruebas con tres casos reales y solo entonces la repartes al equipo. Si falla, suele ser la descripción, no el contenido.

Montar esto bien, con los procesos que de verdad conviene automatizar y los que no, es parte de lo que hacemos en [agentes de IA](/servicios/agentes-de-ia). [Media hora y lo vemos con tu caso](/#contacto).
