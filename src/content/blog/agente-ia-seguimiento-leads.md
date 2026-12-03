---
title: "Agente de IA para el seguimiento de leads: cómo montarlo"
description: "Las piezas, los pasos y el coste de un agente que decide a qué leads toca escribir hoy y redacta el mensaje, con precios de HubSpot, GoHighLevel y Claude."
pubDate: 2026-12-03
author: "Philippe Saint-Hubert"
cluster: "agentes-de-ia"
tags: ["agentes de IA", "leads", "seguimiento", "CRM", "B2B"]
---

Un agente de IA para el seguimiento de leads mira cada día los leads que tienes abiertos, decide a cuáles toca escribir hoy, por qué canal y con qué mensaje, y lo redacta con el contexto que haya en la ficha del CRM. Lo que no hace es decidir que un lead está muerto, negociar, ni enviar sin una regla de parada escrita.

La parte difícil no es redactar: es el reloj y el freno. Quién cuenta los días, qué pasa cuando el lead contesta y cuándo se deja de insistir. Abajo están las piezas, los pasos, el coste con precios sacados hoy, 3 de diciembre de 2026, de las webs oficiales, y los sitios donde esto se rompe.

## ¿Qué trabajo hace exactamente el agente?

Escríbelo en cuatro frases antes de elegir herramienta.

- **Qué entra**: los leads y negocios abiertos con su etapa, la fecha de la última actividad, el canal por el que entraron, las notas de la última llamada y lo que se prometió enviar.
- **Qué decide**: cuáles han pasado del plazo sin respuesta, cuál es el siguiente toque que aporta algo, por qué canal va, y cuáles no se tocan hoy.
- **Qué sale**: un borrador por lead con el motivo del toque escrito, el canal y la fecha propuesta; una lista de los que paran por respuesta o por límite de toques; y una cola de avisos para el comercial cuando hay señal de interés.
- **Quién revisa**: el comercial dueño de la cuenta aprueba los borradores, al menos las primeras semanas.

Sé honesto con lo que montas. Mandar cuatro correos espaciados a quien rellenó un formulario es una secuencia, no un agente, y tu CRM ya la tiene. Lo que de verdad necesita modelo es decidir que a este lead le toca otro mensaje porque en la llamada pidió el caso de un sector concreto, y que a este otro hoy no le toca nada. Esa frontera cambia el presupuesto y está [explicada aquí](/blog/agente-o-automatizacion).

Tampoco lo confundas con calificar. Calificar decide si un lead merece tiempo; seguir decide qué se hace con el que ya lo merecía. Si te falta lo primero, [el agente que califica es otro](/blog/agente-para-calificar-leads).

## ¿Qué piezas necesita?

Cinco capas, en este orden.

