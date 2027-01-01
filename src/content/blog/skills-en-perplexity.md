---
title: "Skills en Perplexity: qué son, cómo usarlas y cuánto cuestan"
description: "Perplexity sí tiene skills, pero viven dentro de Computer y gastan créditos. Cómo se usan, dónde se instalan, cómo crear una y qué cuesta cada tarea."
pubDate: 2026-11-30
updatedDate: 2027-01-01
author: "Philippe Saint-Hubert"
cluster: "agentes-de-ia"
tags: ["skills", "Perplexity", "agentes de IA", "Perplexity Computer"]
---

Sí, Perplexity tiene skills, y son el mismo archivo `SKILL.md` del formato abierto que usan Claude, ChatGPT o Gemini. Viven dentro de Perplexity Computer, no en el buscador: Computer las carga solo cuando tu petición encaja con su descripción, o cuando tú la nombras en el prompt, y cada tarea consume créditos.

Esa es la diferencia que decide si te interesa. En Claude o Gemini una skill entra en lo que ya pagas; en Perplexity pagas la suscripción más el consumo de cada tarea. Abajo tienes cómo se usan, dónde se instalan, cómo crear una y cuánto cuesta, con datos sacados hoy, 1 de enero de 2027, de la ayuda y las páginas de precios oficiales.

## ¿Cómo se usa una skill en Perplexity?

Hay tres formas, y la primera es la normal:

