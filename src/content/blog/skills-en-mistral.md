---
title: "Skills en Le Chat de Mistral (ahora Vibe): dónde crearlas y usarlas"
description: "Le Chat de Mistral ahora se llama Vibe y sus agentes pasan a ser skills. Dónde se crean, cómo se usan en Work, en la CLI y por API, y qué cuestan."
pubDate: 2026-12-25
author: "Philippe Saint-Hubert"
cluster: "agentes-de-ia"
tags: ["skills", "Mistral", "Le Chat", "Mistral Vibe", "agentes de IA"]
---

Sí, Mistral admite skills, pero ya no en Le Chat tal como lo conocías: desde mayo de 2026 Le Chat se llama Vibe, y las skills se crean en su modo Work, en **Context > Skills**, con el mismo formato `SKILL.md` que usan Claude o Codex. Si buscabas los agentes de Le Chat, Mistral los da por legado y su propia documentación dice que en su lugar uses skills.

Abajo tienes las cuatro formas de usar skills con Mistral comparadas, con los datos sacados hoy, 25 de diciembre de 2026, de la documentación y la página de precios oficiales.

## ¿Qué pasó con Le Chat y sus agentes?

Le Chat no ha desaparecido, ha cambiado de nombre. El [anuncio de Mistral del 28 de mayo de 2026](https://mistral.ai/news/vibe-agent/) presenta Vibe como un solo agente y una sola licencia para trabajo y código, con un modo Work y un modo Code. En su nota al pie menciona además un modo Chat que conserva lo de Le Chat y que se retirará: "We will soon sunset Chat mode". Según esa nota, el historial de Le Chat se conservará en el modo Work.

Los agentes que creabas en Le Chat siguen esa misma suerte. La [página de agentes del Chat antiguo](https://docs.mistral.ai/vibe/chat-legacy/agents.md) los llama "a legacy Chat feature", dice que la pestaña Chat se retira de forma progresiva y que las organizaciones Enterprise pueden conservar el acceso durante una ventana de migración de seis meses, sin fecha de inicio. Si ya no los ves, la indicación es usar skills. Esa página no describe ninguna forma de convertir un agente en skill: toca rehacerlo.

## ¿Dónde se pueden usar skills con Mistral?

| Herramienta | Para qué sirve | Precio de entrada (diciembre de 2026) | Punto fuerte | Punto débil |
|---|---|---|---|---|
| [Vibe Work](https://docs.mistral.ai/vibe/work/web/skills) (antes Le Chat) | Aplicar un proceso escrito en tareas de trabajo, en web y móvil | Plan Free sin cuota; Pro a 14,99 $ al mes sin impuestos ([precios](https://mistral.ai/pricing)) | 12 skills de serie, entre ellas skill-creator para crear las tuyas | Su ayuda no menciona importar un `.zip` ni una carpeta con el `SKILL.md` |
| [Vibe CLI](https://docs.mistral.ai/vibe/code/cli/skills) | Agente de terminal que carga skills de carpetas | Cuenta de Mistral opcional; la CLI también funciona con otros proveedores o modelos locales ([instalación](https://docs.mistral.ai/vibe/code/cli)) | Lee `.agents/skills`, así que las skills del estándar abierto sirven tal cual | Terminal, y `allowed-tools` no se aplica |
| [Agents SDK de Mistral Studio](https://docs.mistral.ai/studio/agents/learn/agent/skills) | Skills dentro de un agente que programas tú | Pago por uso: Mistral Large a 0,5 $ por millón de tokens de entrada y 1,5 $ de salida ([precios](https://mistral.ai/pricing)) | Carga skills de directorios locales o del AI Registry | Exige un sandbox con archivos y montar el producto tú |
| [Agentes de Le Chat](https://docs.mistral.ai/vibe/chat-legacy/agents.md) (legado) | Asistentes con instrucciones fijas en el chat | "Agents are available on all plans" | Si ya los tienes, siguen funcionando un tiempo | En retirada y sin ruta de migración documentada |

Si quieres ver cómo queda Mistral frente a ChatGPT, Claude o Gemini, está [la comparativa de asistentes de IA con skills](/blog/comparativa-asistentes-ia-con-skills).

## ¿Cómo se crea una skill en Vibe Work?

Se crea desde la barra lateral, con un formulario de tres campos. La [guía oficial para crear tu primera skill](https://docs.mistral.ai/getting-started/quickstarts/vibe-work/create-first-skill) parte de que cada skill es "a folder with a SKILL.md file (instructions + metadata) and optional files", según el estándar abierto [Agent Skills](https://agentskills.io/home).

1. **Abre Work.** Entra en Vibe, cambia a la pestaña **Work** y abre **Context > Skills** en la barra lateral. Verás tres secciones: **Built-in**, **Personal** (solo las ves tú) y **Workspace** (compartidas con tu equipo).
2. **Pulsa New Skill.** El formulario tiene tres campos: **Title**, **Description** y **SKILL.md**.
3. **Escribe la descripción como disparador.** No es un resumen: es la condición para que Work la use sola. La descripción de ejemplo del formulario empieza por "Use when the user pastes meeting notes or a transcript", y la guía pone "Use when reviewing customer-call transcripts" como ejemplo de descripción concreta frente a una vaga.
4. **Pega las instrucciones en el campo SKILL.md** y, si hace falta, añade archivos o carpetas de apoyo: plantillas, guías de marca, ejemplos de salida. Hay un límite de número de archivos que la [referencia de skills](https://docs.mistral.ai/vibe/work/web/skills) menciona sin dar la cifra.
5. **Pulsa Create Skill** y pruébala en una tarea nueva. Los cambios posteriores solo se aplican a chats nuevos; los abiertos siguen con la versión anterior.

La vía que recomienda Mistral es otra: hacer la tarea una vez en Work y pedirle "turn this into a Skill" o "save this as a Skill". Work redacta el `SKILL.md` y tú lo revisas. Es la forma más rápida de pasar un proceso que ya funciona a algo repetible, y la misma lógica que explicamos para [crear una skill en ChatGPT](/blog/crear-una-skill-en-chatgpt).

## ¿Puedo usar en Mistral las skills que ya tengo?

Sí, pero cambia el trabajo según dónde. En Vibe Work, la ayuda solo describe el formulario: el contenido de tu `SKILL.md` se pega en su campo y los archivos de apoyo se adjuntan aparte. Esa ayuda no menciona un botón para importar un `.zip`, así que una skill descargada se sube copiando y pegando.

En la Vibe CLI es más directo. La [página de skills de la CLI](https://docs.mistral.ai/vibe/code/cli/skills) dice que "Vibe follows the Agent Skills specification" y carga skills en este orden:

| Orden | Carpetas | Notas |
|---|---|---|
| 1 | Las rutas de `skill_paths` en `config.toml` | Aquí puedes apuntar a la carpeta donde ya guardas tus skills |
| 2 | `./.vibe/skills/` y `./.agents/skills/` | Solo si la carpeta de trabajo es de confianza |
| 3 | `~/.vibe/skills/` y `~/.agents/skills/` | Tus skills personales, en todos los proyectos |

Si usas Claude Code, sus skills viven en otra carpeta (lo contamos en [skills en Claude](/blog/skills-en-claude)), así que o las copias a `~/.agents/skills/` o añades esa ruta a `skill_paths`. Es el mismo movimiento que en [skills en Qwen](/blog/skills-en-qwen) o en [skills en Codex](/blog/skills-en-codex).

Dos detalles del frontmatter que rompen skills copiadas: la `description` admite hasta 1.024 caracteres, y del campo `allowed-tools` la documentación dice "Vibe reads this field but doesn't enforce it". Si tu skill confiaba en limitar herramientas, en la CLI esa barrera no existe.

## ¿Cómo se usa una skill una vez creada?

En Vibe Work hay tres formas, según la [referencia de skills](https://docs.mistral.ai/vibe/work/web/skills): escribir `/` en el chat y elegirla de la lista o teclear `/{skill-name}`, nombrarla en la petición, o dejar que Work la cargue sola cuando la tarea encaje con su descripción. La [página general de la plataforma](https://docs.mistral.ai/getting-started/le-chat-studio-admin) habla en cambio de invocarlas con `@`; si una de las dos no te funciona, prueba la otra.

En la CLI se escribe `/nombre-de-la-skill` seguido de la petición. El comando `/skills` sirve para gestionarlas y activarlas o desactivarlas, y si un cambio no aparece, `/reload`. Con `user-invocable: false` la skill desaparece del menú, y con `disable-model-invocation: true` el agente deja de cargarla por su cuenta.

Para equipos: una skill de la sección Workspace la puede usar cualquiera del espacio de trabajo, y los administradores pueden forzar que ciertas skills estén activas para todos, sin que cada usuario pueda apagarlas.

## ¿Cuánto cuesta usar skills en Mistral?

Precios de la [página oficial de precios](https://mistral.ai/pricing), en dólares y sin impuestos, consultados el 25 de diciembre de 2026:

| Plan | Precio | Qué dice Mistral |
|---|---|---|
| Free | Sin cuota publicada | "Your personal AI agent for everyday tasks" |
| Pro | 14,99 $ al mes | "Full access to Vibe for all-day coding and long-running tasks" |
| Max | 74,99 $ al mes | "For heavy, all-day use of Vibe" |
| Team | 24,99 $ por usuario y mes | Espacio compartido con controles de administración, según el [anuncio](https://mistral.ai/news/vibe-agent/) |
| Enterprise | Sin precio público | SLA a medida, soporte dedicado y despliegues privados |

Lo que no hemos podido confirmar es qué planes incluyen skills. La página de precios las lista como función ("Create and load instructions, tools, and scripts for specialized, repeatable tasks"), y la guía de creación solo pide "A Mistral account with Vibe Work access". Antes de pagar, abre Context > Skills con tu cuenta gratuita y mira si te deja pulsar New Skill.

Por API, el agente lo pagas por tokens, y cada skill suma tokens al prompt: el [SDK](https://docs.mistral.ai/studio/agents/learn/agent/skills) solo pone nombre y descripción en el prompt de sistema y lee el resto cuando la usa.

## ¿Cuál elegir según tu caso?

- **Tu equipo de marketing o ventas usaba Le Chat y no toca la terminal:** Vibe Work. Rehaz los agentes como skills de Workspace y empieza por la skill `skill-creator` que viene de serie.
- **Ya tienes skills en formato `SKILL.md` y trabajas en terminal:** Vibe CLI, con tus carpetas en `~/.agents/skills/` o en `skill_paths`.
- **Quieres que el proceso corra solo, sin que nadie lo pida:** el SDK de Studio. Ojo con la letra pequeña: "The default NoSandbox() cannot hold files", así que necesitas `MistralSandbox` o un sandbox local, y si el SDK no puede descargar una skill del AI Registry, la sesión no se abre.
- **Eres Enterprise y dependes de agentes antiguos:** aprovecha la ventana de seis meses para migrarlos ya, no al final.

Antes de meter información de clientes, revisa en tu contrato dónde se procesan los datos. Las skills más seguras para empezar son las que no tocan datos personales, como [clusters-keywords-b2b](/skills/clusters-keywords-b2b/SKILL.md), [reescribir-pagina-citable](/skills/reescribir-pagina-citable/SKILL.md) o [generar-llms-txt](/skills/generar-llms-txt/SKILL.md). Pásale cinco casos reales a Vibe y a tu asistente actual con la misma skill y compara si pide lo que falta o se lo inventa.

## Preguntas frecuentes

**¿Le Chat de Mistral tiene skills?**
Sí, pero Le Chat ahora se llama Vibe. Las skills se crean en el modo Work, en Context > Skills, con el botón New Skill.

**¿Qué pasa con los agentes de Le Chat?**
Mistral los considera una función heredada del Chat, que se está retirando. Su documentación dice que uses skills en su lugar y no documenta una migración automática.

**¿Cómo se usa una skill en Mistral Vibe?**
En Work, con `/` y el nombre de la skill, nombrándola en la petición o dejando que se active sola por su descripción. En la CLI, con `/nombre-de-la-skill`.

**¿Sirven las skills de Claude en Mistral?**
Sí, si siguen el estándar Agent Skills. En la CLI cópialas a `~/.agents/skills/` o añade su carpeta en `skill_paths`; en Work pega el `SKILL.md` en el formulario.

**¿Cuánto cuesta Mistral Vibe Pro?**
14,99 $ al mes sin impuestos, según su página de precios en diciembre de 2026. Team cuesta 24,99 $ por usuario y mes.

## Cómo lo vemos

Si tu equipo usaba agentes de Le Chat, el cambio a skills es una mejora: el mismo `SKILL.md` te sirve en Vibe, Claude, Codex o [ChatGPT](/blog/skills-en-chatgpt), y no quedas atado a un solo proveedor. Lo flojo hoy es Work: sin importación de `.zip` documentada, mover una biblioteca de skills es trabajo manual. Para diseñar la skill antes de escribirla tienes [la skill para diseñar agentes de IA](/blog/skill-disenar-agentes-de-ia). Y si el proceso tiene que ejecutarse solo, con datos de tu CRM y sin que nadie lo lance, eso ya es un agente: es lo que montamos en [agentes de IA](/servicios/agentes-de-ia).
