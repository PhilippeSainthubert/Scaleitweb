---
title: "Agente de IA para outreach a influencers: contacto y brief"
description: "Cómo montar un agente de IA que escribe a creadores B2B por email, LinkedIn o Instagram, lee sus respuestas y prepara el brief, con Unipile, Claude y n8n."
pubDate: 2026-12-31
author: "Philippe Saint-Hubert"
cluster: "influencers"
tags: ["agentes de IA", "influencers B2B", "outreach", "Unipile", "n8n"]
---

Un agente de IA para outreach a influencers redacta el primer mensaje a cada creador de tu lista corta, lo manda por el canal donde ese creador trabaja cuando una persona lo aprueba, lee las respuestas y, cuando alguien dice que sí, prepara el borrador del brief. No negocia el precio ni firma nada: eso sigue en manos de quien lleva la campaña.

La parte difícil no es conectar herramientas, sino escribir qué ofreces y qué no se puede decir. Abajo tienes el trabajo exacto del agente, las piezas, los pasos, los precios vistos hoy, 31 de diciembre de 2026, en las webs oficiales, y dónde se rompe.

## ¿Qué trabajo hace un agente de outreach a influencers?

Antes de montar nada, escribe estas cuatro líneas. Si no te salen, el problema es de campaña, no de herramienta.

- **Qué entra**: la lista corta de creadores ya revisada, con el enlace a su perfil, dos o tres piezas recientes de cada uno y el canal de contacto que publican; y tu oferta: formato, número de piezas, fechas, si es pagada y con qué importe o rango, y qué derechos de uso pides.
- **Qué decide**: por qué canal escribir a cada uno (email si publica dirección de contacto, mensaje directo si no), qué pieza suya justifica el mensaje, cuándo toca el seguimiento y cómo clasificar cada respuesta: sí, pide tarifa, pide más información, no, o fuera de oficina.
- **Qué sale**: un borrador por creador para aprobar, los seguimientos programados, una tabla con el estado de cada conversación y, con cada sí, un borrador de brief con entregables, fechas y lo que no se puede decir.
- **Quién lo revisa**: quien lleva la campaña. Aprueba cada envío en las primeras tandas, contesta en persona a todo lo que no sea un sí o un no claro y cierra el brief antes de mandarlo.

El agente empieza donde acaba la búsqueda. Si todavía no tienes la lista corta, la primera parte está en [el agente que busca creadores B2B](/blog/agente-ia-buscar-creadores-b2b), y antes de escribir a nadie conviene pasar cada perfil por [la auditoría de un creador](/blog/auditar-un-creador-antes-de-pagar).

## ¿Por qué no basta con una plataforma de influencers?

A veces basta. Si una plataforma de influencers ya cubre tus canales, tiene a tus creadores en su base y te deja contactarlos desde ella, cómprala y no montes nada.

Compensa montarlo cuando tus creadores están en LinkedIn y escriben a clientes como los tuyos, cuando quieres que el mensaje salga del buzón o la cuenta de una persona real de tu equipo y cuando las respuestas tienen que acabar en tu CRM, no en otra herramienta. Ese es el caso típico en B2B, y es el que cubre este artículo.

## ¿Qué piezas necesita el agente?

Tres: una capa que manda y recibe mensajes en los canales del creador, un modelo que escribe y clasifica, y un orquestador que lo junta todo con la aprobación humana en medio. En Scale It usamos las tres.

### Unipile: mandar y recibir por email, LinkedIn e Instagram