| Forma | Qué haces | Fuente |
|---|---|---|
| Automática | Escribes la tarea y Computer carga la skill si encaja. La ayuda dice que "they activate automatically when relevant during a conversation" | [How to use Computer Skills](https://www.perplexity.ai/help-center/en/articles/13914413-how-to-use-computer-skills) |
| Nombrándola | La pides en el prompt. Perplexity escribe que "Users can also directly specify which skills to use in the prompt" | [Self-improving skills](https://www.perplexity.ai/hub/blog/self-improving-skills) |
| Por plugin | Escribes `/` en el cuadro de mensaje y eliges el plugin en Plugins, lo que carga sus skills activas para esa tarea | [What is a skill](https://www.perplexity.ai/help-center/en/articles/2026102602-what-is-a-skill) |

La [academia de Perplexity](https://www.perplexity.ai/hub/academy/how-to-use-computer-skills) pone ejemplos de la segunda forma, como "Use the sales call prep skill to prepare for a meeting", y traza la frontera con un prompt largo: "Use a query for the task, and a Skill for the repeatable instructions behind it".

Lo que dispara la carga automática es la descripción. Según [What is a skill](https://www.perplexity.ai/help-center/en/articles/2026102602-what-is-a-skill), "It sees each installed skill by its name and description only, and loads the full instructions when it decides the skill fits the request". Y si no se carga cuando esperas, esa misma página da el arreglo: "the description usually needs clearer trigger phrases".

Un ejemplo de B2B: con una skill como [preparacion-reunion-comercial-b2b](/skills/preparacion-reunion-comercial-b2b) instalada, basta con escribir "prepara la reunión del jueves con esta empresa" y Computer investiga con fuentes siguiendo tu plantilla. Si lo que investigas es a la competencia, [mapa-posicionamiento-competencia](/skills/mapa-posicionamiento-competencia) encaja igual.

## ¿Dónde están las skills en Perplexity?

En la página Plugins de Computer: "Open it from **Plugins** in the sidebar, or go to perplexity.ai/computer/plugins", según la [ayuda de plugins](https://www.perplexity.ai/help-center/en/articles/2026100702-find-install-and-remove-plugins). La [ayuda de skills](https://www.perplexity.ai/help-center/en/articles/13914413-how-to-use-computer-skills) avisa del cambio de sitio: "The Skills page is now part of the Plugins page. Find installed skills on the Installed tab".

| Pestaña | Qué hay dentro |
|---|---|
| Discover | Los plugins, conectores y skills que publica Perplexity, agrupados por categoría |
| Organization | Lo que ha compartido tu organización, si perteneces a una |
| Installed | Lo tuyo, con un interruptor Enabled por skill |

Para instalar un plugin del catálogo pulsas Install, y sus skills quedan instaladas y activas al momento. Para dejar de usar una skill sin borrarla apagas su interruptor Enabled; Uninstall, según la ayuda, "removes that skill copy everywhere, including inside plugins".

Hay dos sitios más. Las skills de proyecto se suben en Project settings, Skills, y solo se aplican dentro de ese proyecto. En Enterprise, un administrador puede instalar una skill para todos los miembros desde Organization settings, Plugins and skills, y decidir quién puede subir o crear las suyas. Si usabas los antiguos Workflows, la ayuda indica que "Workflows were replaced by skills on September 23, 2026", y no todos se migraron.

## ¿Cómo se crea una skill en Perplexity?

Los dos caminos salen de Plugins y después Add custom:

1. **Create skill with Computer.** Describes la tarea en lenguaje normal y Computer te guía hasta tener la skill montada.
2. **Upload plugin or skill.** Subes un `.zip` con el `SKILL.md` en la raíz, o un `.md` suelto.

El formato es el del [estándar abierto de agent skills](https://agentskills.io): una carpeta con un `SKILL.md` que lleva metadatos e instrucciones. Según la [ayuda de skills](https://www.perplexity.ai/help-center/en/articles/13914413-how-to-use-computer-skills), el `name` va de 1 a 64 caracteres y no puede empezar ni acabar en guion ni llevar dos seguidos, y la `description` "can be up to 1,024 characters". Los límites de subida son 20 MB y 100 archivos, y un `.zip` tiene que seguir en 20 MB una vez descomprimido.

```markdown
---
name: resumen-llamada-ventas
description: Resume una llamada de ventas en decisiones, objeciones y siguientes pasos. Úsala cuando pidan el resumen o las notas de una reunión comercial.
---

## Instrucciones
1. ...
```

La ayuda no publica un tope de skills instaladas en Computer. Lo que sí hay es un tope por plugin: hasta 32 skills. Si ya tienes el proceso escrito en markdown, impórtalo; si tienes la skill hecha para ChatGPT, la plantilla y los pasos están en [cómo crear una skill en ChatGPT](/blog/crear-una-skill-en-chatgpt) y el archivo sirve aquí.

## ¿Cuánto cuesta usar skills en Perplexity?

La skill no cuesta nada; la tarea que la usa, sí. Según la [página de créditos](https://www.perplexity.ai/help-center/en/articles/13838041-how-credits-work-on-perplexity), "Computer credits are available to Pro and Max subscribers, including Enterprise Pro and Enterprise Max", y "Today, 100 credits equals $1". Las búsquedas normales no gastan: "Perplexity Ask searches do not consume credits".

| Plan | Precio | Créditos de Computer al mes | Bono de entrada |
|---|---|---|---|
| Free | 0 $ | Algunas cuentas tienen turnos gratis limitados | No |
| Pro | 17 $/mes facturado anualmente | Sin créditos mensuales: uso semanal incluido | 4.000 |
| Max | 167 $/mes facturado anualmente | 10.000 | 35.000 |
| Enterprise Pro | Desde 40 $/mes o 400 $/año por puesto | 500 | 8.000 |
| Enterprise Max | Sin precio en la ayuda consultada | 15.000 | 40.000 |

Los precios de Free, Pro y Max son los de la [página oficial](https://www.perplexity.ai/hub/pricing), que solo muestra el precio en anual. El de Enterprise Pro sale de la [ayuda de planes](https://www.perplexity.ai/help-center/en/articles/11187416-which-perplexity-subscription-plan-is-right-for-you), que dice "starts at $40/month or $400/year per seat". Los turnos gratis de algunas cuentas Free están en [What is Computer](https://www.perplexity.ai/help-center/en/articles/13837784-what-is-computer). Los bonos son de una sola vez y caducan a los 30 días, más o menos.

Lo que gasta una tarea depende de su complejidad y del ajuste de esfuerzo. La página de créditos da rangos orientativos:

| Tarea | Créditos | En dólares |
|---|---|---|
| Un dato rápido | 15 a 70 | 0,15 a 0,70 $ |
| Informe de investigación en varios pasos | 350 a 950 | 3,50 a 9,50 $ |
| Cuadro de mando con datos | 2.400 a 9.800 | 24 a 98 $ |

Sobre Pro hay que leer dos páginas. Perplexity [anunció el 25 de noviembre de 2026](https://www.perplexity.ai/hub/blog/perplexity-pro-now-includes-weekly-computer-usage) que Pro incluye uso de Computer cada semana, con un medidor en Settings, Usage and credits, y ese post limitaba el uso incluido al ajuste Light. La página de créditos dice ahora que Light, Standard, High, Ultra y Custom tiran de la misma bolsa semanal, y que los niveles altos la gastan antes. Cuando se acaba, Computer pasa a los créditos que tengas, o a la recarga automática si la tienes activada; si no, la sesión queda bloqueada hasta que compres créditos o se reinicie el uso incluido.

La lectura práctica: si tus skills son informes de investigación y las lanzas varias veces al día, Pro se queda corto y la comparación real es Max contra la Agent API.

## ¿Las skills de Perplexity se mejoran solas?

Sí, en un caso concreto. Perplexity publicó el 18 de noviembre de 2026 [cómo funciona](https://www.perplexity.ai/hub/blog/self-improving-skills): Brain, que define como "Computer's personalized self-improvement system", busca sesiones en las que una skill se quedó corta, propone un cambio, lo verifica y lo activa para las siguientes. Las skills de serie pasan además por revisión humana; las personales, por comprobaciones automáticas.

La letra pequeña del mismo post: "Personal skill improvement is now available to all US Max subscribers", activado por defecto y desactivable, con un tope de 10 skills creadas automáticamente por usuario. Si no estás en Max y en EE. UU., esto no es para ti.

Las cifras que da el fabricante sobre su propio producto: más de 80.000 skills personales para más de 20.000 usuarios entre el 1 de agosto y el 14 de noviembre, una caída del 11 % en la tasa de fallo de llamadas a herramientas en toda la actividad de Computer (un 7 % si se excluyen las ejecuciones en segundo plano) y un 7,6 % menos de insatisfacción. Tómalas como lo que son.

Si escribes skills para cualquier asistente, su post de ingeniería del 1 de mayo de 2026 sobre [cómo diseñan y mantienen sus skills](https://www.perplexity.ai/hub/blog/designing-refining-and-maintaining-agent-skills-at-perplexity) da dos presupuestos útiles, unos 100 tokens para la descripción y unos 5.000 para el cuerpo, y un aviso: "If your Skill is easy to write, it is probably too long or shouldn't exist".

## Skills en la Agent API: cuándo compensa

Cuando la skill no la lanza una persona en un chat, sino tu sistema. La [documentación](https://docs.perplexity.ai/docs/agent-api/skills) define tres tipos en el array `skills` de la petición:

- **builtin**: `office/pdf`, `office/docx`, `office/pptx` y `office/xlsx`, o `office` para las cuatro. Crean documentos desde cero; no editan los que subes.
- **inline**: una skill definida en la propia llamada, con `description` de hasta 1.024 bytes e `instructions` de hasta 65.536 bytes. Sin archivos ni dependencias.
- **custom**: un `.zip` con un único `SKILL.md` que subes a `/v1/skills` y llamas por su `id` (`skill_...`). Cada subida crea una versión inmutable; en producción, fija la versión en lugar de dejar `latest`.

Límites: 16 skills por petición, 500 personalizadas por proyecto, 32 MiB por paquete comprimido y descomprimido, y 100 archivos. Los scripts corren en un sandbox que "has network access and installs packages with `pip`", algo que la app de Gemini no admite.

Se paga por uso: `perplexity/sonar` cuesta 0,25 $ por millón de tokens de entrada y 2,50 $ de salida, según la [página de modelos](https://docs.perplexity.ai/docs/agent-api/models), y las herramientas van aparte según la [página de precios](https://docs.perplexity.ai/getting-started/pricing): 0,0025 $ por búsqueda web, 0,0005 $ por lectura de URL y 0,03 $ por cada bloque empezado de 20 minutos de sandbox.

## Perplexity frente a ChatGPT, Claude y Gemini

| Herramienta | Para qué sirve con skills | Precio de entrada (ene. 2027) | Punto fuerte | Punto débil |
|---|---|---|---|---|
| Perplexity Computer | Investigar con fuentes y entregar documentos | [Pro, 17 $/mes en anual](https://www.perplexity.ai/hub/pricing) | Catálogo propio y mejora automática en Max de EE. UU. | Cada tarea gasta créditos o uso semanal |
| Perplexity Agent API | Las mismas skills desde tu código | [Pago por uso](https://docs.perplexity.ai/getting-started/pricing) | Sandbox con red y skills de office de serie | El producto lo montas tú |
| [ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) | Aplicar un proceso en el chat de trabajo | [Business, 20 $/usuario/mes en anual, 25 $ en mensual](https://openai.com/business/chatgpt-pricing/) | Se activan solas cuando ayudan | Su ayuda solo nombra Business, Enterprise, Healthcare y Edu |
| [Claude](https://support.claude.com/en/articles/12512176-what-are-skills) | Aplicar un proceso en el chat y en Claude Code | [Free, 0 $; Pro, 17 $/mes en anual](https://claude.com/pricing) | "Skills are available for users on Free, Pro, Max, Ultra, Team, and Enterprise plans" | Exige la ejecución de código activada |
| [Gemini](https://support.google.com/gemini/answer/17094296) | Aplicar un proceso en la app de Gemini | Su ayuda no menciona planes: pide "Be 18 or over" | Admite archivos de referencia si los subes con la skill | "Scripts that require access to the internet are not supported" |

Codex, Cursor o GitHub Copilot también leen skills, pero desde carpetas del repositorio y para trabajo sobre código. La matriz completa está en [la comparativa de asistentes de IA con skills](/blog/comparativa-asistentes-ia-con-skills).

## Cómo elegir en tu caso

- **Investigación B2B con fuentes citadas y un documento al final:** Perplexity Computer, con Max si va a ser diario. Revisar qué dicen las IA de tu marca, con [auditoria-menciones-ia-marca](/skills/auditoria-menciones-ia-marca), es un buen primer caso; si encuentras errores, el siguiente paso está en [cómo corregir la información incorrecta que da ChatGPT de tu empresa](/blog/corregir-informacion-incorrecta-ia-empresa).
- **Probar el concepto sin pagar:** Claude, que incluye las skills en Free. Los pasos, en [skills en Claude](/blog/skills-en-claude).
- **Tu equipo ya trabaja en ChatGPT:** [skills en ChatGPT](/blog/skills-en-chatgpt), con el matiz de plan de la tabla.
- **La skill la llama tu producto o tiene que llamar a una API:** la Agent API de Perplexity.
- **Procesos versionados en el repositorio:** ninguna de estas apps; eso va por [Codex](/blog/skills-en-codex) o [GitHub Copilot](/blog/skills-en-github-copilot).

En Scale It usamos Perplexity, Claude, ChatGPT y Gemini. Nuestro orden: escribir la skill una vez, probarla con tres casos reales y mirar el consumo antes de repartirla a nadie.

## Preguntas frecuentes

**¿Perplexity tiene skills?**
Sí. Usa el mismo `SKILL.md` del formato abierto y la ayuda dice que "Skills are available on the web and in the Perplexity apps on every plan that includes Computer". En la búsqueda normal no hay skills: viven en Computer.

**¿Cómo usar skills en Perplexity?**
Escribe la tarea en Computer y se carga sola si encaja con su descripción. También puedes nombrarla en el prompt, o escribir `/` y elegir un plugin para cargar sus skills.

**¿Cómo crear una skill en Perplexity?**
En Plugins, Add custom, eliges Create skill with Computer, que te la monta preguntándote, o Upload plugin or skill, para subir un `.md` o un `.zip` con el `SKILL.md` en la raíz. El tope es 20 MB y 100 archivos.

**¿Las skills de Claude funcionan en Perplexity?**
Sí, es el mismo estándar abierto con `name` y `description` obligatorios. En Claude Code dejas la carpeta en el disco; en Perplexity subes el archivo a tu cuenta.

**¿Cuánto gasta una skill en Perplexity?**
La skill no gasta; la tarea sí, a 100 créditos por dólar. Un informe de investigación en varios pasos va de 350 a 950 créditos según la página oficial, y las búsquedas normales no consumen.

## Cómo lo vemos

Una skill le da a Perplexity el criterio y el formato de un trabajo, pero alguien tiene que abrir Computer y pedirlo. Si quieres que el trabajo salga solo y a su hora, ahí empieza [qué procesos conviene dar a un agente y cuáles no](/blog/que-procesos-dar-a-un-agente), con un ejemplo entero en [el agente para investigar empresas antes de una reunión](/blog/agente-ia-investigar-cuentas). Es parte de lo que hacemos en [agentes de IA](/servicios/agentes-de-ia).

## Toda la serie

**Las skills de Scale It**, una por servicio: [SEO](/blog/skill-seo-para-ia) · [outbound](/blog/skill-outbound-para-ia) · [influencers](/blog/skill-influencers-para-ia) · [paid media](/blog/skill-paid-media-para-ia) · [agentes de IA](/blog/skill-disenar-agentes-de-ia) · [CRM y RevOps](/blog/skill-crm-revops-para-ia)

**Cómo instalarlas**, una guía por herramienta:

[Claude](/blog/skills-en-claude) · [Codex](/blog/skills-en-codex) · [ChatGPT](/blog/skills-en-chatgpt) · [Gemini](/blog/skills-en-gemini) · [Cursor](/blog/skills-en-cursor) · [GitHub Copilot](/blog/skills-en-github-copilot) · [Microsoft 365 Copilot](/blog/skills-en-copilot-microsoft-365) · [GLM](/blog/skills-en-glm) · [DeepSeek](/blog/skills-en-deepseek) · [Grok](/blog/skills-en-grok) · [Kimi](/blog/skills-en-kimi) · [Mistral](/blog/skills-en-mistral) · [Qwen](/blog/skills-en-qwen) · **Perplexity**
