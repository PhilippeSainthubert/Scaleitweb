---
title: "Skills en Perplexity: qué son, cómo usarlas y cuánto cuestan"
description: "Perplexity sí tiene skills, pero viven dentro de Computer y gastan créditos. Dónde se instalan, cómo crear una y qué cuestan frente a ChatGPT, Claude y Gemini."
pubDate: 2026-11-30
author: "Philippe Saint-Hubert"
cluster: "agentes-de-ia"
tags: ["skills", "Perplexity", "agentes de IA", "comparativa", "Perplexity Computer"]
---

Sí, Perplexity tiene skills, y son el mismo archivo `SKILL.md` del formato abierto que usan Claude, ChatGPT o Gemini. Lo que cambia es dónde viven: no están en el buscador, sino dentro de Perplexity Computer, en la página Plugins, y cada tarea que lanzas consume créditos.

Esa es la diferencia que decide si te interesa: en Claude o Gemini una skill cuesta lo mismo que tu suscripción, y en Perplexity cuesta tu suscripción más el consumo de cada ejecución. Abajo, la comparación con las alternativas para el mismo trabajo, investigar con fuentes y entregar un documento, con precios sacados hoy, 30 de noviembre de 2026, de las páginas oficiales.

## Tabla comparativa

| Herramienta | Para qué sirve con skills | Precio de entrada (nov. 2026) | Punto fuerte | Punto débil |
|---|---|---|---|---|
| [Perplexity Computer](https://www.perplexity.ai/help-center/en/articles/2026102602-what-is-a-skill) | Investigar con citas y entregar documentos, hojas o presentaciones | [Free 0 $; Pro 17 $/mes en anual; Max 167 $/mes en anual](https://www.perplexity.ai/hub/pricing) | Catálogo propio de skills, y [mejora automática a partir de tus sesiones](https://www.perplexity.ai/hub/blog/self-improving-skills) para los suscriptores Max de EE. UU. | Cada tarea gasta créditos, y en Pro lo incluido es una medida semanal |
| [Perplexity Agent API](https://docs.perplexity.ai/docs/agent-api/skills) | Las mismas skills desde tu código, con generación de PDF, Word, PowerPoint y Excel de serie | Pago por uso: [`perplexity/sonar` a 0,25 $ por millón de tokens de entrada](https://docs.perplexity.ai/docs/agent-api/models) más [0,0025 $ por búsqueda web](https://docs.perplexity.ai/getting-started/pricing) | El sandbox tiene acceso a red e instala paquetes | Máximo 16 skills por petición, y el producto lo montas tú |
| [ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) | Aplicar un proceso escrito dentro del chat de trabajo | El plan más barato que las incluye es Business: [20 $/usuario/mes facturado anualmente, 25 $ mensual](https://openai.com/business/chatgpt-pricing/), y [desde 2 usuarios](https://chatgpt.com/pricing) | Se activan solas cuando encajan con la petición | Su ayuda solo nombra cuentas Business, Enterprise, Healthcare y Edu |
| [Claude](https://support.claude.com/en/articles/12512176-what-are-skills) | Aplicar un proceso en el chat y bajarlo al terminal | [Free 0 $; Pro 17 $/mes en anual, 20 $ mensual](https://claude.com/pricing) | ["Skills are available for users on Free, Pro, Max, Ultra, Team, and Enterprise plans"](https://support.claude.com/en/articles/12512176-what-are-skills) | Exige tener activada la ejecución de código |
| [Gemini](https://support.google.com/gemini/answer/17094296) | Aplicar un proceso con acceso a Drive y Calendar | Su ayuda no habla de planes: pide ["Be 18 or over"](https://support.google.com/gemini/answer/17094296) y tener la sesión iniciada en la app de Gemini | Hasta 100 MB de archivos por habilidad | ["Scripts that require access to the internet are not supported"](https://support.google.com/gemini/answer/17094296) |

Codex, Cursor y GitHub Copilot también leen skills, pero desde carpetas del repositorio y para trabajo sobre código, así que no compiten aquí. La matriz completa de los ocho está en [la comparativa de asistentes de IA con skills](/blog/comparativa-asistentes-ia-con-skills).

## ¿Dónde están las skills en Perplexity?

En la página Plugins de Computer, en `perplexity.ai/computer/plugins`, o desde Plugins en la barra lateral. La [ayuda oficial](https://www.perplexity.ai/help-center/en/articles/13914413-how-to-use-computer-skills) avisa del cambio de sitio: "The Skills page is now part of the Plugins page. Find installed skills on the Installed tab".

Esa página tiene [tres pestañas](https://www.perplexity.ai/help-center/en/articles/2026100702-find-install-and-remove-plugins):

| Pestaña | Qué hay dentro |
|---|---|
| Discover | Los plugins, conectores y skills que publica Perplexity, agrupados por categoría |
| Organization | Lo que ha compartido tu organización, si perteneces a una |
| Installed | Lo tuyo, con un interruptor Enabled por skill |

Para instalar una del catálogo, la abres y pulsas Install: sus skills quedan instaladas y activas al momento. Para dejar de usar una sin borrarla, apagas su interruptor Enabled; desinstalarla la quita de todas partes.

Un detalle antes de llenar la lista: Computer no lee todas tus skills en cada tarea. Según la ayuda [What is a skill](https://www.perplexity.ai/help-center/en/articles/2026102602-what-is-a-skill), "It sees each installed skill by its name and description only, and loads the full instructions when it decides the skill fits the request". La descripción no es documentación, es el disparador.

## ¿Cómo se crea una skill en Perplexity?

Hay dos caminos y los dos salen del mismo sitio, Plugins y después Add custom:

1. **Create skill with Computer.** Describes la tarea en lenguaje normal y Computer te guía hasta tener la skill montada.
2. **Upload plugin or skill.** Subes un `.md` o un `.zip` con el `SKILL.md` en la raíz.

El formato es el del [estándar abierto de agent skills](https://agentskills.io), una carpeta con un `SKILL.md` que lleva metadatos e instrucciones. Los límites de los dos campos obligatorios están en dos páginas distintas de la ayuda: el `name`, de [1 a 64 caracteres](https://www.perplexity.ai/help-center/en/articles/2026102602-what-is-a-skill) en minúsculas, dígitos y guiones simples, y la `description`, que [puede llegar a 1.024 caracteres](https://www.perplexity.ai/help-center/en/articles/13914413-how-to-use-computer-skills). Después, las instrucciones.

```markdown
---
name: resumen-llamada-ventas
description: Resume una llamada de ventas en decisiones, objeciones y siguientes pasos. Úsala cuando pidan el resumen o las notas de una reunión comercial.
---

## Instrucciones
1. ...
```

Los límites de subida en Computer son 20 MB y 100 archivos, y los `.zip` tienen que caber en esos 20 MB ya descomprimidos. La ayuda no publica un tope de skills instaladas en Computer; el de 500 es de la API, por proyecto.

Si ya tienes el proceso escrito en markdown, el camino rápido es importarlo. La [academia de Perplexity](https://www.perplexity.ai/hub/academy/how-to-use-computer-skills) marca la línea que separa una skill de un prompt largo: "Use a query for the task, and a Skill for the repeatable instructions behind it".

## ¿Qué skills trae Perplexity de serie?

En la pestaña Discover, las que publica Perplexity por categorías. La academia nombra dos ejemplos, una skill de preparación de llamadas de ventas y una de diseño de marca para presentaciones, pero el catálogo cambia y no hay una lista cerrada publicada.

En la [Agent API](https://docs.perplexity.ai/docs/agent-api/skills) sí hay catálogo cerrado, y son cuatro, todas de formato de salida:

| Skill de serie | Qué hace |
|---|---|
| `office/pdf` | Genera PDF con control visual del resultado |
| `office/docx` | Documentos de Word editables |
| `office/pptx` | Presentaciones, con revisión diapositiva a diapositiva |
| `office/xlsx` | Hojas de Excel con fórmulas y gráficos |

Puedes seleccionar una o pedir `office` entero para tener las cuatro. En la [ayuda de Computer](https://www.perplexity.ai/help-center/en/articles/13837784-what-is-computer) resumen la diferencia con el buscador en dos frases: "Perplexity answers your questions. Computer does your work".

## ¿Cuánto cuesta usar skills en Perplexity?

La skill no cuesta nada; la tarea que la usa, sí. Según la [página de créditos](https://www.perplexity.ai/help-center/en/articles/13838041-how-credits-work-on-perplexity), "Computer credits are available to Pro and Max subscribers, including Enterprise Pro and Enterprise Max", y la unidad es simple: "Today, 100 credits equals $1".

| Plan | Créditos de Computer |
|---|---|
| Free | Algunas cuentas traen un número limitado de turnos gratis |
| Pro (consumo) | Sin asignación mensual de créditos: uso semanal incluido |
| Max | 10.000 créditos al mes |
| Enterprise Pro | 500 créditos al mes |
| Enterprise Max | 15.000 créditos al mes |

Los nuevos suscriptores reciben un bono de una sola vez, 4.000 créditos en Pro y 35.000 en Max. Y hay un matiz que cambia la cuenta si vas a usar skills a diario: Perplexity [anunció el 25 de noviembre de 2026](https://www.perplexity.ai/hub/blog/perplexity-pro-now-includes-weekly-computer-usage) que Pro incluye uso de Computer cada semana, visible como un medidor en Ajustes, en Usage and credits. Ese uso incluido cubre las tareas en el ajuste de esfuerzo más ligero; los niveles superiores tiran de créditos. Cuando se agotan, las tareas activas se pausan y el trabajo se guarda, pero no puedes lanzar nuevas.

Los precios, de la [página oficial](https://www.perplexity.ai/hub/pricing) consultada hoy: Free 0 $ al mes, Pro "$17/month when billed annually" y Max "$167/month when billed annually". Enterprise Pro va por puesto y la ayuda dice que ["starts at $40/month or $400/year per seat"](https://www.perplexity.ai/help-center/en/articles/11187416-which-perplexity-subscription-plan-is-right-for-you); [Education Pro](https://www.perplexity.ai/help-center/en/articles/12590157-what-is-education-pro) cuesta 10 $ al mes con verificación de SheerID.

La lectura práctica: si tus skills son investigación densa y las lanzas varias veces al día, Pro se queda corto y la comparación real es Max contra la Agent API.

## ¿Qué tiene Perplexity que no tienen los demás?

Skills que se corrigen solas. Es lo único de esta comparativa que no existe en ChatGPT, Claude ni Gemini, y Perplexity publicó [cómo funciona y con qué números](https://www.perplexity.ai/hub/blog/self-improving-skills) el 18 de noviembre de 2026.

El mecanismo son cuatro pasos. Brain, que el post define como "Computer's personalized self-improvement system" y que mantiene un wiki de conocimiento estructurado sobre ti y tu trabajo, localiza sesiones donde la skill se quedó corta; un agente de mejora estudia esa evidencia y propone cambios; una verificación comprueba que el cambio está bien formado y que probablemente mejora el resultado; y se activa para las siguientes sesiones. Las skills personales aprenden de tu historial; las de serie, de patrones agregados, y esas pasan además por revisión humana antes de desplegarse.

Antes de contarlo como ventaja, mira la letra pequeña del mismo post: "Personal skill improvement is now available to all US Max subscribers", activado por defecto para quien cumple y desactivable, con un tope de 10 skills creadas automáticamente por usuario. Si no estás en Max y en EE. UU., esta columna no es tuya.

Las cifras que publican: más de 80.000 skills personales creadas por más de 20.000 usuarios entre el 1 de agosto y el 14 de noviembre de 2026, y más de 100.000 actualizaciones automáticas aplicadas a más de 30.000 skills existentes entre el 4 de septiembre y el 14 de noviembre. Suman también una caída del 11 % en la tasa de fallo de llamadas a herramientas entre quienes tienen la mejora automática activada y un 7,6 % menos de insatisfacción. Son datos del fabricante sobre su propio producto, así que trátalos como lo que son. Lo que no es discutible es el diseño: en los demás asistentes, una skill que falla la arreglas tú.

Su equipo de ingeniería publicó además el 1 de mayo de 2026 [cómo diseñan y mantienen sus skills](https://www.perplexity.ai/hub/blog/designing-refining-and-maintaining-agent-skills-at-perplexity), con dos presupuestos útiles aunque no uses Perplexity, unos 100 tokens para la descripción del índice y unos 5.000 para el cuerpo del `SKILL.md`, y una frase que resume el error más común: "if your Skill is easy to write, it is probably too long or shouldn't exist".

## Skills en la Agent API: cuándo compensa

Cuando la skill no la ejecuta una persona en un chat, sino tu sistema. La [documentación](https://docs.perplexity.ai/docs/agent-api/skills) define tres tipos en el array `skills` de la petición:

- **built-in**: las cuatro de `office`.
- **inline**: una skill que defines en la propia llamada, con `type`, `name`, `description` de hasta 1.024 bytes e `instructions` de hasta 65.536 bytes. Sin archivos ni dependencias.
- **custom**: un paquete versionado que subes a `/v1/skills` como `.zip` con un único `SKILL.md`, y que referencias por su `id` con formato `skill_...` y un `version` opcional que por defecto es `latest`.

Cada subida crea una versión inmutable, y en producción conviene fijar el número en lugar de dejar `latest`: así un cambio no te mueve el comportamiento sin avisar.

Los límites publicados: 16 skills de cualquier tipo por petición, 500 skills personalizadas por proyecto, 32 MiB por paquete (comprobados en el `.zip` y ya descomprimido), 100 archivos, exactamente una carpeta de primer nivel con un único `SKILL.md`, y ningún nombre de archivo o carpeta de más de 255 caracteres. Los costes de herramientas van aparte de los tokens: 0,0025 $ por búsqueda web, 0,0005 $ por lectura de una URL y 0,03 $ por cada bloque empezado de 20 minutos de contenedor.

La ventaja técnica frente a las apps es el sandbox: aquí los scripts corren con acceso a red y pueden instalar paquetes, mientras Gemini no admite scripts que necesiten internet. Si tu skill tiene que llamar a una API, esta es la única fila de la tabla donde eso funciona.

## Para quién sí y para quién no

**Perplexity Computer.** Para ti si el trabajo es investigar con fuentes y salir con un entregable. Lo de que el proceso mejore sin reescribirlo cuenta solo si estás en Max y en EE. UU., que es donde el post del fabricante dice que está la mejora automática. No para ti si necesitas coste fijo y previsible, porque el consumo depende de cada tarea.

**Perplexity Agent API.** Para ti si las skills las va a llamar un sistema y quieres generar PDF, Word, Excel o PowerPoint sin montar las plantillas. No para ti si no hay nadie que escriba el código.

**ChatGPT.** Para ti si tu equipo ya trabaja ahí. No para ti si necesitas garantías de disponibilidad antes de construir encima: su ayuda dice que están "available to eligible ChatGPT Business, Enterprise, Healthcare, and Edu users". Los pasos, en [skills en ChatGPT](/blog/skills-en-chatgpt).

**Claude.** Para ti si quieres el camino más corto entre probar gratis en el chat y usarlo en el terminal. No para ti si no puedes activar la ejecución de código. Está en [skills en Claude](/blog/skills-en-claude).

**Gemini.** Para ti si tu trabajo pasa por Drive y Calendar. No para ti si la skill necesita salir a internet por su cuenta. Los tres sitios donde se instala, en [cómo instalar skills en Gemini](/blog/skills-en-gemini).

## Cómo elegir en tu caso

- **Investigación B2B con fuentes citadas y un documento al final:** Perplexity Computer, con Max si va a ser diario.
- **Probar el concepto sin pagar:** Claude, que incluye las skills en su plan Free. Perplexity solo da turnos limitados en algunas cuentas gratuitas.
- **La misma skill llamada desde tu producto:** la Agent API de Perplexity, por las cuatro skills de office.
- **Skills que tienen que llamar a una API:** Agent API de Perplexity, por el sandbox con red.
- **Procesos versionados que revisa tu equipo en un pull request:** ninguna de estas apps. Eso son carpetas en el repositorio, y va por Codex o GitHub Copilot.

En Scale It usamos Perplexity, Claude, ChatGPT y Gemini, y el orden que seguimos es escribir la skill una vez, probarla con tres casos reales y mirar el consumo antes de repartirla a nadie.

## Preguntas frecuentes

**¿Perplexity tiene skills?**
Sí. Usa el mismo `SKILL.md` del formato abierto y la ayuda oficial dice que "Skills are available on the web and in the Perplexity apps on every plan that includes Computer". Lo que no hay son skills en la búsqueda normal de Perplexity: viven en Computer.

**¿Dónde están las skills en Perplexity?**
En Plugins, en `perplexity.ai/computer/plugins`. Las que publica Perplexity están en la pestaña Discover y las tuyas en Installed, cada una con su interruptor Enabled.

**¿Cómo crear una skill en Perplexity?**
En Plugins, Add custom, y eliges entre Create skill with Computer, que te la escribe preguntándote, o Upload plugin or skill, para subir un `.md` o un `.zip` con el `SKILL.md` en la raíz. El tope es 20 MB y 100 archivos.

**¿Las skills de Claude funcionan en Perplexity?**
Sí, es el mismo estándar abierto con `name` y `description` como campos obligatorios. Lo que cambia es que en Claude Code dejas la carpeta en el disco y en Perplexity subes el archivo a tu cuenta.

**¿Cuánto gasta una skill en Perplexity?**
La skill no gasta; la tarea sí. Se paga en créditos de Computer, a razón de 100 créditos por dólar, y el coste depende del esfuerzo y la duración de la tarea. Las búsquedas normales de Perplexity no consumen créditos.

## Cómo lo vemos

Una skill le da a Perplexity el criterio y el formato de un trabajo, pero sigue haciendo falta que alguien abra Computer y lo pida. Si quieres que el trabajo salga solo y a su hora, una skill se queda corta: ahí empieza [qué procesos conviene dar a un agente y cuáles no](/blog/que-procesos-dar-a-un-agente), con un ejemplo entero en [el agente de keyword research y briefs](/blog/agente-ia-keyword-research). Es parte de lo que hacemos en [agentes de IA](/servicios/agentes-de-ia).

## Toda la serie

**Las skills de Scale It**, una por servicio: [SEO](/blog/skill-seo-para-ia) · [outbound](/blog/skill-outbound-para-ia) · [influencers](/blog/skill-influencers-para-ia) · [paid media](/blog/skill-paid-media-para-ia) · [agentes de IA](/blog/skill-disenar-agentes-de-ia) · [CRM y RevOps](/blog/skill-crm-revops-para-ia)

**Cómo instalarlas**, una guía por herramienta:

[Claude](/blog/skills-en-claude) · [Codex](/blog/skills-en-codex) · [ChatGPT](/blog/skills-en-chatgpt) · [Gemini](/blog/skills-en-gemini) · [Cursor](/blog/skills-en-cursor) · [GitHub Copilot](/blog/skills-en-github-copilot) · [GLM](/blog/skills-en-glm) · [DeepSeek](/blog/skills-en-deepseek) · **Perplexity**
