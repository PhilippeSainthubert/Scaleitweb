---
title: "Agente de voz IA para agendar citas y reuniones B2B: cómo montarlo"
description: "Las piezas, los pasos y el coste de un agente de voz que califica al lead y agenda la reunión, con ElevenLabs, GoHighLevel y Claude y precios de hoy."
pubDate: 2026-12-22
author: "Philippe Saint-Hubert"
cluster: "agentes-de-ia"
tags: ["agentes de IA", "agente de voz", "ElevenLabs", "GoHighLevel", "B2B"]
---

Un agente de voz con IA para agendar citas contesta o hace la llamada, comprueba con tres o cuatro preguntas que el lead encaja, consulta los huecos libres del calendario del comercial y reserva la reunión sin que nadie toque el teléfono. Lo que no decide es si una cuenta grande merece un trato especial, ni negocia nada: cuando la conversación se sale del guion, pasa la llamada a una persona.

Casi todo lo que aparece hoy al buscar esto está pensado para clínicas y recepciones: citas de diez minutos, cancelaciones y recordatorios. En B2B el problema es otro. La reunión es cara para el comercial, así que lo que importa no es llenar el calendario sino no llenarlo de reuniones que no debían existir. Abajo están las piezas, los pasos, el coste con precios sacados hoy, 22 de diciembre de 2026, de las webs oficiales, y dónde se rompe.

## ¿Qué trabajo hace exactamente el agente?

Escríbelo en cuatro frases antes de elegir herramienta.

- **Qué entra**: una llamada entrante al número de ventas, o un lead que acaba de pedir demo en la web y al que el agente llama. Con él, lo que ya sabes de la ficha: empresa, cargo, origen.
- **Qué decide**: si el lead cumple el mínimo para ocupar media hora de un comercial (tamaño, necesidad, plazo), a qué calendario va según país o producto, y cuándo debe pasar la llamada a una persona.
- **Qué sale**: una reunión reservada con la invitación enviada, una ficha en el CRM con las respuestas de calificación y un resumen de la llamada; o, si no encaja, un motivo de descarte escrito.
- **Quién revisa**: el comercial que recibe la reunión lee el resumen antes de entrar, y alguien de ventas escucha una muestra de llamadas cada semana.

La calificación es el núcleo, no un añadido. Si todavía no tienes escrito qué hace que un lead merezca reunión, el agente de voz solo hará más rápido el mismo desorden. Ese criterio se monta antes y [tiene su propio agente](/blog/agente-para-calificar-leads); si quieres sacarlo de tus datos y no de la intuición, la skill [Modelo de lead scoring con datos reales](/skills/modelo-lead-scoring-b2b) lo construye desde un export de leads con su resultado.

## ¿Qué piezas necesita?

Cuatro capas: número de teléfono, voz y conversación, modelo que razona y calendario. Hay dos formas de montarlas.

### Camino 1: ElevenLabs con Claude como modelo