[Unipile](https://www.unipile.com/pricing/) es una API que conecta cuentas reales de mensajería y correo. Su [guía de inicio](https://developer.unipile.com/docs/getting-started) cita WhatsApp, LinkedIn, Instagram y Telegram, más correo de Google, Microsoft e IMAP, y añade: "With webhooks, you can receive new messages and emails in real-time". Este artículo usa la API V1 de Unipile; la [documentación de la V2](https://developer.unipile.com/v2.0/docs/welcome) tiene otras rutas, así que compruébalas si empiezas de cero. Para mensajes directos, el endpoint V1 de [envío de mensajes](https://developer.unipile.com/docs/send-messages) abre conversación con `POST /api/v1/chats` en LinkedIn, WhatsApp, Instagram y Telegram. En LinkedIn, esa página dice: "With Linkedin, unless InMail, you can start new chats only with your Relations". A un creador que no es contacto tuyo hay que mandarle antes una invitación o escribirle por InMail. Para correo, el de [envío de emails](https://developer.unipile.com/docs/send-email) es `POST /api/v1/emails`, con `reply_to` para responder dentro del mismo hilo.

En su página de precios, Unipile cobra "49€ / $55 minimum per month, up to 10 linked accounts" y dice "You are billed per connected account, whatever the channel". No hay coste por mensaje.

### Claude: escribir, clasificar y preparar el brief

El modelo hace tres trabajos distintos y conviene no pagar lo mismo por los tres. Según la [documentación de precios de Claude](https://platform.claude.com/docs/en/about-claude/pricing), Claude Haiku 5.5 cuesta "$0.10 / MTok" de entrada y "$0.50 / MTok" de salida en prompts de hasta 100.000 tokens, y Claude Sonnet 5.6, "$2 / MTok" y "$10 / MTok". Haiku basta para clasificar respuestas; Sonnet, para el primer mensaje y el borrador del brief, que es lo que leen una persona y el creador.

### n8n: dónde corre y dónde se aprueba

[n8n](https://n8n.io/pricing/) cuesta "20€ /mo, billed annually" en Starter, con 2.500 ejecuciones al mes, y define la ejecución como "a single run of your entire workflow". El nodo [Webhook](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/) recibe los avisos de Unipile, y la aprobación se monta con la operación "Send and Wait for Approval" del [nodo de Gmail](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.gmail/message-operations/), que manda un correo con botón de aprobar y, si lo configuras como "Approve and Disapprove", también de rechazar. Si el agente usa herramientas, n8n permite [exigir aprobación antes de cada llamada](https://docs.n8n.io/advanced-ai/human-in-the-loop-tools/) desde Slack, Teams, Telegram, Gmail o el chat de n8n, entre otros. Unipile anuncia integración con n8n, pero su [guía para n8n](https://developer.unipile.com/v1.0/docs/n8n) lo resuelve con webhooks y peticiones HTTP, así que cuenta con montar esas llamadas. Si dudas entre esto y programarlo, aquí tienes [cuándo elegir n8n, Make o código](/blog/n8n-make-o-codigo).

## Pasos para montar el agente de outreach

1. **Escribe la oferta y las reglas.** Qué propones, cuánto pagas o que preguntas por su tarifa, qué derechos pides, qué no se promete nunca y desde qué cuenta sale cada canal. Este texto es el prompt del sistema. Nosotros partimos de la skill de [mensajes de contacto a creadores](/skills/email-contacto-creadores), que ya fija el canal, el ancla en una pieza del creador y dos seguimientos como máximo.
2. **Conecta las cuentas en Unipile.** El buzón de la persona que firma y, si hace falta, su LinkedIn y su Instagram. Cada identidad conectada cuenta como una cuenta en la factura.
3. **Genera los borradores con Sonnet.** Entrada: la oferta, el perfil y las piezas recientes del creador. Salida en formato fijo: canal, asunto, mensaje, la pieza citada con su enlace y la fecha del seguimiento. Regla dura: si no hay una pieza real que citar, devuelve "sin ancla" y no escribe.
4. **Pon la aprobación antes de cada envío.** El borrador llega a la persona por correo con "Send and Wait for Approval"; solo lo aprobado pasa al nodo HTTP que llama a Unipile. Lo rechazado vuelve con el motivo.
5. **Fija el ritmo.** Para Instagram, la [página de límites de Unipile](https://developer.unipile.com/docs/provider-limits-and-restrictions) recomienda "a maximum of 100 actions per day and no more than 10 actions per hour" por cuenta. En LinkedIn, para las acciones sin límite propio recomienda por defecto 100 al día por cuenta, y para invitaciones, entre 80 y 100 al día en cuentas de pago. Recuerda que en LinkedIn solo puedes abrir conversación con tus contactos, salvo por InMail: a un creador que no lo es, primero le llega la invitación. Con una lista corta de creadores no te acercas, y si te acercas es que no estás haciendo outreach a creadores sino envío masivo.
6. **Clasifica las respuestas con Haiku.** El webhook V1 de [mensajes nuevos](https://developer.unipile.com/docs/new-messages-webhook) lanza el evento `message_received` en LinkedIn, WhatsApp, Instagram y Telegram. Cada respuesta se etiqueta y se para el seguimiento de ese creador. Todo lo que no sea un sí o un no claro va a una persona.
7. **Prepara el brief con cada sí.** Sonnet rellena la plantilla con lo que ya se ha acordado en la conversación y marca como pendiente lo que no. Usamos la estructura de la skill de [brief para el creador](/skills/brief-creador-ugc): objetivo, entregables, plazos, mensajes obligatorios y prohibidos, y derechos. Si el creador pide más dinero, el agente no contesta: eso va con la skill de [tarifas y negociación](/skills/tarifas-y-negociacion-creadores) y una persona.
8. **Registra cada paso en el CRM.** Enviado, respondido, sí, brief enviado. Sin esto no podrás [medir la campaña hasta la oportunidad](/blog/medir-campana-con-creadores).

## ¿Cuánto cuesta y cuánto tiempo lleva?

| Pieza | Precio en diciembre de 2026 | Unidad de cobro |
|---|---|---|
| Unipile | 49 € al mes como mínimo, hasta 10 cuentas conectadas | Por cuenta conectada, sin coste por mensaje |
| Claude | Haiku 5.5 a 0,10 $ y 0,50 $ por millón de tokens (prompts de hasta 100.000); Sonnet 5.6 a 2 $ y 10 $ | Por token |
| n8n | Starter a 20 € al mes facturado al año, con 2.500 ejecuciones | Por ejecución del flujo completo |

No te doy un total, porque depende de cuántos creadores contactes y de cuánto texto lea el modelo por cada uno. Lo que sí conviene vigilar es cómo se disparan los flujos: cada respuesta que llega por webhook es una ejecución nueva en n8n, igual que cada tanda de borradores. Si quieres el cálculo general, está en [cuánto cuesta un agente de IA](/blog/cuanto-cuesta-un-agente-de-ia).

En tiempo: una sesión para escribir la oferta y las reglas, una o dos tardes para conectar cuentas, montar el flujo con la aprobación y probarlo con tu propio buzón, y dos o tres tandas reales hasta que dejes de reescribir los borradores.

## ¿Dónde falla y qué no hay que delegarle?

**Mensajes con datos inventados.** El modelo cita una pieza que el creador no ha publicado o pone un importe que nadie aprobó. Se corrige exigiendo el enlace a la pieza en cada borrador y sacando el importe de un campo fijo, nunca del texto libre.

**La cuenta es de una persona real.** El [acuerdo de usuario de LinkedIn](https://www.linkedin.com/legal/user-agreement), en el apartado 8.2, prohíbe "Use bots or other unauthorized automated methods to access the Services" para, entre otras cosas, "send or redirect messages". La aprobación humana de cada envío y el ritmo bajo reducen el volumen, pero el riesgo de incumplir ese acuerdo lo asume quien usa la cuenta. Si te preocupa, empieza solo por email.

**Delegarle la negociación y el contrato.** El precio, la exclusividad y los derechos de uso los cierra una persona. Lo que se negocia además del precio está en [cuánto cobra un creador](/blog/cuanto-cobra-un-creador-y-que-negociar).

**Mandar el brief en el primer mensaje.** El brief va cuando hay un sí. Si el agente lo adjunta de entrada, el mensaje se vuelve un documento que nadie pidió.

**Cuándo no compensa.** Si escribes a cinco creadores por campaña, lo haces a mano en una mañana con la skill de mensajes. Compensa cuando repites campañas, cambias de nicho o de país, o llevas varias marcas a la vez. Y si prefieres usar el mismo criterio dentro de un asistente sin montar nada, la serie sobre [skills en Claude](/blog/skills-en-claude), [skills en ChatGPT](/blog/skills-en-chatgpt) y [skills en Gemini](/blog/skills-en-gemini) explica dónde se instala cada skill.

## Preguntas frecuentes

**¿Cómo automatizar el contacto con influencers?**
Con un flujo que redacta un mensaje por creador a partir de sus piezas recientes, lo manda tras la aprobación de una persona, programa dos seguimientos y para en cuanto el creador responde.

**¿Se puede usar la IA para contactar influencers?**
Sí, para redactar, clasificar respuestas y preparar el brief. La aprobación de cada envío, la negociación y el contrato siguen siendo de una persona.

**¿Qué herramientas hacen falta para un agente de outreach a influencers?**
Unipile para mandar y recibir por email, LinkedIn o Instagram, Claude para escribir y clasificar, y n8n para orquestar el flujo con la aprobación humana.

**¿Es mejor contactar a un influencer por email o por mensaje directo?**
Por email si publica una dirección de contacto o un media kit. Si solo tiene perfil, mensaje directo en la red donde publica de verdad. En LinkedIn, si no es contacto tuyo, primero va una invitación o un InMail.

## Cómo lo montamos

Primero la oferta y las reglas por escrito, después la aprobación de cada envío y las herramientas al final. En Scale It usamos Unipile para los canales, Claude para redactar y clasificar y n8n para orquestar, con el brief como entregable que cierra una persona.

Es la segunda parte de [influencers y creadores](/servicios/influencers), después de la búsqueda. [Media hora y vemos cómo quedaría con tu lista](/#contacto).
