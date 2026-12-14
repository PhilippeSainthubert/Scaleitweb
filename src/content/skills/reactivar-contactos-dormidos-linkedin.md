---
title: "Mensaje para retomar contacto antiguo en LinkedIn: skill"
description: "Skill que segmenta tus conexiones y conversaciones antiguas de LinkedIn, decide a quién volver a escribir y redacta el mensaje de reactivación por grupo."
nombre: "Reactivar contactos dormidos de LinkedIn"
tema: linkedin
pubDate: 2026-12-14
necesita:
  - "El export de conexiones de LinkedIn"
  - "Los hilos de mensajes antiguos relevantes"
  - "Qué vendes y a quién, en una frase"
  - "Algo nuevo que puedas compartir"
  - "Notas del CRM, si las hay"
entrega: "Una tabla de contactos con su nivel de relación, motivo para escribir, grupo y prioridad, dos variantes de mensaje por grupo con su seguimiento, la lista de quién no se toca y el plan de envío por semanas."
herramientas: ["Export de conexiones", "Histórico de mensajes", "Notas de CRM"]
preguntas:
  - p: "¿Cómo empiezo un mensaje a alguien con quien no hablo desde hace años?"
    r: "Con el motivo concreto por el que escribes ahora, en la primera línea. El tiempo pasado se reconoce en media frase y sin disculpas; lo que hace que te contesten es que el mensaje tenga una razón que solo aplica a esa persona."
  - p: "¿Puedo usarla con contactos que aceptaron mi invitación pero con los que nunca hablé?"
    r: "No para reactivarlos. Si nunca hubo conversación no hay nada que reabrir: la skill los separa y te indica que se trabajan como primer contacto, con otro tipo de mensaje."
  - p: "¿Cuántos seguimientos hago si no responden?"
    r: "Uno, a los 7 a 10 días, y que aporte algo nuevo. Con un contacto que ya conoce tu nombre, insistir más desgasta una relación que te puede servir más adelante."
  - p: "¿Necesito el export de mensajes de LinkedIn?"
    r: "Es lo que permite distinguir una relación real de una conexión aceptada sin más. Sin él la skill trabaja con conexiones y CRM, pero marca esos contactos como relación sin confirmar y los mensajes salen menos concretos."
---

Esta skill te ayuda a escribir el mensaje para retomar contacto con alguien antiguo en LinkedIn, pero empieza antes: revisa tu export de conexiones, tus conversaciones y tus notas del CRM, y decide a quién merece la pena volver a escribir y con qué motivo. Devuelve los contactos agrupados por tipo de relación y razón para escribir, con un mensaje de reactivación por grupo y la lista de quién es mejor no tocar.

Compensa cuando tienes cientos o miles de conexiones acumuladas, sabes que ahí hay conversaciones que se quedaron a medias y no tienes tiempo de leer hilo por hilo para decidir por dónde empezar.

## Para qué sirve

La red de contactos antiguos suele ser el sitio con más relaciones a medio hacer y menos trabajo encima. Hay personas que te dijeron "ahora no, hablamos en unos meses", excompañeros que han cambiado a empresas que encajan contigo y propuestas que se cayeron porque el contacto se fue. Nadie vuelve a ellas porque no hay un proceso que las saque a la luz.

Cuando se intenta a mano, fallan siempre las mismas cosas. Se mezcla a quien de verdad conoces con quien solo aceptó una invitación, y a los dos les llega el mismo texto. El mensaje empieza con "¡cuánto tiempo!" o con una disculpa y no dice para qué escribes. Se reactiva a alguien que en su día dijo que no con claridad, o a un cliente actual que lleva otra persona del equipo. Y se manda todo el mismo día, así que si contestan varios no da tiempo a responder bien.

Un prompt suelto te escribe un mensaje amable y genérico. Lo difícil no es el texto: es saber qué quedó pendiente con cada persona y si hoy tienes una razón para escribirle.

## Cómo trabaja

Primero filtra por encaje con tu cliente ideal, porque no tiene sentido leer la historia de contactos que hoy no te van a comprar. Marca como pendiente de verificar los cargos y empresas del export, que pueden estar desfasados.

Después lee los hilos y el CRM y asigna a cada contacto un nivel de relación, de simple conexión a relación real (excliente, excompañero, oportunidad que llegó a reunión), con lo que quedó pendiente apuntado en una línea. Las conexiones sin conversación salen de aquí: no son reactivación, son contacto en frío, y se trabajan con la [skill de mensajes de conexión y primer contacto](/skills/mensajes-conexion-linkedin).

Luego busca el motivo para escribir ahora, de más a menos fuerte: algo pendiente que ya ha vencido, un cambio de puesto, algo nuevo que tienes y que responde a lo que esa persona dijo. Si el motivo es una suposición, la marca y no la mete en el mensaje como si fuera un hecho.

Antes de redactar, aparta a quien no conviene reabrir: quien dijo que no, quien cerró mal, clientes que gestiona otro y oportunidades abiertas con otro comercial. Solo entonces agrupa, prioriza y escribe. El orden importa porque el texto depende del grupo: un mensaje a un pendiente vencido y uno a un excompañero sin tema abierto no se parecen en nada.

## Un ejemplo

```text
Usa la skill de reactivar contactos dormidos de LinkedIn.

Somos una consultora de operaciones para empresas industriales
de 50 a 300 empleados en España. Te paso el CSV de conexiones,
los hilos de mensajes de los contactos que son directores de
operaciones o de planta, y el export de oportunidades perdidas
del CRM de los dos últimos años.

Desde entonces hemos publicado un caso de un cliente del sector
alimentario y un diagnóstico de dos semanas que antes no
ofrecíamos. Puedo llevar unas diez conversaciones a la semana.
```

Lo que devuelve es la tabla con cada contacto que encaja, su nivel de relación, lo que quedó pendiente según el hilo, el motivo para escribir y su grupo. Después, dos variantes de mensaje por grupo con el seguimiento, la línea personalizada de los contactos con pendiente vencido o cambio de puesto, la lista de no reabrir con el motivo de cada uno y el reparto por semanas según tu capacidad.

## Cuándo no usarla

Si los contactos dormidos están en tu CRM como leads y los quieres trabajar por email, encaja mejor el [plan de reactivación de leads dormidos](/skills/reactivacion-leads-dormidos). Si lo que tienes son oportunidades con importe y etapa que se han parado, la [skill de reactivación de oportunidades paradas](/skills/reactivacion-oportunidades-paradas) entra en más detalle sobre el motivo del parón.

Tampoco sirve si no tienes nada nuevo que contar: puede segmentarte la red, pero no se va a inventar un motivo para escribir. Y no envía mensajes ni comprueba los perfiles por ti; los cargos y empresas que marque como pendientes de verificar los tienes que mirar antes de enviar.