[ElevenLabs](https://elevenlabs.io) pone la voz y la conversación, y dentro eliges el modelo. Su [página de modelos](https://elevenlabs.io/docs/eleven-agents/customization/llm) lista bajo Anthropic Claude Sonnet 5.5 y Claude Haiku 5.5, entre otros, y aclara que "ElevenLabs passes through third-party LLM costs at the provider's published rate, with no markup". Con un matiz en esa misma página: los modelos seleccionados de Gemini y Claude se alinean con el precio regional de Vertex AI, "a 10% increase on input, output, and cache tokens".

El calendario se conecta con integraciones nativas. La de [Cal.com](https://elevenlabs.io/docs/eleven-agents/customization/integrations/calcom) "enables your agents to check availability, book appointments, cancel or reschedule meetings, and look up existing bookings through natural conversation", con una clave de API que empieza por `cal_live_`. La de [Calendly](https://elevenlabs.io/docs/eleven-agents/customization/integrations/calendly) consulta disponibilidad, reserva, lista eventos y cancela citas, con un Personal Access Token; su documentación no menciona reprogramar. El número de teléfono se importa desde Twilio en **Channels → Telephony**, con **+ Import number** y **From Twilio** ([integración nativa con Twilio](https://elevenlabs.io/docs/eleven-agents/phone-numbers/twilio-integration/native-integration)).

### Camino 2: GoHighLevel con todo dentro

[GoHighLevel](https://www.gohighlevel.com) trae su propio agente de voz junto al CRM y los calendarios. La reserva se configura en **AI Agents > Voice AI**, con **+ New Action** y la acción **Appointment Booking**, en modo **Single Calendar** o **Multiple Calendars** ([reserva de citas en Voice AI](https://help.gohighlevel.com/support/solutions/articles/155000005293), actualizado el 10 de septiembre de 2026). El requisito es tener "At least one HighLevel booking calendar configured for the service you want to book". Y las tres piezas se combinan: su [página de precios de IA](https://help.gohighlevel.com/support/solutions/articles/155000006652-ai-product-pricing) admite Anthropic Claude como modelo externo y voces de ElevenLabs como TTS.

### ¿Cuál elegir?

| | ElevenLabs + Claude | GoHighLevel Voice AI |
|---|---|---|
| Calendario | Cal.com o Calendly, integración nativa | Calendarios de GoHighLevel, con Google Calendar u Outlook conectados |
| CRM | El tuyo, por webhook al final de la llamada | El de GoHighLevel, sin integrar nada |
| Control de la conversación | Alto: modelo, voz, criterios de evaluación y datos a extraer | Medio: acciones predefinidas |
| Paso a persona | Herramienta `transfer_to_number`, con reglas que escribes tú | Acción Call Transfer a un número |
| Encaja si | Ya tienes CRM y quieres afinar | Vienes de hojas de cálculo o ya usas GoHighLevel |

Si tu CRM es HubSpot o Salesforce y no piensas cambiarlo, elige ElevenLabs con Claude y un webhook al CRM. Si no tienes CRM que mantener, elige GoHighLevel y montas la mitad.

## ¿Cómo se monta, paso a paso?

1. **Escribe las tres preguntas que deciden la reunión.** Una de encaje (tamaño o sector), una de necesidad y una de plazo. Más de cuatro y la llamada parece un interrogatorio. Escribe también qué respuesta descarta y qué hace el agente entonces: ofrecer contenido, no colgar.
2. **Define a qué calendario va cada caso.** Un comercial por país, por producto o en rotación. En GoHighLevel, **Multiple Calendars** con una descripción clara de cada calendario para que el agente elija; en Cal.com, un tipo de evento por duración y equipo.
3. **Conecta el número.** En ElevenLabs, Twilio desde **Channels → Telephony**; los números comprados admiten llamadas entrantes y salientes, y los Verified Caller IDs solo salientes. En GoHighLevel, en la pestaña **Deploy** del agente: "In the **Phone** section, select an eligible phone number or configured Number Pool" ([crear agentes de Voice AI](https://help.gohighlevel.com/support/solutions/articles/155000004107-creating-voice-ai-agents)).
4. **Dale la fecha y la zona horaria.** La documentación de Cal.com en ElevenLabs avisa: "By default, the agent does not know the current date or time". Sin eso, "el martes que viene" se convierte en cualquier martes. Pide al agente que confirme la zona horaria del lead si llamas a varios países.
5. **Configura qué se extrae de cada llamada.** En ElevenLabs, pestaña **Analysis**, sección **Data collection**: cada dato con nombre, tipo (String, Boolean, Integer o Number) y descripción ([recogida de datos](https://elevenlabs.io/docs/eleven-agents/customization/agent-analysis/data-collection)). Y criterios de evaluación que devuelven `success`, `failure` o `unknown` ([evaluación](https://elevenlabs.io/docs/eleven-agents/customization/agent-analysis/success-evaluation)), por ejemplo "reunión reservada con un lead que cumple el mínimo".
6. **Lleva el resultado al CRM.** Los [webhooks post-llamada](https://elevenlabs.io/docs/eleven-agents/workflows/post-call-webhooks) mandan la transcripción con `data_collection_results`, `call_successful` y `transcript_summary`. Un orquestador los escribe en la ficha del lead. En GoHighLevel esto ya queda en el contacto.
7. **Escribe la salida a persona.** Precio, condiciones, quejas, una cuenta de tu lista objetivo o cualquier cosa que el agente no sepa: pasa la llamada. En ElevenLabs es la herramienta `transfer_to_number`, que "allows an ElevenLabs agent to transfer the ongoing call to a specified phone number or SIP URI", con reglas que llevan cada una una condición y una configuración por proveedor ([transferir a un número](https://elevenlabs.io/docs/eleven-agents/customization/tools/system-tools/transfer-to-number)). GoHighLevel separa dos acciones: "Call Transfer transfers the call to a human using a phone number", mientras que Agent Transfer pasa la llamada a otro agente de IA ([transferencia en Voice AI](https://help.gohighlevel.com/support/solutions/articles/155000007796-voice-ai-agent-transfer)).
8. **Prueba antes de soltarlo.** Llamadas de prueba con acentos, ruido, nombres difíciles, el lead que pide otra hora y el que miente sobre el tamaño. Cuidado: las pruebas reservan reuniones reales en el calendario si no usas uno de pruebas. La skill [Banco de pruebas para respuestas de un agente](/skills/banco-de-pruebas-respuestas-agente) arma de 30 a 50 casos con criterio de aprobado o fallado.

## ¿Cuánto cuesta y cuánto tiempo lleva?

En voz se paga por minuto de llamada, no por reunión, y cada minuto suma varias piezas. Precios publicados el 22 de diciembre de 2026:

| Pieza | Precio | Unidad de cobro |
|---|---|---|
| ElevenLabs Agents | Free con 15 minutos; Starter a "$6 per month" con 75 minutos; Pro a "$99/mo" con 1.238 minutos ([precios de Agents](https://elevenlabs.io/pricing/agents)) | Minuto de llamada; fuera de cuota, "$0.08 per minute" |
| GoHighLevel Voice AI | AI Employee Growth a "$50/month" con 100 minutos; Unlimited a "$97/month", "subject to fair use"; Starter a "$20/month" no lo incluye ([precios de IA](https://help.gohighlevel.com/support/solutions/articles/155000006652-ai-product-pricing)) | Motor de voz a "$0.045/min" más la voz elegida, por ejemplo ElevenLabs Multilingual V2 a "$0.05/min" |
| Claude | Haiku 5.5 a "$0.10 / MTok" de entrada y "$0.50 / MTok" de salida en prompts de hasta 100.000 tokens; Sonnet 5.5 a "$2 / MTok" y "$10 / MTok" ([precios](https://platform.claude.com/docs/en/about-claude/pricing)) | Token |

Lo que no está en la tabla también se paga. En ElevenLabs, el modelo va aparte de los minutos y la telefonía se cobra "At cost": "If you connect your own provider, such as Twilio or a SIP trunk, it bills you directly". En GoHighLevel, la fórmula oficial suma la duración por motor y voz, más "LLM token cost + applicable Phone System charges", y añade que "Phone system charges apply separately to phone calls, regardless of the AI Employee subscription". Además, el agente de voz va sobre una suscripción de GoHighLevel: la misma página cita sus planes de agencia de "$97, $297, and $497".

Dos detalles que cambian la elección. Los planes de ElevenLabs limitan las llamadas simultáneas: 6 en Starter y 20 en Pro, según su página de precios. Y en GoHighLevel, cuando se acaban los minutos incluidos, "additional usage is paused by default": el agente deja de contestar hasta que actives el uso extra. Para ver cómo encaja todo esto en un presupuesto completo, [el reparto de costes de un agente está aquí](/blog/cuanto-cuesta-un-agente-de-ia).

En plazos, como estimación orientativa y no como dato medido: un día para escribir preguntas, criterios de descarte y salidas a persona; dos o tres para conectar número, calendario y CRM; y de dos a tres semanas con un comercial escuchando llamadas antes de abrirlo a todo el tráfico.

## ¿Dónde falla y qué no hay que delegarle?

**La hora mal entendida.** "A las cinco" para un lead de México y un comercial en Madrid son dos horas distintas. Que el agente repita fecha, hora y zona antes de reservar. La documentación de Cal.com en ElevenLabs incluye en su prompt de ejemplo leer de vuelta el email al llamante para confirmarlo; haz lo mismo con la hora.

**El hueco que desaparece.** Entre que el agente lee los huecos y reserva, otra persona puede coger ese hueco. Que el agente tenga una frase para eso y ofrezca el siguiente, en vez de confirmar una reunión que no existe.

**El calendario lleno de reuniones malas.** Si el agente reserva a todo el que dice "sí", el comercial deja de fiarse a la segunda semana y empieza a cancelar. Mide la tasa de reuniones que el comercial considera válidas, no el número de reuniones.

**El idioma.** GoHighLevel admite español, y su opción Multilingual "currently support English and Spanish" ([idiomas en Voice AI](https://help.gohighlevel.com/support/solutions/articles/155000004683-multi-language-support-for-voice-ai-agents)). Prueba igualmente con acentos de tus clientes reales: una voz correcta en castellano neutro puede tropezar con nombres de empresa y cargos en inglés.

**La privacidad.** La integración de Cal.com en ElevenLabs marca el modo de retención cero como "Not supported". Si tu política exige no guardar grabaciones ni transcripciones, eso descarta esa combinación antes de empezar. Dile al lead al empezar que habla con un asistente automático.

**Lo que no se delega nunca**: hablar de precio o descuentos, comprometer una fecha de entrega, decidir que una cuenta estratégica no merece reunión, ni contestar a un cliente enfadado. Ahí el agente pasa la llamada y se aparta.

## ¿Cuándo no compensa montarlo?

Si entran cinco solicitudes de demo a la semana, un comercial que llama en la primera hora lo hace mejor y más barato. Si tus leads llegan por formulario y el problema es que nadie los sigue, un enlace de calendario en el correo de respuesta y [un agente de seguimiento](/blog/agente-ia-seguimiento-leads) resuelven más que la voz. Y si tu venta es a pocas cuentas grandes, la primera llamada es la relación: no la pongas en manos de un agente. Lo que sí compensa en ese caso es [preparar la reunión con un agente que investiga la cuenta](/blog/agente-ia-investigar-cuentas). El filtro general está en [qué procesos conviene dar a un agente](/blog/que-procesos-dar-a-un-agente).

Si solo quieres redactar el guion y las preguntas de calificación con ayuda de la IA antes de montar nada, te sirve una skill en el asistente que ya usas: [así se instalan en Claude](/blog/skills-en-claude) y [así se usan en ChatGPT](/blog/skills-en-chatgpt).

## Preguntas frecuentes

**¿Qué es un agente de voz IA para agendar citas?**
Un sistema que habla por teléfono con el lead, le hace las preguntas de calificación, consulta los huecos libres del calendario y reserva la reunión con la invitación enviada. En B2B, su trabajo es filtrar antes de reservar.

**¿Cuánto cuesta un agente de voz con IA?**
Se paga por minuto. En ElevenLabs, fuera de la cuota del plan, 0,08 $ por minuto más el modelo y la telefonía; en GoHighLevel, 0,045 $ por minuto de motor más la voz, el modelo y el teléfono. Los planes de entrada son 6 $ al mes en ElevenLabs Starter y 50 $ al mes en AI Employee Growth, que va sobre una suscripción de GoHighLevel cuyos planes de agencia son de 97, 297 y 497 $ según la misma página de precios.

**¿Un agente de voz con IA puede hablar en español?**
Sí. GoHighLevel lista el español entre sus idiomas y su modo Multilingual cubre inglés y español. Pruébalo con los acentos y los nombres de empresa de tus clientes antes de publicarlo.

**¿Se puede conectar con Google Calendar?**
En GoHighLevel, sí: el agente reserva en un calendario de GoHighLevel que puede tener Google Calendar u Outlook conectados. En ElevenLabs, las integraciones nativas documentadas son Cal.com y Calendly, que a su vez se conectan a tu calendario.

**¿Qué modelo de IA usa el agente de voz?**
El que elijas. ElevenLabs permite Claude Sonnet 5.5 y Haiku 5.5, entre otros, y GoHighLevel admite Claude como modelo externo, cobrado por tokens según el modelo elegido.

## Cómo lo montamos

Primero las preguntas que deciden la reunión y las salidas a persona, después el calendario y la herramienta al final. En Scale It usamos ElevenLabs para la voz, GoHighLevel como CRM y calendario y Claude como modelo, con la regla de que ninguna reunión llega al comercial sin las respuestas de calificación y el resumen de la llamada.

Es trabajo de [agentes de IA](/servicios/agentes-de-ia). [Media hora y lo vemos con tu caso](/#contacto).
