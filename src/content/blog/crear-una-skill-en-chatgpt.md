---
title: "Cómo crear una skill en ChatGPT paso a paso"
description: "Los pasos para crear una skill en ChatGPT: dónde se crea, qué lleva el SKILL.md, los límites oficiales de name y description y con qué herramienta escribirla."
pubDate: 2026-12-02
author: "Philippe Saint-Hubert"
cluster: "agentes-de-ia"
tags: ["skills", "ChatGPT", "SKILL.md", "agentes de IA"]
---

Para crear una skill en ChatGPT abres la barra lateral, entras en **Plugins**, vas a la pestaña **Skills** y eliges una de las tres vías que documenta OpenAI: "Create with chat", "Create with editor" o "Upload from your computer". Las tres acaban en lo mismo: una carpeta con un archivo `SKILL.md` que lleva `name` y `description` en el frontmatter y tus instrucciones debajo.

Lo que decide si la skill sirve no es la vía que elijas, sino la descripción y la prueba. Aquí tienes con qué herramienta escribirla y qué cuesta cada una, los pasos con los límites oficiales del formato, y el método que publica el estándar para comprobar que se activa cuando toca. Si lo que buscas es qué son y cómo se invocan, eso está en [skills en ChatGPT](/blog/skills-en-chatgpt).

## ¿Con qué herramienta escribo la skill? Comparativa y precios

El formato es abierto, así que puedes escribirla donde la vas a usar o en cualquier otro sitio y moverla después. Cinco opciones razonables, con los precios consultados el 2 de diciembre de 2026 en la página oficial de cada producto.

