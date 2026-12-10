---
title: "Skills en ChatGPT: qué son, cómo usarlas y cómo crear una"
description: "Qué es una skill en ChatGPT, en qué planes está, cómo invocarla con @, cómo crear la tuya con skill-creator o el editor y qué hacer si no te aparecen."
pubDate: 2026-09-15
updatedDate: 2026-12-10
author: "Philippe Saint-Hubert"
cluster: "agentes-de-ia"
tags: ["skills", "ChatGPT", "OpenAI"]
---

Una skill en ChatGPT es una carpeta con un archivo `SKILL.md` que describe cómo hacer una tarea concreta, siempre igual, y que ChatGPT carga cuando la necesita o cuando la llamas con `@`. OpenAI las define en su ayuda como ["reusable, shareable workflows that help ChatGPT complete specific tasks more consistently"](https://help.openai.com/en/articles/20001066-skills-in-chatgpt), y pueden incluir instrucciones, ejemplos y código.

Para un equipo de marketing o ventas eso significa una cosa práctica: el proceso que hoy explicas a mano en cada conversación lo escribes una vez y ChatGPT lo sigue cuando toca. Según la [guía de OpenAI](https://learn.chatgpt.com/codex/build-skills), las skills se basan en el estándar abierto de agent skills, aunque en cada herramienta cambia dónde se guardan y cómo se invocan.

## ¿ChatGPT tiene skills?

Sí. Están dentro de **Plugins**, en una pestaña propia llamada **Skills**, y vienen con una ya instalada, `skill-creator`, que sirve para crear las tuyas. Lo que no está claro es en qué planes, porque las páginas oficiales de OpenAI no dicen lo mismo (lo tienes desglosado más abajo).

## ¿Qué es una skill en ChatGPT y en qué se diferencia de un GPT?

Una skill es un procedimiento que se carga dentro de cualquier conversación cuando hace falta. Un GPT personalizado es un asistente aparte que abres para una tarea. La skill no te obliga a cambiar de sitio: estás en un chat normal, pides un brief SEO y ChatGPT aplica tu proceso de brief.

La dirección en la que va OpenAI es clara. Su ayuda de plugins recoge que ["New GPT creation ended on October 26, 2026 for affected Enterprise workspaces, with the exception of FedRAMP workspaces"](https://help.openai.com/en/articles/20001256). Si estás eligiendo dónde meter un proceso que usas cada semana, hoy la apuesta razonable son las skills.

Una skill tampoco convierte a ChatGPT en un agente. Le da el criterio y el formato, pero sigue haciendo falta que alguien abra el chat y le pida el trabajo. Si lo que buscas es algo que corra solo, lo contamos en [la diferencia entre un agente y una automatización](/blog/agente-o-automatizacion).

## ¿Cómo se llaman las skills en ChatGPT?

Se llaman **Skills**, y así aparece la pestaña en la documentación de OpenAI. Lo que confunde es que viven dentro de **Plugins**: según la ayuda, un plugin ["can include skills, apps, or both"](https://help.openai.com/en/articles/20001066-skills-in-chatgpt). Una skill suelta es solo el procedimiento; un plugin es el paquete que puede llevar varias skills y conexiones con otras aplicaciones.

Si lo que buscabas es cómo llamar a una skill dentro de un chat, es con `@`: lo tienes en la sección de cómo usarlas.

## ¿Dónde están las skills en ChatGPT?

En la web, en la barra lateral: **Plugins**, después **Plugin Directory** y la pestaña **Skills**. La página de Skills se divide en cuatro apartados:

| Apartado | Qué hay |
|---|---|
| **Installed** | Las skills que tienes instaladas, incluida `skill-creator` |
| **Created by me** | Las que has creado tú |
| **Shared with me** | Las que alguien te ha compartido |
| **Shared by {espacio de trabajo}** | Las publicadas para toda tu organización |

El directorio de plugins está en [chatgpt.com/plugins](https://chatgpt.com/plugins), y según la [ayuda de plugins](https://help.openai.com/en/articles/20001256) se llega a él desde la barra lateral en la web, el escritorio y el móvil. En la app de escritorio hay además un acceso directo: la [guía de OpenAI para construir skills](https://learn.chatgpt.com/codex/build-skills) indica que basta con abrir **Skills** en la barra lateral para ver las skills creadas en tus proyectos.

Si no ves la pestaña, más abajo tienes qué hacer si no te aparecen.

## ¿En qué planes hay skills en ChatGPT?

Aquí OpenAI se contradice a sí misma, así que te doy las fuentes y qué hacer con ellas.

| Fuente oficial, consultada el 10 de diciembre de 2026 | Qué dice |
|---|---|
| [Ayuda: Skills in ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) | "Skills are available to eligible ChatGPT Business, Enterprise, Healthcare, and Edu users", sujeto a la configuración del espacio de trabajo |
| [Ayuda: Plugins in ChatGPT](https://help.openai.com/en/articles/20001256) | "Personal Skills are generally available to ChatGPT Business, Enterprise, Healthcare, and Edu users" |
| [Página de precios de ChatGPT](https://chatgpt.com/pricing) | Una fila "Skills" marcada como incluida en Free, Go, Plus y Pro, sin etiqueta beta |

Lo prudente:

- **Business, Enterprise, Healthcare y Edu**: disponibles. En Enterprise y Edu dependen de los permisos que active quien administra el espacio.
- **Free, Go, Plus y Pro**: la página de precios las incluye, pero la ayuda no lo confirma. Compruébalo en tu cuenta antes de montar nada encima.

La comprobación es de diez segundos: barra lateral, **Plugins**, y mira si hay pestaña **Skills**.

## ¿Cómo usar una skill en ChatGPT?

De dos formas, que la [guía de OpenAI](https://learn.chatgpt.com/codex/build-skills) llama activación explícita e implícita:

- **Sola.** ChatGPT elige la skill cuando lo que pides encaja con su descripción. La [ayuda de skills](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) lo resume así: "ChatGPT can automatically use one or more skills when they are helpful".
- **Llamándola tú.** La guía lo dice en una línea: "In ChatGPT, type `@` to select a skill". Escribes `@` en el chat y eliges, por ejemplo, `@auditoria-paid-b2b`. La [ayuda de plugins](https://help.openai.com/en/articles/20001256) añade otras dos vías para los plugins: el botón **+** del compositor escribiendo el nombre, o el botón **Plugins** del compositor.

Lo que ves depende de dónde uses ChatGPT, de tu plan y de la configuración del espacio de trabajo. Y no confundas la sintaxis: `$` y `/skills` son de Codex, no de ChatGPT.

Un detalle que ahorra frustración: si una skill no se activa sola, llámala con `@`. Si así funciona, el problema no es la skill, es su descripción.

## ¿Cómo poner skills en ChatGPT?

Desde la pestaña **Skills**, botón **Add**. La ayuda documenta tres vías para meter una skill nueva y una para instalar las compartidas:

1. **Create with chat.** Describes lo que quieres y ChatGPT te hace preguntas de seguimiento. Por debajo usa `skill-creator`, que según la ayuda viene instalada de serie en las cuentas elegibles.
2. **Create with editor.** El [editor de skills](https://chatgpt.com/skills/editor), para escribirla a mano.
3. **Upload from your computer.** Subes una skill ya hecha. Es la vía para las de nuestra [biblioteca de skills](/skills) o para cualquiera de [los catálogos de skills de marketing para ChatGPT](/blog/catalogo-skills-marketing-b2b).
4. **Instalar una compartida.** En **Shared with me** o **Shared by {espacio}**, menú `•••`, **Install**.

OpenAI escanea cada skill que subes antes de dejarla disponible, y puede marcarla como **Needs Review** o **Blocked**. Su propio aviso: "The scan should not replace your own review, policies, or judgment". Dicho de otro modo: no instales skills de fuentes que no conoces sin abrir el `SKILL.md` y leerlo.

## ¿Cómo hacer una skill en ChatGPT?

La vía corta es escribir en el chat `@skill-creator` y describirle el proceso. Si ya tienes el `SKILL.md` escrito, pídele que lo use tal cual, sin reescribirlo, y revisa el resultado: comprueba que no se hayan suavizado las prohibiciones, porque son justo lo que evita los errores caros, como inventarse cifras.

Lo que decide si funciona es la descripción, porque es lo único que el modelo tiene delante antes de cargar la skill entera. La guía de OpenAI pide poner al principio el caso de uso y las palabras que la dispararían: "Front-load the key use case and trigger words so a host can still match the skill if descriptions are shortened". Una descripción como "ayuda con SEO" no sirve; tiene que decir qué hace y cuándo, con las palabras que usarías tú al pedirlo.

Los pasos completos, los límites oficiales de `name` y `description` y el método para comprobar que se activa están en [cómo crear una skill en ChatGPT paso a paso](/blog/crear-una-skill-en-chatgpt).

## ¿Qué hacer si no te aparecen las skills?

Por orden, de lo más probable a lo menos:

- **Tu espacio de trabajo las tiene desactivadas.** En Enterprise y Edu, quien administra controla cinco permisos en **Permissions & roles**: Enable skills, Enable skill uploading, Share skills, Publish skills to workspace y Enable skills installing. Pide el que te falta por su nombre.
- **Estás mirando en el sitio equivocado.** Barra lateral, **Plugins**, pestaña **Skills**.
- **Las tienes en Codex pero no en ChatGPT.** La ayuda de plugins avisa: "Skills in ChatGPT and Codex may need to be managed separately". Puede que tengas que instalarla también en ChatGPT; cómo va en Codex lo tienes en [skills en Codex](/blog/skills-en-codex).
- **Tu plan no las tiene.** La ayuda solo las garantiza en Business, Enterprise, Healthcare y Edu.

Si sigues sin skills, la alternativa es **un proyecto**:

1. **Crea un proyecto** para la tarea. Por ejemplo, "Auditoría de paid".
2. **Sube el `SKILL.md`** como archivo del proyecto.
3. **Escribe en las instrucciones del proyecto**: "En este proyecto, sigue al pie de la letra el proceso del archivo SKILL.md, incluido el formato de salida y lo que no hay que hacer."

Pierdes la activación automática y la llamada con `@`, pero el proceso se cumple igual. Como las instrucciones se aplican a todo lo que hagas dentro, conviene un proyecto por skill.

## ¿Qué skills van mejor en ChatGPT?

Las que trabajan sobre archivos o capturas que subes a la conversación:

- **auditoria-paid-b2b** y **diagnostico-crm**, sobre exportaciones en CSV de la plataforma de anuncios y del CRM.
- **seleccion-creadores**, porque puedes pegarle capturas de perfiles y comentarios.
- [Analizar resultados de campañas de email](/skills/analisis-resultados-campanas), sobre la exportación de tu herramienta de envíos.
- [Resumir una llamada de ventas para tu CRM](/skills/notas-llamada-a-resumen-crm), pegando la transcripción.

Para **brief-seo-b2b**, asegúrate de que la búsqueda web está activa en la conversación.

| Servicio | Skill | Llamarla a mano | Descargar |
|---|---|---|---|
| SEO | [brief-seo-b2b](/blog/skill-seo-para-ia) | `@brief-seo-b2b` | [SKILL.md](/skills/brief-seo-b2b/SKILL.md) · [.zip](/skills/brief-seo-b2b.zip) |
| Outbound | [secuencia-outbound](/blog/skill-outbound-para-ia) | `@secuencia-outbound` | [SKILL.md](/skills/secuencia-outbound/SKILL.md) · [.zip](/skills/secuencia-outbound.zip) |
| Influencers | [seleccion-creadores](/blog/skill-influencers-para-ia) | `@seleccion-creadores` | [SKILL.md](/skills/seleccion-creadores/SKILL.md) · [.zip](/skills/seleccion-creadores.zip) |
| Paid media | [auditoria-paid-b2b](/blog/skill-paid-media-para-ia) | `@auditoria-paid-b2b` | [SKILL.md](/skills/auditoria-paid-b2b/SKILL.md) · [.zip](/skills/auditoria-paid-b2b.zip) |
| Agentes de IA | [spec-agente-ia](/blog/skill-disenar-agentes-de-ia) | `@spec-agente-ia` | [SKILL.md](/skills/spec-agente-ia/SKILL.md) · [.zip](/skills/spec-agente-ia.zip) |
| CRM y RevOps | [diagnostico-crm](/blog/skill-crm-revops-para-ia) | `@diagnostico-crm` | [SKILL.md](/skills/diagnostico-crm/SKILL.md) · [.zip](/skills/diagnostico-crm.zip) |

Si lo que tienes delante no es un proceso que repites, sino un trabajo entero que quieres quitarte, una skill se queda corta. Ahí la pregunta es [qué procesos conviene dar a un agente de IA y cuáles no](/blog/que-procesos-dar-a-un-agente), y es parte de lo que hacemos en [agentes de IA](/servicios/agentes-de-ia).

## Preguntas frecuentes

**¿ChatGPT tiene skills?**
Sí, en **Plugins**, pestaña **Skills**. La ayuda de OpenAI las garantiza en Business, Enterprise, Healthcare y Edu; la página de precios las marca también en Free, Go, Plus y Pro.

**¿Dónde están las skills en ChatGPT?**
En la barra lateral, **Plugins**, **Plugin Directory**, pestaña **Skills**. En la app de escritorio también hay una entrada **Skills** en la barra lateral.

**¿Cómo llamar una skill en ChatGPT?**
Escribe `@` en el chat y elige la skill. Si no la llamas, ChatGPT la usa sola cuando tu petición encaja con su descripción.

**¿Una skill de ChatGPT sirve en Codex o en Claude?**
La [guía de OpenAI](https://learn.chatgpt.com/codex/build-skills) dice que las skills se basan en el estándar abierto de agent skills. Cambia dónde se guarda y cómo se llama: `@` en ChatGPT, `$` o `/skills` en Codex. Para Claude, mira [skills en Claude](/blog/skills-en-claude).

**¿Mis datos se usan para entrenar modelos?**
La ayuda dice que "By default, data shared with a skill is not used to improve our models for ChatGPT business plans". Aun así, no subas datos personales de clientes si no los necesitas: para los diagnósticos bastan cifras agregadas.

## Toda la serie

**Las skills**, una por servicio:

- [SEO: brief-seo-b2b](/blog/skill-seo-para-ia)
- [Outbound: secuencia-outbound](/blog/skill-outbound-para-ia)
- [Influencers: seleccion-creadores](/blog/skill-influencers-para-ia)
- [Paid media: auditoria-paid-b2b](/blog/skill-paid-media-para-ia)
- [Agentes de IA: spec-agente-ia](/blog/skill-disenar-agentes-de-ia)
- [CRM y RevOps: diagnostico-crm](/blog/skill-crm-revops-para-ia)

**Cómo instalarlas**, una guía por herramienta:

[Claude](/blog/skills-en-claude) · [Codex](/blog/skills-en-codex) · **ChatGPT** · [Gemini](/blog/skills-en-gemini) · [Cursor](/blog/skills-en-cursor) · [GitHub Copilot](/blog/skills-en-github-copilot) · [GLM](/blog/skills-en-glm) · [DeepSeek](/blog/skills-en-deepseek) · [Grok](/blog/skills-en-grok) · [Perplexity](/blog/skills-en-perplexity)
