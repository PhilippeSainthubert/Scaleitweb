---
title: "Skills en Qwen: Qwen Code, QwenWork y Claude Code comparados"
description: "Dónde funcionan las skills con Qwen: Qwen Code, QwenWork, Claude Code con modelos Qwen y la app. Carpetas, precios de diciembre de 2026 y cuál elegir."
pubDate: 2026-12-21
author: "Philippe Saint-Hubert"
cluster: "agentes-de-ia"
tags: ["skills", "Qwen", "Qwen Code", "QwenWork", "Claude Code"]
---

Sí, hay skills en Qwen, pero no en un solo sitio: Qwen Code, el agente de terminal de Qwen, lee carpetas con un `SKILL.md` igual que Claude Code, y QwenWork, la plataforma de trabajo de Alibaba Cloud, tiene su propio mercado de skills. Si ya tienes skills escritas, lo más rápido es Qwen Code o Claude Code con modelos Qwen; si quieres skills hechas sin tocar la terminal, QwenWork.

Lo que no encontrarás es una pantalla para subir tu `SKILL.md` en la app de chat de Qwen. Abajo tienes las cuatro opciones comparadas, con los datos sacados hoy, 21 de diciembre de 2026, de la documentación oficial.

## ¿Dónde se pueden usar skills con Qwen?