| Herramienta | Para qué sirve aquí | Precio de entrada | Punto fuerte | Punto débil |
|---|---|---|---|---|
| [ChatGPT](https://chatgpt.com) (`skill-creator` y editor) | Crearla dentro del producto donde se va a usar | [Business](https://help.openai.com/en/articles/8792536-managing-billing-and-seats-in-chatgpt-business): "$25 per user per month" al mes, "$20 per user per month, billed annually" al año | Queda instalada y se invoca con `@` sin pasos extra | La ayuda solo documenta la disponibilidad en planes de empresa |
| [Codex](https://learn.chatgpt.com/codex/build-skills) | Escribirla y probarla contra archivos reales | Incluido en el plan Plus, [20 $ al mes](https://learn.chatgpt.com/docs/pricing) | Documentación propia de construcción de skills, con la estructura de carpetas | Las skills de Codex y las de ChatGPT pueden gestionarse por separado |
| [Claude](https://www.anthropic.com/claude) | Generar y optimizar la skill con el `skill-creator` de Anthropic | [Pro](https://claude.com/pricing): "$17 Per month with annual subscription discount ($200 billed up front). $20 if billed monthly" | Automatiza el bucle de evaluación de la descripción | Es otra suscripción y hay que mover el resultado a ChatGPT a mano |
| [GitHub Copilot](https://docs.github.com/en/copilot/get-started/plans) en VS Code | Seguir el tutorial oficial del estándar, en `.agents/skills/` | Copilot Free sin coste; Pro "$10 USD per month" | El [quickstart de agentskills.io](https://agentskills.io/skill-creation/quickstart.md) está escrito para este entorno | Es un entorno de desarrollo, pensado para repositorios |
| Editor de texto y [skills-ref](https://github.com/agentskills/agentskills/tree/main/skills-ref) | Escribir el `SKILL.md` a mano y validarlo | Gratis | `skills-ref validate ./my-skill` [comprueba el frontmatter y las convenciones de nombres](https://agentskills.io/specification.md) | El README avisa: "It is not meant to be used in production". Valida el formato, no si la skill se activa |

ChatGPT Enterprise no publica precio: la [página de precios](https://chatgpt.com/pricing) remite a ventas ("Please contact sales to learn more about our Enterprise plan"). Un matiz antes de pagar nada: la [página de precios de ChatGPT](https://chatgpt.com/pricing) incluye una fila "Skills" marcada en Free, Go, Plus y Pro, mientras que la [ayuda oficial](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) dice que "Skills are available to eligible ChatGPT Business, Enterprise, Healthcare, and Edu users, subject to workspace settings and product availability". Antes de montar un proceso encima, comprueba en tu cuenta si la pestaña está.

## Cómo crear una skill en ChatGPT, paso a paso

Siete pasos. Los pasos 2, 3 y 5 los puede montar el propio ChatGPT por ti; el 4 y el 6 son los que separan una skill que se usa de una que nunca salta.

1. **Elige un trabajo que ya hayas hecho a mano.** Las [buenas prácticas del estándar](https://agentskills.io/skill-creation/best-practices.md) avisan de que pedirle a un modelo que invente una skill sin contexto propio produce "vague, generic procedures". Haz la tarea una vez corrigiendo al modelo y extrae de ahí el patrón: los pasos que funcionaron, las correcciones que hiciste y el formato de entrada y salida.
2. **Abre Plugins, pestaña Skills, y elige la vía.** La ayuda describe el mismo arranque para las tres: "Go to **Skills**, select **Add**, then select **Create with chat**". "Create with chat" te hace preguntas de seguimiento y monta el archivo. "Create with editor" te lleva al [editor de skills](https://chatgpt.com/skills/editor) para escribirla tú. "Upload from your computer" sube una carpeta ya hecha. Si pides una skill en el chat, ChatGPT usa la que viene de serie: "Eligible accounts include one skill by default: skill-creator".
3. **Pon el nombre según la norma.** El [estándar Agent Skills](https://agentskills.io/specification.md) marca que `name` tiene de 1 a 64 caracteres, solo minúsculas, números y guiones, sin empezar ni terminar en guion y sin guiones dobles. Y la regla que más se salta quien la escribe a mano: "Must match the parent directory name". Si la carpeta se llama `brief-seo-b2b`, el `name` es `brief-seo-b2b`.
4. **Escribe la descripción como disparador, no como resumen.** Es lo único que el modelo tiene delante antes de cargar la skill. El [estándar Agent Skills](https://agentskills.io/specification.md) la limita a 1.024 caracteres. Y el caso de uso va al principio porque el listado inicial de skills se recorta: la [guía de OpenAI para construir skills](https://learn.chatgpt.com/codex/build-skills) pide "Front-load the key use case and trigger words so a host can still match the skill if descriptions are shortened", y fija que "By default, this list uses at most 2% of the model's context window, or 8,000 characters when the context window is unknown".
5. **Escribe el cuerpo con lo que el modelo no sabe.** Pasos numerados, un ejemplo de entrada y salida, una plantilla de formato y una lista de errores concretos que comete si no se lo dices. Fuera lo que ya sabe: explicar qué es un CSV ocupa contexto y no cambia nada. El estándar recomienda mantener el `SKILL.md` por debajo de 500 líneas y 5.000 tokens, y mover lo largo a `references/` indicando cuándo leer cada archivo.
6. **Comprueba que se activa.** Es un método publicado, no una intuición: la [guía de optimización de descripciones](https://agentskills.io/skill-creation/optimizing-descriptions.md) pide unas 20 consultas de prueba, "8-10 that should trigger and 8-10 that shouldn't", pasar cada una tres veces y calcular la tasa de activación con umbral de 0,5. Las consultas negativas valiosas son las que se parecen a tu caso y no lo son. Reserva un 40 % de las consultas para validar y no las uses para reescribir la descripción. Con cinco iteraciones suele bastar.
7. **Instálala y revísala.** Al subir una skill, ChatGPT la escanea antes de dejarla disponible y puede marcarla como "Needs Review" o "Blocked". Para repartirla, desde el menú `•••` de la skill, **Share**. Quien administra el espacio de trabajo controla por separado si se pueden crear skills, subirlas, compartirlas, publicarlas e instalarlas para el resto del equipo.

### Qué no le dejes decidir al skill-creator

Pedirle que mejore tu texto está bien para la estructura y mal para las prohibiciones: cuando una skill dice "si falta el dato, pregúntalo, no lo rellenes", un asistente que la reescribe tiende a dejarlo en una sugerencia. Si le pasas un `SKILL.md` ya escrito, pídele que lo use tal cual y compara el resultado línea a línea antes de instalarlo.

Para probar la salida, no solo la activación, tenemos publicadas [Banco de pruebas para respuestas de un agente](/skills/banco-de-pruebas-respuestas-agente), que convierte el proceso en casos de aprobado o fallo, y [Rúbrica para puntuar respuestas de IA](/skills/rubrica-evaluacion-calidad-respuestas), para lo que admite grados.

## ¿Para quién es cada herramienta y para quién no?

### ChatGPT

Para quien va a usar la skill en ChatGPT y punto: marketing, ventas o dirección, sin terminal de por medio. La creas, la instalas y la invocas con `@` en el mismo sitio. No es para ti si la pestaña Skills no aparece en tu cuenta, ni si la skill tiene que ejecutar scripts sobre archivos de tu máquina.

### Codex

Para quien ya trabaja con repositorios y quiere probar la skill sobre archivos reales antes de pasarla al chat. Tiene su propia página de construcción de skills, con las carpetas `scripts/`, `references/` y `assets/`. No es para ti si no pisas una terminal, y no des por hecho que lo que instalas ahí aparece en ChatGPT: pueden gestionarse por separado, como se ve en [skills en Codex](/blog/skills-en-codex).

### Claude

Para quien quiere hacer el bucle de evaluación de la descripción sin montárselo a mano: el [`skill-creator` de Anthropic](https://github.com/anthropics/skills/tree/main/skills/skill-creator) parte el conjunto de pruebas, lanza los casos en paralelo, mide la tasa de activación repitiendo cada consulta tres veces y propone mejoras. Como el formato es el mismo, la skill resultante se sube después a ChatGPT. No es para ti si no quieres pagar una segunda suscripción solo para escribir. Las rutas están en [skills en Claude](/blog/skills-en-claude).

### GitHub Copilot en VS Code

Para quien aprende mejor con un tutorial que funciona a la primera: el [quickstart oficial del estándar](https://agentskills.io/skill-creation/quickstart.md) crea `.agents/skills/roll-dice/SKILL.md` y comprueba la activación escribiendo `/skills` en el chat en modo Agent. El procedimiento es el mismo para una skill de marketing. No es para ti si no quieres instalar un IDE.

### Editor de texto y skills-ref

Para quien ya tiene el proceso escrito en un documento y solo necesita darle formato. Pegas el texto, añades el frontmatter y validas con `skills-ref validate ./my-skill`, que según el [estándar](https://agentskills.io/specification.md) "checks that your `SKILL.md` frontmatter is valid and follows all naming conventions". Es gratis y no depende de ningún proveedor, aunque su README avisa de que "This library is intended for demonstration purposes only. It is not meant to be used in production". No es para ti si esperas que algo te avise de que la descripción es vaga: eso no lo detecta un validador de formato.

## ¿Cuál elijo según mi caso?

- **Nunca has hecho una y la quieres hoy:** "Create with chat" en ChatGPT, y revisa a mano el frontmatter contra la norma del paso 3.
- **Ya tienes el proceso escrito en un documento:** editor de texto, `skills-ref validate` y "Upload from your computer".
- **La skill va a usarla un equipo:** créala en ChatGPT Business y compártela desde el menú de la skill, para que no acabe cada uno con su versión.
- **La skill tiene que leer archivos o ejecutar scripts:** Codex o VS Code, porque ahí puedes probarla contra datos reales.
- **Vas a usarla cientos de veces:** invierte en el paso 6 con el `skill-creator` de Anthropic. Una descripción que no salta cuando toca hace más daño que un cuerpo mediocre.

Si todavía estás eligiendo asistente, la foto completa está en [la comparativa de los ocho asistentes con skills](/blog/comparativa-asistentes-ia-con-skills). Los casos más distintos entre sí son [Gemini, con app, CLI y Enterprise por separado](/blog/skills-en-gemini), [Perplexity, donde cada ejecución gasta créditos](/blog/skills-en-perplexity) y [DeepSeek, que las lee del disco y se paga por uso](/blog/skills-en-deepseek).

## ¿Cuándo no compensa crear una skill?

Cuando el trabajo no se repite, cuando el modelo ya lo hace bien sin instrucciones y cuando lo que quieres en realidad es que algo corra solo. Una skill le da criterio y formato a ChatGPT, pero sigue haciendo falta que alguien abra el chat y lo pida. Si el trabajo tiene que salir a su hora y sin nadie delante, lo que necesitas es otra cosa: está en [qué procesos conviene dar a un agente de IA y cuáles no](/blog/que-procesos-dar-a-un-agente), y es parte de lo que hacemos en [agentes de IA](/servicios/agentes-de-ia).

## Preguntas frecuentes

**¿Cómo creo una skill en ChatGPT?**
En la barra lateral, **Plugins**, pestaña **Skills**, y eliges entre "Create with chat", "Create with editor" o "Upload from your computer". Lo que se crea es una carpeta con un `SKILL.md` con `name`, `description` e instrucciones.

**¿Necesito un plan de pago para crear skills en ChatGPT?**
La ayuda de OpenAI solo documenta la disponibilidad para usuarios elegibles de Business, Enterprise, Healthcare y Edu, mientras que la página de precios marca la fila "Skills" en Free, Go, Plus y Pro. Compruébalo en tu cuenta: si no ves la pestaña, no la tienes.

**¿Qué lleva dentro un archivo SKILL.md?**
Frontmatter YAML con `name` (hasta 64 caracteres, minúsculas, números y guiones, igual al nombre de la carpeta) y `description` (hasta 1.024 caracteres), y debajo las instrucciones en Markdown. Opcionales: `license`, `compatibility`, `metadata` y `allowed-tools`.

**¿Puedo crear una skill sin saber programar?**
Sí. Un `SKILL.md` es texto con una cabecera. Las carpetas `scripts/`, `references/` y `assets/` son opcionales, y la mayoría de las skills de marketing y ventas no llevan código.

**¿La skill que creo en ChatGPT me sirve en Claude o en Codex?**
Sí, porque es el mismo formato abierto. Cambia dónde se guarda y cómo se invoca, y en Codex hay que instalarla aparte: la ayuda de OpenAI avisa de que las skills de ChatGPT y las de Codex pueden gestionarse por separado.
