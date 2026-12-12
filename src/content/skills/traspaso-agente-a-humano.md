---
title: "Cuándo un chatbot debe pasar a un humano: skill de traspaso"
description: "Skill que define cuándo y cómo tu agente de IA pasa la conversación a una persona: disparadores, resumen, plazos por turno y mensajes al cliente."
nombre: "Diseño del traspaso de agente a humano"
tema: agentes
pubDate: 2026-12-12
necesita:
  - "Qué hace el agente, en qué canal y con quién habla"
  - "Entre 20 y 50 conversaciones reales, incluidas las que salieron mal"
  - "Turnos del equipo: quién atiende, cuándo y qué pasa en festivos"
  - "Dónde se recoge el caso traspasado y qué campos tiene"
  - "Plazos de respuesta que ya prometéis, si los hay"
entrega: "El protocolo de traspaso completo: tabla de disparadores con su señal observable y su destino, plantilla de resumen para quien coge el caso, tabla de plazos por turno con segunda alarma, mensajes al cliente para cada situación y métricas para revisarlo cada mes."
herramientas: ["Historial de conversaciones", "Turnos del equipo", "Herramienta de tickets"]
preguntas:
  - p: "¿Cuándo debe un chatbot pasar la conversación a una persona?"
    r: "Siempre que el cliente lo pida de forma explícita, a la primera. Además, cuando hay dinero, contrato, datos personales o una reclamación de por medio, cuando el agente no avanza después de un número fijo de intentos y cuando el caso vale más atendido por una persona, como un lead que pide presupuesto."
  - p: "¿Qué tiene que recibir la persona que coge el caso?"
    r: "Un resumen fijo con el motivo del traspaso, quién es el cliente, qué quiere en sus propias palabras, qué ha intentado el agente, los datos ya recogidos y qué plazo se le ha prometido. El objetivo es que nadie vuelva a preguntar lo que el cliente ya contó."
  - p: "¿Qué se le dice al cliente si nadie puede atenderle en ese momento?"
    r: "Un plazo concreto y el canal por el que le van a contestar, nunca un 'en breve'. La skill escribe un mensaje distinto para fuera de horario, para equipo ocupado y para plazo vencido, y todos salen de los turnos reales del equipo."
  - p: "¿Sirve si el agente todavía no está en marcha?"
    r: "Sí. En ese caso trabaja con los chats o tickets que ya atiende el equipo y marca los disparadores como hipótesis, para validarlos con las primeras semanas de uso real."
---

Esta skill define cuándo un chatbot o agente de IA debe pasar la conversación a una persona, y cómo hacerlo sin que el cliente tenga que repetirse ni se quede esperando sin saber hasta cuándo. Saca los disparadores de tus conversaciones reales, decide a quién va cada caso, fija el resumen que recibe el equipo, los plazos según vuestros turnos y los mensajes que ve el cliente en cada situación.

Compensa cuando el agente ya habla con clientes o leads y empiezan a llegar quejas del tipo "no había forma de hablar con alguien", o cuando el equipo recibe casos traspasados que tiene que leer de arriba abajo para entender qué pasa. También antes de lanzar, si quieres que el traspaso esté decidido y no improvisado.

## Para qué sirve

El traspaso es el punto donde un agente de atención o de ventas se gana o pierde la confianza del cliente. Si traspasa tarde, el cliente ya está enfadado cuando llega la persona. Si traspasa de más, el equipo se satura y los casos urgentes esperan detrás de preguntas que el agente podía resolver. Y si traspasa sin contexto, la primera frase de la persona es "¿me cuentas qué ha pasado?".

Hecho a mano suele fallar en tres cosas. Los disparadores se escriben desde lo que el equipo imagina y no desde lo que pasa en las conversaciones, así que se quedan fuera los casos que más queman. Se usan señales que el agente no puede observar, como "si el cliente parece molesto", y cada conversación se interpreta de una forma. Y los plazos se prometen sin mirar los turnos: el mensaje dice "te contestamos en breve" un viernes a las ocho de la tarde.

Con un prompt suelto pasa algo más: el agente aprende a no rendirse y sigue intentando ayudar cuando el cliente ya ha pedido una persona dos veces. Es uno de los motivos por los que [un agente de IA falla en el mes dos](/blog/por-que-falla-tu-agente-de-ia).

## Cómo trabaja

Empieza leyendo conversaciones, no escribiendo reglas. Marca cada momento en el que una persona habría hecho algo distinto: preguntas repetidas con otras palabras, peticiones de hablar con alguien, respuestas que no avanzan y casos con dinero, contrato o datos personales.

Con eso clasifica los disparadores en tres tipos. Los inmediatos traspasan sin más intentos, como una petición explícita de hablar con una persona o un error en un cobro. Los de bloqueo dan al agente un número fijo de oportunidades y traspasan si no avanza. Los de oportunidad no tienen problema detrás, pero el caso vale más con una persona: un lead que encaja y pide presupuesto. Cada disparador lleva una señal que se puede comprobar leyendo la conversación.

Después asigna un destino concreto a cada caso, porque un caso que es de "el equipo" no es de nadie. Define el resumen fijo que recibe la persona, con lo que el cliente dijo en sus palabras y lo que ya se le ha prometido. Luego cruza los casos con los turnos para fijar plazos que se puedan cumplir, con una segunda alarma por si nadie coge el caso. Solo entonces escribe los mensajes al cliente, porque un mensaje honesto necesita saber el plazo real. Cierra con las métricas para revisar el diseño cada mes.

## Un ejemplo

```text
Usa la skill de traspaso de agente a humano.

Tenemos un agente en el chat de la web que atiende dudas
de clientes de nuestro software de gestión de almacenes y
también a leads que preguntan por precios.

Te paso 35 conversaciones del último mes, entre ellas
varias en las que el cliente pidió hablar con alguien.
Soporte atiende de lunes a viernes de 9 a 18 y ventas de
9 a 14. Los casos se recogen en nuestra herramienta de
tickets, con campos de prioridad, categoría y cliente.

En la web prometemos respuesta en el mismo día.
```

Devuelve un resumen con los disparadores encontrados y el mayor riesgo, la tabla de disparadores con su tipo, su señal, el ejemplo de conversación del que sale y su destino, la plantilla de resumen rellenada con una conversación real, la tabla de plazos por turno, los mensajes al cliente para cada situación y los campos del ticket. Si la promesa de respuesta en el mismo día no cuadra con los turnos de ventas, lo dice y propone cómo reformularla. Lo que no esté decidido queda en una lista de pendientes con quién debería decidirlo.

## Cuándo no usarla

No escribe el prompt de sistema completo del agente. Si lo que falta es el agente entero, empieza por el [prompt de sistema para agente de soporte](/skills/prompt-de-sistema-agente-soporte) y mete dentro el protocolo de traspaso.

Tampoco decide qué temas puede tratar el agente ni con qué frases rechaza lo que no le toca. Eso es una política aparte, la de [guardarrailes y políticas de un agente](/skills/guardarrailes-y-politicas-de-agente), y conviene tenerla antes, porque muchos disparadores inmediatos salen de sus temas en rojo.

Y no arregla un equipo sin capacidad. Si los turnos no dan para atender lo que el agente tiene que traspasar, la skill lo pone a la vista, pero la solución pasa por ampliar horario, reducir lo que se promete o cambiar qué hace el agente.
