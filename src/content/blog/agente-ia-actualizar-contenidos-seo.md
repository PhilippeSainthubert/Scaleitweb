---
title: "Agente de IA para actualizar contenidos SEO que pierden tráfico"
description: "Cómo montar un agente que detecta artículos que pierden tráfico, diagnostica la causa y propone qué actualizar, con DataForSEO, Firecrawl y Claude."
pubDate: 2026-12-28
author: "Philippe Saint-Hubert"
cluster: "seo"
tags: ["agentes de IA", "SEO", "content decay", "actualizar contenidos", "Search Console"]
---

Un agente de IA para actualizar contenidos SEO hace tres cosas: detecta en Search Console qué URLs pierden clics, comprueba en la SERP por qué los pierden y devuelve un plan por secciones de qué cambiar en cada artículo. No reescribe ni publica: eso lo decide y lo hace una persona.

La parte cara no son las herramientas, que se pagan por uso, sino el criterio que separa una página que hay que actualizar de una que hay que fusionar, redirigir o dejar en paz. Abajo tienes las piezas, los pasos, los precios vistos hoy, 28 de diciembre de 2026, en las webs oficiales, y dónde se rompe.

## Qué trabajo hace exactamente el agente

Antes de conectar nada, escribe estas cuatro líneas. Si no te salen, todavía no hay agente que montar.

- **Qué entra**: el export de Search Console por página y consulta de dos periodos comparables, la lista de URLs del blog con su fecha de última edición y una frase con qué vende la empresa y qué papel tiene cada artículo.
- **Qué decide**: qué URLs han caído de verdad (y no por estacionalidad), qué consultas explican la caída, si la causa es la SERP, la competencia, la intención o el propio texto, y qué veredicto toca: actualizar, fusionar, redirigir o no tocar.
- **Qué sale**: una lista priorizada de URLs y, para cada una, un plan por secciones con qué se mantiene, qué se reescribe y qué sobra, con la fuente de cada dato y una lista aparte de lo que no pudo comprobar.
- **Quién lo revisa**: el responsable de contenido aprueba cada plan antes de que alguien toque el texto, y es quien publica.