**La cola: quién dice a qué lead toca hoy.** Esto lo pone el CRM, no el modelo. En [HubSpot](https://www.hubspot.com) la pieza son las secuencias: "Use sequences to send a series of personalized, timed sales emails and follow-up tasks to contacts over time", con dos límites que condicionan el diseño, "Each sequence is limited to 10 email templates, although you can add as many task reminders as needed" y "You can delay an email for up to 90 business days" ([crear y editar secuencias](https://knowledge.hubspot.com/sequences/create-and-edit-sequences)). Pide plan y asiento: la herramienta está disponible en "Sales Hub Professional, Enterprise" y "Service Hub Professional, Enterprise", y "An assigned Sales or Service seat is required to access the sequences tool and create sequences". En [GoHighLevel](https://www.gohighlevel.com) la pieza equivalente es el Workflow Builder: "Triggers define the events that start your workflows" y "Actions define what happens after a trigger is activated", con tres tipos de acción que son justo las del seguimiento, "Drip Actions", "Conditional Actions" y "Goal Actions: Allow contacts to skip ahead to a later point in the workflow bypassing the actions in between" ([recorrido del constructor de workflows](https://help.gohighlevel.com/support/solutions/articles/155000001254-workflow-builder-walkthrough), actualizado el 7 de septiembre de 2026).

**El freno, que es la pieza más importante.** HubSpot lo trae puesto, pero es un interruptor: "You can customize when contacts are automatically unenrolled from sequences by turning off the default reply and meeting triggers", así que la desinscripción cuando el lead contesta depende de que ese disparador siga activado. La lista completa de disparadores automáticos incluye que el contacto conteste, reserve reunión, rebote, se dé de baja o termine la secuencia ([desinscribir contactos](https://knowledge.hubspot.com/sequences/unenroll-from-sequence)). Dos matices que cuestan disgustos: "Unenrolling a contact from a sequence does not undo sequence emails that have already been sent", y con las respuestas automáticas, "Gmail out-of-office replies sent to Outlook inboxes aren't recognized and therefore contacts will be unenrolled". En [Instantly](https://instantly.ai) el freno se declara: la API de creación de campaña expone `stop_on_reply` ("Whether to stop the campaign on reply"), `stop_on_auto_reply` y `stop_for_company` ("Whether to stop the campaign for the entire company(domain) when a lead replies"), tres campos opcionales que decides y declaras al crear la campaña ([referencia de la API v2](https://developer.instantly.ai/api-reference/campaign/create-campaign)).

**El canal.** Para un lead que levantó la mano, el correo del comercial. Eso en HubSpot tiene techo por persona: "Users with an assigned Sales or Service Professional seat can send up to 500 emails per day", 1.000 con asiento Enterprise, y en las inscripciones masivas, "If you're enrolling contacts into sequences in bulk, sequences are limited to sending a maximum of three emails per minute" ([límites de envío](https://knowledge.hubspot.com/connected-email/sales-email-send-limits)). Instantly entra cuando el seguimiento va sobre dominios de envío aparte y volumen alto; antes de eso, [la infraestructura de envío](/blog/entregabilidad-email-frio). Y WhatsApp casi nunca encaja aquí: un seguimiento a quien lleva diez días callado cae fuera de la ventana de 24 horas, y entonces "businesses can only send template messages to reach out to users", con la factura de Meta por cada mensaje entregado ([precios de WhatsApp](https://developers.facebook.com/docs/whatsapp/pricing)). El canal entero está [contado aquí](/blog/agente-ia-atencion-cliente-whatsapp).

**El modelo.** [Claude](https://www.anthropic.com/claude) cubre las dos tareas con modelos distintos: según sus [precios oficiales](https://platform.claude.com/docs/en/about-claude/pricing), Haiku 5.5 cuesta 0,10 $ por millón de tokens de entrada y 0,50 $ de salida en prompts de hasta 100.000 tokens, y Sonnet 5.5 cuesta 2 $ y 10 $. Decidir a quién toca va con el barato; redactar el mensaje que recupera una propuesta parada, con el bueno. Como la cola se calcula de madrugada y no urge, la Batch API aplica "a 50 percent discount on both input and output tokens".

**El orquestador y el registro.** [n8n](https://n8n.io/pricing/) cuesta "20€/mo, billed annually" en Starter con 2.500 ejecuciones y "50€/mo, billed annually" en Pro con 10.000, con duración máxima de ejecución de "5 min" y "40 min". Ojo con la cuenta, porque "An execution is a single run of your entire workflow": si disparas una ejecución por lead, 400 leads revisados a diario son 12.000 al mes y te sales de Pro sin hacer nada raro. Una pasada diaria por lotes son 30.

## ¿Cómo se monta, paso a paso?

1. **Define qué es un lead abierto y cuándo está parado.** Etapas que cuentan, días sin actividad que disparan el toque y días que lo declaran frío. Sin esos tres números no hay cola, hay intuición. Si al escribirlo descubres que nadie sabe en qué etapa está la mitad del pipeline, [el proyecto es otro](/blog/senales-crm-frena-ventas).
2. **Escribe la regla de parada antes que el mensaje.** Respuesta humana, reunión reservada, baja, rebote, número máximo de toques y fecha de caducidad. En HubSpot la traes activada; en Instantly la enciendes tú.
3. **Decide dónde vive el reloj y que solo viva ahí.** O lo cuenta el CRM o lo cuenta el orquestador. Los dos a la vez es el error que manda dos correos el mismo martes.
4. **Dale el contexto que hace útil el mensaje.** Notas de la última llamada, lo que se prometió enviar, la propuesta y su fecha. Un agente sin esto escribe "¿cómo lo ves?" con buena ortografía. La plantilla que usamos para convertir notas en el correo de después está publicada en la skill [Email de seguimiento post reunión](/skills/email-seguimiento-post-reunion).
5. **Obliga al modelo a devolver formato fijo**: lead, motivo del toque, canal, fecha y texto. Y una salida válida que casi nadie incluye: "hoy no se toca", con el motivo. Un agente que siempre encuentra algo que mandar es un agente que no decide.
6. **Arranca con aprobación.** Los borradores van a una cola y el comercial aprueba en bloque por la mañana. Cuando dos semanas seguidas apruebe casi todo sin tocar, sueltas los toques de bajo riesgo y dejas en revisión los de propuesta enviada.
7. **Respeta los límites de envío y reparte el día.** Un pico de 300 correos a las 9:04 desde el buzón de un comercial no es seguimiento, es una señal para el filtro de spam.
8. **Mide cuatro números desde el día uno**: horas hasta el primer contacto, porcentaje de leads abiertos sin tocar en el plazo, tasa de respuesta por número de toque y oportunidades reabiertas. Sin el antes no vas a poder [defender si el agente ahorra dinero](/blog/medir-retorno-agente-de-ia).

## ¿Cuánto cuesta y cuánto tiempo lleva?

Supongamos un equipo de tres comerciales, 400 leads abiertos y unos 1.200 mensajes de seguimiento al mes.

| Pieza | Montarlo tú | Comprar la capa |
|---|---|---|
| CRM y cola | HubSpot Sales Hub Professional, "Starts at" 90 $ o 100 $ "/mo/seat" según periodo, más onboarding obligatorio de "$1,500" por una vez ([precios](https://www.hubspot.com/pricing/sales)) | GoHighLevel Starter, "$97 /Month", con "Workflow Builder" incluido ([precios](https://www.gohighlevel.com/pricing)) |
| Secuencias y frenos | Incluidas con Professional, 10 plantillas por secuencia | Incluidas en el workflow |
| Decisión y redacción | Claude Haiku 5.5 para la cola, Sonnet 5.5 para el texto | AI Employee Growth, "$50/month", pero sus "1,000 responses/month" son el tope de Conversation AI, no una bolsa del plan: "Workflow AI Actions" no figura incluida en Starter, Growth ni Unlimited, así que decidir y redactar dentro del workflow se paga aparte ([precios de IA](https://help.gohighlevel.com/support/solutions/articles/155000006652-ai-product-pricing), actualizado el 23 de noviembre de 2026) |
| Orquestación | n8n Starter, "20€/mo, billed annually" | Acciones premium de IA en workflow, "$0.01/execution", o plan Workflow Pro Starter "$10/month" con "10,000/month" ([precios de IA](https://help.gohighlevel.com/support/solutions/articles/155000006652-ai-product-pricing)) |
| Canal de volumen | Instantly, plan Growth de Outreach, "$47/mo" con "1000 Uploaded Contacts" y "5000 Emails Monthly" ([precios](https://instantly.ai/pricing)) | El mismo, o el envío nativo de la plataforma |

El modelo es calderilla y conviene decirlo para que nadie optimice por ahí: 1.200 mensajes a unos 3.000 tokens de entrada y 250 de salida son 3,6 millones de entrada y 0,3 de salida, unos 0,51 $ al mes con Haiku 5.5 y unos 10,20 $ con Sonnet 5.5. Lo que pagas son los asientos del CRM y las cuotas fijas, y [el reparto completo de un presupuesto de agente está aquí](/blog/cuanto-cuesta-un-agente-de-ia).

Toma posición: si ya pagas Sales Hub Professional, móntalo encima de lo que tienes y usa el modelo solo para elegir y redactar. Si vienes de hojas de cálculo y no tienes CRM que mantener, sale más barato empezar en GoHighLevel y montar menos. Lo que no sale a cuenta es pagar las dos cosas para que una cuente los días y la otra envíe.

En plazos: una tarde para etapas, plazos y regla de parada, dos o tres días para el flujo y las plantillas, y de tres a cuatro semanas de borradores aprobados a mano antes de soltar nada.

## ¿Dónde falla y qué no hay que delegarle?

**El reloj duplicado.** La secuencia del CRM sigue viva y el agente además decide tocar. El lead recibe dos correos distintos del mismo comercial el mismo día y la conversación se acaba ahí. Antes de encender nada, lista las automatizaciones que ya escriben a ese contacto y apaga las que se solapan.

**Creer que desinscribir borra lo enviado.** No lo hace: "it only stops upcoming scheduled steps from occurring". Si el agente se equivoca, lo que ya salió está fuera.

**La respuesta automática que parece una respuesta.** Las de fuera de oficina normalmente no desinscriben, pero no siempre, y ahí pierdes a alguien que solo estaba de viaje. Revisa a mano la lista de parados por respuesta durante el primer mes.

**El mensaje que no aporta.** "Solo quería hacer seguimiento" es ruido, y repetirlo cuatro veces es la forma más rápida de acabar en spam. Cada toque trae algo nuevo, y [cuántos tiene sentido mandar está contado aquí](/blog/cuantos-toques-en-outbound). Si falta el contenido que los sostiene, la skill [Flujo de nurturing para leads B2B](/skills/flujo-nurturing-b2b) diseña el reparto entero.

**Inventarse el estado.** Un modelo escribe con total soltura "como comentamos en la llamada del martes" sin que esa llamada exista. Regla dura: cada afirmación del borrador sale de un campo o de una nota del CRM, y si no hay contexto, el mensaje es corto y neutro. Es el fallo que explica [por qué los agentes se degradan en el mes dos](/blog/por-que-falla-tu-agente-de-ia).

**Lo que no se delega nunca**: declarar un lead perdido, mover una etapa del pipeline, ofrecer un descuento, comprometer un plazo o contestar a quien ya respondió. Cuando hay respuesta, el agente avisa y se aparta.

**El permiso.** Seguir a quien te pidió información es una cosa y escribir a una lista comprada es otra. Esa diferencia la decide tu base legal y tu política de bajas, no el agente, y el enlace de baja va en todos los correos aunque los mande el buzón de un comercial.

## ¿Cuándo no compensa montarlo?

Con veinte leads abiertos y un comercial, esto es una vista del CRM ordenada por última actividad y diez minutos cada mañana. Si tus leads vienen con dos campos y nadie escribe notas de llamada, el agente no tiene con qué redactar y el proyecto es la higiene de datos: empieza por [limpiar y enriquecer el CRM](/blog/agente-ia-limpiar-crm). Y si nadie responde a los leads nuevos en el día, arregla primero la entrada, porque automatizar el toque siete no recupera lo que perdiste en el toque uno. El criterio que usamos para diagnosticar un pipeline está [publicado entero aquí](/blog/skill-crm-revops-para-ia).

## Preguntas frecuentes

**¿Qué es un agente de IA para el seguimiento de leads?**
Un sistema que revisa a diario los leads abiertos de tu CRM, decide cuáles llevan demasiado tiempo parados, elige el siguiente mensaje y el canal, y lo redacta con el contexto de la ficha. Se diferencia de una secuencia en que el contenido y el momento no están fijados de antemano.

**¿Cuántos seguimientos puede mandar antes de parar?**
Los que tú escribas en la regla de parada. Una secuencia de HubSpot admite como máximo 10 plantillas de correo y permite retrasar un envío hasta 90 días laborables, y el límite real suele estar antes: cuando dejas de tener algo nuevo que decir.

**¿Cuánto cuesta un agente de IA para el seguimiento de leads?**
Lo que pesa son las cuotas: Sales Hub Professional arranca en 90 o 100 $ al mes por asiento según el periodo, GoHighLevel Starter son 97 $ al mes y n8n Starter 20 € al mes pagando al año. El modelo es calderilla, en torno a medio dólar al mes para 1.200 mensajes con Haiku 5.5.

**¿Puede el agente contestar a quien responde?**
No deberías. En HubSpot la respuesta desinscribe sola al contacto mientras no desactives ese disparador, y ese es el comportamiento correcto: a partir de ahí hay una conversación, y las conversaciones las lleva una persona. El agente avisa con el hilo resumido y se aparta.

**¿Sirve con el CRM gratuito?**
Para la cola y los recordatorios, sí, con tareas y un orquestador por fuera. Para enviar desde secuencias no: HubSpot las reserva a Sales Hub o Service Hub Professional y Enterprise, y además exige un asiento asignado.

## Cómo lo montamos

Primero las etapas, los plazos y la regla de parada, después el contexto que alimenta el mensaje, y la herramienta al final. En Scale It usamos HubSpot y GoHighLevel como CRM, Instantly cuando el seguimiento va por dominios de envío aparte, n8n para orquestar y Claude como modelo, con los borradores aprobados por el comercial dueño de la cuenta las primeras semanas. Si el siguiente paso es que el informe del pipeline se escriba solo, está [el agente de reporting](/blog/agente-ia-reporting-campanas).

Es trabajo conjunto de [agentes de IA](/servicios/agentes-de-ia) y [RevOps y CRM](/servicios/revops-crm). Si quieres, [media hora y lo vemos con tu pipeline delante](/#contacto).