| Herramienta | Para qué sirve | Precio de entrada (diciembre de 2026) | Punto fuerte | Punto débil |
|---|---|---|---|---|
| [Qwen Code](https://qwenlm.github.io/qwen-code-docs/en/users/features/skills/) | Agente de terminal que carga skills de tus carpetas | Su documentación no publica precio de la herramienta; pagas el modelo (ver abajo) | Lee `.qwen/skills` y `.agents/skills` sin configurar nada | Terminal y Node.js 22 o superior |
| [QwenWork](https://www.alibabacloud.com/help/en/qwenwork/skills-2) | Plataforma de productividad con mercado de skills | Plan Free a 0 $; Plus a 20 $ al mes ([precios](https://www.alibabacloud.com/help/en/qwenwork/personal-benefits)) | Skills listas para instalar desde un mercado | Su ayuda de skills no explica cómo subir un `SKILL.md` propio |
| [Claude Code con modelos Qwen](https://www.alibabacloud.com/help/en/model-studio/claude-code) | Claude Code como herramienta y Qwen como modelo | Pago por uso en Model Studio o Coding Plan Pro a 50 $ al mes | Tus skills de `~/.claude/skills` funcionan tal cual | Dependes de dos productos y de que los nombres de modelo no cambien |
| App de Qwen (chat) | Asistente de chat para el público general | No revisado | Alcance de público | No documenta cómo añadir tus propias skills |

## ¿Qué es una skill en Qwen Code y dónde se guarda?

Una skill en Qwen Code es una carpeta con un archivo `SKILL.md` en la raíz, y el agente decide solo cuándo usarla. La [documentación de skills de Qwen Code](https://qwenlm.github.io/qwen-code-docs/en/users/features/skills/) lo dice así: "Skills are **model-invoked**", es decir, el modelo elige según tu petición y la descripción de la skill.

Las carpetas que lee:

| Nivel | Carpetas | Para qué |
|---|---|---|
| Proyecto | `.qwen/skills/` y `.agents/skills/` | Skills que compartes con el equipo vía git |
| Personal | `~/.qwen/skills/` y `~/.agents/skills/` | Tus skills, en todos los proyectos |
| Directorios propios | Los que pongas en `skills.directories` | Reutilizar carpetas de otros agentes |
| Extensión | La carpeta `skills/` de cada extensión | Skills que trae una extensión instalada |

Cuando dos skills se llaman igual, gana la primera que encuentra en este orden: proyecto, personal (incluidos los directorios propios), extensión y las que vienen incluidas. Dentro de un mismo nivel, según esa misma página, "the one in `.qwen/skills/` wins" frente a `.agents/skills/`.

Del frontmatter valida tres campos: `name`, una cadena no vacía con letras, números, `_`, `:`, `.` o `-`; `description`, no vacía; y `priority`, opcional, que solo cambia el orden en el listado de `/skills`. Un detalle que rompe skills copiadas de otros agentes: Qwen Code lee el campo `allowedTools`, y la [versión en chino de la misma página](https://qwenlm.github.io/qwen-code-docs/zh/users/features/skills/) avisa de que el `allowed-tools` escrito para otros agentes se ignora.

## ¿Cómo se instala y se usa una skill en Qwen Code?

Cuatro pasos, todos de terminal.

1. **Instala Qwen Code.** Su [guía de inicio](https://qwenlm.github.io/qwen-code-docs/en/users/quickstart/) pide Node.js 22 o superior y da la instalación manual: `npm install -g @qwen-code/qwen-code@latest`. Se arranca con `qwen` dentro de la carpeta del proyecto.
2. **Elige cómo pagas el modelo.** La primera vez te pide autenticarte. La [página de autenticación](https://qwenlm.github.io/qwen-code-docs/en/users/configuration/auth/) ofrece cuenta de Qwen con suscripción Plus o Pro, QwenCloud, Alibaba ModelStudio, proveedores externos como DeepSeek o Z.AI, y un proveedor propio.
3. **Copia la skill en su carpeta.** Por ejemplo, `mkdir -p .qwen/skills/mi-skill` y dentro el `SKILL.md`. No hace falta reiniciar: en una sesión normal la lista se refresca sola tras un breve retraso, salvo en el modo Bare, donde sí hay que reiniciar.
4. **Úsala.** El agente la carga cuando tu petición encaja con la descripción, o la llamas a mano con `/<nombre-de-la-skill>`. El comando `/skills` abre el panel para buscarlas, activarlas o desactivarlas. Ojo si vienes de una versión anterior: `/skills <nombre>` ya no ejecuta la skill, solo abre el panel.

Si una skill no aparece, `qwen --debug` muestra los errores de carga. El fallo más común es el YAML: la primera línea tiene que ser `---` y el bloque tiene que cerrarse con otro `---`, sin tabuladores.

## ¿Puedo usar en Qwen las skills que ya tengo en Claude Code?

Sí, de dos maneras. La primera es decirle a Qwen Code que lea la carpeta de Claude Code: `~/.claude/skills` no la descubre por sí solo, pero la documentación da como ejemplo añadirla a `skills.directories` en la configuración de Qwen Code:

```json
{
  "skills": {
    "directories": ["~/.claude/skills"]
  }
}
```

Esas skills cuentan como personales, así que la propia página pide apuntar solo a carpetas que controles. Si usas el estándar abierto en `.agents/skills`, ni eso: Qwen Code ya lo lee.

La segunda es quedarte en Claude Code y cambiar solo el modelo. La [guía de Model Studio para Claude Code](https://www.alibabacloud.com/help/en/model-studio/claude-code) documenta variables como `ANTHROPIC_BASE_URL` y `ANTHROPIC_AUTH_TOKEN` para tres modos de cobro: Token Plan, pago por uso y Coding Plan. El de Coding Plan apunta a `https://coding-intl.dashscope.aliyuncs.com/apps/anthropic`. La clave tiene que ser del mismo tipo que la dirección: su FAQ atribuye el error 401 `invalid_api_key` a mezclarlas. Los nombres de modelo cambian a menudo, así que cópialos de esa página el día que lo montes. Es el mismo esquema que explicamos para [usar tus skills con DeepSeek desde Claude Code](/blog/skills-en-deepseek) y [con GLM](/blog/skills-en-glm), y las carpetas de Claude Code están en [skills en Claude](/blog/skills-en-claude).

## ¿Qué ofrece QwenWork con sus skills?

QwenWork es otra cosa: una plataforma de productividad integrada con la mensajería de empresa, con generación de contenido, búsqueda web, herramientas de oficina y tareas programadas, según su [página de producto](https://www.alibabacloud.com/help/en/qwenwork/). Su [ayuda de skills](https://www.alibabacloud.com/help/en/qwenwork/skills-2) las define como "reusable professional capabilities" y deja clara una limitación: "A Skill defines a method; it cannot supply missing business context."

En escritorio se entra por **Skills & extensions → Skills**, con dos pestañas: **Skill market** para explorar e **Installed** para las instaladas. Antes de instalar, **View details** enseña qué hace cada una. Una skill instalada se añade al espacio de trabajo activo, personal o de organización, y se puede activar en una sesión nueva o en una existente. El agente puede elegirla solo o la puedes lanzar a mano.

Para subir una skill propia, esa ayuda no da pasos. Lo más cercano es una guía de [Alibaba Cloud RPA](https://help.aliyun.com/en/rpa/getting-started/develop-skills-for-qwenwork), pero es un caso de ejemplo y remite a Qwen Work de [qwenwork.cn](https://qwenwork.cn), la versión china, no al QwenWork internacional de alibabacloud.com: se crea la skill en su consola sobre flujos publicados como herramientas MCP y se instala en QwenWork con una URL que caduca en una hora o con un `SKILL.zip`. Pide un robot de servicio con Elastic Desktop Service. Es un camino de empresa, no para probar una skill una tarde.

## ¿Y la app de chat de Qwen?

El 3 de junio de 2026, Alibaba anunció en su [blog](https://www.alibabacloud.com/blog/qwen-app-opens-its-ecosystem-to-third-party-agents-kfc-luckin-coffee-and-mixue-among-early-partners_603205) que la app de Qwen "will open its ecosystem to third-party agents and skills", con marcas como KFC o Luckin Coffee como primeros socios. Ese artículo no explica cómo un usuario añade una skill propia ni quién puede hacerlo. Para un equipo de marketing B2B, hoy no es la vía.

## ¿Cuánto cuesta usar skills con Qwen?

Depende de quién ponga el modelo. Precios oficiales consultados hoy, en dólares:

| Opción | Precio | Fuente |
|---|---|---|
| `qwen3.8-flash` por uso (Singapur) | 0,15 $ entrada y 0,47 $ salida por millón de tokens | [Precios de Model Studio](https://www.alibabacloud.com/help/en/model-studio/model-pricing) |
| `qwen4-max` por uso (Singapur) | 1,5 $ entrada y 4,5 $ salida por millón de tokens | [Precios de Model Studio](https://www.alibabacloud.com/help/en/model-studio/model-pricing) |
| Coding Plan Pro | 50 $ al mes, con 6.000 peticiones cada 5 horas, 45.000 por semana y 90.000 al mes | [Coding Plan](https://www.alibabacloud.com/help/en/model-studio/coding-plan) |
| QwenWork Plus | 20 $ al mes, con 2.000 créditos mensuales | [Planes de QwenWork](https://www.alibabacloud.com/help/en/qwenwork/personal-benefits) |

Tres matices antes de pagar. La [cuota gratuita de Model Studio](https://www.alibabacloud.com/help/en/model-studio/new-free-quota) es, en sus palabras, "typically 1 million tokens" por modelo, dura 90 días, solo vale en Singapur y ya no se da a usuarios nuevos en modelos como `qwen-plus` o `qwen3-max`. El Coding Plan no admite reembolso y prohíbe usar la clave fuera de herramientas de programación, así que no sirve para alimentar un flujo de n8n. Y el plan Lite del Coding Plan dejó de venderse el 20 de marzo de 2026.

Para una skill de texto, como un brief o una especificación, empieza por el modelo rápido por uso y sube solo si la comparación lo pide.

## ¿Cuál elegir según tu caso?

- **Ya tienes skills en Claude Code y quieres probar Qwen:** Claude Code con la API de Model Studio. No mueves nada y vuelves atrás quitando variables.
- **Quieres el agente nativo de Qwen y un equipo que comparta skills por git:** Qwen Code con `.qwen/skills` o `.agents/skills` en el repositorio.
- **Programas a diario y el volumen es alto:** Coding Plan Pro, sabiendo que la clave solo vale en herramientas de programación.
- **Tu equipo no usa terminal y le valen skills hechas:** QwenWork, empezando por el plan Free.
- **Necesitas una skill propia en QwenWork para un proceso de empresa:** la vía RPA, con su coste de infraestructura. Antes de eso, valora si no es un agente en toda regla: lo explicamos en [qué procesos conviene dar a un agente](/blog/que-procesos-dar-a-un-agente).

Pase lo que pase, tus datos van a los servidores de Alibaba Cloud. Las candidatas más claras para probar son las skills sin datos personales, como [clusters-keywords-b2b](/skills/clusters-keywords-b2b/SKILL.md), [spec-workflow-n8n-desde-proceso](/skills/spec-workflow-n8n-desde-proceso/SKILL.md) o [generar-llms-txt](/skills/generar-llms-txt/SKILL.md). Pásale cinco casos reales a Qwen y a tu modelo actual con la misma skill y mira, sobre todo, si pide lo que falta o lo rellena con suposiciones.

## Preguntas frecuentes

**¿Qwen tiene skills?**
Sí. Qwen Code carga skills desde carpetas con un `SKILL.md`, y QwenWork tiene un mercado de skills. La app de chat no documenta cómo añadir las tuyas.

**¿Dónde se guardan las skills de Qwen Code?**
En `~/.qwen/skills/` o `~/.agents/skills/` las personales, y en `.qwen/skills/` o `.agents/skills/` las del proyecto. Puedes añadir otras carpetas con `skills.directories`.

**¿Cómo se usa una skill en Qwen Code?**
El agente la elige solo según la descripción, o la llamas con `/<nombre-de-la-skill>`. El comando `/skills` abre el panel.

**¿Sirven las skills de Claude en Qwen?**
Sí, con el mismo `SKILL.md`. Añade `~/.claude/skills` a `skills.directories` de Qwen Code, o usa Claude Code con modelos Qwen. Si llevan `allowed-tools`, cámbialo a `allowedTools`.

**¿Cuánto cuesta Qwen Code?**
Su documentación no le pone precio a la herramienta: pagas el modelo, por uso en Model Studio, con el Coding Plan Pro a 50 $ al mes o con la suscripción de tu cuenta de Qwen.

## Cómo lo vemos

Qwen Code es hoy la forma más directa de usar skills con Qwen, y su compatibilidad con `.agents/skills` hace que una skill bien escrita sirva igual en varias herramientas. Si quieres comparar con el resto antes de decidir, están [los ocho asistentes con skills](/blog/comparativa-asistentes-ia-con-skills), [skills en ChatGPT](/blog/skills-en-chatgpt) y [skills en Microsoft 365 Copilot](/blog/skills-en-copilot-microsoft-365). Para diseñar la skill antes de escribirla está [spec-agente-ia](/blog/skill-disenar-agentes-de-ia). Y si el trabajo tiene que salir solo, sin que nadie lo pida, eso ya es un agente: es lo que montamos en [agentes de IA](/servicios/agentes-de-ia).