La regla de no publicar no es prudencia nuestra. SE Ranking, que [describe su propio flujo de actualización con Claude](https://seranking.com/es/blog/actualizar-contenido-seo-ia/), lo deja escrito: "El agente nunca publica directamente en el blog". Ahrefs dice lo mismo del agente que [actualiza sus artículos de datos](https://ahrefs.com/es/blog/ensenamos-agente-a-actualizar-contenido-datos/): "el agente nunca publica por su cuenta".

## ¿Cómo sabe el agente qué contenidos están perdiendo tráfico?

Comparando periodos iguales en Search Console, nunca mes contra mes. Tres meses contra los mismos tres meses del año anterior quitan la estacionalidad, que en una comparación mes a mes se confunde con una caída.

Ahrefs, en [su guía sobre content decay](https://ahrefs.com/es/blog/que-es-el-content-decay/), propone revisar cada trimestre las páginas que caen "más de un 20 % en tráfico año tras año". Es un buen punto de partida, pero añade un mínimo de clics: una página que pasa de 10 a 7 clics cae un 30 % y no merece una tarde de trabajo.

La [API de Search Analytics](https://developers.google.com/webmaster-tools/v1/searchanalytics/query) da los datos que necesitas, con dos detalles que tienes que meter en el diseño:

- Agrupa por `page` y `query` a la vez. Así el agente ve qué consultas concretas explican la caída de cada URL, no solo el total.
- La API "does not guarantee to return all data rows but rather top ones", y `rowLimit` va de 1 a 25.000 filas, con 1.000 por defecto. En un blog grande, pide por páginas o por tramos de fechas, o el agente diagnosticará con la cola cortada.

Si no defines `dataState`, la API devuelve solo datos finalizados, que es lo que quieres para comparar periodos. Si el acceso a Search Console te lo tiene que dar otra persona, [aquí están los roles y los pasos](/blog/dar-acceso-search-console).

## ¿Por qué pierde tráfico una página? Lo que el agente tiene que separar

El fallo más caro es actualizar un texto que no tenía nada mal. Antes de proponer cambios, el agente clasifica la caída con los datos de Search Console:

| Lo que ve en los datos | Causa probable | Qué toca |
|---|---|---|
| Bajan impresiones y la posición media se mantiene | Baja la demanda de esas consultas | No tocar el texto, revisar la consulta |
| Bajan posición y clics en las consultas principales | Competencia mejor o intención que cambió | Mirar la SERP y actualizar |
| Impresiones estables, cae el CTR | La SERP cambió de forma o el title ya no encaja | Revisar title y primeras frases, no el cuerpo |
| Dos URLs propias se alternan en la misma consulta | Canibalización | Fusionar o redirigir |
| Caen a la vez todas las páginas del sitio | Problema técnico o de indexación | Auditoría, no actualización |

La cuarta fila la detecta mejor la skill de [canibalización en Search Console](/skills/canibalizacion-search-console), y el criterio para arreglarla está en [cómo detectar y arreglar la canibalización de keywords](/blog/canibalizacion-de-keywords). La quinta no es trabajo de este agente: si cae todo el blog de golpe, empieza por [una auditoría SEO técnica](/blog/auditoria-seo-tecnica).

## Qué piezas necesita

Tres herramientas más tus datos de Search Console. En Scale It usamos estas tres para este tipo de trabajo.

**DataForSEO: quién te ha quitado el sitio.** La [SERP API](https://dataforseo.com/apis/serp-api) devuelve la primera página de Google para cada consulta que ha caído. En su tabla de Google Organic, la primera SERP de 10 resultados cuesta 0,0012 $ en Standard Queue. Su endpoint [Ranked Keywords](https://docs.dataforseo.com/v3/dataforseo_labs/google/ranked_keywords/live/) añade por cada keyword la posición anterior y un campo `is_lost` que "indicates if the result no longer appears in SERP", útil para ver qué consultas ha perdido una URL sin depender solo de Search Console. La cuenta es de [pago por uso, con un mínimo de recarga de 50 $](https://dataforseo.com/pricing).

**Firecrawl: leer tu página y las que te han adelantado.** El agente necesita el texto actual de tu artículo y el de los tres o cuatro primeros resultados para comparar qué responden ellos que tú no. En [Firecrawl](https://www.firecrawl.dev/pricing) el plan Free da 1.000 créditos al mes sin tarjeta y un scrape básico cuesta 1 crédito por página.

**Claude: el diagnóstico y el plan.** El modelo cruza los datos, aplica el criterio y escribe el plan por secciones. Según su [página de precios](https://platform.claude.com/docs/en/about-claude/pricing), Claude Sonnet 5.6 cuesta 2 $ por millón de tokens de entrada y 10 $ por millón de salida, y la Batch API aplica "a 50 percent discount on both input and output tokens". Si el agente corre cada semana desatendido, los lotes encajan bien porque nadie espera la respuesta en el momento.

**Dónde corre.** Lo más rápido es [Claude Code](https://code.claude.com/docs/en/mcp) con los servidores MCP de las dos herramientas de datos, que se añaden con `claude mcp add`. DataForSEO publica [su servidor MCP](https://dataforseo.com/model-context-protocol) con endpoint remoto en `https://mcp.dataforseo.com/v3/mcp`, y Firecrawl [el suyo](https://docs.firecrawl.dev/mcp-server). Los datos de Search Console entran como CSV exportado o con un script que llame a la API. Si ya trabajas con skills, la instalación en Claude Code está [paso a paso aquí](/blog/skills-en-claude).

## Pasos para montarlo

1. **Escribe el criterio.** Qué cuenta como caída (porcentaje y mínimo de clics), qué artículos no se tocan aunque caigan, qué papel tiene cada tipo de página y cuándo se fusiona en vez de actualizar. Este texto es el prompt del sistema. Nosotros partimos de la skill [actualización de un artículo antiguo](/skills/actualizar-articulo-antiguo), que ya decide entre actualizar, fusionar o retirar y protege las secciones que traen el tráfico.
2. **Saca los dos periodos de Search Console.** Por página y consulta, tres meses contra los mismos tres del año anterior, solo con datos finalizados. Guárdalos con fecha: el agente compara contra ese archivo cuando vuelva a pasar.
3. **Filtra con reglas, no con el modelo.** Umbral de caída, mínimo de clics, excluir URLs que ya están en tu lista de no tocar. El modelo aplica reglas; no las inventa. Las páginas que están entre las posiciones 4 y 20 suelen dar más con menos trabajo, y la skill de [oportunidades en posiciones 4 a 20](/skills/oportunidades-posicion-4-20) las ordena.
4. **Clasifica la causa con la tabla de arriba.** Cada URL sale de este paso con una etiqueta: demanda, competencia, CTR, canibalización o técnica. Solo las de competencia y CTR siguen al paso siguiente.
5. **Mira la SERP de las consultas que más clics perdieron.** Dos o tres por URL con DataForSEO: qué tipo de página gana ahora, quién entró y si aparecen elementos que antes no estaban.
6. **Lee tu página y las que te adelantan.** Con Firecrawl, tu versión actual y las tres primeras. El agente apunta qué responden ellas que tú no, qué datos tuyos han caducado y si la intención ha cambiado de guía a comparativa o de artículo a página de servicio.
7. **Pide un formato de salida fijo.** Por URL: veredicto, consultas afectadas, plan por secciones, cambios en title y entradilla, fuentes de cada dato nuevo y lista de pendientes. Regla dura: si no hay dato de una herramienta, no hay cifra de reemplazo.
8. **Monta la cola de aprobación.** Los planes van a un sitio donde una persona los lee y marca sí, ajustar o no. Lo aprobado entra en el [calendario editorial SEO](/blog/calendario-editorial-seo-b2b) junto con las piezas nuevas, porque compite por las mismas horas.
9. **Mide a las ocho semanas.** Es la ventana que usa SE Ranking en su flujo. Compara la URL actualizada contra su propio periodo anterior y devuelve el resultado al agente para que ajuste el criterio. Para saber si todo esto compensa en horas, [aquí está cómo medirlo](/blog/medir-retorno-agente-de-ia).

## Cuánto cuesta y cuánto tiempo lleva

| Pieza | Precio en diciembre de 2026 | Lo que tienes que vigilar |
|---|---|---|
| DataForSEO | Recarga mínima de 50 $; 0,0012 $ la primera SERP en Standard Queue | La recarga es el único desembolso fijo |
| Firecrawl | Free con 1.000 créditos al mes; 1 crédito por página en un scrape básico | Formatos extra cuestan más créditos por página |
| Claude | Sonnet 5.6 a 2 $ entrada y 10 $ salida por millón de tokens; Batch con 50 % de descuento | Las páginas de la competencia enteras disparan los tokens de entrada |
| Search Console | Sin coste | El límite de filas por petición |

No te doy un total mensual porque depende de cuántas URLs pasen el filtro del paso 3, y ese número es lo que el criterio tiene que mantener pequeño. Si el agente revisa todo el blog cada semana, el coste sube y el equipo deja de leer los planes, que es peor.

En tiempo: una o dos sesiones para escribir el criterio, una tarde para conectar los servidores MCP y hacer la primera pasada a mano, y varias semanas de ajuste hasta que los planes salgan aprobables sin reescribirlos. El cuello de botella, como en [el agente de keyword research](/blog/agente-ia-keyword-research), es el criterio y no la parte técnica.

## Dónde falla y qué no hay que delegarle

**Cambiar la fecha sin cambiar el contenido.** Es la tentación de cualquier automatización de "refresco". Google lo pone como señal de contenido hecho para buscadores en [su guía de contenido útil](https://developers.google.com/search/docs/fundamentals/creating-helpful-content): "Are you changing the date of pages to make them seem fresh when the content has not substantially changed?". El agente solo propone fecha de actualización cuando el plan cambia datos, secciones o recomendaciones.

**Reemplazar cifras viejas por cifras que suenan bien.** Un modelo sin fuente sustituye un precio de 2024 por otro plausible. Si no hay dato leído con su enlace, la cifra va a la lista de pendientes, no al texto.

**Reescribir la sección que traía el tráfico.** Por eso el agente trabaja con las consultas de cada URL: la sección que responde la consulta principal se mejora, no se tira.

**Diagnosticar con la cola cortada.** Con la API devolviendo las filas principales, un sitio grande puede parecer que no pierde nada en consultas largas. Pide los datos por tramos.

**Delegarle la redacción y la publicación.** El agente rinde en detectar y planificar. Los datos propios y la opinión los pone una persona, y es lo que [hace que una IA pueda citarte](/blog/escribir-para-que-la-ia-te-cite).

**Cuándo no compensa.** Si tu blog tiene pocas decenas de artículos con tráfico, una revisión trimestral a mano con Search Console y la skill de actualización hace lo mismo sin mantenimiento. Y si nadie va a leer los planes, no lo montes: acabarás aprobando cambios sin mirarlos. Si quieres usar el mismo criterio en otro asistente, la serie sobre [skills en ChatGPT](/blog/skills-en-chatgpt) y [skills en Gemini](/blog/skills-en-gemini) explica dónde se instala.

## Preguntas frecuentes

**¿Cómo saber qué contenidos actualizar para SEO?**
Compara en Search Console tres meses contra los mismos tres del año anterior, por página y consulta. Prioriza las URLs con más clics perdidos que siguen en primera o segunda página.

**¿Cada cuánto hay que actualizar el contenido de un blog?**
No hay un calendario fijo: se actualiza cuando los datos muestran caída o el contenido caduca. Revisar cada trimestre y medir cada cambio a las ocho semanas es un ritmo razonable.

**¿Cambiar la fecha de un artículo mejora el SEO?**
No si el contenido no cambia de verdad. Google lo señala como práctica a evitar en su guía de contenido útil.

**¿Puede la IA actualizar artículos automáticamente?**
Técnicamente sí, pero no conviene. El agente propone el plan con fuentes y una persona decide, redacta y publica.

**¿Qué herramientas hacen falta para un agente que actualice contenidos?**
Search Console para detectar la caída, DataForSEO para la SERP, Firecrawl para leer las páginas y Claude para el diagnóstico y el plan.

## Cómo lo montamos

Primero el criterio escrito, después la clasificación de la causa y la herramienta al final. En Scale It usamos DataForSEO para la SERP, Firecrawl para leer páginas y Claude como modelo, con el plan por URL como entregable que se aprueba a mano.

Es trabajo de [SEO y GEO](/servicios/seo). [Media hora y lo vemos con tu Search Console](/#contacto).
