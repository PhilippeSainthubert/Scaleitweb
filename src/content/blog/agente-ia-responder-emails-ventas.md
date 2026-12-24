---
title: "Agente de IA para responder emails de ventas: cómo montarlo"
description: "Las piezas, los pasos y el coste de un agente que lee las respuestas a tus campañas y redacta la contestación, con Instantly, Claude, n8n y HubSpot."
pubDate: 2026-12-24
author: "Philippe Saint-Hubert"
cluster: "agentes-de-ia"
tags: ["agentes de IA", "email", "Instantly", "n8n", "B2B"]
---

Un agente de IA para responder emails de ventas lee cada respuesta que llega a tu bandeja comercial, decide qué tipo de respuesta es y redacta la contestación con el hilo y la ficha del CRM delante. Lo sensato en B2B es que la deje como borrador para que un comercial la apruebe, y que solo envíe sin revisión lo que no tiene riesgo.

Casi todo lo que sale hoy al buscar esto son listas de herramientas genéricas o páginas de producto que prometen una bandeja que se contesta sola. El trabajo real está en otra parte: en decidir qué respuestas puede tocar el agente, qué contexto necesita para no inventar y por dónde vuelve el texto aprobado. Abajo están las piezas, los pasos, el coste con precios sacados hoy, 24 de diciembre de 2026, de las webs oficiales, y dónde se rompe.

## ¿Qué trabajo hace exactamente el agente?

Escríbelo en cuatro frases antes de elegir herramienta.

- **Qué entra**: una respuesta a una campaña de email frío o a un correo comercial, con el hilo completo, el paso de la secuencia que la provocó y lo que el CRM sabe de ese contacto y su empresa.
- **Qué decide**: qué tipo de respuesta es (interés, pregunta, objeción, "ahora no", persona equivocada, baja, fuera de oficina), si hay que contestar, con qué siguiente paso y si el caso debe ir directo a una persona.
- **Qué sale**: un borrador listo para enviar con el motivo escrito, la etiqueta del lead actualizada y una nota en el CRM; o un aviso al comercial cuando el lead pide reunión, precio o algo que el agente no sabe.
- **Quién revisa**: el comercial dueño de la campaña aprueba cada borrador al principio, y más tarde solo los de las categorías con riesgo.

Ojo con la frontera. Marcar las bajas y los fuera de oficina es una regla y tu herramienta de envío ya lo hace. Lo que necesita modelo es contestar a "¿esto funciona con nuestro ERP?" con lo que de verdad hace tu producto, o a "escríbeme en marzo" sin perder el hilo. Esa diferencia cambia el presupuesto y está [explicada aquí](/blog/agente-o-automatizacion).

Tampoco es un agente de seguimiento. El de seguimiento escribe a quien no contesta; este contesta a quien ya escribió. Si lo que te falta es lo primero, [el agente de seguimiento de leads es otro](/blog/agente-ia-seguimiento-leads).

## ¿Qué piezas necesita?

Cuatro: la bandeja que recibe, el modelo que redacta, el orquestador que mueve los datos y el CRM que da contexto. Hay dos formas de juntarlas.

### Camino 1: el AI Reply Agent de Instantly

