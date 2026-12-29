---
title: "Skills en ChatGPT: qué son, cómo instalarlas, usarlas y llamarlas"
description: "Dónde están las skills en ChatGPT, en qué planes, cómo instalar una, cómo usarla, cómo llamarla con @ y qué hacer si no te aparece la pestaña."
pubDate: 2026-09-15
updatedDate: 2026-12-29
author: "Philippe Saint-Hubert"
cluster: "agentes-de-ia"
tags: ["skills", "ChatGPT", "OpenAI"]
---

Una skill en ChatGPT es una carpeta con un archivo `SKILL.md` que describe cómo hacer una tarea concreta, siempre igual. Se instala desde **Plugins**, pestaña **Skills**, y después ChatGPT la usa sola cuando tu petición encaja o la llamas tú escribiendo `@` en el chat.

OpenAI las define en su ayuda como ["reusable, shareable workflows that help ChatGPT complete specific tasks more consistently"](https://help.openai.com/en/articles/20001066-skills-in-chatgpt). Para marketing o ventas eso significa algo práctico: el proceso que hoy explicas a mano en cada conversación lo escribes una vez y ChatGPT lo sigue cuando toca. Aquí van, por separado, instalar, usar y llamar, que son tres cosas distintas.

## ¿ChatGPT tiene skills?

Sí. Están dentro de **Plugins**, en una pestaña propia llamada **Skills**, y las cuentas elegibles incluyen una skill por defecto, `skill-creator`, que sirve para crear las tuyas. Lo que no está claro es en qué planes, porque las páginas oficiales de OpenAI no dicen lo mismo (lo tienes más abajo).

## ¿Qué es una skill en ChatGPT y en qué se diferencia de un GPT?

Una skill es un procedimiento que se carga dentro de cualquier conversación cuando hace falta. Un GPT personalizado es un asistente aparte que abres para una tarea. Con la skill no cambias de sitio: estás en un chat normal, pides un brief SEO y ChatGPT aplica tu proceso de brief.

Según la [ayuda de plugins](https://help.openai.com/en/articles/20001256), un plugin puede llevar skills, apps o ambas: la skill es el procedimiento y el plugin, el paquete. La misma página recoge que ["New GPT creation ended on October 26, 2026 for affected Enterprise workspaces, with the exception of FedRAMP workspaces"](https://help.openai.com/en/articles/20001256). Si eliges dónde meter un proceso que usas cada semana, hoy la apuesta razonable son las skills.

Una skill tampoco convierte a ChatGPT en un agente: le da criterio y formato, pero alguien tiene que abrir el chat y pedir el trabajo. Si buscas algo que corra solo, está en [la diferencia entre un agente y una automatización](/blog/agente-o-automatizacion).

## ¿Dónde están las skills en ChatGPT?

En la barra lateral: **Plugins**, después **Plugin Directory** y la pestaña **Skills**. Con ChatGPT en español, la [ayuda en español](https://help.openai.com/es-es/articles/20001066-skills-in-chatgpt), traducida automáticamente, lo nombra **Complementos**, **Directorio de complementos** y pestaña **Habilidades**. La página se divide en cuatro apartados:

| Apartado (inglés) | En la ayuda en español | Qué hay |
|---|---|---|
| **Installed** | **Instaladas** | Las que tienes instaladas |
| **Created by me** | **Creadas por mí** | Las que has creado tú |
| **Shared with me** | **Compartidas conmigo** | Las que alguien te ha compartido |
| **Shared by {workspace name}** | **Compartidas por {workspace name}** | Las publicadas para toda tu organización |

La [ayuda de plugins](https://help.openai.com/en/articles/20001256) dice que **Plugins** está en la barra lateral de ChatGPT en la web, el escritorio y el móvil. En la app de escritorio hay además un atajo: según la [guía de OpenAI para construir skills](https://learn.chatgpt.com/codex/build-skills), "In the ChatGPT desktop app, open **Skills** in the sidebar to view and explore skills created across your projects".

## ¿En qué planes hay skills en ChatGPT?

OpenAI se contradice, así que van las fuentes y qué hacer con ellas.

| Fuente oficial, consultada el 29 de diciembre de 2026 | Qué dice |
|---|---|
| [Ayuda: Skills in ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) | "Skills are available to eligible ChatGPT Business, Enterprise, Healthcare, and Edu users, subject to workspace settings and product availability" |
| [Ayuda: Plugins in ChatGPT](https://help.openai.com/en/articles/20001256) | "Personal Skills are generally available to ChatGPT Business, Enterprise, Healthcare, and Edu users" |
| [Página de precios de ChatGPT](https://chatgpt.com/pricing) | Incluye una fila "Skills" en la comparativa de Free, Go, Plus y Pro |

Lo prudente:

- **Business, Enterprise, Healthcare y Edu**: disponibles, sujetas a lo que active quien administra el espacio.
- **Free, Go, Plus y Pro**: la página de precios tiene la fila, pero la ayuda no lo confirma. Compruébalo en tu cuenta antes de montar nada encima.

La comprobación lleva diez segundos: barra lateral, **Plugins** y mira si hay pestaña **Skills**.

## ¿Cómo instalar una skill en ChatGPT?

Depende de dónde venga la skill. La [ayuda de OpenAI](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) documenta tres caminos:

1. **Una skill descargada (un `SKILL.md` o una carpeta).** Pestaña **Skills**, botón **Add** y **Upload from your computer** (en español, **Añadir** y **Subir desde tu ordenador**). Es la vía para las de nuestra [biblioteca de skills](/skills) o las del [catálogo de skills de marketing para ChatGPT](/blog/catalogo-skills-marketing-b2b).
2. **Una que te ha compartido alguien de tu espacio.** En **Shared with me** o **Shared by {workspace name}**, menú `•••` de la skill e **Install**. No hace falta subir nada.
3. **Una que te genera ChatGPT.** Con **Add** y **Create with chat**, ChatGPT te hace preguntas y te propone instalarla al final. La [OpenAI Academy](https://openai.com/es-ES/academy/skills/) describe ese paso: revisas el borrador y seleccionas **Instalar**.

Antes de dejarla disponible, ChatGPT escanea la skill que subes y puede marcarla como **Needs Review** (en español, **Requiere revisión**) o **Blocked** (**Bloqueada**), en cuyo caso no se puede usar. Que pase el escaneo no basta: una skill puede incluir código, así que abre el `SKILL.md` de cualquier fuente que no conozcas y léelo antes de subirlo.

Si el botón **Add** o **Install** no aparece, lo más probable es un permiso del espacio de trabajo: lo tienes en la sección de qué hacer si no te aparecen.

## ¿Cómo usar una skill en ChatGPT?

Una vez instalada, no tienes que hacer nada especial: pides el trabajo con tus palabras y ChatGPT decide si la carga. La ayuda lo dice así: "After a skill is created and installed, ChatGPT can automatically use one or more skills when they are helpful". La [guía de skills](https://learn.chatgpt.com/codex/build-skills) llama a esto activación implícita.

Para que funcione bien en la práctica:

- **Pide la tarea con las palabras de la descripción.** El modelo decide por la descripción de la skill, así que "audita esta exportación de Google Ads contra el CRM" tiene más opciones de activarla que "mira esto".
- **Adjunta lo que la skill necesita.** Las de diagnóstico trabajan sobre lo que subes a la conversación: un CSV de la plataforma, una transcripción, capturas.
- **Si no se activa sola, llámala con `@`.** Si así funciona, el problema no es la skill, es su descripción.

## ¿Cómo llamar a una skill en ChatGPT?

Escribe `@` en el chat y elige la skill de la lista, por ejemplo `@auditoria-paid-b2b`. La [guía de OpenAI](https://learn.chatgpt.com/codex/build-skills) lo dice en una línea: "In ChatGPT, type `@` to select a skill", y la [OpenAI Academy en español](https://openai.com/es-ES/academy/skills/) lo confirma: "puedes seleccionar una explícitamente mencionándola con @".

Para los plugins, la [ayuda de plugins](https://help.openai.com/en/articles/20001256) añade dos vías más: el botón **+** del compositor escribiendo el nombre, o el botón **Plugins** del compositor.

No confundas la sintaxis entre productos. `$` y `/skills` son de Codex, no de ChatGPT, y la skill que tienes instalada en uno no aparece sola en el otro: la ayuda de plugins avisa de que "Skills in ChatGPT and Codex may need to be managed separately". Cómo va allí lo tienes en [skills en Codex](/blog/skills-en-codex), y en Claude, en [skills en Claude](/blog/skills-en-claude).

## ¿Cómo crear una skill en ChatGPT?

Escribe `@skill-creator` en el chat y descríbele el proceso, o entra en **Skills**, **Add** y elige **Create with chat** o **Create with editor**. Lo que decide si sirve es la descripción, porque es lo que el modelo lee antes de cargarla.

Los pasos completos, una plantilla de `SKILL.md`, los límites oficiales de `name` y `description` y cómo probar que se activa están en [cómo crear una skill en ChatGPT paso a paso](/blog/crear-una-skill-en-chatgpt).

## ¿Qué hacer si no te aparecen las skills?

Por orden, de lo más probable a lo menos:

- **Tu espacio de trabajo las tiene desactivadas.** En **Permissions & roles**, quien administra controla cinco permisos: **Enable skills**, **Enable skill uploading**, **Share skills**, **Publish skills to workspace** y **Enable skills installing**. Pide el que te falta por su nombre: sin el segundo no puedes subir y sin el último no puedes instalar.
- **Estás mirando en el sitio equivocado.** Barra lateral, **Plugins** (o **Complementos**), pestaña **Skills** (o **Habilidades**).
- **La tienes en Codex pero no en ChatGPT.** Hay que instalarla también en ChatGPT.
- **Tu plan no las tiene.** La ayuda solo las garantiza en Business, Enterprise, Healthcare y Edu.

Si sigues sin skills, la alternativa es **un proyecto**:

1. **Crea un proyecto** para la tarea. Por ejemplo, "Auditoría de paid".
2. **Sube el `SKILL.md`** como archivo del proyecto.
3. **Escribe en las instrucciones del proyecto**: "En este proyecto, sigue al pie de la letra el proceso del archivo SKILL.md, incluido el formato de salida y lo que no hay que hacer."

Pierdes la activación automática y la llamada con `@`, pero el proceso se cumple. Como las instrucciones se aplican a todo lo que haces dentro, conviene un proyecto por skill.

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
Sí, en **Plugins**, pestaña **Skills**. La ayuda de OpenAI las garantiza en Business, Enterprise, Healthcare y Edu; la página de precios incluye una fila "Skills" en la comparativa de Free, Go, Plus y Pro.

**¿Dónde están las skills en ChatGPT?**
En la barra lateral, **Plugins**, **Plugin Directory**, pestaña **Skills**. En español: **Complementos**, **Directorio de complementos**, **Habilidades**.

**¿Cómo instalar una skill en ChatGPT?**
Si la tienes descargada, **Skills**, **Add** y **Upload from your computer**. Si te la han compartido, **Shared with me**, menú `•••` e **Install**.

**¿Cómo usar una skill en ChatGPT?**
Pide la tarea con tus palabras: ChatGPT la usa sola cuando tu petición encaja con su descripción.

**¿Cómo llamar una skill en ChatGPT?**
Escribe `@` en el chat y elige la skill. `$` y `/skills` son de Codex y no funcionan en ChatGPT.

## Toda la serie

**Las skills**, una por servicio:

- [SEO: brief-seo-b2b](/blog/skill-seo-para-ia)
- [Outbound: secuencia-outbound](/blog/skill-outbound-para-ia)
- [Influencers: seleccion-creadores](/blog/skill-influencers-para-ia)
- [Paid media: auditoria-paid-b2b](/blog/skill-paid-media-para-ia)
- [Agentes de IA: spec-agente-ia](/blog/skill-disenar-agentes-de-ia)
- [CRM y RevOps: diagnostico-crm](/blog/skill-crm-revops-para-ia)

**Cómo instalarlas**, una guía por herramienta:

[Claude](/blog/skills-en-claude) · [Codex](/blog/skills-en-codex) · **ChatGPT** · [Gemini](/blog/skills-en-gemini) · [Cursor](/blog/skills-en-cursor) · [GitHub Copilot](/blog/skills-en-github-copilot) · [Microsoft 365 Copilot](/blog/skills-en-copilot-microsoft-365) · [GLM](/blog/skills-en-glm) · [DeepSeek](/blog/skills-en-deepseek) · [Grok](/blog/skills-en-grok) · [Perplexity](/blog/skills-en-perplexity) · [Kimi](/blog/skills-en-kimi) · [Qwen](/blog/skills-en-qwen) · [Mistral](/blog/skills-en-mistral)

Si todavía no has elegido asistente, compáralos en [la comparativa de asistentes de IA con skills](/blog/comparativa-asistentes-ia-con-skills).
