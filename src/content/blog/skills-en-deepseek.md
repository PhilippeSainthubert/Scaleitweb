---
title: "Skills para DeepSeek: dónde se instalan y cómo usar las tuyas"
description: "DeepSeek Harness lee skills desde carpetas .agents/skills, y su API compatible te deja usar las mismas desde Claude Code. Rutas, configuración y precios."
pubDate: 2026-09-15
updatedDate: 2026-11-30
author: "Philippe Saint-Hubert"
cluster: "agentes-de-ia"
tags: ["skills", "DeepSeek", "DeepSeek Harness", "Claude Code"]
---

Sí, hay skills para DeepSeek, y hay dos caminos. El propio es DeepSeek Harness, el agente que publica DeepSeek: lee skills del disco, con el mismo archivo `SKILL.md` del formato abierto, en carpetas como `<projectRoot>/.agents/skills`. El otro es su API compatible con el formato de Anthropic, que te deja seguir en Claude Code, con las skills que ya tienes, y poner DeepSeek como modelo que las ejecuta.

Lo que no existe es una pantalla de skills en la app de chat de DeepSeek. Las dos rutas de abajo son de terminal, con los datos sacados hoy, 30 de noviembre de 2026, de la documentación oficial.

| Camino | Dónde viven las skills | Qué necesitas | Cuándo te interesa |
|---|---|---|---|
| [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) (`dsh`) | Carpetas del proyecto y del usuario, con `SKILL.md` | Node.js y el paquete `@deepseek-ai/dsh` | Quieres el agente de DeepSeek, sin depender de otra herramienta |
| [API compatible con Anthropic](https://api-docs.deepseek.com/guides/anthropic_api) | Donde ya las tengas: `~/.claude/skills` y las del proyecto | Una clave de la plataforma de DeepSeek | Ya trabajas con Claude Code y solo quieres cambiar de modelo |

## ¿Dónde van las skills en DeepSeek Harness?

En carpetas que el agente escanea por orden de prioridad. DeepSeek Harness es, según su repositorio, "an open-source agent harness developed by DeepSeek AI", con licencia MIT, y su [documentación del subsistema de skills](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/subsystems/skills.md) publica la tabla de rutas:

| Prioridad | Origen | Carpeta |
|---|---|---|
| 100 | `project-dsh` | `<projectRoot>/.dsh/skills` |
| 200 | `project-agents` | `<projectRoot>/.agents/skills` |
| 300 | `custom` | `Config.customSkillDirs` |
| 400 | `user-dsh` | `<dshHome>/skills` |
| 500 | `user-agents` | `<agentsHome>/skills` |
| 600 | `bundled` | `Config.bundledSkillDir` cuando está configurado |

Antes de montar nada encima, el dato que cambia la decisión: el propio repositorio marca el proyecto como developer preview. Para probar skills vale; para un proceso del que dependa alguien, todavía no.

Dos cosas que conviene leer bien de esa tabla. Las dos primeras filas son rutas literales dentro de tu repositorio, y el proyecto lo determina el antecesor más cercano que tenga un `.git`; si no hay ninguno, la carpeta actual. Las dos de usuario la documentación las nombra con variables, `<dshHome>` y `<agentsHome>`, así que la ruta exacta de tu máquina la da tu instalación, no este artículo.

El formato admite dos patrones: carpeta con `<nombre>/SKILL.md`, o archivo plano `<nombre>.md`. Nada de subcarpetas anidadas, porque la propia documentación avisa de que "Nested recursive `**/SKILL.md` discovery is not supported". Los nombres van en kebab-case, con el patrón `^[a-z0-9]+(?:-[a-z0-9]+)*$`, y del frontmatter el proveedor local lee dos claves, `disable-model-invocation` y `user-invocable`, que si no están valen `true`. El modelo las carga con una herramienta llamada `skill`, que valida el nombre antes de leer el contenido completo.

Es el mismo reparto que en [las skills de Claude Code](/blog/skills-en-claude): una carpeta de proyecto para lo que comparte el equipo y una de usuario para lo tuyo.

## ¿Cómo instalo una skill en DeepSeek Harness?

Cuatro pasos, y el tercero es el que la gente se salta.

1. **Arranca el harness.** Con Node.js instalado, `npx @deepseek-ai/dsh web` levanta la interfaz web en `http://127.0.0.1:3080` y la abre en el navegador. En sesiones por SSH no se abre sola, y existe `--no-open` para arrancar el servidor sin navegador.
2. **Crea la carpeta.** Dentro del repositorio donde vas a trabajar, `mkdir -p .agents/skills/mi-skill`. Esa ruta es la de prioridad 200 de la tabla.
3. **Deja un `SKILL.md` con nombre y descripción.** La descripción es el disparador: es lo que el modelo ve antes de decidir si abre la skill, no documentación interna. Si no distingue tu caso de otro, la skill no se activará.
4. **Comprueba que aparece.** No hace falta reiniciar para cada cambio: el proveedor local vigila las carpetas de skills y detecta altas, bajas y modificaciones.

Un aviso del propio diseño: cuando el mismo nombre de skill está en dos sitios, gana la capa más cercana, y dentro de una capa decide el orden de prioridad de la tabla. Si cambias una skill y no ves el cambio, busca el duplicado antes de tocar el archivo.

## ¿Cómo uso mis skills con DeepSeek desde Claude Code?

Apuntando Claude Code a la API de DeepSeek. Claude Code sigue siendo quien lee tus archivos, carga las skills de `~/.claude/skills` y gestiona las herramientas; lo que cambia es quién razona sobre todo eso. Su [página de integración con Claude Code](https://api-docs.deepseek.com/quick_start/agent_integrations/claude_code/) pide Node.js 18 o superior y publica estas variables:

```bash
export ANTHROPIC_BASE_URL=https://api.deepseek.com/anthropic
export ANTHROPIC_AUTH_TOKEN=<tu clave de DeepSeek>
export ANTHROPIC_MODEL=deepseek-flash[1m]
export ANTHROPIC_DEFAULT_OPUS_MODEL=deepseek-flash[1m]
export ANTHROPIC_DEFAULT_SONNET_MODEL=deepseek-flash[1m]
export ANTHROPIC_DEFAULT_HAIKU_MODEL=deepseek-flash
export CLAUDE_CODE_SUBAGENT_MODEL=deepseek-flash
export CLAUDE_CODE_EFFORT_LEVEL=max
export CLAUDE_CODE_AUTO_COMPACT_WINDOW=786432
```

Si no fijas modelo, hay correspondencia automática. La [guía de su API en formato Anthropic](https://api-docs.deepseek.com/guides/anthropic_api) lo dice así: "Models starting with claude-opus are mapped to `deepseek-v4-pro`" y "Models starting with claude-haiku or claude-sonnet are mapped to `deepseek-flash`". Ojo con la primera, porque esa petición se factura al precio del modelo caro.

Los nombres de modelo cambian con cada versión, así que cópialos de esa página el día que lo montes y no de aquí.

## ¿Cómo lo alterno con Claude sin tocar la configuración?

Con un alias. Guarda la clave en una variable, por ejemplo `DEEPSEEK_API_KEY`, y añade esto a tu `~/.zshrc` o `~/.bashrc`:

```bash
alias claude-deepseek='ANTHROPIC_BASE_URL=https://api.deepseek.com/anthropic ANTHROPIC_AUTH_TOKEN=$DEEPSEEK_API_KEY claude'
```

Con `claude` sigues con tu configuración normal y con `claude-deepseek` abres una sesión con DeepSeek. No mezcles este método con un bloque `env` en `settings.json`, como el que se usa para [GLM](/blog/skills-en-glm): tendrías dos configuraciones compitiendo.

## ¿Y si mis skills están en Codex?

También hay ruta oficial, y no pasa por la API de Anthropic. DeepSeek publica una [integración con Codex](https://api-docs.deepseek.com/quick_start/agent_integrations/codex/) que usa su soporte de la Responses API: un script de instalación de una línea, o la configuración a mano en `~/.codex/config.toml` con `model_provider = "deepseek"`, `base_url = "https://api.deepseek.com/"` y `wire_api = "responses"`. Sobre el script, la página dice: "Setup script 1.5.0 enables Alpha Search by default for both `deepseek-flash` and `deepseek-v4-pro`. It requires Codex 0.164 or later". La página ata ese mínimo al script 1.5.0, y el catálogo `models.json` que incluye esa misma página declara `"minimal_client_version": "0.164.0"` tanto para `deepseek-flash` como para `deepseek-v4-pro`, así que la configuración a mano pide la misma versión. La clave tiene que empezar por `sk-`.

Las skills las sigue cargando Codex desde sus carpetas, igual que antes. Si no sabes cuáles son, están en [skills en Codex](/blog/skills-en-codex).

## ¿Cuánto cuesta usar skills con DeepSeek?

Por uso, sin suscripción, y con dos tramos horarios. Precios de la [página oficial de precios](https://api-docs.deepseek.com/quick_start/pricing/) consultada hoy, 30 de noviembre de 2026, en dólares por millón de tokens:

| Modelo | Entrada con acierto de caché | Entrada sin acierto | Salida |
|---|---|---|---|
| `deepseek-flash` | 0,003 / 0,006 $ | 0,15 / 0,3 $ | 0,6 / 1,2 $ |
| `deepseek-v4-pro` | 0,022 / 0,044 $ | 0,66 / 1,32 $ | 1,98 / 3,96 $ |

El primer número es la tarifa fuera de hora punta y el segundo la de hora punta, que es el doble. La ventana la define la propia página: "Peak hours are 01:00 - 04:00 and 06:00 - 10:00 UTC, Monday through Friday, excluding Chinese public holidays". Los dos modelos figuran con 1M de contexto.

Para una skill de texto, como un brief o una especificación, la diferencia entre los dos modelos es de más de tres veces en la salida. Merece la pena probar primero con el rápido.

## ¿Funciona la búsqueda web?

Sí, y está documentada: "The DeepSeek API natively supports the Web Search feature in Claude Code". Cuando el modelo decide que la pregunta necesita buscar, invoca la herramienta y la búsqueda va por DeepSeek.

El matiz es de factura. La misma página aclara que resumir lo recuperado genera peticiones de modelo adicionales, con su coste en tokens, pero que "The search requests themselves are not billed". Importa para skills como [brief-seo-b2b](/blog/skill-seo-para-ia), que rinden mucho más viendo los resultados reales.

## ¿Cómo comparo DeepSeek con Claude usando la misma skill?

Si vas a elegir modelo para una skill que usarás cientos de veces, haz una comparación a ciegas:

1. **Elige cinco casos reales** para la skill.
2. **Pásalos por los dos modelos** y guarda cada respuesta con una letra, A o B, sin indicar el modelo.
3. **Pide a alguien que no las generó** que elija la mejor de cada par, con los criterios que trae la propia skill. En [brief-seo-b2b](/blog/skill-seo-para-ia) y [secuencia-outbound](/blog/skill-outbound-para-ia) ya hay una lista "Antes de entregar, comprueba" que sirve de plantilla.
4. **Cuenta los resultados** y cruza la cifra con lo que ha costado cada ejecución en la consola de cada proveedor.

Lo que más conviene vigilar es si el modelo pide lo que falta o lo rellena con suposiciones. Un modelo que rellena produce respuestas que parecen completas y no lo son.

## ¿Qué pasa con los datos?

Con cualquiera de los dos caminos, tus peticiones y los archivos que el agente lea para responder salen a los servidores de DeepSeek. Su [política de privacidad](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html), actualizada el 10 de febrero de 2026, dice que "we directly collect, process and store your Personal Data in People's Republic of China", y que entre lo que recoge está "your text input, voice input, prompt, uploaded files". Léela antes de enviar datos personales de clientes o prospectos. Si son datos de la Unión Europea, revisa la base legal y las transferencias internacionales.

Por eso las candidatas claras son las skills sin datos personales: [brief-seo-b2b](/blog/skill-seo-para-ia) y [spec-agente-ia](/blog/skill-disenar-agentes-de-ia). Para [diagnostico-crm](/blog/skill-crm-revops-para-ia) o [auditoria-paid-b2b](/blog/skill-paid-media-para-ia), solo con datos agregados o anonimizados.

## Las seis skills de Scale It con DeepSeek

| Servicio | Skill | Invocarla a mano | Descargar |
|---|---|---|---|
| SEO | [brief-seo-b2b](/blog/skill-seo-para-ia) | `/brief-seo-b2b` | [SKILL.md](/skills/brief-seo-b2b/SKILL.md) · [.zip](/skills/brief-seo-b2b.zip) |
| Outbound | [secuencia-outbound](/blog/skill-outbound-para-ia) | `/secuencia-outbound` | [SKILL.md](/skills/secuencia-outbound/SKILL.md) · [.zip](/skills/secuencia-outbound.zip) |
| Influencers | [seleccion-creadores](/blog/skill-influencers-para-ia) | `/seleccion-creadores` | [SKILL.md](/skills/seleccion-creadores/SKILL.md) · [.zip](/skills/seleccion-creadores.zip) |
| Paid media | [auditoria-paid-b2b](/blog/skill-paid-media-para-ia) | `/auditoria-paid-b2b` | [SKILL.md](/skills/auditoria-paid-b2b/SKILL.md) · [.zip](/skills/auditoria-paid-b2b.zip) |
| Agentes de IA | [spec-agente-ia](/blog/skill-disenar-agentes-de-ia) | `/spec-agente-ia` | [SKILL.md](/skills/spec-agente-ia/SKILL.md) · [.zip](/skills/spec-agente-ia.zip) |
| CRM y RevOps | [diagnostico-crm](/blog/skill-crm-revops-para-ia) | `/diagnostico-crm` | [SKILL.md](/skills/diagnostico-crm/SKILL.md) · [.zip](/skills/diagnostico-crm.zip) |

Para la ruta de Claude Code, en su carpeta de usuario:

```bash
for s in brief-seo-b2b secuencia-outbound seleccion-creadores auditoria-paid-b2b spec-agente-ia diagnostico-crm; do
  mkdir -p ~/.claude/skills/$s
  curl -fsSL https://www.growth-scaleit.com/skills/$s/SKILL.md -o ~/.claude/skills/$s/SKILL.md
done
```

Para DeepSeek Harness, la misma orden cambiando la carpeta por la de prioridad 200 del proyecto:

```bash
for s in brief-seo-b2b secuencia-outbound seleccion-creadores auditoria-paid-b2b spec-agente-ia diagnostico-crm; do
  mkdir -p .agents/skills/$s
  curl -fsSL https://www.growth-scaleit.com/skills/$s/SKILL.md -o .agents/skills/$s/SKILL.md
done
```

## Preguntas frecuentes

**¿DeepSeek tiene skills?**
Sí. DeepSeek Harness, su agente de código abierto, tiene un subsistema de skills que lee archivos `SKILL.md` del disco. Y con su API en formato Anthropic puedes usar las skills que ya tengas en Claude Code con modelos de DeepSeek.

**¿Dónde se guardan las skills de DeepSeek?**
En DeepSeek Harness, en `<projectRoot>/.dsh/skills` y `<projectRoot>/.agents/skills` para el proyecto, más las carpetas de usuario que su documentación nombra como `<dshHome>/skills` y `<agentsHome>/skills`. Por la ruta de Claude Code, donde ya las tengas, en `~/.claude/skills`.

**¿Cómo creo una skill para DeepSeek?**
Creas una carpeta con el nombre en kebab-case dentro de `.agents/skills` y dentro un `SKILL.md` con nombre, descripción e instrucciones. También acepta un archivo plano `<nombre>.md`, pero no subcarpetas anidadas.

**¿Necesito una suscripción?**
No. La API de DeepSeek se paga por uso con una clave generada en su plataforma, y DeepSeek Harness es un proyecto con licencia MIT.

**¿Qué modelo usa si no configuro ninguno?**
Su documentación traduce los nombres de Claude: los que empiezan por `claude-opus` van a `deepseek-v4-pro`, y los de `claude-haiku` o `claude-sonnet`, a `deepseek-flash`.

**¿Es lo mismo que la app de DeepSeek?**
No. La app es un chat y no tiene una pantalla de skills. Las dos rutas de esta guía son de terminal, con tus archivos y tus herramientas.

## Cómo lo vemos

Una skill le da a DeepSeek el criterio y el formato de un trabajo, pero sigue haciendo falta que alguien la pida. Si el trabajo tiene que salir solo y a su hora, mira [qué procesos conviene dar a un agente y cuáles no](/blog/que-procesos-dar-a-un-agente). Y si lo que quieres es comparar herramientas antes de elegir, están [los ocho asistentes con skills](/blog/comparativa-asistentes-ia-con-skills) y el caso de [Perplexity, donde cada ejecución gasta créditos](/blog/skills-en-perplexity). Es parte de lo que hacemos en [agentes de IA](/servicios/agentes-de-ia).

## Toda la serie

**Las skills**, una por servicio:

- [SEO: brief-seo-b2b](/blog/skill-seo-para-ia)
- [Outbound: secuencia-outbound](/blog/skill-outbound-para-ia)
- [Influencers: seleccion-creadores](/blog/skill-influencers-para-ia)
- [Paid media: auditoria-paid-b2b](/blog/skill-paid-media-para-ia)
- [Agentes de IA: spec-agente-ia](/blog/skill-disenar-agentes-de-ia)
- [CRM y RevOps: diagnostico-crm](/blog/skill-crm-revops-para-ia)

**Cómo instalarlas**, una guía por herramienta:

[Claude](/blog/skills-en-claude) · [Codex](/blog/skills-en-codex) · [ChatGPT](/blog/skills-en-chatgpt) · [Gemini](/blog/skills-en-gemini) · [Cursor](/blog/skills-en-cursor) · [GitHub Copilot](/blog/skills-en-github-copilot) · [GLM](/blog/skills-en-glm) · [Perplexity](/blog/skills-en-perplexity) · **DeepSeek**