[Instantly](https://instantly.ai) trae su propio agente. Según su [ayuda oficial](https://help.instantly.ai/en/articles/11774076-ai-reply-agent), es "an automated assistant that manages your inbox by reading incoming emails, replying to leads, handling objections, sending follow-ups, and sharing calendar links". Tiene dos modos, "Human-In-The-Loop (HITL) Mode" y "Autopilot Mode", y el segundo está "available on Hyper Growth or higher Outbound plans and Scale or higher Bundle plans".

Dos datos condicionan la decisión, los dos en esa misma página. El coste: "5 Credits per reply once generated, regardless of whether you send, edit, or use the suggested reply". Y el modelo: "The AI Reply Agent currently works only with Instantly Credits and does not support using your own OpenAI API key". Es decir, pagas cada borrador aunque lo tires y no eliges con qué modelo se escribe.

### Camino 2: Instantly como bandeja, n8n, Claude y HubSpot

Aquí Instantly solo recibe y envía. Sus [webhooks](https://developer.instantly.ai/api-reference/webhook/create-webhook) avisan con el evento `reply_received`, y también exponen etiquetas como `lead_interested`, `lead_out_of_office` o `lead_unsubscribed`. La pega es el plan: según su [ayuda de webhooks](https://help.instantly.ai/en/articles/6261906-webhooks), "This feature is available on Hyper Growth or higher Outbound plans and Scale or higher Bundle plans". La contestación aprobada vuelve por [`POST /api/v2/emails/reply`](https://developer.instantly.ai/api-reference/email/reply-to-an-email), con cuatro campos obligatorios: `reply_to_uuid`, `eaccount`, `subject` y `body`.

[Claude](https://www.anthropic.com/claude) redacta. [n8n](https://n8n.io) tiene un nodo [Anthropic Chat Model](https://docs.n8n.io/integrations/builtin/cluster-nodes/sub-nodes/n8n-nodes-langchain.lmchatanthropic/) y, para la aprobación, el nodo de Slack incluye la operación [Send and Wait for Response](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.slack/): "Send a message and wait for a response from the recipient before continuing". [HubSpot](https://www.hubspot.com) aporta el contexto y guarda el rastro: un correo se registra en la ficha con [`POST /crm/v3/objects/emails`](https://developers.hubspot.com/docs/api-reference/crm-emails-v3/guide), donde `hs_timestamp` es obligatorio y `hs_email_direction` admite `INCOMING_EMAIL` para la respuesta del lead.

### ¿Cuál elegir?

| | AI Reply Agent de Instantly | Instantly + n8n + Claude + HubSpot |
|---|---|---|
| Montaje (estimación orientativa) | Horas, dentro de Instantly | Días: flujo, prompt y conexiones |
| Modelo | El de Instantly, sin clave propia | El que elijas, con coste por token |
| Contexto del CRM | El que le des al entrenarlo | El que consultes en cada respuesta |
| Coste por borrador | 5 créditos, se use o no | Tokens del modelo más la ejecución de n8n |
| Envío sin revisión | Modo Autopilot, en planes Outbound Hyper Growth o superiores y Bundle Scale o superiores | Lo decides tú por categoría |
| Encaja si | Tu bandeja vive en Instantly y el producto se explica en un párrafo | Las respuestas dependen de datos del CRM o de documentación técnica |

Nuestra recomendación: si todo tu outbound sale de Instantly y las preguntas que recibes se repiten, empieza por el agente nativo en modo HITL. Monta el segundo camino cuando la contestación buena dependa de saber en qué etapa está la cuenta, qué se habló en la última llamada o qué versión del producto tiene, porque eso vive en el CRM y no en Instantly.

## ¿Cómo se monta, paso a paso?

1. **Saca cien respuestas reales y clasifícalas a mano.** Interés, pregunta de producto, objeción de precio, "ahora no", persona equivocada, baja, fuera de oficina. Es habitual que unas pocas categorías concentren la mayoría; esas son las que el agente contesta; el resto va a una persona.
2. **Escribe la respuesta canónica de cada categoría.** No el texto final, sino qué tiene que conseguir: proponer reunión con enlace, pedir el dato que falta, aceptar la baja sin discutir. La skill [Respuestas a objeciones en frío](/skills/respuestas-a-objeciones-frio) clasifica respuestas y escribe la contestación breve o el motivo para descalificar; para las objeciones de más adelante en el ciclo está [Manejo de objeciones de ventas](/skills/manejo-objeciones-ventas).
3. **Conecta la entrada.** En el camino nativo: **Agents** en la barra lateral, **AI Reply Agent**, eliges modo, configuras y asignas campañas y buzones. En el otro: webhook `reply_received` hacia n8n, y desde ahí recuperas el hilo con [`GET /api/v2/emails`](https://developer.instantly.ai/api-reference/email/list-email), que filtra por `lead` y acepta una búsqueda que empieza por `thread:`.
4. **Trae el contexto antes de redactar.** Empresa, etapa del negocio, dueño, última actividad y notas de HubSpot. Sin esto el modelo contesta con buena ortografía y sin saber con quién habla.
5. **Obliga a devolver formato fijo**: categoría, confianza, necesita persona sí o no, motivo y borrador. Y una salida válida: "no contestar", con el motivo.
6. **Pon la aprobación en medio.** Borrador a Slack con Send and Wait for Response; si el comercial aprueba, n8n envía por la API de Instantly y registra el correo en HubSpot. En el camino nativo, modo HITL.
7. **Escribe las salidas a persona.** Precio, descuentos, condiciones contractuales, quejas, cuentas de tu lista objetivo y cualquier pregunta técnica sin respuesta en tu documentación. Ahí el agente avisa con el hilo resumido y no redacta.
8. **Prueba con respuestas viejas antes de soltarlo.** Pasa las cien del paso 1 y compara con lo que contestó el equipo. La skill [Banco de pruebas para respuestas de un agente](/skills/banco-de-pruebas-respuestas-agente) arma de 30 a 50 casos con criterio de aprobado o fallado.

Si antes de montar nada quieres probar el prompt con una skill en el asistente que ya usas, [así se instalan en Claude](/blog/skills-en-claude) y [así se usan en ChatGPT](/blog/skills-en-chatgpt).

## ¿Cuánto cuesta y cuánto tiempo lleva?

Precios publicados el 24 de diciembre de 2026 en las páginas oficiales:

| Pieza | Precio | Unidad de cobro |
|---|---|---|
| Instantly Outreach | Growth a "$47/mo"; Hypergrowth, el primero con webhooks, a "$107/monthly" ([precios](https://instantly.ai/pricing)) | Suscripción mensual |
| AI Reply Agent | Solo con Instantly Credits; el plan Growth Credits cuesta "$47/mo" con "1500 Instantly Credits Monthly" ([precios](https://instantly.ai/pricing)) | 5 créditos por borrador generado |
| Claude | Haiku 5.5 a "$0.10 / MTok" de entrada y "$0.50 / MTok" de salida en prompts de hasta 100.000 tokens; Sonnet 5.5 a "$2 / MTok" y "$10 / MTok" ([precios](https://platform.claude.com/docs/en/about-claude/pricing)) | Token |
| n8n | Starter a 20 € al mes facturado al año, con 2.500 ejecuciones ([precios](https://n8n.io/pricing/)) | Ejecución: "a single run of your entire workflow" |
| HubSpot | Free a "$0/mo", "Free for up to 2 users" ([precios](https://www.hubspot.com/pricing/crm)) | Asiento, en los planes de pago |

El modelo pesa poco. Un borrador con unos 4.000 tokens de entrada (hilo, ficha y prompt) y 400 de salida cuesta con Sonnet 5.5 unos 0,012 $: 0,008 de entrada y 0,004 de salida. Quinientas respuestas al mes son unos 6 $. Lo que pagas son las cuotas, y en el camino propio sobre todo el salto de Growth a Hypergrowth en Instantly para tener webhooks. El reparto completo de un presupuesto de agente está [aquí](/blog/cuanto-cuesta-un-agente-de-ia).

En n8n cada respuesta recibida dispara una ejecución: decide el plan el volumen de respuestas, no el de envíos. Si dudas de orquestador, [n8n, Make o código](/blog/n8n-make-o-codigo).

En plazos, como estimación orientativa y no como dato medido: un día para clasificar respuestas y escribir las canónicas, de dos a cuatro días para el flujo propio (horas en el nativo) y de tres a cuatro semanas aprobando borradores antes de soltar alguna categoría.

## ¿Dónde falla y qué no hay que delegarle?

**Inventar lo que tu producto hace.** Es el fallo caro. Un lead pregunta si integráis con su software y el modelo dice que sí porque suena bien. Regla dura: cada afirmación sobre producto sale de un documento que le das, y si no está, el borrador dice que lo confirma una persona. Es la misma degradación que explica [por qué los agentes fallan en el mes dos](/blog/por-que-falla-tu-agente-de-ia).

**El reenvío por si acaso.** La API de respuesta de Instantly puede devolver el código `send_outcome_unknown`, y su [documentación](https://developer.instantly.ai/api-reference/email/reply-to-an-email) avisa de que el correo puede haber salido. Si tu flujo reintenta a ciegas, el lead recibe la misma respuesta dos veces. Comprueba los enviados antes de repetir.

**Dos agentes contestando el mismo hilo.** Si dejas activo el AI Reply Agent y además montas tu flujo, o si un comercial contesta a mano mientras el borrador espera en Slack, el lead recibe dos respuestas. Un hilo, un responsable.

**El presupuesto que se acaba en silencio.** En Instantly puedes fijar un tope mensual de créditos, y según su ayuda, "When the budget is exceeded, the AI reply agent stops generating automatic replies and follow-ups". Pon una alerta: una bandeja que deja de contestar sin avisar es peor que no tener agente.

**Lo que no se delega nunca**: hablar de precio o descuentos, aceptar condiciones, contestar a un cliente actual enfadado, discutir una baja o escribir a una cuenta estratégica sin que la vea su dueño. Ahí el agente resume el hilo y se aparta.

## ¿Cuándo no compensa montarlo?

Si recibes diez respuestas a la semana, un comercial las contesta mejor en veinte minutos. Si casi todas son bajas y fuera de oficina, lo que falla es la campaña: revisa [el primer email](/blog/primer-email-que-se-contesta) y [la entregabilidad](/blog/entregabilidad-email-frio) antes de automatizar la bandeja. Y si tu venta es a pocas cuentas grandes, cada respuesta es la relación; ahí compensa más [investigar la cuenta antes de contestar](/blog/agente-ia-investigar-cuentas) que redactar por ti.

## Preguntas frecuentes

**¿Qué es un agente de IA para responder emails?**
Un sistema que lee cada respuesta que llega a la bandeja, la clasifica, consulta el contexto del lead y redacta la contestación. En ventas B2B lo normal es que deje un borrador para que lo apruebe un comercial.

**¿Puede la IA responder correos automáticamente sin revisión?**
Puede, pero no conviene empezar así. Instantly reserva su modo Autopilot a los planes Outbound Hyper Growth o superiores y Bundle Scale o superiores, y recomienda empezar en HITL. Suelta sin revisión solo las categorías sin riesgo y deja precio, condiciones y quejas siempre en manos de una persona.

**¿Cuánto cuesta un agente de IA para responder emails?**
En Instantly, cada borrador del AI Reply Agent cuesta 5 créditos y el plan Growth Credits son 47 $ al mes con 1.500 créditos. Montándolo tú, el modelo cuesta céntimos por respuesta y lo que pesa es Hypergrowth, a 107 $ al mes, más n8n desde 20 € al mes facturado al año.

**¿Puedo usar Claude con Instantly?**
No dentro del AI Reply Agent, que solo funciona con créditos de Instantly. Sí con un orquestador: el webhook de Instantly avisa a n8n, Claude redacta y la respuesta vuelve por la API de Instantly.

## Cómo lo montamos

Primero las categorías y las respuestas canónicas, después las salidas a persona y la herramienta al final. En Scale It usamos Instantly para el email frío, HubSpot como CRM, n8n para orquestar y Claude como modelo, con cada borrador aprobado por el comercial de la campaña hasta que una categoría demuestra que puede ir sola.

Es trabajo de [agentes de IA](/servicios/agentes-de-ia) y de [outbound](/servicios/outbound). Si quieres, [media hora y lo vemos con tu bandeja delante](/#contacto).
