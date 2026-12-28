---
title: "Skills en Kimi: modo Agent, Kimi Claw y Kimi Code comparados"
description: "Dónde funcionan las skills en Kimi: modo Agent, Kimi Claw, Kimi Code CLI y Claude Code con Kimi K3. Cómo se crean, cómo se usan y qué plan hace falta."
pubDate: 2026-12-28
author: "Philippe Saint-Hubert"
cluster: "agentes-de-ia"
tags: ["skills", "Kimi", "Kimi Code", "Kimi Claw", "agentes de IA"]
---

Sí, Kimi admite skills: en la web se usan en el modo Agent y en Kimi Claw, se llaman escribiendo `/` en el chat y se crean desde el panel **Skills** o con `/skill-creator`. Si ya tienes skills en formato `SKILL.md`, donde entran tal cual es en Kimi Code CLI, el agente de terminal de Moonshot AI, o en Claude Code con un modelo Kimi.

Abajo tienes las cuatro opciones comparadas, con los datos sacados hoy, 28 de diciembre de 2026, de la ayuda y la documentación oficiales de Kimi.

## ¿Dónde se pueden usar skills con Kimi?

| Herramienta | Para qué sirve | Precio de entrada (diciembre de 2026) | Punto fuerte | Punto débil |
|---|---|---|---|---|
| [Modo Agent de Kimi](https://www.kimi.com/en/help/plugins-and-skills/use-skills-in-agent) | Tareas de trabajo en la web con skills oficiales, recomendadas o tuyas | La ayuda no dice qué plan incluye skills; el plan más barato de su tabla es Go, a 49 ¥ al mes ([planes](https://www.kimi.com/en/help/membership/membership-pricing)) | Convierte documentos de Office en una skill | Su ayuda no menciona subir un `SKILL.md` ni un `.zip` |
| [Kimi Claw](https://www.kimi.com/en/help/plugins-and-skills/use-skills-in-claw) | Asistente con memoria que corre tareas programadas en segundo plano | Claw dedicado desde el plan Pro, a 199 ¥ al mes ([planes](https://www.kimi.com/en/help/membership/membership-overview)) | Recibe las skills que creas en el modo Agent | Los puntos de entrada a skills no están disponibles en OpenClaw de terceros, Claw local ni Claw de escritorio |
| [Kimi Code CLI](https://www.kimi.com/code/docs/en/kimi-code-cli/customization/skills.html) | Agente de terminal que carga skills de carpetas | Incluido desde el plan Plus ([Kimi Code](https://www.kimi.com/code/docs/en/kimi-code/membership.html)) | Lee `.agents/skills`, el estándar abierto | Terminal, y su documentación no menciona `~/.claude/skills` |
| [Claude Code con Kimi K3](https://platform.kimi.ai/docs/guide/claude-code-kimi.md) | Claude Code como herramienta y Kimi como modelo | Pago por uso en la API de Kimi, con recarga mínima de 1 $ para K3 | Tus skills de Claude Code funcionan sin moverlas | El modelo de la guía, K3, ya es la generación anterior |

Los precios de los planes salen de la ayuda de Kimi, que publica las tarifas de China en yuanes con la nota "captured on October 19, 2026". La [página de precios](https://www.kimi.com/membership/pricing) se carga con JavaScript y no hemos podido leer si hay precios en dólares o euros para tu país: compruébalo ahí antes de pagar.

## ¿Qué es una skill en Kimi?

Una skill en Kimi es un paquete de instrucciones que el agente carga cuando la tarea lo pide. La [ayuda de Kimi](https://www.kimi.com/en/help/plugins-and-skills/what-are-skills) lo define así: "Skills are reusable knowledge packages that extend what an Agent can do." Por dentro es una carpeta con un `SKILL.md`, el mismo formato que usan Claude, Codex o ChatGPT, y el agente solo lee las partes que necesita.

Hay tres tipos, según esa misma página:

- **Oficiales y recomendadas.** Las mantiene Moonshot AI. Entre las oficiales cita `docx` y `deep-research`, y entre las recomendadas `sop-writer` y `event-etf-study`.
- **De la comunidad.** Descargadas de repositorios como SkillsMP, SkillsLLM o LobeHub Skills, para usarlas en Kimi Code o en Kimi Claw.
- **Personalizadas.** Las que creas tú a partir de un documento o describiendo cómo quieres que trabaje.

## ¿Cómo se crea una skill en el modo Agent de Kimi?

La [guía de skills del modo Agent](https://www.kimi.com/en/help/plugins-and-skills/use-skills-in-agent) da dos métodos:

1. **Desde documentos.** En el panel **Skills**, elige "Convert Office Documents into a Skill". Acepta `docx`, `xlsx`, `pdf`, `pptx` y capturas de documentos, "up to 3 files at a time, each no larger than 100 MB". Escribe la descripción y pulsa **Create Skill**.
2. **Conversando.** Escribe `/skill-creator` en el chat y describe la skill que quieres.

Las que creas aparecen en la pestaña **Custom Skills** del panel, donde puedes editarlas, actualizar sus documentos o borrarlas.

Tres límites de la [FAQ de creación](https://www.kimi.com/en/help/plugins-and-skills/create-custom-skills-faq) que conviene saber antes de empezar:

- **El nombre** admite hasta 25 caracteres y solo letras minúsculas en inglés, guiones y guiones bajos. Esa FAQ no menciona los números, así que un nombre como `clusters-keywords-b2b` puede que tengas que cambiarlo.
- **El volumen:** como mucho 3 tareas de creación a la vez y 10 conversiones de documento a skill al día, reintentos incluidos.
- **El coste:** crear una skill gasta crédito de tu cuenta. Si la creación falla, no se cobra.

El método de documentos es el más útil para un equipo de marketing o ventas: si tu proceso ya está escrito en un procedimiento o en una plantilla de propuesta, Kimi lo convierte en skill sin que nadie escriba YAML. Es la misma idea que explicamos para [crear una skill en ChatGPT](/blog/crear-una-skill-en-chatgpt): primero el proceso, luego la skill.

## ¿Puedo subir a Kimi una skill que ya tengo?

En la web, no hay una vía documentada. Ni la [página de skills](https://www.kimi.com/en/help/plugins-and-skills/what-are-skills) ni la guía del modo Agent mencionan importar un `SKILL.md` o un `.zip`; lo que sí documentan es `/skill-creator`, así que lo práctico es abrir esa conversación, pegarle tus instrucciones y revisar la skill que redacte.

En la terminal es directo. La [documentación de Kimi Code CLI](https://www.kimi.com/code/docs/en/kimi-code-cli/customization/skills.html) busca skills en este orden de prioridad:

| Prioridad | Nivel | Carpetas |
|---|---|---|
| 1 | Proyecto | `.kimi-code/skills/` y `.agents/skills/` en la raíz del repositorio |
| 2 | Usuario | `~/.kimi-code/skills/` y `~/.agents/skills/` |
| 3 | Extra | Las que pongas en `extra_skill_dirs` dentro de `config.toml` |
| 4 | Incluidas | Las que trae la CLI |

Esa página no menciona `~/.claude/skills`. Si tus skills viven ahí (lo contamos en [skills en Claude](/blog/skills-en-claude)), añade esa ruta a `extra_skill_dirs` o cópialas a `~/.agents/skills/`. Ojo con un detalle de la documentación: en un `SKILL.md` dentro de carpeta, `name` y `description` son obligatorios, y si falta alguno la skill no se carga.

Si usabas la Kimi CLI antigua en Python, que según su [documentación](https://moonshotai.github.io/kimi-cli/en/customization/skills.html) leía `~/.kimi/skills` y `~/.claude/skills`, ya no te sirve: su [repositorio](https://github.com/MoonshotAI/kimi-cli) se archivó el 23 de septiembre de 2026 y avisa de que las instalaciones existentes dejarán de funcionar.

## ¿Cómo se usa una skill en Kimi?

Depende de dónde estés:

- **Modo Agent:** escribe `/` y elige la skill de la lista, pulsa el botón **➕** junto al cuadro de texto, o describe lo que necesitas y deja que Kimi la elija. Las skills con el sufijo `swarm` solo funcionan en Agent Swarm.
- **Kimi Claw:** en **Skills**, pulsa la skill y **Download to Claw**. Las que añades en el modo Agent aparecen también en Claw, y si las versiones no coinciden verás **Needs update**. Las actualizaciones no se aplican solas: hay que volver a descargarla. Según la [guía de Claw](https://www.kimi.com/en/help/plugins-and-skills/use-skills-in-claw), crear, editar o borrar skills se hace mejor en la web, no en el móvil.
- **Kimi Code CLI:** `/skill:nombre-de-la-skill` seguido de la petición. El modelo también puede cargarla solo según su `description` y `whenToUse`, salvo que pongas `disableModelInvocation: true` o que sea una skill de tipo `flow`, que solo se lanza a mano.

## ¿Cuánto cuesta usar skills en Kimi?

Precios de la [ayuda de planes de Kimi](https://www.kimi.com/en/help/membership/membership-pricing), tarifas de China con pago mensual:

| Plan | Precio al mes | Qué incluye relacionado con skills |
|---|---|---|
| Go | 49 ¥ | Modo Agent con créditos; sin Kimi Code |
| Plus | 99 ¥ | Kimi Code y Agent Swarm |
| Pro | 199 ¥ | Además, Kimi Claw dedicado |
| Max | 699 ¥ | 14 veces los créditos de Agent |
| Ultra | 1.399 ¥ | 28 veces los créditos de Agent |

Todas las funciones comparten una bolsa de crédito, y Kimi Code tiene, según su [página de membresía](https://www.kimi.com/code/docs/en/kimi-code/membership.html), una "rolling 5-hour rate window", sin límite semanal, y un tope mensual: al alcanzarlo, la cuota de Kimi Code se congela hasta que se renueva o hasta que mejoras de plan. Ninguna de estas páginas dice qué planes incluyen skills en el modo Agent: si tienes cuenta, abre el panel **Skills** antes de pagar.

Por API pagas tokens. La [guía de Kimi K3.2 Flash](https://platform.kimi.ai/docs/guide/kimi-k3-2-flash-quickstart.md) da 0,30 $ por millón de tokens de entrada y 1,20 $ de salida. La [guía de Claude Code](https://platform.kimi.ai/docs/guide/claude-code-kimi.md) configura `kimi-k3`, cuyo precio no aparece en su página de inicio rápido, y la tabla de precios de la API no se deja leer sin JavaScript.

## ¿Cómo se usa Claude Code con Kimi?

Se cambia el modelo y te quedas con tus skills. La [guía oficial](https://platform.kimi.ai/docs/guide/claude-code-kimi.md) pide añadir en el bloque `env` de `~/.claude/settings.json` la variable `ANTHROPIC_BASE_URL` con el valor `https://api.moonshot.ai/anthropic`, tu clave en `ANTHROPIC_AUTH_TOKEN` y `kimi-k3[1m]` como modelo en todos los niveles, y después reiniciar Claude Code.

Dos matices de la propia [guía de K3](https://platform.kimi.ai/docs/guide/kimi-k3-quickstart.md): dice "Kimi K3 is Kimi's previous-generation flagship model", y el modelo se desbloquea tras una recarga de al menos 1 $. Es el mismo esquema que en [skills en DeepSeek](/blog/skills-en-deepseek): pocas variables y vuelves atrás quitándolas.

## ¿Cuál elegir según tu caso?

- **Tu equipo no toca la terminal y sus procesos están en documentos:** modo Agent, convirtiendo el procedimiento en skill desde el panel **Skills**.
- **Quieres que la skill trabaje sola en segundo plano:** Kimi Claw, desde el plan Pro y en la versión de Kimi, no en Claw local ni de escritorio.
- **Ya tienes una biblioteca de `SKILL.md` y trabajas en terminal:** Kimi Code CLI, con tus carpetas en `~/.agents/skills/` o en `extra_skill_dirs`.
- **Usas Claude Code y quieres probar Kimi sin mover nada:** Claude Code con la API de Kimi.

Las skills más seguras para la primera prueba son las que no tocan datos de clientes, como [clusters-keywords-b2b](/skills/clusters-keywords-b2b/SKILL.md), [reescribir-pagina-citable](/skills/reescribir-pagina-citable/SKILL.md) o [spec-workflow-n8n-desde-proceso](/skills/spec-workflow-n8n-desde-proceso/SKILL.md). Pásale cinco casos reales a Kimi y a tu asistente actual con la misma skill y mira si pregunta lo que falta o se lo inventa.

## Preguntas frecuentes

**¿Kimi tiene skills?**
Sí. Se usan en el modo Agent y en Kimi Claw, y Kimi Code CLI carga skills desde carpetas con un `SKILL.md`.

**¿Cómo crear una skill en Kimi?**
En el panel Skills, con "Convert Office Documents into a Skill" a partir de hasta tres documentos, o escribiendo `/skill-creator` en el chat y describiendo la skill.

**¿Cómo usar skills en Kimi?**
Escribe `/` en el chat y elige la skill, pulsa el botón ➕ o pide la tarea y deja que Kimi la elija. En Kimi Code CLI, con `/skill:nombre`.

**¿Sirven las skills de Claude en Kimi?**
En Kimi Code CLI sí: añade `~/.claude/skills` a `extra_skill_dirs` o copia las skills a `~/.agents/skills/`. En la web, la ayuda no documenta cómo importarlas.

**¿Qué plan de Kimi hace falta para Kimi Code?**
Plus o superior en los planes nuevos, según la documentación de Kimi Code.

## Cómo lo vemos

Kimi tiene una buena idea para equipos no técnicos: convertir un procedimiento de Word o PDF en skill es más fácil que pedirle a nadie que escriba un `SKILL.md`. Lo flojo es mover skills que ya tienes a la web, que hoy pasa por una conversación con `/skill-creator`. Si quieres comparar antes de decidir, están [skills en ChatGPT](/blog/skills-en-chatgpt), [cómo instalar skills en Gemini](/blog/skills-en-gemini), [skills en Mistral](/blog/skills-en-mistral) y [la comparativa de asistentes con skills](/blog/comparativa-asistentes-ia-con-skills). Para diseñar la skill antes de escribirla está [la skill para diseñar agentes de IA](/blog/skill-disenar-agentes-de-ia). Y si el proceso tiene que ejecutarse solo, con datos de tu CRM, eso ya es un agente: es lo que montamos en [agentes de IA](/servicios/agentes-de-ia).
