---
title: "Agente de IA para contenido de LinkedIn: cómo montarlo en B2B"
description: "Qué hace un agente que prepara tus posts de LinkedIn, sus piezas (Claude, Perplexity y Metricool), los pasos, el coste con precios de hoy y qué no delegarle."
pubDate: 2026-12-10
author: "Philippe Saint-Hubert"
cluster: "agentes-de-ia"
tags: ["agentes de IA", "LinkedIn", "contenido B2B", "Metricool", "Claude"]
---

Un agente de IA para el contenido de LinkedIn coge tus pilares, lo que ha pasado esta semana en tu sector y lo que funcionó el mes pasado, propone qué publicar y deja los borradores en el calendario para que alguien los apruebe. Lo que no hace es publicar solo, inventarse tu experiencia ni contestar los comentarios.

Con tres piezas basta: [Perplexity](https://www.perplexity.ai) para buscar qué se mueve en tu tema, [Claude](https://www.anthropic.com/claude) para decidir y redactar, y [Metricool](https://metricool.com) para dejar el post programado y leer las métricas. Abajo tienes para quién es, las piezas, los pasos, el coste con precios sacados hoy, 10 de diciembre de 2026, de las webs oficiales, y dónde se rompe.

## ¿Para quién es un agente de contenido de LinkedIn?

Para una empresa B2B en la que una o dos personas publican con nombre propio (fundador, director comercial, alguien de producto) y el cuello de botella no es escribir, sino decidir cada semana sobre qué escribir y no perder las ideas que salen en las llamadas.

No es para quien todavía no sabe de qué quiere hablar. Si no tienes pilares, el agente rellenará el calendario con lo mismo que publica todo el mundo. Primero los pilares: la skill [pilares-contenido-linkedin](/skills/pilares-contenido-linkedin) los saca de tu propuesta de valor y de las objeciones reales que oyes en ventas, con un criterio escrito de qué no publicar.

## ¿Qué trabajo hace exactamente el agente?

Escríbelo en cuatro frases antes de tocar ninguna herramienta.

- **Qué entra**: el documento de pilares y voz, notas o transcripciones de llamadas, artículos o webinars propios, búsquedas sobre lo que ha pasado en tu sector en los últimos siete días y las métricas de tus últimos posts.
- **Qué decide**: qué tres o cuatro temas merecen post esta semana, con qué ángulo, en qué formato y en qué pilar cae cada uno. Y qué noticia no merece nada aunque sea tendencia.
- **Qué sale**: borradores con gancho, cuerpo y fuente de cada dato, guardados en el calendario como pendientes de revisión, más una nota de por qué propone cada tema.
- **Quién revisa**: la persona que firma el post, siempre. Corrige la voz, añade lo que solo ella sabe y aprueba o descarta.

Si quitas el "qué decide" y lo dejas en "redacta un post sobre X cada martes", no tienes un agente, tienes una plantilla con un modelo detrás. Vale, pero es [otra cosa con otro presupuesto](/blog/agente-o-automatizacion).

## ¿Qué piezas necesita?

Tres herramientas y un documento. El documento es lo más importante.

### Claude: el criterio y la redacción

[Claude](https://www.anthropic.com/claude) lee el documento de pilares, las búsquedas y las métricas, elige los temas y escribe. Puedes usarlo desde la app con conectores o por API dentro de un flujo. Por API, la fila de Claude Sonnet 5.5 marca "$2 / MTok" de entrada y "$10 / MTok" de salida ([precios oficiales](https://platform.claude.com/docs/en/about-claude/pricing), diciembre de 2026). Para redactar con la voz de una persona no merece la pena bajar a un modelo más barato: el ahorro son céntimos y la corrección la pagas en tiempo de quien firma.

Si trabajas desde el chat, lo que repites cada semana conviene guardarlo como skill para no pegar las instrucciones cada vez: [así se instalan en Claude](/blog/skills-en-claude) y [así funcionan en ChatGPT](/blog/skills-en-chatgpt).

### Perplexity: qué se mueve en tu tema esta semana

[Perplexity](https://www.perplexity.ai) hace la búsqueda. Si lo usas por API, la Search API devuelve resultados sin redactar nada, en su propia descripción "Ranked web results as JSON, with page text extracted into each result's `snippet`. No model, no generated answer, no token billing." ([precios de la API](https://docs.perplexity.ai/getting-started/pricing)). Es justo lo que quieres: la interpretación la hace Claude con tu criterio, no otro modelo con el suyo.

Cuesta "$5.00" por cada 1.000 peticiones en la fila "Search API", y la misma página aclara que "A successful request containing an array of up to five queries is one billing unit." Agrupa las cinco búsquedas semanales de tus pilares en una sola petición. Si prefieres usarlo como asistente y no como API, [aquí está cómo funcionan sus skills](/blog/skills-en-perplexity).

### Metricool: el calendario, la revisión y las métricas

[Metricool](https://metricool.com) es donde el borrador se convierte en post programado. Lo que lo hace útil para un agente es su servidor MCP: según su ayuda, desde el planificador se puede ver lo programado, consultar la mejor hora, crear y editar publicaciones y "create posts for review or send them for review" ([límites y planes del MCP](https://help.metricool.com/en/article/mcp-limits-and-plan-requirements-h72jg)). La conexión se hace con la dirección `https://ai.metricool.com/mcp` y tiene guía para Claude, ChatGPT y n8n, entre otros ([cómo conectar el MCP](https://help.metricool.com/en/article/how-to-connect-metricools-mcp-eqp9h)).

Dos detalles que cambian el plan. El MCP funciona en cualquier plan, gratuito incluido, pero "LinkedIn connection is not available on the Free plan; it's included on Starter or higher plans" ([conectar LinkedIn](https://help.metricool.com/en/article/how-to-connect-linkedin-to-metricool-jq80g)). Y en una misma marca se conecta un perfil personal o una página de empresa, no los dos: si publicas en ambos, son dos marcas.

## ¿Cómo se monta, paso a paso?

1. **Escribe el documento de criterio.** Pilares con su peso, temas vetados, cinco posts tuyos que te gusten como referencia de voz, frases que nunca dirías y una regla dura: ningún dato sin fuente y ninguna experiencia que no venga de tus notas. Este documento es el prompt del sistema.
2. **Monta la entrada de ideas propias.** Una carpeta o base donde caen transcripciones de llamadas, notas de reuniones y contenido largo ya publicado. Es lo que distingue tus posts de los de cualquiera. Para sacar varios posts de un artículo o un webinar, la skill [repurpose-contenido-a-linkedin](/skills/repurpose-contenido-a-linkedin) separa las ideas con sustancia y asigna a cada una un formato distinto.
3. **Configura la búsqueda semanal.** Una consulta por pilar, limitada a los últimos siete días, agrupadas en una petición a la Search API de Perplexity. El agente recibe los resultados con su URL y decide si alguno merece post.
4. **Conecta Metricool a Claude.** Añade el MCP como conector personalizado y la cuenta de LinkedIn en una marca con plan Starter o superior. Ojo con Claude Free: según la propia ayuda de Metricool, solo permite un conector personalizado a la vez.
5. **Fija el formato de salida.** Por cada propuesta: pilar, tema, ángulo, gancho, cuerpo, fuentes enlazadas y una línea de por qué ahora. Si una idea no trae fuente ni sale de tus notas, el agente la descarta en lugar de escribirla.
6. **Deja el borrador en revisión, nunca publicado.** Que el agente cree las publicaciones como pendientes de revisión en el planificador. La aprobación final queda siempre en manos de quien firma.
7. **Cierra el bucle con las métricas.** Una vez al mes, el agente lee la analítica de los posts desde Metricool y ajusta el reparto de temas y formatos. La skill [analisis-rendimiento-posts-linkedin](/skills/analisis-rendimiento-posts-linkedin) hace ese diagnóstico con medianas, para que un post viral no decida la estrategia, y avisa cuando hay pocos posts para concluir nada.
8. **Mide lo que importa el primer mes:** cuánto reescribe quien firma antes de aprobar. Si a las tres semanas sigue reescribiendo medio post, el problema está en el documento de criterio, no en el modelo.

## ¿Cuánto cuesta y cuánto tiempo lleva?

Precios en diciembre de 2026, sacados hoy de las páginas oficiales.

| Pieza | Herramienta | Precio publicado | Qué gasta esta tarea |
|---|---|---|---|
| Búsqueda | Perplexity Search API | "$5.00" por 1.000 peticiones; hasta cinco consultas por petición cuentan como una | Una petición semanal: 0,005 $ |
| Criterio y redacción | Claude Sonnet 5.5 por API | "$2 / MTok" entrada y "$10 / MTok" salida | Unos 0,055 $ por tanda de borradores |
| Calendario y métricas | Metricool | Starter "From €16/month" o "From €20/month" según la facturación, en su [página de precios](https://metricool.com/pricing/); LinkedIn no está en el plan gratuito | La cuota del plan |

El cálculo del modelo supone unos 20.000 tokens de entrada (documento de criterio, búsquedas, notas y métricas) y 1.500 de salida por tanda: 0,04 $ de entrada y 0,015 $ de salida a los precios de Sonnet 5.5. Si usas Claude desde la app con tu suscripción en vez de por API, esa partida desaparece. La parte que se paga de verdad es la cuota de Metricool y, sobre todo, las horas de ajuste. El reparto completo de un presupuesto de agente está [aquí](/blog/cuanto-cuesta-un-agente-de-ia).

En plazos: una o dos sesiones para el documento de criterio, una tarde para conectar Metricool y dejar la primera tanda en revisión, y tres o cuatro semanas de uso real hasta que los borradores salgan con la voz de quien firma.

## ¿Dónde falla y qué no hay que delegarle?

**La experiencia inventada.** Es el fallo más caro. Un modelo escribe "el año pasado un cliente nos dijo..." con total aplomo si se lo permites. Regla en el prompt y en la revisión: toda anécdota sale de una nota o transcripción que se pueda señalar, o no existe.

**La voz plana.** Sin ejemplos reales de cómo escribe la persona, todos los posts suenan igual que el resto del feed. El remedio es el documento de criterio, no cambiar de modelo.

**La noticia mal leída.** La búsqueda trae titulares; el agente puede atribuir a una empresa algo que dijo otra. Cada dato del post lleva su enlace, y quien firma abre los enlaces antes de aprobar.

**Los comentarios y los mensajes.** Además de que el propio Metricool indica que los comentarios y la bandeja de entrada no están disponibles por el MCP, es trabajo humano: ahí es donde una conversación se convierte en reunión. Si quieres que el contenido alimente ventas, el siguiente paso es [el agente de prospección en LinkedIn](/blog/agente-ia-prospeccion-linkedin), con su propia cola de aprobación.

**La publicación.** El agente programa en revisión. Quien firma aprueba. Sin excepciones, ni siquiera cuando "esta semana no hay tiempo".

## ¿Cuándo no compensa montarlo?

Si publicas una vez a la semana y ya sabes sobre qué, un buen prompt o una skill en el chat te resuelven casi todo sin montar nada. Si nadie va a revisar los borradores, el agente acabará publicando lo mismo que todos con tu nombre. Si no tienes ideas propias que meterle (llamadas, datos, casos), lo único que puede hacer es resumir lo que otros dicen. Y si lo que buscas es alcance pagado, lo que necesitas es [promocionar la publicación de un empleado en LinkedIn Ads](/blog/promocionar-publicacion-de-un-empleado-linkedin-ads), no más posts. El filtro general está en [qué procesos conviene dar a un agente](/blog/que-procesos-dar-a-un-agente).

## Preguntas frecuentes

**¿Qué agente de IA para contenido de LinkedIn uso si no quiero montar nada?**
Una skill en tu asistente de siempre: le das tus pilares y tus notas y te devuelve borradores en el chat. El [catálogo de skills de marketing](/blog/catalogo-skills-marketing-b2b) tiene varias de LinkedIn. Montar el agente compensa cuando quieres búsqueda semanal, calendario y métricas sin pedirlo cada vez.

**¿Metricool puede publicar en LinkedIn desde Claude?**
Su MCP permite crear, editar y programar publicaciones, o dejarlas para revisión. La conexión con LinkedIn pide plan Starter o superior, y en una marca va un perfil personal o una página de empresa, no los dos.

**¿Se nota que un post de LinkedIn está hecho con IA?**
Se nota cuando no lleva nada propio: ni una anécdota real, ni un dato tuyo, ni una opinión. Por eso el agente propone y quien firma añade lo que solo esa persona sabe.

**¿Cuánto cuesta un agente de IA para LinkedIn?**
Con los precios de hoy, la búsqueda y la redacción por API son céntimos por semana. Lo que se paga es la cuota de la herramienta de programación, Metricool Starter desde "From €16/month" o "From €20/month" según la facturación, y las semanas de ajuste del criterio.

## Cómo lo montamos

Primero los pilares y el documento de voz, después la entrada de ideas propias y la herramienta al final. En Scale It usamos Claude como modelo, Perplexity para buscar y Metricool para programar, con una regla: nada se publica sin que lo apruebe quien lo firma. Si el contenido tiene que acabar en conversaciones, mira también [el agente que investiga cuentas antes de una reunión](/blog/agente-ia-investigar-cuentas).

Es trabajo de [agentes de IA](/servicios/agentes-de-ia). [Media hora y lo vemos con tu caso](/#contacto).
