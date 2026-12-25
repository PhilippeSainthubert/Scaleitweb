---
title: "Skills en GitHub Copilot: VS Code, CLI y agente en la nube"
description: "Dónde van las skills de GitHub Copilot (.github/skills y ~/.copilot/skills), cómo se invocan en VS Code y en la CLI, y cómo llegan al agente en la nube."
pubDate: 2026-09-15
updatedDate: 2026-12-25
author: "Philippe Saint-Hubert"
cluster: "agentes-de-ia"
tags: ["skills", "GitHub Copilot", "VS Code", "agentes de IA"]
---

En GitHub Copilot, una skill es una carpeta con un archivo `SKILL.md` que se guarda en `.github/skills/` dentro del repositorio o en `~/.copilot/skills/` en tu equipo, y se invoca escribiendo `/` seguido de su nombre. Funciona en el agente en la nube, la revisión de código, Copilot CLI, la app de Copilot y el modo agente de VS Code, Visual Studio y JetBrains.

Lo que hace útil a Copilot para un equipo es que las skills viven en el repositorio, junto al trabajo. Lo que más despista es que cada superficie lee carpetas distintas, y que una skill personal no llega sola al agente que trabaja en la nube. Esta guía sigue la documentación de GitHub y de VS Code revisada el 25 de diciembre de 2026.

## ¿Qué partes de GitHub Copilot usan skills?

