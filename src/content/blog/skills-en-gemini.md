---
title: "Cómo instalar skills en Gemini: app, Gemini CLI y Enterprise"
description: "Dónde se instala una skill (o habilidad) en Gemini: la página Habilidades de la app, las carpetas de Gemini CLI y Antigravity CLI y la biblioteca de Enterprise."
pubDate: 2026-09-15
updatedDate: 2026-12-30
author: "Philippe Saint-Hubert"
cluster: "agentes-de-ia"
tags: ["skills", "habilidades", "Gemini", "Gemini CLI", "Antigravity"]
---

Para añadir una skill a Gemini, el sitio depende de qué Gemini uses: hoy son tres distintos. En la app de Gemini, donde Google las llama "habilidades", se suben desde la web o desde la app de Mac, en **Personalizar → Habilidades → Crear → Subir**; en Gemini CLI (y en Antigravity CLI, que lo sustituye para muchas cuentas) se copian a `~/.gemini/skills/`; y en Gemini Enterprise se instalan desde una biblioteca, en **Skills → + → Browse skills → + Install**.

El archivo es el mismo en los tres: una carpeta con un `SKILL.md`, según el [estándar abierto de agent skills](https://agentskills.io). Si la skill sigue ese formato, no hace falta convertirla.

## ¿Dónde se instala una skill en Gemini, según la versión que uses?

| Dónde | Cómo se instala | Cómo se usa |
|---|---|---|
| App web de Gemini y app de Mac | Personalizar → Habilidades → Crear → Subir el `SKILL.md` | Sola, o con `/` (o `@`) y el nombre |
| App de Gemini en el móvil | La subida no está (solo en Mac y web) | Sola, o con `/` |
| Gemini CLI | Carpeta `~/.gemini/skills/` o `gemini skills install` | Sola, tras pedirte permiso |
| Antigravity CLI | Carpeta `~/.gemini/skills/` o `.agents/skills/` del proyecto | Como comando `/<nombre>` |
| Gemini Enterprise | Biblioteca: Browse skills → + Install | Con `/` o `@`, o sola |

Si usas la terminal, `~/.gemini/skills/` es la carpeta de usuario que leen a la vez Gemini CLI y Antigravity CLI, así que es la apuesta segura mientras convivan las dos.

## ¿Cómo se instala una habilidad en la app de Gemini?

Subiendo el `SKILL.md`. Los pasos, según la [ayuda oficial de Google](https://support.google.com/gemini/answer/17094296?hl=es):

1. Entra en gemini.google.com o abre la app de Gemini para Mac.
2. En la barra lateral, **Personalizar**. Si no la ves, pulsa antes **Más**.
3. Arriba, **Habilidades**.
4. **Crear → Subir**. Vale un `SKILL.md` suelto, o una carpeta o un `.zip` que lo lleve en la carpeta principal.
5. **Abrir**, añade si quieres archivos de apoyo y termina con **Subir** y **Crear**.

Lo que conviene saber antes de subir:

- **La subida no está en el móvil.** La [página de la transición](https://support.google.com/gemini/answer/18560919?hl=es) dice que solo está en la app de Mac y en la web.
- **El nombre va en minúsculas y con guiones.**
- **Los límites son dos**: 100 MB de archivos por habilidad, según esta ayuda, y 100 habilidades activas a la vez, según la [página de la transición](https://support.google.com/gemini/answer/18560919?hl=es). Para activar una más, desactiva otra.
- **Los scripts que necesitan internet no se admiten**, ni los que envían peticiones a sitios externos. Una skill pensada para Claude Code o Codex que llama a una API no hará esa parte en la app.
- **Algunos archivos pueden hacer que falle la subida.** La ayuda cita `.DS_Store` y `.pyc`: si comprimes la carpeta en un Mac, revisa el `.zip` antes de subirlo.
- **Formatos que no entran**: `.doc`, `.xls`, `.ppt`, audio, vídeo, comprimidos dentro de la skill y varios lenguajes de código como `.ts`, `.sql` o `.php`.

Para usarla, escribe `/` en cualquier conversación (o `@`, si ya tienes el acceso directo actualizado) y elígela, o deja que Gemini la active cuando la tarea encaje con su descripción. Si tienes "Guardar actividad" desactivado puedes usar habilidades, pero no las que necesitan Drive o Calendar.

### ¿Cómo se instala una skill recomendada en tu biblioteca de Gemini?

En la app de Gemini no se instala: las de **Recomendadas** son plantillas. Haces clic en una, editas el nombre, la descripción y las instrucciones, y pulsas **Crear** arriba. Lo que queda es una habilidad tuya en la página Habilidades, no una copia enlazada que Google actualice.

La [ayuda de la app](https://support.google.com/gemini/answer/17094296?hl=es) no habla de ninguna biblioteca. La biblioteca con botón de instalar es la de Gemini Enterprise: en **Browse skills**, la sección **Google** reúne las skills que mantiene Google y cada una se instala con **+ Install**. Los pasos completos están en la sección de Enterprise, más abajo.

El botón **Añadir habilidad** de la app es otra cosa: aparece al abrir el correo de una habilidad que alguien te ha compartido. Las compartidas llegan inactivas a la sección **Todas**.

## ¿Cómo se crea una habilidad en Gemini?

En la app, con **Crear → Crear con Gemini** o **Crear manualmente**, rellenando nombre, descripción e instrucciones. Crear con Gemini es lo más rápido si partes de cero; crear a mano, si ya tienes el texto de un Gem o de un prompt que funciona.

En la terminal no hay asistente: creas una carpeta con el nombre de la skill y dentro un `SKILL.md`. Según la [especificación de agent skills](https://agentskills.io/specification), el archivo lleva un frontmatter YAML seguido del contenido en Markdown, y los dos campos obligatorios son `name` y `description`:

```markdown
---
name: revisar-secuencia-outbound
description: Revisa una secuencia de emails en frío y señala qué cambiar. Úsala cuando pidan revisar, auditar o mejorar una secuencia, un email en frío o un asunto.
---
```

La descripción es la pieza crítica, porque es lo único que el modelo tiene delante antes de activar la skill. La guía de [buenas prácticas de Gemini CLI](https://github.com/google-gemini/gemini-cli/blob/main/docs/cli/skills-best-practices.md) da dos cifras útiles: unas 100 palabras de metadatos, que están siempre en contexto, y menos de 5.000 palabras en el cuerpo, que se carga al activarse. El material de referencia largo va en `references/`, los scripts en `scripts/` y las plantillas en `assets/`. Si vienes de ChatGPT, el proceso se parece al de [crear una skill en ChatGPT](/blog/crear-una-skill-en-chatgpt).

## ¿Dónde descargar skills para Gemini?

La ayuda de la app no menciona ninguna tienda de habilidades: lo que se descarga es un `SKILL.md` (o un `.zip` con él) de un repositorio o de una web, y luego se sube o se copia. Hay cuatro fuentes que valen tal cual:

- **El [repositorio oficial de skills de Google](https://github.com/google/skills)**, con licencia Apache 2.0. Se instala con `npx skills add google/skills`, que te deja elegir qué skills, para qué agentes y si van al proyecto o a nivel global. Son skills de producto (BigQuery, GKE, Firebase, la API de Google Ads), no de marketing ni de ventas.
- **Las tuyas, exportadas.** En la app, **Más → Descargar** genera un `.zip` de cualquier habilidad. Los archivos de Drive y los notebooks adjuntos no se incluyen.
- **Las seis de Scale It**, una por servicio:

| Servicio | Skill | Descargar |
|---|---|---|
| SEO | [brief-seo-b2b](/blog/skill-seo-para-ia) | [SKILL.md](/skills/brief-seo-b2b/SKILL.md) · [.zip](/skills/brief-seo-b2b.zip) |
| Outbound | [secuencia-outbound](/blog/skill-outbound-para-ia) | [SKILL.md](/skills/secuencia-outbound/SKILL.md) · [.zip](/skills/secuencia-outbound.zip) |
| Influencers | [seleccion-creadores](/blog/skill-influencers-para-ia) | [SKILL.md](/skills/seleccion-creadores/SKILL.md) · [.zip](/skills/seleccion-creadores.zip) |
| Paid media | [auditoria-paid-b2b](/blog/skill-paid-media-para-ia) | [SKILL.md](/skills/auditoria-paid-b2b/SKILL.md) · [.zip](/skills/auditoria-paid-b2b.zip) |
| Agentes de IA | [spec-agente-ia](/blog/skill-disenar-agentes-de-ia) | [SKILL.md](/skills/spec-agente-ia/SKILL.md) · [.zip](/skills/spec-agente-ia.zip) |
| CRM y RevOps | [diagnostico-crm](/blog/skill-crm-revops-para-ia) | [SKILL.md](/skills/diagnostico-crm/SKILL.md) · [.zip](/skills/diagnostico-crm.zip) |

- **El [catálogo de skills de Scale It](/skills)**, por tema. Para la app encajan las que solo llevan instrucciones y trabajan sobre un archivo que subes, como [detectar canibalización con un export de Search Console](/skills/canibalizacion-search-console) o [reescribir una página para que la IA la cite](/skills/reescribir-pagina-citable): `.csv` y `.md` están entre los formatos que la ayuda admite.

En la app, descarga el `SKILL.md` y súbelo en **Personalizar → Habilidades → Crear → Subir**. En la terminal, las seis de una vez:

```bash
for s in brief-seo-b2b secuencia-outbound seleccion-creadores auditoria-paid-b2b spec-agente-ia diagnostico-crm; do
  mkdir -p ~/.gemini/skills/$s
  curl -fsSL https://www.growth-scaleit.com/skills/$s/SKILL.md -o ~/.gemini/skills/$s/SKILL.md
done
```

Después, `/skills reload` en Gemini CLI o en Antigravity CLI.

## ¿Qué pasa con los Gems?

En cuentas personales, la [página oficial de la transición](https://support.google.com/gemini/answer/18560919?hl=es) fijaba su eliminación para el **17 de diciembre de 2026**, tras un mes (desde el 17 de noviembre) convertidos en habilidades y en solo lectura. Lo que tenías en un Gem ahora se busca en **Personalizar → Habilidades**. Las cuentas de Workspace de empresa van en marzo de 2027 y las de centros educativos en junio de 2027; las personales de menores de 18 años, "más adelante". La misma página anunciaba que Opal y los Gems de Google Labs desaparecían en noviembre.

La conversión es automática y los permisos para compartir se transfieren solos. Lo que no se transfiere son algunos archivos: los de GitHub, el audio, el vídeo, los formatos antiguos de Office y los comprimidos. Y si un Gem pasaba de 100 MB, Google elimina primero los archivos más grandes.

El cambio no es gratis en funciones: las habilidades todavía no funcionan con Canvas, Deep Research, Crear vídeo, Crear música ni Aprendizaje guiado. A cambio se usan dentro de la conversación abierta, se combinan y se activan solas.

## ¿Sigue funcionando Gemini CLI?

Depende de tu cuenta. Google [anunció el 19 de mayo de 2026](https://developers.googleblog.com/an-important-update-transitioning-gemini-cli-to-antigravity-cli/) que desde el 18 de junio Gemini CLI deja de atender peticiones para Google AI Pro, Ultra y el uso gratuito de Gemini Code Assist para particulares. Sigue disponible con claves de API de pago de Gemini o de Gemini Enterprise Agent Platform, y para clientes de Code Assist Standard y Enterprise. El sustituto es Antigravity CLI (`agy`), que conserva las Agent Skills.

Para tus skills, según la [guía de migración](https://antigravity.google/docs/gcli-migration): Antigravity CLI sigue leyendo `~/.gemini/skills/`, pero la app de Antigravity no; la carpeta compartida entre app, CLI e IDE es `~/.gemini/config/skills/`. Las de proyecto que estén en `.agents/skills/` funcionan sin cambios, y las de `.gemini/skills/` hay que moverlas a `.agents/skills/`.

### ¿Dónde busca Gemini CLI las skills?

En cuatro niveles, de menor a mayor prioridad, según la [documentación de Gemini CLI](https://github.com/google-gemini/gemini-cli/blob/main/docs/cli/skills.md):

| Nivel | Carpeta |
|---|---|
| 1. Incluidas | Vienen con Gemini CLI |
| 2. De extensiones | Las que traen las extensiones instaladas |
| 3. De usuario | `~/.gemini/skills/` o `~/.agents/skills/` |
| 4. De proyecto | `.gemini/skills/` o `.agents/skills/` |

Una skill de proyecto sustituye a una tuya con el mismo nombre, y dentro del mismo nivel `.agents/skills` gana a `.gemini/skills`.

### ¿Por qué Gemini CLI pide permiso antes de usar una skill?

Porque la activación es una llamada a una herramienta. Cuando la tarea encaja con la descripción, el modelo llama a `activate_skill` y Gemini CLI muestra el nombre de la skill, su propósito y la carpeta a la que va a tener acceso. Si aceptas, el `SKILL.md` entra en la conversación y esa carpeta pasa a las rutas que el agente puede leer.

Son dos consentimientos distintos: uno al instalar (desde un repositorio Git o una carpeta local), que se salta con `--consent`, y otro cada vez que una skill se activa. Si la descripción no es la que esperabas para esa tarea, recházala.

### ¿Qué comandos hay para gestionar skills en Gemini CLI?

| Comando | Qué hace |
|---|---|
| `/skills list [all] [nodesc]` | Lista las skills dentro de la sesión |
| `/skills enable` / `disable <nombre>` | Activa o desactiva; ámbito de usuario salvo `--scope workspace` |
| `/skills reload` | Vuelve a buscar skills; `/skills refresh` hace lo mismo |
| `/skills link <ruta>` | Enlaza una carpeta local; `--scope` elige usuario o proyecto |
| `gemini skills list --all` | Lista desde la terminal, incluidas las que trae Gemini CLI |
| `gemini skills install <url-git> --consent` | Instala desde un repositorio; `--path` elige el subdirectorio |
| `gemini skills uninstall <nombre>` | Quita una skill |

Todos salen en la [documentación de skills](https://github.com/google-gemini/gemini-cli/blob/main/docs/cli/skills.md). Para una skill que no está en un repositorio, copia su carpeta y ejecuta `/skills reload`, sin reiniciar.

## ¿Y en Antigravity?

Antigravity usa el mismo estándar con sus propias carpetas. Según [su documentación](https://antigravity.google/docs/skills/), las de proyecto van en `<raíz>/.agents/skills/<skill>/` y las globales en `~/.gemini/config/skills/<skill>/`, compartidas entre la app y la CLI. También lee `~/.agents/skills/`, pensada para compartir skills con otras herramientas; si dos se llaman igual, la de `~/.gemini/config/skills/` gana a la de `~/.agents/skills/`. La CLI lee además `~/.gemini/skills/` y `~/.gemini/antigravity-cli/skills/`, que según la [guía de migración](https://antigravity.google/docs/gcli-migration) tienen la máxima prioridad; la app, no.

Cada skill se convierte en un comando: `deploy-staging` se invoca con `/deploy-staging`, salvo que el frontmatter lleve `disable-slash-command: true`. Si la añades con la sesión abierta, `/skills reload`.

## ¿Cómo se instala una skill en Gemini Enterprise?

Aquí sí hay una biblioteca. La [documentación de Gemini Enterprise](https://docs.cloud.google.com/gemini/enterprise/docs/skills) marca cuatro pasos:

1. En el menú de navegación, **Skills**.
2. El icono de añadir (**+**) y después **Browse skills**.
3. Elige sección: **All**, **Google** (las que mantiene Google) o **Shared with me**.
4. En la skill que quieras, **+ Install**.

Lo que cambia respecto a la app de consumo: versiones con historial, estados que controla quien administra (suspendida, desactivada, eliminada) y la diferencia entre **Turn off**, que hace que no se invoque en las conversaciones y la mantiene en tu página, y **Uninstall**, que la quita de tu página pero la deja en la biblioteca.

Límites al subir las tuyas: `name` de 1 a 64 caracteres, `description` hasta 1.024, cuerpo del `SKILL.md` hasta 500.000 caracteres, y en el `.zip` 100 archivos y 100 MB. En la edición Frontline puedes instalar y usar skills, pero no crear ni subir.

## ¿Qué hacer si una skill no aparece?

- **No has recargado.** `/skills reload` en la terminal; en la app, recarga la página.
- **Estás en Gemini CLI con una cuenta AI Pro o Ultra.** Desde el 18 de junio no responde: pasa a Antigravity CLI.
- **El archivo no se llama exactamente `SKILL.md`**, o le falta el frontmatter YAML, o en él falta `name` o `description`.
- **Está desactivada.** `/skills enable <nombre>`, o **Activar** en la app.
- **La descripción es genérica.** Llámala a mano: si así funciona, el problema es la descripción.

Una habilidad le da a Gemini el criterio y el formato de un trabajo, pero alguien tiene que abrir la conversación y pedirlo. Si quieres algo que corra solo, empieza por decidir [qué procesos conviene dar a un agente y cuáles no](/blog/que-procesos-dar-a-un-agente); un ejemplo montado es [el agente de prospección en LinkedIn](/blog/agente-ia-prospeccion-linkedin), y es parte de lo que hacemos en [agentes de IA](/servicios/agentes-de-ia).

## Preguntas frecuentes

**¿Cómo instalar skills en Gemini?**
En la web o la app de Mac: Personalizar → Habilidades → Crear → Subir el `SKILL.md`. En la terminal, copia la carpeta a `~/.gemini/skills/` y ejecuta `/skills reload`. En Gemini Enterprise, Skills → + → Browse skills → + Install.

**¿Cómo se instala una skill recomendada en tu biblioteca de Gemini?**
En la app no hay instalación: las de "Recomendadas" son plantillas que abres, editas y guardas con **Crear**. En Gemini Enterprise sí: **Skills → + → Browse skills**, sección **Google**, y **+ Install**.

**¿Dónde descargar skills para Gemini?**
En el [repositorio de Google](https://github.com/google/skills), en catálogos como el [de Scale It](/skills) o exportando las tuyas con **Más → Descargar**. Lo que bajas es un `SKILL.md` o un `.zip` que luego subes en Habilidades.

**¿Qué diferencia hay entre una habilidad y un Gem?**
Un Gem era un asistente aparte al que te cambiabas. Una habilidad se usa dentro de la conversación abierta, se activa sola y se combina con otras. En cuentas personales, los Gems tenían fecha de eliminación el 17 de diciembre de 2026.

**¿Las skills de Claude Code funcionan en Gemini?**
Si siguen el estándar, la carpeta con su `SKILL.md` se sube o se copia tal cual. En la app, los scripts que necesitan internet no funcionan. Cómo se instalan en Claude está en [skills en Claude](/blog/skills-en-claude).

## Toda la serie

**Las skills**, una por servicio:

- [SEO: brief-seo-b2b](/blog/skill-seo-para-ia)
- [Outbound: secuencia-outbound](/blog/skill-outbound-para-ia)
- [Influencers: seleccion-creadores](/blog/skill-influencers-para-ia)
- [Paid media: auditoria-paid-b2b](/blog/skill-paid-media-para-ia)
- [Agentes de IA: spec-agente-ia](/blog/skill-disenar-agentes-de-ia)
- [CRM y RevOps: diagnostico-crm](/blog/skill-crm-revops-para-ia)

**Cómo instalarlas**, una guía por herramienta:

[Claude](/blog/skills-en-claude) · [Codex](/blog/skills-en-codex) · [ChatGPT](/blog/skills-en-chatgpt) · **Gemini** · [Microsoft 365 Copilot](/blog/skills-en-copilot-microsoft-365) · [Grok](/blog/skills-en-grok) · [Perplexity](/blog/skills-en-perplexity) · [Cursor](/blog/skills-en-cursor) · [GitHub Copilot](/blog/skills-en-github-copilot) · [GLM](/blog/skills-en-glm) · [DeepSeek](/blog/skills-en-deepseek) · [Kimi](/blog/skills-en-kimi) · [Qwen](/blog/skills-en-qwen) · [Mistral](/blog/skills-en-mistral)

Si dudas entre asistentes, la [comparativa de asistentes de IA con skills](/blog/comparativa-asistentes-ia-con-skills) los pone lado a lado.
