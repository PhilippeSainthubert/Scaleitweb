---
title: "Skills en Microsoft 365 Copilot: Chat, Cowork, Agent Builder y Studio"
description: "Dónde funcionan las skills en Microsoft 365 Copilot, qué licencia pide cada sitio, cómo subir un SKILL.md y cuándo compensa más Claude o ChatGPT."
pubDate: 2026-12-14
author: "Philippe Saint-Hubert"
cluster: "agentes-de-ia"
tags: ["skills", "Microsoft 365 Copilot", "Copilot Cowork", "Copilot Studio", "comparativa"]
---

Sí, Microsoft 365 Copilot tiene skills, y en cuatro sitios distintos: Copilot Chat, Copilot Cowork, los agentes de Agent Builder y Copilot Studio. En los cuatro una skill es una carpeta con un `SKILL.md`, pero cambian la licencia que necesitas, dónde se guarda y cuántas puedes tener, así que lo primero es decidir en cuál la vas a usar.

Abajo tienes la comparación de los cuatro con Claude y ChatGPT para el mismo trabajo, con precios sacados hoy, 14 de diciembre de 2026, de las páginas oficiales.

## Tabla comparativa

| Herramienta | Para qué sirve con skills | Precio de entrada (dic. 2026) | Punto fuerte | Punto débil |
|---|---|---|---|---|
| [Copilot Chat](https://learn.microsoft.com/en-us/plugins/build-copilot-chat-skills) | Skills personales que usas en el chat | Licencia de Microsoft 365 Copilot: [Copilot Business, 18 $ por usuario al mes pagando al año](https://www.microsoft.com/en-us/microsoft-365-copilot/pricing) | Acepta un `SKILL.md` suelto o un ZIP, y puede activarse sola | No está en Copilot Chat (Basic), el gratuito |
| [Copilot Cowork](https://learn.microsoft.com/en-us/microsoft-365/copilot/cowork/cowork-customize) | Skills para que Copilot haga tareas: correos, reuniones, documentos | Licencia de Copilot más consumo por uso, sin tarifa publicada en la [página de precios](https://www.microsoft.com/en-us/microsoft-365-copilot/pricing) | Las skills viven en tu OneDrive y se cargan solas en cada sesión | Lo tiene que activar el administrador con facturación por uso |
| [Agent Builder](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/agent-builder-add-skills) | Skills dentro de un agente declarativo | Su ayuda dice que no hace falta la licencia de Copilot; Copilot Chat va [incluido sin coste adicional](https://www.microsoft.com/en-us/microsoft-365-copilot/pricing) en planes elegibles | Scripts en un entorno aislado con librerías de Office ya instaladas | Máximo 8 skills por agente y no se reutilizan entre agentes |
| [Copilot Studio](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/skills-overview) | Skills reutilizables en varios agentes de empresa | [Pack de 25.000 Copilot Credits, 200 $ al mes](https://www.microsoft.com/en-us/microsoft-365-copilot/pricing/copilot-studio) | Una skill se crea una vez y se añade a varios agentes | [Este tipo de agente "uses usage-based billing"](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/skills-add-existing) y puede consumir Copilot Credits |
| [Claude](https://support.claude.com/en/articles/12512176-what-are-skills) | Aplicar un proceso en el chat y en Claude Code | [Free, 0 $; Pro, 17 $ al mes pagando al año](https://claude.com/pricing) | Skills desde el plan gratuito | Exige tener activada la ejecución de código |
| [ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) | Aplicar un proceso escrito en el chat de trabajo | [Business, 20 $ por usuario al mes pagando al año](https://openai.com/business/chatgpt-pricing/) | Si tu equipo ya trabaja ahí, no cambia de herramienta | Su ayuda nombra Business, Enterprise, Healthcare y Edu, sin planes personales en la lista |

El precio de Copilot Business aparece en la página de Microsoft como "Originally starting from $21.00 now starting from $18.00", es decir, es una promoción sobre los 21 $ de lista; pagando mes a mes son 25,20 $. Además, cada plan anual lleva "Usage-based billing for select advanced AI features".

## ¿Qué licencia necesito para usar skills en Copilot?

Depende del sitio. Para Copilot Chat, la guía de Microsoft lo dice sin rodeos: "Skills in Copilot Chat are currently available only to users with Microsoft Copilot (Premium). They aren't available to Copilot Chat (Basic) users." En la [página de licencias de Copilot](https://learn.microsoft.com/en-us/microsoft-365/copilot/microsoft-365-copilot-overview), Basic es la experiencia "included with eligible Microsoft 365 licenses" y Premium "is the full add-on licensed experience", o sea, la licencia de pago que se suma a Microsoft 365.

Agent Builder es la excepción: su página de requisitos pide "An eligible Microsoft 365 subscription that provides access to Microsoft 365 Copilot Chat" y añade que "A Microsoft 365 Copilot add-on license isn't required", aunque avisa de que "Some agent capabilities require a Microsoft 365 Copilot license or pay-as-you-go".

Un detalle de nombres que confunde en las búsquedas: según la [página de licencias de Copilot](https://learn.microsoft.com/en-us/microsoft-365/copilot/microsoft-365-copilot-overview), "The Microsoft 365 Copilot app is now called Microsoft Copilot" y la app de Copilot Chat se llama ahora Microsoft Copilot Chat.

## ¿Cómo subo una skill a Copilot Chat?

Según la [guía de skills para Copilot Chat](https://learn.microsoft.com/en-us/plugins/build-copilot-chat-skills), actualizada el 19 de noviembre de 2026, las skills de Chat ya "are generally available". Los pasos:

1. **Prepara el archivo.** Un `SKILL.md` suelto o un ZIP con el `SKILL.md` en la raíz, sin carpeta extra por encima. El frontmatter lleva `name` y `description`: el nombre, de 1 a 64 caracteres en minúsculas, números y guiones; la descripción, de 1 a 1.024 caracteres y con las peticiones que deben activarla.
2. **Súbelo.** En Copilot Chat, **Agents** > **More agents**, despliega el menú junto a **Add** y elige **Upload skill**. Añade el archivo y pulsa **Upload**.
3. **Decide cómo se activa.** La [ayuda de Microsoft](https://support.microsoft.com/en-us/microsoft-365-copilot/create-edit-skills-copilot) explica que puedes elegirla a mano o dejar activada la opción **Let Copilot use this skill automatically**. Se gestiona desde **Agents & Skills**.

Si no tienes la skill escrita, la misma ayuda explica que puedes describir el proceso en el chat y revisarlo después en el editor de skills. Microsoft recomienda dejar el `SKILL.md` por debajo de 20.000 caracteres.

Sobre los scripts, la guía es clara en lo que no hacen: no tienen acceso a red en ejecución salvo al navegar, "Can't install packages at runtime" y no pueden hacer llamadas autenticadas. Si tu skill necesita datos de tu CRM, tienen que entrar por un conector, no por un script.

Una restricción que conviene comprobar antes de repartir skills por la empresa: en los tenants con Microsoft Purview Information Barriers, las skills no funcionan en Copilot Chat.

## ¿Qué cambia en Copilot Cowork?

Cowork no te ayuda a redactar: hace la tarea. Su [página de presentación](https://learn.microsoft.com/en-us/microsoft-365/copilot/cowork) lo describe así: "Cowork sends emails, schedules meetings, creates documents, posts in Teams, and manages your calendar. You approve each action before it happens."

Las skills propias se guardan en OneDrive. El [FAQ de Cowork](https://learn.microsoft.com/en-us/microsoft-365/copilot/cowork/cowork-faq) da la ruta: un `SKILL.md` en una subcarpeta de `/Documents/Cowork/skills/`, por ejemplo `/Documents/Cowork/skills/weekly-report/SKILL.md`. Ese mismo FAQ dice "You can create up to 50 custom skills" y lista las skills de serie: Word, Excel, PowerPoint, PDF, Email, Scheduling, Calendar Management, Meetings, Daily Briefing, Enterprise Search, Communications, Deep Research, Adaptive Cards y App (Frontier).

Según la [página de personalización](https://learn.microsoft.com/en-us/microsoft-365/copilot/cowork/cowork-customize), en la lista de skills tienes **Add** > **New skill** para crearla conversando y **Add** > **Upload** para subirla. Los límites de subida: "A `.md` skill file can be up to 1 MB. An archive can be up to 10 MB compressed, up to 50 MB uncompressed, and can contain up to 100 files." Para probar un cambio, abre una conversación nueva. Y un aviso que hay que leer dos veces: "Microsoft doesn't validate custom skills created by users."

La condición para usarlo la pone el administrador. La [página de gestión de Cowork](https://learn.microsoft.com/en-us/microsoft-365/copilot/cowork/cowork-admin-governance) dice que "admins must enable usage-based billing" y que el acceso se da "only through a spending policy that selects Cowork". Lo que consume: "model responses, tool and skill calls, image generation, and browser tasks". Y si estás fuera de las regiones habituales, su FAQ avisa de que el acceso a los modelos de Anthropic a través de Microsoft se limita a las regiones que Anthropic admite, y que "Cowork isn't an exception".

Si una skill tiene que valer en Chat y en Cowork, la guía de Chat avisa: "A skill intended for both Chat and Cowork must meet the requirements of both hosts."

## ¿Y en Agent Builder y Copilot Studio?

Aquí la skill deja de ser tuya y pasa a ser de un agente.

**Agent Builder.** En un [agente declarativo](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/declarative-agent-skills), abres la pestaña **Configure**, despliegas **Skills**, pulsas **Add**, subes el ZIP completo y lo pruebas en **Try it**. Aquí no vale el `SKILL.md` suelto: la ayuda dice "Don't upload `SKILL.md` by itself." Los límites: 8 skills por agente, 350 archivos entre todas, ZIP de hasta 50 MB y profundidad de carpetas de 3. Los scripts corren en un entorno aislado con `python-docx`, `python-pptx`, `openpyxl`, `pandas` y otras librerías ya instaladas, lo que viene bien para generar Word, PowerPoint o Excel con tu formato.

**Copilot Studio.** En la [experiencia nueva de agentes](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/skills-add-existing) vas a la pestaña **Build**, eliges **Skills** y en **Add skill** tienes **Upload a skill**, **Create from blank** o **Generate with AI**. La diferencia con Agent Builder está en la reutilización: "Create a skill once and add it to multiple agents." También se pueden compartir con gente de tu organización, una función que la documentación marca en vista previa. Ojo con el coste: las páginas de skills avisan de que este tipo de agente "uses usage-based billing" y que construirlo, probarlo y usarlo "might consume Copilot Credits". La [página de precios de Copilot Studio](https://www.microsoft.com/en-us/microsoft-365-copilot/pricing/copilot-studio) incluye sin coste para quien tiene licencia de Microsoft 365 Copilot los agentes internos hechos con "the Copilot Chat and Standard harness", que no es este. Esas páginas tampoco dicen si los scripts de una skill se ejecutan en Studio.

## Para quién sí y para quién no

**Copilot Chat.** Para ti si ya pagas la licencia de Microsoft 365 Copilot y quieres que tu proceso de, por ejemplo, un [informe mensual de marketing](/skills/informe-mensual-marketing) salga siempre con la misma estructura. No para ti si en tu empresa solo tenéis el Copilot Chat gratuito.

**Copilot Cowork.** Para ti si el trabajo acaba en acciones dentro de Outlook, Teams o el calendario, como preparar y enviar el [acta de una reunión con varios clientes](/skills/agenda-y-acta-de-reunion-multicliente). No para ti si tu administrador no va a activar la facturación por uso, o si no quieres pagar por consumo sin tarifa cerrada.

**Agent Builder.** Para ti si quieres un agente para un equipo concreto sin pedir licencias de Copilot a todos. No para ti si necesitas más de ocho skills o usar la misma en varios agentes.

**Copilot Studio.** Para ti si hay alguien en la empresa que ya mantiene agentes y quiere un catálogo de skills compartido. No para ti si solo buscas que tu proceso funcione en tu chat: es más montaje del que necesitas.

**Claude.** Para ti si quieres probar skills sin pagar, porque su ayuda dice que "Skills are available for users on Free, Pro, Max, Ultra, Team, and Enterprise plans". No para ti si tu empresa exige que todo pase por el tenant de Microsoft 365. Los pasos, en [skills en Claude](/blog/skills-en-claude).

**ChatGPT.** Para ti si tu equipo ya trabaja ahí en plan Business. Cómo se usan y cómo se crean está en [skills en ChatGPT](/blog/skills-en-chatgpt) y en [cómo crear una skill en ChatGPT](/blog/crear-una-skill-en-chatgpt).

## Cómo elegir en tu caso

- **Un proceso tuyo con el formato de siempre, en el chat:** Copilot Chat, subiendo el `SKILL.md`.
- **Una tarea que termina en correos, reuniones o documentos:** Cowork, con la skill en `/Documents/Cowork/skills/`.
- **Un asistente para un equipo, como uno que prepare el [resumen ejecutivo para dirección](/skills/resumen-ejecutivo-para-direccion):** Agent Builder.
- **Varios agentes que comparten las mismas reglas:** Copilot Studio.
- **Skills que ya tienes en Claude:** la [ayuda de Microsoft](https://support.microsoft.com/en-us/microsoft-365-copilot/create-edit-skills-copilot) indica que Copilot Chat admite el estándar abierto de [agentskills.io](https://agentskills.io), y la [de Claude](https://support.claude.com/en/articles/12512176-what-are-skills) remite al mismo estándar. Súbelas, pero revisa los límites de cada sitio, porque no son los mismos.
- **Si programas:** GitHub Copilot es otro producto con otras carpetas; lo tienes en [skills en GitHub Copilot](/blog/skills-en-github-copilot).
- **Comparar con más asistentes:** la [comparativa de asistentes de IA con skills](/blog/comparativa-asistentes-ia-con-skills).

En Scale It usamos Claude, ChatGPT y Gemini; Microsoft 365 Copilot no está en nuestro stack, así que esta comparativa sale de la documentación oficial y no de uso diario.

## Preguntas frecuentes

**¿Microsoft 365 Copilot tiene skills?**
Sí. En Copilot Chat, en Copilot Cowork, en los agentes de Agent Builder y en Copilot Studio. En todos la skill es un `SKILL.md` con nombre, descripción e instrucciones.

**¿Las skills funcionan en Copilot Chat gratis?**
No. Microsoft dice que no están disponibles para Copilot Chat (Basic): necesitas la licencia de Microsoft 365 Copilot.

**¿Dónde se guardan las skills de Copilot Cowork?**
En tu OneDrive, en una subcarpeta de `/Documents/Cowork/skills/`, con un `SKILL.md` dentro. Cowork las detecta al empezar cada sesión.

**¿Cuántas skills puedo tener en Copilot?**
En Cowork, hasta 50 propias según su FAQ. En un agente de Agent Builder, hasta 8. Para Copilot Chat, la guía no da un número.

**¿Puedo usar en Copilot una skill hecha para Claude?**
La ayuda de Microsoft dice que Copilot Chat admite el estándar de agentskills.io, el mismo al que remite Claude. Revisa antes los límites de tamaño y de scripts de Copilot.

## Cómo lo vemos

Una skill le da a Copilot el criterio y el formato de un trabajo; Cowork es lo que convierte ese criterio en acciones sobre tu correo y tu calendario. Antes de dar ese paso, decide [qué procesos conviene dar a un agente y cuáles no](/blog/que-procesos-dar-a-un-agente). Si buscas procesos ya escritos para probar, tienes [el catálogo de skills de marketing por caso de uso](/blog/catalogo-skills-marketing-b2b). Diseñar y montar esos agentes es parte de lo que hacemos en [agentes de IA](/servicios/agentes-de-ia).

## Toda la serie

**Cómo instalarlas**, una guía por herramienta:

[Claude](/blog/skills-en-claude) · [Codex](/blog/skills-en-codex) · [ChatGPT](/blog/skills-en-chatgpt) · [Gemini](/blog/skills-en-gemini) · [Cursor](/blog/skills-en-cursor) · [GitHub Copilot](/blog/skills-en-github-copilot) · [GLM](/blog/skills-en-glm) · [DeepSeek](/blog/skills-en-deepseek) · [Perplexity](/blog/skills-en-perplexity) · [Grok](/blog/skills-en-grok) · **Microsoft 365 Copilot**