Según la [página de agent skills de GitHub](https://docs.github.com/en/copilot/concepts/customizations/agent-skills):

- La app de GitHub Copilot.
- GitHub Copilot CLI.
- El agente en la nube (cloud agent) y la revisión de código de Copilot en GitHub.com.
- El modo agente en Visual Studio Code, Visual Studio y los IDE de JetBrains.

La misma página avisa de que el soporte en los IDE depende de la versión que uses. Si una skill no aparece en tu editor, lo primero es actualizarlo.

## ¿Dónde se guardan las skills de GitHub Copilot?

| Tipo | Carpetas |
|---|---|
| De proyecto, en el repositorio | `.github/skills/`, `.claude/skills/` o `.agents/skills/` |
| Personales, en tu equipo | `~/.copilot/skills/` o `~/.agents/skills/` |

Cada skill va en su propia subcarpeta, en minúsculas y con guiones, y el archivo se tiene que llamar `SKILL.md`. GitHub añade una advertencia que conviene leer dos veces: las ubicaciones admitidas dependen de cada superficie, así que no des por hecho que una skill personal está disponible para un agente que corre en la nube.

### ¿Y en VS Code?

VS Code organiza ahora las sesiones por harness, y la [referencia de agent skills de VS Code](https://code.visualstudio.com/docs/agents/reference/agent-skills-reference) da una carpeta de proyecto y otra personal para cada uno:

| Harness | Proyecto | Personal |
|---|---|---|
| Copilot | `.github/skills/` | `~/.copilot/skills/` |
| Anthropic Claude | `.claude/skills/` | `~/.claude/skills/` |
| OpenAI Codex | `.agents/skills/` | `~/.agents/skills/` |
| Local (en desuso) | `.github/skills/` | `~/.copilot/skills/` |

La propia referencia aclara que la tabla no enumera todas las carpetas que reconoce cada harness. Lo que sí dice es que las sesiones Local leen además `.claude/skills/`, `.agents/skills/`, `~/.claude/skills/` y `~/.agents/skills/`, y que el harness Local "is deprecated and will be removed in February 2027". Si hoy usas en VS Code las skills de Claude Code gracias a Local, ese camino tiene fecha de cierre.

Mi recomendación: las skills del equipo, en `.github/skills/`, que es la carpeta que GitHub y VS Code documentan para Copilot en todas partes.

## ¿Por qué .github/skills es la opción para un equipo?

Porque las skills del repositorio viajan con el código. Quien clona el repositorio las tiene, el agente en la nube las encuentra, y cualquier cambio en una skill pasa por una pull request, con su revisión y su historial.

Para una agencia o un equipo de marketing que trabaja con varias marcas, el patrón encaja bien: cada repositorio lleva sus skills con el tono, el cliente ideal o las prohibiciones de esa marca, y nadie tiene que acordarse de configurarlas.

## ¿Cómo se crea una skill en GitHub Copilot?

Con una carpeta y un `SKILL.md` que tenga dos campos obligatorios en el frontmatter, según la [guía de Copilot CLI para añadir skills](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-skills):

```markdown
---
name: brief-seo-b2b
description: Qué hace la skill y cuándo debe usarla Copilot.
---

Instrucciones que debe seguir Copilot.
```

- `name`: en minúsculas, con guiones en lugar de espacios. En VS Code, además, hasta 64 caracteres y tiene que coincidir con el nombre de la carpeta. Con un nombre no válido, la skill falla sin avisar.
- `description`: qué hace y cuándo usarla, hasta 1.024 caracteres en VS Code. Es lo que Copilot lee para decidir si la carga.
- Opcionales en GitHub: `license` y `allowed-tools`, la lista de herramientas que la skill puede usar sin pedir confirmación.

Sobre `allowed-tools`, GitHub es tajante: pre-aprueba `shell` o `bash` solo si has revisado la skill y sus scripts y te fías de su origen, porque una skill manipulada podría ejecutar comandos en tu equipo. Para skills de marketing, que son instrucciones, no hace falta.

Si nunca has escrito una, la [guía para crear una skill en ChatGPT](/blog/crear-una-skill-en-chatgpt) trae una plantilla más completa con el mismo formato.

## ¿Cómo se invoca una skill en VS Code?

Según la [guía de agent skills de VS Code](https://code.visualstudio.com/docs/copilot/customization/agent-skills), de dos formas:

- **A mano**: escribe `/` en el chat y elige la skill. Puedes añadir contexto detrás, por ejemplo `/brief-seo-b2b para la página de precios`.
- **Sola**: el agente la carga cuando tu petición encaja con la descripción. La guía avisa de que detectarla no garantiza que el agente la elija.

Dos campos opcionales controlan cada vía:

| Configuración | Menú `/` | Carga automática |
|---|---|---|
| Ninguno de los dos | Sí | Sí |
| `user-invocable: false` | No | Sí |
| `disable-model-invocation: true` | Sí | No |
| Los dos | No | No |

`disable-model-invocation: true` es lo que quieres en skills con efectos, como publicar o enviar. Hay dos campos más: `argument-hint`, el texto de ayuda que aparece al invocarla, y `context: fork`, que ejecuta la skill en un subagente aparte y solo devuelve el resultado. Este último es experimental y exige activar el ajuste `github.copilot.chat.skillTool.enabled`.

Dos ajustes que quizá encuentres en guías antiguas:

- `chat.agentSkillsLocations` está en desuso. Solo añade carpetas para sesiones Local y la referencia recomienda mover las skills a las ubicaciones admitidas.
- `chat.useCustomizationsInParentRepositories`, desactivado por defecto, busca skills e instrucciones en la raíz del repositorio cuando abres una subcarpeta de un monorepo. Según la [página de personalización de VS Code](https://code.visualstudio.com/docs/agent-customization/overview), se aplica al harness Local; los demás tienen sus propias reglas.

## ¿Cómo se usan las skills en Copilot CLI?

En la terminal, Copilot elige la skill por tu petición y su descripción. Para pedirla expresamente, nómbrala con `/` en el prompt: "Usa la skill /brief-seo-b2b para el artículo de precios". Los comandos de la [guía de Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-skills):

| Comando | Qué hace |
|---|---|
| `/skills list` | Lista las skills disponibles |
| `/skills` | Abre un menú para activarlas o desactivarlas |
| `/skills get NOMBRE` | Muestra los detalles y dónde está |
| `/skills add CARPETA` | Añade otra carpeta de skills |
| `/skills reload` | Recarga las skills añadidas durante la sesión |

Fuera de una sesión, `copilot skill list`, `copilot skill enable` y `copilot skill disable` hacen lo mismo desde la línea de comandos.

## ¿El agente en la nube de Copilot usa mis skills personales?

Las del repositorio, sí. Las personales, solo si las pones en tu repositorio de dotfiles. Según la [guía para personalizar las sesiones en la nube](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/personalize-cloud-sessions), el repositorio de dotfiles necesita una carpeta `.copilot` en la raíz, las skills van en `.copilot/skills/NOMBRE/SKILL.md`, y Copilot copia ese repositorio a la sandbox cuando se crea o se reanuda.

Dos condiciones de esa misma guía: funciona solo en las sandboxes en la nube, no en las sesiones que corren en GitHub Actions, y copia el repositorio entero, no solo `.copilot`. No metas credenciales ahí.

Para la revisión de código, la [guía de skills del agente en la nube](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/add-skills) dice que las skills de `.github/skills` se usan cuando son relevantes, y que para asegurarte de que una se lea conviene darle un nombre de carpeta centrado en revisión, como `code-review`.

## ¿Cómo instalo skills de otros con gh skill?

GitHub CLI trae el comando [`gh skill`](https://cli.github.com/manual/gh_skill), en vista previa y sujeto a cambios. Según la [guía de skills del agente en la nube](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/add-skills), necesita GitHub CLI 2.90.0 o posterior:

```bash
gh skill search terraform
gh skill preview github/awesome-copilot documentation-writer
gh skill install github/awesome-copilot documentation-writer
gh skill update --all
```

Por defecto instala para Copilot a nivel de proyecto. Con `--agent` y `--scope user` lo instalas para otro agente o en tu carpeta personal. Colecciones públicas: [github/awesome-copilot](https://github.com/github/awesome-copilot) y [anthropics/skills](https://github.com/anthropics/skills).

Usa siempre `preview` antes de instalar. Esa misma guía de skills del agente en la nube lo dice sin rodeos: las skills no están verificadas por GitHub y pueden contener inyecciones de prompt, instrucciones ocultas o scripts maliciosos.

## Las skills de Scale It en GitHub Copilot

| Servicio | Skill | Invocarla a mano | Descargar |
|---|---|---|---|
| SEO | [brief-seo-b2b](/blog/skill-seo-para-ia) | `/brief-seo-b2b` | [SKILL.md](/skills/brief-seo-b2b/SKILL.md) · [.zip](/skills/brief-seo-b2b.zip) |
| Outbound | [secuencia-outbound](/blog/skill-outbound-para-ia) | `/secuencia-outbound` | [SKILL.md](/skills/secuencia-outbound/SKILL.md) · [.zip](/skills/secuencia-outbound.zip) |
| Influencers | [seleccion-creadores](/blog/skill-influencers-para-ia) | `/seleccion-creadores` | [SKILL.md](/skills/seleccion-creadores/SKILL.md) · [.zip](/skills/seleccion-creadores.zip) |
| Paid media | [auditoria-paid-b2b](/blog/skill-paid-media-para-ia) | `/auditoria-paid-b2b` | [SKILL.md](/skills/auditoria-paid-b2b/SKILL.md) · [.zip](/skills/auditoria-paid-b2b.zip) |
| Agentes de IA | [spec-agente-ia](/blog/skill-disenar-agentes-de-ia) | `/spec-agente-ia` | [SKILL.md](/skills/spec-agente-ia/SKILL.md) · [.zip](/skills/spec-agente-ia.zip) |
| CRM y RevOps | [diagnostico-crm](/blog/skill-crm-revops-para-ia) | `/diagnostico-crm` | [SKILL.md](/skills/diagnostico-crm/SKILL.md) · [.zip](/skills/diagnostico-crm.zip) |

Las seis de una vez, en tu carpeta personal:

```bash
for s in brief-seo-b2b secuencia-outbound seleccion-creadores auditoria-paid-b2b spec-agente-ia diagnostico-crm; do
  mkdir -p ~/.copilot/skills/$s
  curl -fsSL https://www.growth-scaleit.com/skills/$s/SKILL.md -o ~/.copilot/skills/$s/SKILL.md
done
```

Para el equipo, copia las carpetas a `.github/skills/` y haz commit.

Copilot rinde más en marketing cuando el contenido vive en archivos, como un blog en Markdown. Ahí encajan skills que trabajan sobre el propio repositorio: [plan-enlazado-interno](/skills/plan-enlazado-interno/SKILL.md) propone enlaces entre páginas que ya existen, [mapa-keyword-url](/skills/mapa-keyword-url/SKILL.md) asigna cada keyword a una URL y [generar-llms-txt](/skills/generar-llms-txt/SKILL.md) redacta el `llms.txt` del sitio. El resto está en el [catálogo de skills de marketing por caso de uso](/blog/catalogo-skills-marketing-b2b).

Una skill le da a Copilot el criterio de un trabajo, pero alguien tiene que pedírselo. Si buscas algo que corra solo, empieza por [qué procesos conviene dar a un agente](/blog/que-procesos-dar-a-un-agente); es lo que montamos en [agentes de IA](/servicios/agentes-de-ia).

## Preguntas frecuentes

**¿Dónde se guardan las skills de GitHub Copilot?**
En el repositorio, en `.github/skills/`, `.claude/skills/` o `.agents/skills/`. Las personales, en `~/.copilot/skills/` o `~/.agents/skills/`. Para el equipo, `.github/skills/` es la apuesta segura.

**¿Cómo uso una skill en Copilot?**
Escribe `/` y su nombre en el chat de VS Code o en el prompt de Copilot CLI. Si no, Copilot la carga solo cuando tu petición encaja con su descripción.

**¿Puedo usar en Copilot las skills de Claude Code?**
Sí, el formato es el mismo y GitHub lee `.claude/skills/` en el repositorio. Para las personales, cópialas a `~/.copilot/skills/`: en VS Code, `~/.claude/skills/` aparece documentado para los harness Claude y Local, no para el de Copilot. Más detalle en [skills en Claude](/blog/skills-en-claude).

**¿El agente en la nube usa mis skills personales?**
Solo si están en `.copilot/skills/` de tu repositorio de dotfiles, y solo en sandboxes en la nube, no en sesiones de GitHub Actions.

**¿Las skills ocupan contexto aunque no se usen?**
Solo `name` y `description`. El `SKILL.md` entero se carga cuando la skill encaja o la invocas, y los demás archivos de la carpeta cuando las instrucciones los piden.

## Toda la serie

**Las skills**, una por servicio:

- [SEO: brief-seo-b2b](/blog/skill-seo-para-ia)
- [Outbound: secuencia-outbound](/blog/skill-outbound-para-ia)
- [Influencers: seleccion-creadores](/blog/skill-influencers-para-ia)
- [Paid media: auditoria-paid-b2b](/blog/skill-paid-media-para-ia)
- [Agentes de IA: spec-agente-ia](/blog/skill-disenar-agentes-de-ia)
- [CRM y RevOps: diagnostico-crm](/blog/skill-crm-revops-para-ia)

**Cómo instalarlas**, una guía por herramienta, y la [comparativa de asistentes con skills](/blog/comparativa-asistentes-ia-con-skills):

[Claude](/blog/skills-en-claude) · [Codex](/blog/skills-en-codex) · [ChatGPT](/blog/skills-en-chatgpt) · [Gemini](/blog/skills-en-gemini) · [Cursor](/blog/skills-en-cursor) · **GitHub Copilot** · [Microsoft 365 Copilot](/blog/skills-en-copilot-microsoft-365) · [Perplexity](/blog/skills-en-perplexity) · [Grok](/blog/skills-en-grok) · [Mistral](/blog/skills-en-mistral) · [Qwen](/blog/skills-en-qwen) · [GLM](/blog/skills-en-glm) · [DeepSeek](/blog/skills-en-deepseek)
