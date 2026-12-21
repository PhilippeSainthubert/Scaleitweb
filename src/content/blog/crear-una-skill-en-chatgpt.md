---
title: "Cómo crear una skill en ChatGPT paso a paso, con plantilla"
description: "Cómo crear una skill en ChatGPT: dónde está el botón, qué lleva el SKILL.md, una plantilla para copiar, los límites oficiales y cómo probar que se activa."
pubDate: 2026-12-02
updatedDate: 2026-12-21
author: "Philippe Saint-Hubert"
cluster: "agentes-de-ia"
tags: ["skills", "ChatGPT", "SKILL.md", "agentes de IA"]
---

Para crear una skill en ChatGPT abres la barra lateral, entras en **Plugins**, en el **Plugin Directory** eliges la pestaña **Skills**, pulsas **Add** y escoges una de las tres vías que documenta OpenAI: **Create with chat**, **Create with editor** o **Upload from your computer**. Las tres acaban en lo mismo: una carpeta con un archivo `SKILL.md` que lleva `name` y `description` en la cabecera y tus instrucciones debajo.

Si tienes ChatGPT en español, la [ayuda en español](https://help.openai.com/es-es/articles/20001066-skills-in-chatgpt) (traducida automáticamente) nombra la misma ruta así: **Complementos**, **Directorio de complementos**, pestaña **Habilidades**, **Añadir** y luego **Crear con el chat**, **Crear con el editor** o **Subir desde tu ordenador**.

Lo que decide si la skill sirve no es la vía que elijas, sino la descripción y la prueba. Aquí tienes los pasos con los límites oficiales del formato, una plantilla para copiar, con qué herramienta escribirla y cómo comprobar que se activa cuando toca. Si lo que buscas es qué son y cómo se invocan, eso está en [skills en ChatGPT](/blog/skills-en-chatgpt).

## ¿Cómo crear una skill en ChatGPT?

Siete pasos. Los pasos 2, 3 y 5 los puede montar el propio ChatGPT por ti; el 4 y el 6 son los que separan una skill que se usa de una que nunca salta.

1. **Elige un trabajo que ya hayas hecho a mano.** Las [buenas prácticas del estándar Agent Skills](https://agentskills.io/skill-creation/best-practices.md) avisan de que pedirle a un modelo que invente una skill sin experiencia propia produce "vague, generic procedures". Haz la tarea una vez corrigiendo al modelo y extrae de ahí el patrón: los pasos que funcionaron, las correcciones que hiciste y el formato de entrada y salida.
2. **Abre la pestaña Skills y elige la vía.** La [ayuda de OpenAI](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) describe el mismo arranque para las tres: "Go to **Skills**, select **Add**, then select **Create with chat**". Con **Create with chat** ChatGPT te hace preguntas de seguimiento y te propone instalarla. **Create with editor** te lleva al [editor de skills](https://chatgpt.com/skills/editor) para escribirla tú. **Upload from your computer** sube una skill ya hecha. Si pides una skill en el chat, ChatGPT usa la que viene de serie: "Eligible accounts include one skill by default: skill-creator".
3. **Pon el nombre según la norma.** La [especificación del estándar](https://agentskills.io/specification.md) marca que `name` tiene de 1 a 64 caracteres, solo minúsculas, números y guiones, sin empezar ni terminar en guion y sin guiones dobles. Y la regla que más se salta quien la escribe a mano: "Must match the parent directory name". Si la carpeta se llama `brief-seo-b2b`, el `name` es `brief-seo-b2b`.
4. **Escribe la descripción como disparador, no como resumen.** Es lo que el modelo lee para decidir si carga la skill. La misma especificación la limita a 1.024 caracteres. La [guía de OpenAI para construir skills](https://learn.chatgpt.com/docs/build-skills) lo resume en dos frases: "Keep the required `description` concise. Explain when to use the skill and when to skip it." Esa guía es de Codex, y allí añade un motivo para cuidar también el nombre: "If the task appears only in a skill's description, mention the skill explicitly or give it a name that describes the task".
5. **Escribe el cuerpo con lo que el modelo no sabe.** Pasos numerados, un ejemplo de entrada y salida, una plantilla de formato y una lista de errores concretos que comete si no se lo dices. Fuera lo que ya sabe: explicar qué es un CSV ocupa contexto y no cambia nada. La especificación pide "Keep your main `SKILL.md` under 500 lines" y recomienda menos de 5.000 tokens para las instrucciones; lo largo va a `references/`.
6. **Comprueba que se activa.** Es un método publicado, no una intuición: la [guía de optimización de descripciones](https://agentskills.io/skill-creation/optimizing-descriptions.md) pide unas 20 consultas de prueba, "8-10 that should trigger and 8-10 that shouldn't", pasar cada una varias veces (3 como punto de partida) y dar por buena una consulta que debía activarla si lo hace por encima de un umbral de 0,5. Las consultas negativas valiosas son las que se parecen a tu caso y no lo son. Reserva un 40 % para validar y no las uses para reescribir la descripción. Según esa guía, "Five iterations is usually enough".
7. **Instálala y revísala.** Al subirla, ChatGPT la escanea antes de dejarla disponible y puede marcarla como **Needs Review** o **Blocked**. Para repartirla, menú `•••` de la skill y **Share**. Si no puedes subir o compartir, los permisos que activa quien administra el espacio están en [skills en ChatGPT](/blog/skills-en-chatgpt).

## Plantilla de SKILL.md para tu primera skill

Copia esto, cambia lo que va entre corchetes y guárdalo como `SKILL.md` dentro de una carpeta con el mismo nombre que pongas en `name`. Los campos son los obligatorios de la [especificación](https://agentskills.io/specification.md); las secciones del cuerpo siguen lo que la [OpenAI Academy](https://openai.com/academy/skills) dice que suele llevar una buena instrucción: el trabajo que resuelve, las entradas que necesita, el proceso paso a paso, el formato de salida y las comprobaciones finales.

```markdown
---
name: resumen-llamada-discovery
description: Convierte la transcripción de una llamada de discovery B2B en un resumen para el CRM con dolor, presupuesto, decisores, plazos y siguiente paso. Úsala cuando pidan resumir una llamada de ventas, pasar notas de una reunión al CRM o preparar el seguimiento. No la uses para llamadas de soporte ni para redactar el email de seguimiento.
---

# Resumen de llamada de discovery

## Qué entrega
[Una frase con el resultado y para quién es.]

## Qué necesita antes de empezar
- [Transcripción o notas de la llamada]
- [Nombre de la empresa y del contacto]
Si falta algo, pregúntalo. No lo rellenes.

## Pasos
1. [Primer paso concreto]
2. [Segundo paso]
3. [Formato de salida: campos, orden, longitud]

## Comprobaciones antes de entregar
- [Cada dato sale de la transcripción, con la frase que lo respalda]
- [Lo que no se dijo en la llamada aparece como "no mencionado"]
```

Fíjate en la descripción: dice qué hace, cuándo usarla con las palabras que escribirías al pedirlo y cuándo no. Un ejemplo publicado del mismo patrón es nuestra skill [Especificación de workflow en n8n](/skills/spec-workflow-n8n-desde-proceso), cuya descripción enumera las peticiones concretas que deben activarla.

## ¿Cómo añadir a ChatGPT una skill que ya tienes?

Con **Add** y **Upload from your computer**. Sirve para una skill que escribiste en un editor de texto, en Codex o en Claude, o para las de nuestra [biblioteca de skills](/skills). La [ayuda de OpenAI](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) no menciona si hay que subir la carpeta, un `.zip` o el `SKILL.md` suelto, ni un límite de tamaño; dice que una skill "can include instructions, supporting files, and code". Si te la ha compartido alguien de tu espacio, no hace falta subirla: en **Shared with me**, menú `•••`, **Install**.

## ¿Con qué herramienta escribo la skill? Comparativa y precios

El formato es abierto, así que puedes escribirla en cualquier sitio y subirla después. Cinco opciones, con precios consultados el 21 de diciembre de 2026 en la página oficial de cada producto.

| Herramienta | Para qué sirve aquí | Precio de entrada | Punto fuerte | Punto débil |
|---|---|---|---|---|
| [ChatGPT](https://chatgpt.com) (`skill-creator` y editor) | Crearla dentro del producto donde se va a usar | [Business](https://help.openai.com/en/articles/8792536-managing-billing-and-seats-in-chatgpt-business), asiento Standard: "$25 per user per month" al mes, "$20 per user per month, billed annually" al año | Queda instalada y se invoca con `@`, según la [guía de skills](https://learn.chatgpt.com/docs/build-skills) | La ayuda solo documenta la disponibilidad en planes de empresa |
| [Codex](https://learn.chatgpt.com/docs/build-skills) | Escribirla y probarla contra archivos reales | [Incluido en Plus](https://learn.chatgpt.com/docs/pricing), [20 $ al mes](https://chatgpt.com/pricing) | Guía propia de construcción de skills, con la estructura de carpetas | Las skills de Codex pueden gobernarse aparte de las de ChatGPT |
| [Claude](https://www.anthropic.com/claude) | Generar y optimizar la skill con el `skill-creator` de Anthropic | [Pro](https://claude.com/pricing): "$17 Per month with annual subscription discount ($200 billed up front). $20 if billed monthly" | Automatiza el bucle de evaluación de la descripción | Es otra suscripción y hay que subir el resultado a ChatGPT a mano |
| [GitHub Copilot](https://docs.github.com/en/copilot/get-started/plans) en VS Code | Seguir el tutorial oficial del estándar | Copilot Free sin coste; Pro "$10 USD per month" | El [quickstart de agentskills.io](https://agentskills.io/skill-creation/quickstart.md) está escrito para este entorno | Es un entorno de desarrollo, pensado para repositorios |
| Editor de texto y [skills-ref](https://github.com/agentskills/agentskills/tree/main/skills-ref) | Escribir el `SKILL.md` a mano y validarlo | Gratis | `skills-ref validate ./my-skill` comprueba la cabecera y los nombres | Su README avisa: "It is not meant to be used in production". Valida el formato, no si la skill se activa |

ChatGPT Enterprise no publica precio: la [página de precios](https://chatgpt.com/pricing) dice "Please contact sales to learn more about our Enterprise plan". Antes de pagar nada, ten en cuenta que esa página incluye una fila "Skills" en la comparativa de Free, Go, Plus y Pro, mientras que la [ayuda oficial](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) dice que "Skills are available to eligible ChatGPT Business, Enterprise, Healthcare, and Edu users, subject to workspace settings and product availability". Comprueba en tu cuenta si la pestaña está.

## ¿Para quién es cada herramienta y para quién no?

### ChatGPT

Para marketing, ventas o dirección, sin terminal de por medio: la creas, la instalas y la invocas en el mismo sitio ("In ChatGPT, type `@` to select a skill", dice la [guía de OpenAI](https://learn.chatgpt.com/docs/build-skills)). No es para ti si la pestaña Skills no aparece en tu cuenta ni si la skill tiene que ejecutar scripts sobre archivos de tu máquina.

### Codex

Para quien ya trabaja con repositorios y quiere probar la skill sobre archivos reales antes de pasarla al chat. Su guía documenta las carpetas `scripts/`, `references/`, `assets/` y `agents/openai.yaml`. No des por hecho que lo que instalas ahí aparece en ChatGPT: la ayuda avisa de que "Skills used in other OpenAI products, including Codex, may be governed separately". Lo tienes en [skills en Codex](/blog/skills-en-codex).

### Claude

Para quien quiere el bucle de evaluación de la descripción sin montárselo a mano: el [`skill-creator` de Anthropic](https://github.com/anthropics/skills/tree/main/skills/skill-creator) prepara las consultas de prueba, mide la tasa de activación y propone mejoras. Como el formato es el mismo, la skill resultante se sube después a ChatGPT. No es para ti si no quieres pagar una segunda suscripción solo para escribir. Las rutas están en [skills en Claude](/blog/skills-en-claude).

### GitHub Copilot en VS Code

Para quien aprende mejor con un tutorial que funciona a la primera: el quickstart oficial crea `.agents/skills/roll-dice/SKILL.md` y comprueba la activación escribiendo `/skills` en el chat. No es para ti si no quieres instalar un IDE.

### Editor de texto y skills-ref

Para quien ya tiene el proceso escrito: pegas el texto bajo la cabecera de la plantilla y validas. Según la [especificación](https://agentskills.io/specification.md), `skills-ref validate` "checks that your `SKILL.md` frontmatter is valid and follows all naming conventions"; no te avisará de que la descripción es vaga.

## ¿Cuál elijo según mi caso?

- **Nunca has hecho una y la quieres hoy:** **Create with chat** en ChatGPT, y revisa a mano la cabecera contra la norma del paso 3.
- **Ya tienes el proceso escrito en un documento:** la plantilla de arriba, `skills-ref validate` y **Upload from your computer**.
- **La skill va a usarla un equipo:** créala en ChatGPT Business y compártela desde el menú de la skill, para que no acabe cada uno con su versión.
- **La skill tiene que leer archivos o ejecutar scripts:** Codex o VS Code, porque ahí puedes probarla contra datos reales.
- **Vas a usarla cientos de veces:** invierte en el paso 6. Una descripción que no salta cuando toca hace más daño que un cuerpo mediocre.

### Qué no le dejes decidir al skill-creator

Pedirle que mejore tu texto está bien para la estructura y mal para las prohibiciones: cuando una skill dice "si falta el dato, pregúntalo, no lo rellenes", un asistente que la reescribe tiende a dejarlo en una sugerencia. Si le pasas un `SKILL.md` ya escrito, pídele que lo use tal cual y compara el resultado línea a línea antes de instalarlo. Para probar la salida, no solo la activación, tenemos publicadas [Banco de pruebas para respuestas de un agente](/skills/banco-de-pruebas-respuestas-agente), que convierte el proceso en casos de aprobado o fallo, y [Rúbrica para puntuar respuestas de IA](/skills/rubrica-evaluacion-calidad-respuestas), para lo que admite grados.

Si todavía estás eligiendo asistente, la foto completa está en [la comparativa de asistentes con skills](/blog/comparativa-asistentes-ia-con-skills). Los casos más distintos entre sí son [Gemini, con app, CLI y Enterprise por separado](/blog/skills-en-gemini), [DeepSeek, que las lee del disco y se paga por uso](/blog/skills-en-deepseek) y [Qwen, donde se comparan Qwen Code, QwenWork y Claude Code](/blog/skills-en-qwen).

## ¿Cuándo no compensa crear una skill?

Cuando el trabajo no se repite, cuando el modelo ya lo hace bien sin instrucciones y cuando lo que quieres en realidad es que algo corra solo. Una skill le da criterio y formato a ChatGPT, pero sigue haciendo falta que alguien abra el chat y lo pida. Si el trabajo tiene que salir a su hora y sin nadie delante, necesitas otra cosa: está en [qué procesos conviene dar a un agente de IA y cuáles no](/blog/que-procesos-dar-a-un-agente), y es parte de lo que hacemos en [agentes de IA](/servicios/agentes-de-ia).

## Preguntas frecuentes

**¿Cómo crear una skill en ChatGPT?**
En la barra lateral, **Plugins**, **Plugin Directory**, pestaña **Skills**, **Add**, y eliges **Create with chat**, **Create with editor** o **Upload from your computer**. Lo que se crea es una carpeta con un `SKILL.md` con `name`, `description` e instrucciones.

**¿Cómo añadir skills a ChatGPT?**
Si ya tienes la skill, con **Add** y **Upload from your computer**. Si te la han compartido, en **Shared with me**, menú `•••` e **Install**.

**¿Necesito un plan de pago para crear skills en ChatGPT?**
La ayuda de OpenAI solo documenta la disponibilidad para usuarios elegibles de Business, Enterprise, Healthcare y Edu, aunque la página de precios incluye una fila "Skills" en la comparativa de Free, Go, Plus y Pro. Si no ves la pestaña, no la tienes.

**¿Qué archivo es una skill de ChatGPT?**
Un `SKILL.md`: cabecera YAML con `name` (hasta 64 caracteres, minúsculas, números y guiones, igual al nombre de la carpeta) y `description` (hasta 1.024 caracteres), y debajo las instrucciones en Markdown. Las carpetas `scripts/`, `references/` y `assets/` son opcionales, y la mayoría de las skills de marketing y ventas no llevan código.

**¿La skill que creo en ChatGPT me sirve en Claude o en Codex?**
La [guía de OpenAI](https://learn.chatgpt.com/docs/build-skills) dice que las skills se basan en el estándar abierto de agent skills, así que el formato es el mismo. Cambia dónde se guarda y cómo se invoca, y en Codex hay que instalarla aparte.
