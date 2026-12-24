---
title: "Skills en Codex: dónde van, cómo se activan y cómo instalarlas"
description: "La carpeta de skills de Codex (.agents/skills), cómo crear una skill con plantilla, cómo se invoca con $ y por qué en Codex Cloud puede que no aparezca."
pubDate: 2026-09-15
updatedDate: 2026-12-24
author: "Philippe Saint-Hubert"
cluster: "agentes-de-ia"
tags: ["skills", "Codex", "OpenAI", "agentes de IA"]
---

Una skill en Codex es una carpeta con un archivo `SKILL.md` que va en `.agents/skills`, y se invoca escribiendo `$` seguido de su nombre. Claude Code usa el mismo formato de carpeta con un `SKILL.md`.

Lo que más confunde al empezar es la carpeta. Algunas guías publicadas hablan de `~/.codex/skills`, y la [documentación oficial de skills de Codex](https://learn.chatgpt.com/docs/build-skills) usa `.agents/skills`. Esta guía sigue la documentación actual. Y hay un cambio reciente que conviene conocer: desde la versión 0.176.0, Codex elige las skills por su nombre, no por su descripción.

## Ya estoy usando Codex: ¿cómo le añado una skill?

Tres pasos, desde una sesión abierta:

1. **Crea la carpeta personal**: `mkdir -p ~/.agents/skills`.
2. **Copia dentro la carpeta de la skill**, con su `SKILL.md`. La [especificación de agent skills](https://agentskills.io/specification) exige que el `name` coincida con el nombre de la carpeta.
3. **Escribe `/skills`** en la sesión para comprobar que aparece. Si no está, sal de Codex y vuelve a entrar.

Antes de nada, actualiza Codex CLI. Las skills personales en `~/.agents/skills` llegaron en la [versión 0.95.0](https://github.com/openai/codex/releases/tag/rust-v0.95.0), y la selección con `$` o `/skills`, en la [0.65.0](https://github.com/openai/codex/releases/tag/rust-v0.65.0). Con una versión anterior no hay nada que configurar porque la función no existe.

## ¿Dónde está la carpeta de skills de Codex?

En `~/.agents/skills` para tus skills personales y en `.agents/skills` dentro del repositorio para las del equipo. La documentación reparte las rutas en cuatro ámbitos, REPO, USER, ADMIN y SYSTEM:

| Ámbito | Ruta | Para qué |
|---|---|---|
| REPO | `$CWD/.agents/skills` | La carpeta desde la que lanzas Codex |
| REPO | `$CWD/../.agents/skills` | Una carpeta por encima, dentro de un repositorio |
| REPO | `$REPO_ROOT/.agents/skills` | La raíz del repositorio: las skills del equipo |
| USER | `$HOME/.agents/skills` | Tus skills, en todos tus proyectos |
| ADMIN | `/etc/codex/skills` | Skills de la máquina o del contenedor |
| SYSTEM | Incluidas en Codex | `skill-creator` y `skill-installer`, activas por defecto |

En un repositorio, Codex revisa `.agents/skills` en cada directorio desde tu carpeta de trabajo hasta la raíz. Si dos skills se llaman igual, Codex no las fusiona, y las dos pueden aparecer en el selector. Si te salen duplicados, renombra o desactiva una.

Codex también sigue los enlaces simbólicos, así que puedes dejar las skills en un repositorio y enlazarlas desde `~/.agents/skills` en lugar de duplicarlas.

La buena noticia es que `~/.agents/skills` no es solo de Codex. [Gemini CLI](https://github.com/google-gemini/gemini-cli/blob/main/docs/cli/skills.md) la lee como alias de `~/.gemini/skills` en el ámbito de usuario, y [GitHub Copilot](https://docs.github.com/en/copilot/concepts/customizations/agent-skills) guarda las skills personales en `~/.copilot/skills` o en `~/.agents/skills`. Esa misma ayuda de GitHub avisa de que las ubicaciones admitidas dependen de cada entorno, así que no des por hecho que una skill personal llega a un agente que corre en la nube.

### ¿Y si mis skills están en ~/.codex/skills?

Siguen cargándose: la 0.95.0 añadió `~/.agents/skills` manteniendo la compatibilidad con `~/.codex/skills`. Pero la documentación de skills ya no menciona esa carpeta, así que lo razonable es mover las skills a `~/.agents/skills`.

Esa carpeta vieja no desapareció por un motivo incómodo: hay un [informe abierto desde el 22 de mayo de 2026](https://github.com/openai/skills/issues/420) de que `skill-installer` y `skill-creator` siguen instalando por defecto en `~/.codex/skills`. Sin respuesta de OpenAI. Si instalas o creas una skill con esos comandos y luego no la ves donde esperabas, mira ahí.

## ¿Cómo se crea una skill en Codex?

Hay dos vías: escribirla a mano o pedírsela a `$skill-creator`. A mano basta una carpeta con un `SKILL.md` que tenga en el frontmatter los dos campos obligatorios, `name` y `description`. Esta es la plantilla mínima de la documentación, con el texto traducido:

```markdown
---
name: nombre-de-la-skill
description: Explica exactamente cuándo debe activarse esta skill y cuándo no.
---

Instrucciones que debe seguir Codex.
```

Guárdala en `~/.agents/skills/nombre-de-la-skill/SKILL.md`. Si necesitas más piezas, la misma carpeta admite `scripts/`, `references/`, `assets/` y `agents/openai.yaml`, todas opcionales.

La otra vía es `$skill-creator`, que viene incluida en Codex. Según la documentación, te pregunta qué hace la skill, cuándo debe activarse y si se queda en instrucciones o lleva scripts, y por defecto la deja en instrucciones, que es lo que quieres casi siempre. Revisa sobre todo dos cosas de lo que genere:

- **El nombre.** Desde la 0.176.0 es lo que más pesa para que Codex la elija sola (lo explico en el apartado siguiente), así que tiene que describir la tarea: `brief-seo-b2b` funciona, `mi-skill-1` no.
- **Las prohibiciones.** Lo que la skill no debe hacer suele ser más útil que lo que debe hacer, y es lo que menos aparece cuando se genera sin indicaciones.

Si el proceso es más fácil de enseñar que de explicar, hay una tercera vía: [Record & Replay](https://learn.chatgpt.com/docs/extend/record-and-replay), disponible en macOS y con Computer Use activado, graba cómo haces el trabajo y redacta una skill a partir de la demostración.

Si escribes skills para varias herramientas, la [guía para crear una skill en ChatGPT](/blog/crear-una-skill-en-chatgpt) trae una plantilla más completa, y el formato es el mismo.

## ¿Cómo se invoca una skill en Codex?

De dos formas, según la documentación:

- **Explícita**: escribiendo `$` y el nombre, por ejemplo `$brief-seo-b2b`, o con el comando `/skills` para verlas y elegir. Funciona en Codex CLI y en la extensión del editor.
- **Implícita**: Codex elige la skill por su cuenta cuando su nombre encaja con la tarea.

Que la elija por el nombre es nuevo. La [versión 0.176.0](https://github.com/openai/codex/releases/tag/rust-v0.176.0) dejó de incluir por defecto las descripciones en el listado de skills que recibe el modelo, y ahora solo van el nombre y la ruta. La documentación lo resume así: si la tarea solo aparece en la descripción de una skill, menciónala a mano o ponle un nombre que describa la tarea. Si prefieres el comportamiento anterior, pon `omit_skill_descriptions = false` en la sección `[features]` de `~/.codex/config.toml` y reinicia Codex.

Ojo con una confusión muy repetida: `@` es la forma de llamar skills **en ChatGPT**, no en Codex. En Codex son `$` y `/skills`. Si vienes de la [guía de skills en ChatGPT](/blog/skills-en-chatgpt), es el cambio que más despista.

## ¿Cuántas skills caben antes de que estorben?

Esta es la parte que nadie mira hasta que falla. Codex no carga las skills enteras al empezar, solo un listado, y ese listado tiene un techo: por defecto, el 2 % de la ventana de contexto del modelo para todos los nombres y rutas juntos, u 8.000 caracteres si no se conoce la ventana. Si activas las descripciones, cuentan dentro del mismo límite.

Cuando te pasas, Codex primero acorta las descripciones, y si aún no caben, **deja skills fuera del listado y avisa**. Con la opción `skills.max_context_tokens` puedes fijar un límite propio de hasta 10.000 tokens. El techo solo afecta al listado inicial: cuando una skill se activa, Codex lee su `SKILL.md` entero.

Traducido a decisiones: no acumules skills que no usas, ponles nombres cortos que digan qué hacen y, si recuperas las descripciones, que sean breves y específicas, porque son lo primero que se recorta.

## ¿Para qué sirve $skill-installer, y qué son los plugins?

`$skill-installer` instala skills curadas sin buscar la carpeta, por ejemplo `$skill-installer linear`. La documentación lo plantea para tu configuración local y para probar.

El repositorio `openai/skills` **está deprecado**: su README dice "This repository is deprecated" y manda al [repositorio de plugins](https://github.com/openai/plugins). Un [plugin](https://learn.chatgpt.com/docs/plugins) puede empaquetar una o varias skills junto a un conector. En Codex CLI se buscan e instalan con `/plugins`, y después hay que abrir una sesión nueva para usar sus skills.

El criterio oficial:

| Quieres | Usa |
|---|---|
| Tus propias skills y pruebas locales | Carpetas en `.agents/skills` |
| Añadir alguna skill curada a tu entorno local | `$skill-installer` |
| Repartir skills a otras personas, o juntarlas con un conector | Un plugin |

Un detalle práctico: las skills sueltas funcionan en la app de escritorio de ChatGPT, en Codex CLI y en la extensión del editor, pero **la extensión del editor no admite plugins**. Si trabajas desde el editor, las carpetas son la vía segura.

## ¿Qué es agents/openai.yaml?

Un archivo opcional dentro de la carpeta de la skill para la información que se ve en la app de escritorio de ChatGPT, la política de invocación y las dependencias de herramientas:

```yaml
interface:
  display_name: "Nombre visible"
  short_description: "Descripción corta para la interfaz"
  icon_small: "./assets/small-logo.svg"
  icon_large: "./assets/large-logo.png"
  brand_color: "#3B82F6"
  default_prompt: "Prompt por defecto al invocar la skill"

policy:
  allow_implicit_invocation: false

dependencies:
  tools:
    - type: "mcp"
      value: "miServidor"
      description: "Servidor MCP que necesita la skill"
      transport: "streamable_http"
      url: "https://ejemplo.com/mcp"
```

La opción más útil es `allow_implicit_invocation`, que por defecto está en `true`. Puesta en `false`, Codex no activa la skill por su cuenta y solo se usa cuando la llamas con `$`. Tiene sentido en skills que hacen algo con efectos, como publicar o enviar, donde prefieres decidir tú el momento.

Y aquí está el fallo que más tiempo hace perder a quien llega desde Claude Code: `disable-model-invocation` es un campo de Claude Code y **no aparece en la documentación de skills de Codex**. Lo que esa documentación da para lo mismo es `allow_implicit_invocation: false` en este archivo. Si pensabas que una skill estaba bloqueada con el campo de Claude Code, compruébalo.

## ¿Cómo desactivo una skill sin borrarla?

Con entradas `[[skills.config]]` en `~/.codex/config.toml`:

```toml
[[skills.config]]
name = "nombre-de-la-skill"
enabled = false
```

Cada entrada lleva un solo selector: `path`, con la ruta absoluta a un `SKILL.md` concreto, o `name`, que afecta a todas las skills con ese nombre. Si varias entradas encajan con la misma skill, gana la última. Para apagar de golpe las skills incluidas en Codex dentro de un proyecto, `[skills.bundled]` con `enabled = false` en un `.codex/config.toml` de confianza. Reinicia Codex después de tocar la configuración.

## ¿Funcionan las skills en Codex Cloud?

No lo des por hecho antes de montar un proceso encima. La documentación de skills no menciona Codex Cloud: la disponibilidad que declara para las skills sueltas es la app de escritorio de ChatGPT, Codex CLI y la extensión del editor.

Además, hay un [informe abierto desde el 8 de octubre de 2026](https://github.com/openai/codex/issues/52266) de que Codex Cloud no descubre las skills del repositorio en `.agents/skills`. Otras tres personas lo confirman en el hilo, la última el 22 de diciembre, y una más describe un problema parecido con las skills personales. OpenAI no ha respondido en el hilo.

Mientras siga así, en la nube no cuentes con la activación automática. Si necesitas una skill allí, señálale el archivo en el prompt y pídele que siga ese proceso.

## Las seis skills de Scale It en Codex

| Servicio | Skill | Invocarla a mano | Descargar |
|---|---|---|---|
| SEO | [brief-seo-b2b](/blog/skill-seo-para-ia) | `$brief-seo-b2b` | [SKILL.md](/skills/brief-seo-b2b/SKILL.md) · [.zip](/skills/brief-seo-b2b.zip) |
| Outbound | [secuencia-outbound](/blog/skill-outbound-para-ia) | `$secuencia-outbound` | [SKILL.md](/skills/secuencia-outbound/SKILL.md) · [.zip](/skills/secuencia-outbound.zip) |
| Influencers | [seleccion-creadores](/blog/skill-influencers-para-ia) | `$seleccion-creadores` | [SKILL.md](/skills/seleccion-creadores/SKILL.md) · [.zip](/skills/seleccion-creadores.zip) |
| Paid media | [auditoria-paid-b2b](/blog/skill-paid-media-para-ia) | `$auditoria-paid-b2b` | [SKILL.md](/skills/auditoria-paid-b2b/SKILL.md) · [.zip](/skills/auditoria-paid-b2b.zip) |
| Agentes de IA | [spec-agente-ia](/blog/skill-disenar-agentes-de-ia) | `$spec-agente-ia` | [SKILL.md](/skills/spec-agente-ia/SKILL.md) · [.zip](/skills/spec-agente-ia.zip) |
| CRM y RevOps | [diagnostico-crm](/blog/skill-crm-revops-para-ia) | `$diagnostico-crm` | [SKILL.md](/skills/diagnostico-crm/SKILL.md) · [.zip](/skills/diagnostico-crm.zip) |

Las seis de una vez, en la carpeta compartida:

```bash
for s in brief-seo-b2b secuencia-outbound seleccion-creadores auditoria-paid-b2b spec-agente-ia diagnostico-crm; do
  mkdir -p ~/.agents/skills/$s
  curl -fsSL https://www.growth-scaleit.com/skills/$s/SKILL.md -o ~/.agents/skills/$s/SKILL.md
done
```

Al quedar en `~/.agents/skills`, también las leen Gemini CLI y GitHub Copilot, como se explica con sus fuentes oficiales en el apartado "¿Dónde está la carpeta de skills de Codex?". Si buscas más, el [catálogo de skills de marketing por caso de uso](/blog/catalogo-skills-marketing-b2b) reúne el resto.

Una skill le da a Codex el criterio y el formato de un trabajo, pero sigue haciendo falta que alguien abra la sesión y lo pida. Si lo que quieres es algo que corra solo, eso es otra cosa, y empieza por decidir [qué procesos conviene dar a un agente y cuáles no](/blog/que-procesos-dar-a-un-agente). Un ejemplo montado de principio a fin está en [el agente de IA para responder emails de ventas](/blog/agente-ia-responder-emails-ventas), y es parte de lo que hacemos en [agentes de IA](/servicios/agentes-de-ia).

## ¿Qué hacer si una skill no aparece?

- **No has reiniciado.** Codex detecta los cambios solo, pero la documentación indica que, si una skill nueva o editada no sale, hay que reiniciar Codex.
- **Está en una carpeta antigua.** Muévela de `~/.codex/skills` a `~/.agents/skills`.
- **El nombre no coincide con la carpeta.** La [especificación de agent skills](https://agentskills.io/specification) exige que sean iguales.
- **Al `SKILL.md` le falta `name` o `description`**, que son los dos campos obligatorios.
- **Hay demasiadas skills** y la tuya quedó fuera del listado inicial. Codex avisa cuando pasa.
- **El nombre no dice qué hace.** Desde la 0.176.0 Codex no ve la descripción por defecto. Prueba con `$nombre`: si así funciona, renómbrala o recupera las descripciones con `omit_skill_descriptions = false`.
- **Tiene `allow_implicit_invocation` en `false`** en su `openai.yaml`, así que solo se activa a mano.
- **Estás en la nube.** Mira el apartado de Codex Cloud de más arriba.

## Preguntas frecuentes

**¿Dónde está la carpeta de skills de Codex?**
Las personales van en `~/.agents/skills` y las del proyecto, en `.agents/skills` dentro del repositorio. `~/.codex/skills` sigue funcionando por compatibilidad, pero la documentación actual ya no la usa.

**¿Cómo se crea una skill en Codex?**
Con `$skill-creator`, que te pregunta qué debe hacer, o a mano: una carpeta con un `SKILL.md` que lleve `name` y `description` en el frontmatter y las instrucciones debajo.

**¿Qué diferencia hay entre una skill y AGENTS.md?**
AGENTS.md contiene las instrucciones del proyecto, y según la [documentación de AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md), Codex lo lee antes de hacer cualquier trabajo. Una skill es un proceso concreto que se carga solo cuando la tarea lo pide.

**¿Puedo usar en Codex las skills que ya tengo en Claude Code?**
Sí, el formato es el mismo: copia la carpeta de `~/.claude/skills` a `~/.agents/skills`. Para bloquear la activación automática, el campo que documenta Codex es `allow_implicit_invocation: false` en `agents/openai.yaml`, no el `disable-model-invocation` de [Claude Code](/blog/skills-en-claude).

**¿Las skills consumen contexto aunque no se usen?**
Solo su nombre y su ruta, y las descripciones si las activas. Todo junto tiene un techo del 2 % de la ventana de contexto u 8.000 caracteres. El resto se carga cuando se activan.

## Toda la serie

**Las skills**, una por servicio:

- [SEO: brief-seo-b2b](/blog/skill-seo-para-ia)
- [Outbound: secuencia-outbound](/blog/skill-outbound-para-ia)
- [Influencers: seleccion-creadores](/blog/skill-influencers-para-ia)
- [Paid media: auditoria-paid-b2b](/blog/skill-paid-media-para-ia)
- [Agentes de IA: spec-agente-ia](/blog/skill-disenar-agentes-de-ia)
- [CRM y RevOps: diagnostico-crm](/blog/skill-crm-revops-para-ia)

**Cómo instalarlas**, una guía por herramienta, y la [comparativa de asistentes con skills](/blog/comparativa-asistentes-ia-con-skills):

[Claude](/blog/skills-en-claude) · **Codex** · [ChatGPT](/blog/skills-en-chatgpt) · [Gemini](/blog/skills-en-gemini) · [Cursor](/blog/skills-en-cursor) · [GitHub Copilot](/blog/skills-en-github-copilot) · [Microsoft 365 Copilot](/blog/skills-en-copilot-microsoft-365) · [Perplexity](/blog/skills-en-perplexity) · [Grok](/blog/skills-en-grok) · [Qwen](/blog/skills-en-qwen) · [GLM](/blog/skills-en-glm) · [DeepSeek](/blog/skills-en-deepseek)
