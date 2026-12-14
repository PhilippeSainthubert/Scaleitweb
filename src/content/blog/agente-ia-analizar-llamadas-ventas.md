---
title: "Agente de IA para el análisis de llamadas de ventas: cómo montarlo"
description: "Cómo montar un agente que analiza tus llamadas de ventas con HubSpot, n8n y Claude o ChatGPT: piezas, pasos, coste con precios de hoy y dónde falla."
pubDate: 2026-12-14
author: "Philippe Saint-Hubert"
cluster: "agentes-de-ia"
tags: ["agentes de IA", "llamadas de ventas", "HubSpot", "n8n", "ventas B2B"]
---

Un agente de IA para el análisis de llamadas de ventas coge la transcripción de cada llamada, saca lo que dijo el cliente (dolor, objeciones, quién decide, próximos pasos), lo compara con lo que tiene la oportunidad en el CRM y deja una nota con lo que falta por averiguar. Lo que no hace es mover la oportunidad de etapa, tocar el forecast ni evaluar al comercial: propone, y una persona confirma.

La mayoría de lo que sale hoy al buscar esto son páginas de proveedores de telefonía y de conversation intelligence vendiendo su plataforma. Aquí va lo contrario: cómo montarlo con piezas que probablemente ya tienes (HubSpot, n8n y un modelo como Claude o ChatGPT), con precios sacados hoy, 14 de diciembre de 2026, de las webs oficiales, y los sitios donde se rompe.

## ¿Qué trabajo hace exactamente el agente de análisis de llamadas?

Escríbelo en cuatro frases antes de tocar ninguna herramienta.

- **Qué entra**: la transcripción de una llamada comercial ya terminada, la ficha de la oportunidad y del contacto en el CRM, y tu marco de cualificación (MEDDIC, BANT o el que uséis de verdad).
- **Qué decide**: qué frases del cliente son dolor, objeción, criterio de decisión o compromiso; qué criterio de cualificación queda cubierto con evidencia y cuál sigue vacío; si lo que se dijo contradice algo que ya pone el CRM; y qué pregunta conviene hacer en la siguiente llamada.
- **Qué sale**: una nota en la ficha con el resumen, cada hallazgo con su cita literal, los huecos de cualificación, los próximos pasos con dueño y fecha, y una propuesta de cambios en campos del CRM que nadie aplica sin revisar.
- **Quién revisa**: el comercial que hizo la llamada, el mismo día, antes de que nada cambie en el CRM. El responsable de ventas lee el resumen semanal de objeciones y huecos.

La frontera importa: resumir una llamada en cinco viñetas es una automatización, y HubSpot ya lo hace solo si tienes el plan adecuado. Lo que pide un agente es el cruce: detectar que el cliente dijo "esto lo firma el director financiero" cuando el CRM pone como decisor al director de operaciones. Esa diferencia está [explicada aquí](/blog/agente-o-automatizacion).

## ¿Qué piezas necesita?

### La transcripción: HubSpot o un modelo de voz

