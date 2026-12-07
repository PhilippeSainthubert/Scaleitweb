---
title: "Plantilla de documentación de un agente de IA: skill operativa"
description: "Cómo documentar un agente de IA que ya está en producción: una skill que fija responsable, versión del prompt, métricas, rutina semanal y qué hacer cuando falla."
nombre: "Manual operativo de un agente en producción"
tema: agentes
pubDate: 2026-12-07
necesita:
  - "Qué hace el agente hoy y desde cuándo está activo"
  - "El prompt en uso y los documentos que lo acompañan"
  - "Integraciones, modelo y sistemas conectados"
  - "Qué se mide y dónde se ve, si se mide algo"
  - "Nombres del responsable, el técnico y el suplente"
  - "Incidencias y quejas que ya han pasado"
  - "Tiempo real disponible para supervisarlo cada semana"
entrega: "La ficha de operación del agente en dos a cuatro páginas: responsables con nombre, alcance declarado, inventario de piezas con su versión, métricas con línea base y umbrales, rutina semanal, mensual y trimestral, protocolo de fallo con apagado y vuelta atrás, y registro de cambios."
herramientas: ["Prompt en uso", "Panel de métricas", "Calendario de revisión"]
preguntas:
  - p: "¿Qué tiene que llevar la documentación de un agente de IA?"
    r: "Como mínimo: quién responde de él con nombre y apellidos, qué versión del prompt está corriendo, qué métricas se miran y con qué umbral, qué se revisa cada semana y qué se hace cuando falla, incluido cómo se apaga. Todo lo demás es opcional."
  - p: "¿En qué se diferencia de la especificación con la que se diseñó el agente?"
    r: "La especificación describe lo que se quería construir. Esta ficha describe lo que está corriendo hoy y quién lo mantiene vivo. Por eso se escribe con el prompt real en la mano, aunque no coincida con lo que se diseñó."
  - p: "¿Sirve para un agente montado en n8n o Make, no solo para un chatbot?"
    r: "Sí. Las piezas cambian de nombre, pero el documento es el mismo: alcance, versiones, métricas, rutina y protocolo de fallo. En flujos automatizados pesa más el inventario de integraciones y credenciales."
  - p: "¿Cuánto se tarda en tenerla?"
    r: "La ficha sale en la misma sesión si tienes a mano el prompt y los nombres. Lo que suele faltar son los umbrales de las métricas: si no hay línea base, la skill los deja en blanco con fecha, en lugar de inventar una cifra."
---

Esta skill convierte un agente de IA que ya está funcionando en una ficha operativa que cualquiera del equipo puede seguir. Deja por escrito quién responde de él, qué versión del prompt está corriendo, qué métricas se revisan y con qué umbral, la rutina semanal de supervisión y el protocolo de qué hacer cuando falla, con el procedimiento de apagado y el de vuelta atrás.

Compensa cuando el agente lleva semanas o meses en producción y la respuesta a "quién lo lleva" es un silencio o un nombre dicho con dudas. Ese es el momento justo: todavía funciona, pero nadie sabría explicar por qué.

## Para qué sirve

Los agentes rara vez se rompen de golpe. Se degradan. Cambia un campo del CRM, alguien edita un documento de la base de conocimiento, se toca el prompt un viernes para arreglar un caso concreto, caduca una credencial. Cada cosa por separado es pequeña, y cuando se juntan, nadie puede decir qué versión está corriendo ni cuándo empezó a responder distinto.

Hecho a mano, el documento se cae por tres sitios. El primero es poner un departamento donde debería ir una persona: "lo lleva marketing" significa que no lo revisa nadie. El segundo es la lista de métricas interminable, quince indicadores que nadie mira al mes siguiente. El tercero, el más caro, es que falta lo único que se busca en una urgencia: cómo se apaga esto y cómo vuelvo a la versión de antes.

Un prompt suelto tampoco lo resuelve, porque el problema no es de redacción. Es el patrón que explica [por qué tu agente de IA falla en el mes dos](/blog/por-que-falla-tu-agente-de-ia): el proyecto termina el día del lanzamiento y la operación no empieza nunca.

## Cómo trabaja

Empieza por la propiedad, no por el proceso. Si las casillas de responsable de negocio, responsable técnico y suplente no tienen nombres, el resto del documento es decorativo, y así se marca en la cabecera.

Después fija el alcance declarado en media página, en frases comprobables, y el inventario de piezas con su versión: prompt, documentos, modelo, integraciones, credenciales. A partir de ahí, identificar qué versión está en producción deja de ser una conversación.

Las métricas van en tercer lugar y son pocas, entre cuatro y siete, repartidas en funcionamiento, calidad, negocio y coste. Cada una con su umbral de atención y su umbral de actuar, sacados de la línea base propia. Si no hay línea base, se queda en blanco con fecha: una cifra inventada parece una decisión tomada y nadie la vuelve a mirar. Para la métrica de negocio ayuda tener claro antes [cómo medir si un agente te ahorra dinero](/blog/medir-retorno-agente-de-ia).

La rutina se ajusta al tiempo real que exista, no al ideal, e incluye leer una muestra de conversaciones completas: las métricas dicen que algo pasa, las conversaciones dicen qué. Y el protocolo de fallo se escribe por gravedad, con el apagado y la vuelta atrás paso a paso. Cierra con la regla de cambios y el registro, para que la ficha no caduque al primer retoque.

## Un ejemplo

```text
Usa la skill de documentación operativa de agente.

Tenemos un agente de IA respondiendo preguntas de clientes en
el chat de la web desde hace cuatro meses. Lo montó una
persona que ya no está. Corre en n8n y consulta nuestra base
de ayuda y el estado de los pedidos.

Te paso el prompt actual y una captura del panel con las
conversaciones del último mes. No tenemos métricas de calidad.
Lo mira Ana cuando alguien se queja.

Dedicamos como mucho 30 minutos a la semana a esto.
```

Lo que devuelve es la ficha completa: cabecera con el estado y los responsables, inventario de piezas con lo que falta por identificar, las métricas que se pueden medir con lo que hay y las que necesitan dos semanas de línea base, una rutina recortada a treinta minutos con lo que queda sin cubrir dicho en voz alta, el protocolo de apagado y vuelta atrás, y la lista de pendientes con quién decide cada uno.

## Cuándo no usarla

No sirve para diseñar un agente que todavía no existe. Si estás decidiendo qué va a hacer, con qué límites y con qué datos, eso es trabajo de diseño y esta ficha llega después.

Tampoco evalúa si el agente responde bien. Documenta que se mide la calidad y con qué umbral, pero medirla de verdad pide casos de prueba con criterio de aprobado, que es lo que monta el [banco de pruebas para respuestas de un agente](/skills/banco-de-pruebas-respuestas-agente).

Y no arregla nada. Si el prompt está mal, la ficha lo deja anotado como pendiente y sigue documentando la versión que está corriendo. Cambiar el agente y documentarlo a la vez es la forma más rápida de acabar con un documento que no describe a ningún agente real.
