---
title: "Skills en Grok: cómo usarlas en la app, Grok Bot y Grok Build"
description: "Grok tiene skills en tres sitios distintos: la app, Grok Bot y Grok Build. Qué hace cada uno, qué plan necesitas y cómo instalar las tuyas."
pubDate: 2026-12-10
author: "Philippe Saint-Hubert"
cluster: "agentes-de-ia"
tags: ["skills", "Grok", "Grok Build", "Grok Bot", "comparativa"]
---

Sí, Grok tiene skills, y en tres productos distintos de xAI: la app de chat, donde vienen de serie skills para crear documentos; Grok Bot, donde una skill es un proceso guardado que un bot ejecuta, también de forma programada; y Grok Build, el agente de código, que lee carpetas con un `SKILL.md` del formato abierto. Antes de crear ninguna, decide en cuál de los tres la vas a usar, porque cambian el plan que necesitas, el formato y dónde se guarda.

Abajo, la comparación de los tres con Claude y ChatGPT para el mismo trabajo, con precios sacados hoy, 10 de diciembre de 2026, de las páginas oficiales.

## Tabla comparativa

| Herramienta | Para qué sirve con skills | Precio de entrada (dic. 2026) | Punto fuerte | Punto débil |
|---|---|---|---|---|
| [App de Grok](https://x.ai/news/grok-skills) | Generar Word, presentaciones, hojas y PDF desde el chat | [Free, 0 $ al mes](https://grok.com/pricing) | Skills de serie en todas las cuentas, y las tuyas sustituyen a las de xAI | No hay documentación pública del formato ni de los límites de subida |
| [Grok Bot](https://docs.grok.com/grok-bot/skills-routines-and-automations) | Guardar un proceso y que un bot lo repita, con rutinas programadas | [Premium, 30 $ al mes](https://grok.com/pricing) | Sigue trabajando con el portátil cerrado | No entra en Plus ni en Free |
| [Grok Build](https://docs.grok.com/build/agents-window/skills) | Skills en carpetas para trabajo sobre código y archivos | [Free con peticiones limitadas; Plus, 8 $ al mes](https://grok.com/pricing) | Lee también las carpetas de Claude, Codex y Cursor | En Plus solo usa los modelos propios de Grok Build |
| [Claude](https://support.claude.com/en/articles/12512176-what-are-skills) | Aplicar un proceso en el chat y en Claude Code | [Free, 0 $; Pro, 17 $ al mes en anual](https://claude.com/pricing) | Skills incluidas desde el plan Free | Exige tener activada la ejecución de código |
| [ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) | Aplicar un proceso escrito en el chat de trabajo | [Business, 20 $ por usuario al mes en anual](https://openai.com/business/chatgpt-pricing/) | Se activan solas cuando encajan con la petición | Su ayuda y su página de precios no coinciden en qué planes las tienen |

Los precios de Grok son los de [grok.com/pricing](https://grok.com/pricing), que avisa de que "Prices shown do not include applicable taxes or fees (e.g. VAT)". Si pagas al año, la [tabla de precios de lista](https://docs.grok.com/x-subscription/pricing) deja Plus en 80 $ al año y Premium en 300 $ al año.

## ¿Qué skills trae Grok de serie?

Cinco, todas de xAI y todas en el [anuncio del 18 de mayo de 2026](https://x.ai/news/grok-skills): documentos de Word, presentaciones, hojas de cálculo, PDF y Skill Creator, que sirve para crear skills nuevas conversando. El anuncio dice que "Every Grok account ships with built-in skills from xAI, with no setup required" y que funcionan en grok.com, iOS y Android.

Lo útil para un equipo de marketing es la regla de prioridad: "If you want to customize one, just override it with your own version. Yours always takes priority." Si la plantilla de presentaciones de xAI no encaja con tu marca, escribes la tuya con el mismo propósito y Grok usa la tuya.

## ¿Cómo se crea una skill en la app de Grok?

Hay tres caminos, según el anuncio: "Describe it in conversation, upload a file, or write one from scratch." También puedes pedirle a Grok, al acabar una conversación, que guarde lo aprendido como skill.

Lo que no encontrarás es la letra pequeña. A día de hoy, xAI no publica en su ayuda qué formato de archivo acepta la subida, qué tamaño máximo tiene ni qué planes tienen skills propias más allá de las de serie. La página de [ayuda sobre skills](https://grok.com/help/customization/skills) que aparece en el centro de ayuda es la de Grok Build, no la de la app. Si tu skill depende de scripts o de archivos de referencia, pruébala en la app antes de repartirla, porque no hay un límite escrito contra el que comprobarla.

## ¿Qué es una skill en Grok Bot?

Un proceso que un bot repite. La [documentación de Grok Bot](https://docs.grok.com/grok-bot/skills-routines-and-automations) define la skill como "a reusable set of instructions for how to do a task", y la separa de la rutina, que es la que dice cuándo se ejecuta: a una hora o cuando pasa algo en una app conectada.

Se crea de dos maneras:

1. **Pidiéndolo en el chat** al terminar un trabajo: que guarde el proceso que acabáis de hacer como skill con un nombre.
2. **Enseñándolo**: en la vista del ordenador del bot eliges Teach a task, haces el trabajo, paras la grabación y revisas el borrador. La grabación dura como mucho diez minutos y la documentación avisa de que la función puede llegar de forma gradual.

Para usarla: "To use a skill, ask the Bot for it by name; use `@` for Bots, groups, routines, and apps." Las skills privadas y las de apps se gestionan desde Connect apps, en la barra lateral, y para compartir una con el equipo necesita descripción antes de pulsar Publish.

La diferencia con la app es que el trabajo corre en la nube. Según el [FAQ de Grok Bot](https://docs.grok.com/grok-bot/faq), "Closing the app, laptop, or phone does not stop a background turn or routine." Ese mismo FAQ aclara que la app de Grok y Grok Bot son dos apps distintas, y que el uso de Grok Bot sale de la misma bolsa semanal que Grok Build y las apps de Grok en la suscripción de X. En los planes antiguos de Grok Build, ese uso se mide aparte, en la cuenta de Grok Build.

Sobre el plan, la [página de Grok Bot en la suscripción de X](https://docs.grok.com/x-subscription/grok-bot) es tajante: "The Plus plan doesn't include Grok Bot. To use Grok Bot, choose Premium or higher."

## ¿Dónde van las skills en Grok Build?

En carpetas, y depende de qué superficie uses. Grok Build tiene una ventana de agentes de escritorio y una interfaz de terminal, y no leen las mismas rutas.

| Superficie | Carpetas propias | Compatibilidad |
|---|---|---|
| [Ventana de agentes](https://docs.grok.com/build/agents-window/skills) | `.agents/skills/` y `.cursor/skills/` en el proyecto; `~/.agents/skills/` y `~/.cursor/skills/` en el usuario | Carga también `.claude/skills/` y `.codex/skills/`, de proyecto y de usuario |
| [Terminal (`grok`)](https://github.com/xai-org/grok-build/blob/main/crates/codegen/xai-grok-pager/docs/user-guide/08-skills.md) | `./.grok/skills/`, la del repositorio y `~/.grok/skills/` | Escanea por defecto las carpetas de Claude y Cursor, y también `.agents/skills/` |

`~/.agents/skills/` es la carpeta propia que comparten las dos superficies; además, ambas leen por compatibilidad `~/.claude/skills/` y `~/.cursor/skills/`. Si quieres una sola copia de cada skill para las dos, ponla en cualquiera de esas tres.

El formato es el del [estándar abierto de agent skills](https://agentskills.io): una carpeta con un `SKILL.md`, `name` y `description` en el frontmatter y las instrucciones debajo. En la ventana de agentes, el `name` va en minúsculas, números y guiones y tiene que coincidir con el nombre de la carpeta. En la terminal, Grok mete en contexto como mucho los primeros 25.000 tokens del cuerpo; lo que pase de ahí va en archivos aparte.

### ¿Cómo instalo una skill en Grok Build?

1. **Instala la terminal**, si no la tienes. El [README del repositorio](https://github.com/xai-org/grok-build) publica `curl -fsSL https://x.ai/cli/install.sh | bash` para macOS y Linux. La primera vez abre el navegador para que inicies sesión.
2. **Crea la carpeta** `~/.grok/skills/<nombre>/` para uso personal, o `.grok/skills/<nombre>/` dentro del repositorio para compartirla con el equipo.
3. **Deja el `SKILL.md`** con una descripción que diga cuándo usarla. Grok la lee para decidir si la carga sola.
4. **Comprueba que aparece** con `grok inspect`, o escribiendo `/` en el chat. Grok recarga las skills cuando cambian los archivos.

Si prefieres que la escriba él, el comando `/create-skill` te pregunta nombre, alcance y proceso, y deja el archivo creado.

Dos avisos de la misma documentación. Las skills con el mismo nombre se deduplican y gana la ubicación de más prioridad, así que si editas una y no ves el cambio, busca la copia duplicada. Y "Startup discovery skips project skills and commands in untrusted folders": si una skill de proyecto no aparece, revisa que la carpeta sea de confianza.

Si ya tienes skills en Claude Code, no tienes que copiar nada: la terminal de Grok lee `~/.claude/skills/` por defecto. Cómo se montan allí está en [skills en Claude](/blog/skills-en-claude).

## ¿Qué plan de Grok necesito para usar skills?

Depende del producto, no de la skill. Precios de [grok.com/pricing](https://grok.com/pricing) consultados hoy:

| Plan | Precio al mes | Skills de la app | Grok Bot | Grok Build |
|---|---|---|---|---|
| Free | 0 $ | Las de serie, según el anuncio | No | Peticiones limitadas |
| Plus | 8 $ | Las de serie, según el anuncio | No | Sí, solo con modelos propios |
| Premium | 30 $ | Las de serie, según el anuncio | Sí | Sí, y modelos de terceros |
| Super | 100 $ | Las de serie, según el anuncio | Sí | Sí, y modelos de terceros |
| Ultra | 200 $ | Las de serie, según el anuncio | Sí | Sí, y modelos de terceros |

Lo de los modelos de terceros tiene letra pequeña: según la [página de modelos y precios de Grok Build](https://docs.grok.com/build/agents-window/models-and-pricing), desde Premium se cobran aparte, al precio de lista de su API y con crédito prepagado. La bolsa de uso se renueva cada semana, no cada mes.

## Para quién sí y para quién no

**App de Grok.** Para ti si el trabajo acaba en un documento, una presentación o una hoja y ya usas Grok. No para ti si necesitas saber de antemano qué formato y tamaño acepta la subida, porque no está publicado.

**Grok Bot.** Para ti si quieres que un proceso salga solo y a su hora, como preparar las cuentas de las reuniones de la semana. No para ti si estás en Plus, o si no quieres un bot actuando sobre tus apps conectadas sin revisar lo que hace.

**Grok Build.** Para ti si ya tienes skills en carpetas de Claude, Codex o Cursor y quieres probarlas con otro agente sin reescribirlas. No para ti si no trabajas con archivos ni terminal.

**Claude.** Para ti si quieres probar skills sin pagar, porque su ayuda dice que "Skills are available for users on Free, Pro, Max, Ultra, Team, and Enterprise plans". No para ti si no puedes activar la ejecución de código.

**ChatGPT.** Para ti si tu equipo ya trabaja ahí. Ten en cuenta que su ayuda dice que están "available to eligible ChatGPT Business, Enterprise, Healthcare, and Edu users, subject to workspace settings and product availability", mientras la tabla de [chatgpt.com/pricing](https://chatgpt.com/pricing) las marca también en los planes personales. Los pasos, en [skills en ChatGPT](/blog/skills-en-chatgpt).

## Cómo elegir en tu caso

- **Documentos con tu formato de marca:** la app de Grok, sobrescribiendo la skill de serie de presentaciones o de Word.
- **Un informe o una preparación que tiene que salir cada semana:** Grok Bot con una rutina. Skills como [informe-mensual-marketing](/skills/informe-mensual-marketing) o [preparacion-reunion-comercial-b2b](/skills/preparacion-reunion-comercial-b2b) son el tipo de proceso que encaja ahí. Si quieres el sistema completo, está en [el agente para investigar cuentas antes de una reunión](/blog/agente-ia-investigar-cuentas).
- **Las skills que ya tienes en Claude, Codex o Cursor:** Grok Build, sin moverlas de sitio. Las rutas de cada uno están en [skills en Codex](/blog/skills-en-codex) y [skills en Cursor](/blog/skills-en-cursor).
- **Equipo que trabaja en Google Workspace:** compara antes con Gemini, en [cómo instalar skills en Gemini](/blog/skills-en-gemini).
- **Elegir entre ocho asistentes a la vez:** la [comparativa de asistentes de IA con skills](/blog/comparativa-asistentes-ia-con-skills).

En Scale It usamos Claude, ChatGPT y Gemini; Grok no está en nuestro stack, así que esta comparativa sale de la documentación oficial y no de uso diario.

## Preguntas frecuentes

**¿Grok tiene skills?**
Sí. La app las trae de serie desde el 18 de mayo de 2026 para documentos, presentaciones, hojas y PDF, Grok Bot guarda procesos como skills, y Grok Build lee archivos `SKILL.md` de carpetas.

**¿Cómo crear una skill en Grok?**
En la app, describiéndola en la conversación, subiendo un archivo o escribiéndola desde cero. En Grok Build, con `/create-skill` o creando una carpeta con un `SKILL.md`. En Grok Bot, pidiéndole que guarde un proceso o con Teach a task.

**¿Las skills de Claude funcionan en Grok?**
En Grok Build, sí: la terminal lee `~/.claude/skills/` por defecto y la ventana de agentes carga `.claude/skills/`. En la app de Grok, xAI no documenta el formato que acepta la subida.

**¿Grok Bot está en el plan Plus?**
No. Grok Bot está incluido en Premium, Super y Ultra.

**¿Dónde se guardan las skills de Grok Build?**
En la terminal, en `.grok/skills/` del proyecto o en `~/.grok/skills/`. En la ventana de agentes, en `.agents/skills/` o `.cursor/skills/`. La carpeta propia que comparten las dos es `~/.agents/skills/`, y ambas leen también `~/.claude/skills/` y `~/.cursor/skills/`.

## Cómo lo vemos

Una skill le da a Grok el criterio y el formato de un trabajo. Lo que la convierte en algo que sale solo es la rutina de Grok Bot, y ahí empieza otra decisión: [qué procesos conviene dar a un agente y cuáles no](/blog/que-procesos-dar-a-un-agente). Si buscas procesos ya escritos para probar, tienes [el catálogo de skills de marketing por caso de uso](/blog/catalogo-skills-marketing-b2b). Diseñar y montar esos agentes es parte de lo que hacemos en [agentes de IA](/servicios/agentes-de-ia).

## Toda la serie

**Cómo instalarlas**, una guía por herramienta:

[Claude](/blog/skills-en-claude) · [Codex](/blog/skills-en-codex) · [ChatGPT](/blog/skills-en-chatgpt) · [Gemini](/blog/skills-en-gemini) · [Cursor](/blog/skills-en-cursor) · [GitHub Copilot](/blog/skills-en-github-copilot) · [GLM](/blog/skills-en-glm) · [DeepSeek](/blog/skills-en-deepseek) · [Perplexity](/blog/skills-en-perplexity) · **Grok**