Si usas el teléfono de [HubSpot](https://www.hubspot.com), la transcripción puede venir hecha, pero no en todos los planes. Su ayuda lo dice así: "Only recordings made by users with assigned Sales Hub or Service Hub Professional or Enterprise seats will be automatically transcribed" ([revisar grabaciones y transcripciones](https://knowledge.hubspot.com/calling/review-call-recordings-and-transcripts), actualizada el 9 de octubre de 2026). La transcripción se ve en "CRM" > "Calls", pinchando en el título de la llamada y en la pestaña "Transcript". Esa misma página describe un resumen generado con IA con el propósito de la llamada, los puntos clave, las decisiones, el sentimiento y los próximos pasos, y avisa de que "to use Breeze call summaries, you must turn on Breeze Assistant and call recording". El español figura en la lista de "Call and meeting transcription languages" de su [página de idiomas](https://knowledge.hubspot.com/help-and-resources/hubspot-language-offerings).

Si no tienes Professional, o grabas con otro proveedor, transcribe tú. En [ChatGPT](https://chatgpt.com) puedes probar a mano, pero para el flujo desatendido se usa la API de OpenAI: en su [página de precios](https://developers.openai.com/api/docs/pricing), dentro de "Speech and transcription", gpt-transcribe figura a "$0.0045 / minute". Y su [guía de speech to text](https://developers.openai.com/api/docs/guides/speech-to-text) marca el límite: "Files can be up to 25 MB".

### El análisis: Claude o un modelo de OpenAI

Al modelo le llega texto, la transcripción y la ficha del CRM, y devuelve un JSON con formato fijo. En Scale It usamos [Claude](https://www.anthropic.com/claude). Según su [documentación de precios](https://platform.claude.com/docs/en/about-claude/pricing), Claude Sonnet 5.5 está a "$2 / MTok" de entrada y "$10 / MTok" de salida, y Claude Haiku 5.5, para prompts de hasta 100.000 tokens, a "$0.10 / MTok" y "$0.50 / MTok". Si el análisis puede esperar a la noche, la Batch API aplica "a 50 percent discount on both input and output tokens". Con OpenAI el planteamiento es el mismo; elegir modelo para un caso concreto está en [esta comparativa de asistentes](/blog/comparativa-asistentes-ia-con-skills).

### El orquestador: n8n

[n8n](https://n8n.io/pricing) une las piezas. Su plan Starter cuesta "20€/mo, billed annually" con "2.5K" ejecuciones de flujo, y la misma página indica que hay una versión autoalojada en GitHub. Tiene nodos para todo lo que hace falta: el [nodo de OpenAI](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-langchain.openai/) incluye la operación "Transcribe a Recording", el [de Anthropic](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-langchain.anthropic/) la de "Message a Model", y el [de HubSpot](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.hubspot/) "Create an engagement" para escribir la nota. Un detalle que cambia el diseño: la [documentación del HubSpot Trigger](https://docs.n8n.io/integrations/builtin/trigger-nodes/n8n-nodes-base.hubspottrigger/) lista eventos de empresas, contactos, conversaciones, negocios y tickets, y no lista eventos de llamadas. Si dudas entre n8n y código, [la comparación está aquí](/blog/n8n-make-o-codigo).

### El CRM: HubSpot, también como fuente

Además de destino, HubSpot es de donde salen los datos. La [API de llamadas](https://developers.hubspot.com/docs/api-reference/latest/crm/activities/calls/guide.md) guarda la grabación en la propiedad `hs_call_recording_url`, descrita como "The URL that stores the call recording". Y el endpoint [get transcript](https://developers.hubspot.com/docs/api-reference/latest/crm/extensions/transcriptions/get-transcript) recupera una transcripción por su identificador, con un campo de origen que, según la referencia, "can be either 'HUBSPOT_GENERATED' or 'INTEGRATOR_GENERATED'". Lo usamos en Scale It como CRM.

## ¿Cómo se monta, paso a paso?

1. **Prueba el criterio a mano antes de automatizar.** Coge diez transcripciones de llamadas que conozcas y pásalas por Claude o ChatGPT con instrucciones fijas. La nuestra está publicada: la skill [notas-llamada-a-resumen-crm](/skills/notas-llamada-a-resumen-crm/SKILL.md), que separa lo que dijo el cliente de lo que dedujo el comercial y marca los huecos en vez de rellenarlos. [Así se instala en Claude](/blog/skills-en-claude) y [así se usa en ChatGPT](/blog/skills-en-chatgpt). Si en diez llamadas que conoces el resumen se inventa compromisos, no automatices todavía.
2. **Fija el marco de cualificación y el formato de salida.** Un JSON con campos cerrados: dolor, situación actual, decisor, criterios, plazo, objeciones, competidores mencionados, próximos pasos, huecos. Cada campo con la cita literal y el minuto. Si un campo no tiene cita, va vacío. Para MEDDIC, el criterio que usamos está en la skill [calificacion-oportunidad-meddic](/skills/calificacion-oportunidad-meddic/SKILL.md).
3. **Elige de dónde sale la transcripción.** Con Sales Hub Professional, de HubSpot: prueba con una llamada real que el endpoint de transcripciones te la devuelve antes de construir nada encima. Sin Professional, descarga el audio y transcríbelo con el nodo de OpenAI; si el fichero pasa de 25 MB, hay que comprimirlo o trocearlo.
4. **Define el disparador.** Como el HubSpot Trigger de n8n no lista llamadas, usa un Schedule Trigger cada hora que busque llamadas terminadas desde la última ejecución, asociadas a una oportunidad abierta y de más de cinco minutos. Las de dos minutos no tienen nada que analizar y solo suman minutos de transcripción y tokens.
5. **Monta el análisis.** Nodo de Anthropic con el prompt del paso 2, la transcripción y los campos de la oportunidad. Pide que compare lo dicho con lo que pone el CRM y que señale las contradicciones por separado.
6. **Escribe una nota, no campos.** Con "Create an engagement", el resumen va como nota en la oportunidad. Los cambios de campos propuestos van en esa misma nota, para que el comercial los aplique o los descarte.
7. **Añade el resumen semanal.** Un segundo flujo agrupa las objeciones y los huecos de la semana y los manda al responsable de ventas. Para preparar respuestas a las que se repiten, la skill [manejo-objeciones-ventas](/skills/manejo-objeciones-ventas/SKILL.md).
8. **Mide qué porcentaje de notas corrige el comercial.** Si a las tres semanas sigue alto, el fallo está en el prompt o en la calidad del audio, no en el modelo. El resto de métricas está en [cómo medir si un agente de IA te ahorra dinero](/blog/medir-retorno-agente-de-ia).

## ¿Cuánto cuesta y cuánto tiempo lleva?

| Pieza | Herramienta | Precio publicado el 14 de diciembre de 2026 | Nota |
|---|---|---|---|
| Transcripción nativa | HubSpot Sales Hub Professional | "$90/mo/seat" y "$100/mo/seat" según modalidad de pago, más "$1,500" de onboarding | "750 hours of transcription per account per month" |
| Transcripción por API | OpenAI gpt-transcribe | "$0.0045 / minute" | Ficheros de hasta 25 MB |
| Análisis | Claude Sonnet 5.5 o Haiku 5.5 | "$2 / MTok" y "$10 / MTok"; Haiku, "$0.10 / MTok" y "$0.50 / MTok" | 50 % menos con Batch API |
| Orquestador | n8n Starter | "20€/mo, billed annually" | "2.5K" ejecuciones |

En la [página de precios de Sales Hub](https://www.hubspot.com/pricing/sales), el plan de entrada es Starter, desde "$7/mo/seat", pero la fila "Call transcription and coaching" está vacía en Starter y rellena en Professional. Esa es la decisión cara: si ya pagas Professional, la transcripción te sale incluida; si no, subir de plan solo para esto rara vez compensa frente a transcribir por API. Una llamada de 30 minutos con gpt-transcribe son 0,135 $. El coste del modelo depende de la longitud de la transcripción y de tu prompt: mídelo con tus diez llamadas de prueba en vez de fiarte de un cálculo genérico. El reparto completo de un presupuesto de agente está [aquí](/blog/cuanto-cuesta-un-agente-de-ia).

En plazos: una tarde para el formato de salida y la prueba manual con diez llamadas, dos o tres días para dejar el flujo en pie, y dos o tres semanas de llamadas reales hasta que el comercial deje de corregir las notas.

## ¿Dónde falla el análisis de llamadas con IA?

**La transcripción.** Un nombre de empresa, de producto o de persona mal transcrito pasa al análisis tal cual, porque el modelo analiza lo que está escrito, no lo que se dijo. Si una cifra o un nombre va a acabar en el CRM, el comercial lo confirma contra el audio.

**El compromiso inventado.** "Lo vemos la semana que viene" no es un próximo paso con fecha, y un modelo tiende a convertirlo en uno. Por eso cada hallazgo lleva cita literal: si la cita no dice lo que dice el resumen, se ve al instante.

**Las llamadas de vídeo.** La ayuda de HubSpot indica que las integraciones de Zoom o Microsoft Teams crean registros de reunión y remite a otro artículo, así que no entran por el mismo camino que las llamadas. Si vendes por vídeo, decide la fuente de la transcripción antes de montar el flujo.

**Los modelos que caducan.** La guía de speech to text de OpenAI marca whisper-1, gpt-4o-transcribe y gpt-4o-mini-transcribe como obsoletos, con cierre el 26 de febrero de 2027. Si copias un tutorial que los usa, el flujo deja de funcionar ese día.

## ¿Qué no hay que delegarle?

- **Cambiar la etapa de la oportunidad o el forecast.** El agente propone; el comercial y su responsable deciden.
- **Evaluar al comercial.** Un resumen de objeciones sirve para formar al equipo. Puntuar a personas con lo que sale de un modelo es otra conversación, con implicaciones laborales que no resuelve una herramienta.
- **Mandar el email de seguimiento.** Puede redactar un borrador; lo envía quien estuvo en la llamada. Si quieres automatizar lo que pasa después, está [el agente de seguimiento de leads](/blog/agente-ia-seguimiento-leads).
- **Decidir si se graba.** Antes de grabar una sola llamada, resuelve con tu asesor legal cómo informas al cliente. Este artículo no cubre esa parte.

## ¿Cuándo no compensa montarlo?

Si tu equipo hace pocas llamadas comerciales a la semana, el responsable puede escuchar las importantes y leer las notas del comercial con mejor criterio. Si ya pagas Sales Hub Professional y lo que quieres es un resumen por llamada, prueba primero el resumen nativo de HubSpot: el agente solo añade valor cuando cruzas la llamada con el CRM y con tu marco de cualificación. Y si las llamadas no se graban o nadie lee las notas del CRM, el problema está antes del agente. El filtro general está en [qué procesos conviene dar a un agente](/blog/que-procesos-dar-a-un-agente), y lo que hay que preparar antes de la llamada, en [el agente para investigar empresas antes de una reunión](/blog/agente-ia-investigar-cuentas).

## Preguntas frecuentes

**¿Qué es un agente de IA para el análisis de llamadas de ventas?**
Un flujo que toma la transcripción de cada llamada comercial, extrae dolor, objeciones, decisores y próximos pasos con cita literal, lo cruza con la oportunidad del CRM y propone cambios que revisa el comercial.

**¿HubSpot transcribe las llamadas de ventas en todos los planes?**
No. Su ayuda indica que solo se transcriben automáticamente las grabaciones de usuarios con licencias de Sales Hub o Service Hub Professional o Enterprise, y en la página de precios la fila de transcripción de llamadas está vacía en Starter.

**¿Puedo analizar llamadas de ventas con ChatGPT o Claude sin montar nada?**
Sí: pega la transcripción con unas instrucciones fijas o con una skill. Es la forma correcta de empezar. El agente tiene sentido cuando son muchas llamadas a la semana y quieres la nota en el CRM sin que nadie la pida.

**¿Cuánto cuesta transcribir una llamada de ventas con IA?**
Con gpt-transcribe de OpenAI, a "$0.0045 / minute", una llamada de 30 minutos son 0,135 $. Con HubSpot, la transcripción va incluida en Sales Hub Professional, que tiene un límite de 750 horas por cuenta al mes.

**¿Qué herramientas hacen falta para analizar llamadas de ventas con IA?**
Una fuente de transcripción (HubSpot u OpenAI), un modelo para el análisis (Claude o un modelo de OpenAI), un orquestador como n8n y el CRM donde se escribe la nota.

## Cómo lo montamos

Primero el formato de salida y diez llamadas de prueba a mano, después el flujo. En Scale It usamos HubSpot como CRM, n8n como orquestador y Claude como modelo, con una regla: ningún hallazgo entra en la nota sin su cita literal. Es trabajo de [agentes de IA](/servicios/agentes-de-ia) y, cuando toca ordenar el CRM que recibe esas notas, de [RevOps](/servicios/revops-crm). [Media hora y lo vemos con tu caso](/#contacto).
