---
title: "Qué preguntas poner en las FAQ de una web: skill de reparto"
description: "Skill que reparte las preguntas de tickets, emails de ventas y llamadas entre web, ventas, centro de ayuda y producto, con prioridad y responsable."
nombre: "Reparto de preguntas de clientes por destino"
tema: contenido
pubDate: 2026-12-12
necesita:
  - "Tickets, emails de ventas o notas de llamadas, anonimizados"
  - "Qué vende la empresa, a quién y dónde"
  - "Qué hay hoy en la web, el centro de ayuda y el argumentario"
entrega: "Una tabla que asigna cada grupo de preguntas reales a web, ventas, ayuda, producto o descarte, con su prioridad, su responsable, las contradicciones del equipo y lo pendiente de confirmar."
herramientas: ["Tickets de soporte", "Emails de ventas", "Transcripciones de llamadas"]
preguntas:
  - p: "¿Todas las preguntas que hacen los clientes deberían estar en las FAQ de la web?"
    r: "No. Las que dependen de cada caso van al argumentario de ventas, las de uso del producto al centro de ayuda, y las que existen porque algo falla van a producto. A la web solo van las que se hacen antes de comprar y tienen la misma respuesta para todos."
  - p: "¿La skill escribe las respuestas?"
    r: "No. Dice dónde va cada duda y qué tiene que dejar claro la respuesta, en una línea. La redacción del bloque de FAQ es un trabajo aparte."
  - p: "¿Necesito muchos tickets para que funcione?"
    r: "Con unas 20 preguntas ya salen grupos útiles. Por debajo, la skill te avisa de que el recuento no es fiable y prioriza por etapa y por riesgo en lugar de por frecuencia."
---

Antes de escribir las preguntas frecuentes de una web, hay que decidir cuáles de las preguntas que hacen tus clientes deben estar ahí y cuáles no. Esta skill coge tickets de soporte, emails de ventas y transcripciones de llamadas, agrupa lo que es la misma duda y reparte cada grupo entre la web, el argumentario de ventas, el centro de ayuda, el equipo de producto o el descarte, con su prioridad y su responsable.

Compensa cuando tienes mucho material de clientes y nadie ha decidido qué hacer con él: soporte contesta a diario lo mismo, ventas repite explicaciones en cada llamada y la FAQ de la web crece por acumulación, sin criterio.

## Para qué sirve

El error habitual es tratar todas las preguntas reales como candidatas a FAQ pública. Se meten en la web descuentos que dependen de cada cliente, instrucciones de uso que solo le sirven a quien ya pagó y, lo peor, respuestas a dudas que existen porque algo no funciona. Una FAQ que explica por qué llega la factura duplicada no arregla la factura: la esconde.

Hacerlo a mano suele fallar por clasificar por tema ("precio", "integraciones") en lugar de por situación. Una pregunta sobre precio puede ser de la web si la hace alguien comparando, de ventas si pide una condición especial y de producto si la hace un cliente confundido por su factura.

Con un prompt suelto, el asistente tiende a otra cosa: se salta la clasificación y te devuelve un bloque de FAQ redactado con todo dentro, incluido lo que no debería publicarse.

## Cómo trabaja

Primero extrae cada pregunta tal como la hizo el cliente, con su origen, su etapa (antes de comprar, durante la compra o ya cliente) y las preguntas implícitas: "lo veo caro" también es una pregunta. Después agrupa con una regla simple: si la respuesta cambia según el contexto, son preguntas distintas.

Luego aplica un árbol de destino en un orden fijo. Primero mira si la pregunta delata un fallo de producto o de proceso; después, si depende de cada caso y va a ventas; después, si es de uso y va a ayuda; y solo al final, si es una duda previa a la compra con respuesta común, que es lo que va a la web. Lo que no encaja se descarta con su motivo.

El orden importa porque, si empiezas preguntando qué va a la web, todo parece candidato. Empezar por los fallos evita publicar parches.

Por último concreta el destino (qué página, qué artículo, qué parte del argumentario), puntúa cada grupo por frecuencia, etapa y coste de no resolverlo, asigna responsable y señala las contradicciones: el mismo plazo contado de dos formas por dos personas del equipo es prioritario aunque salga poco.

## Un ejemplo

```text
Usa la skill de reparto de preguntas de clientes por destino.

Vendemos una plataforma de gestión de gastos para empresas
de 20 a 300 empleados en España.

Te pego 35 tickets de soporte y 18 emails de ventas de los
últimos cuatro meses, sin nombres, y las notas de 10
llamadas de demo.

Hoy tenemos FAQ en la página de precios, un centro de ayuda
con unos 40 artículos y ningún argumentario escrito.
```

Lo que devuelve es un resumen con el reparto por destino, una tabla con cada grupo de preguntas, sus variantes literales, frecuencia, etapa, destino principal y secundario, motivo, puntuación y responsable, una lista por destino con dónde aterriza cada duda y qué debe resolver, las preguntas descartadas, las contradicciones del equipo con la cita que las demuestra y lo que hay que confirmar con la empresa. Por ejemplo, podría señalar que una duda sobre qué cuenta como usuario activo aparece tanto antes como después de comprar, y proponer tratarla como un problema de explicación del precio antes que como una FAQ más.

## Cuándo no usarla

Si no tienes material real de clientes, no hay nada que repartir, y la skill no se inventa preguntas. Si ya sabes qué preguntas van a la web y lo que quieres es redactar el bloque y su marcado, usa la skill de [FAQ y schema desde consultas reales](/skills/faq-schema-desde-consultas). Si lo que llevas a la web son objeciones que quieres responder dentro de la landing, encaja mejor la de [objeciones y respuestas en la landing](/skills/mensajes-objeciones-landing). Y si el destino es un chatbot, prepara el contenido con la [base de conocimiento lista para un agente](/skills/base-de-conocimiento-para-agente).

Tampoco decide por ti: si ventas y producto no coinciden en un plazo o una condición, la skill lo saca a la luz, pero alguien tiene que resolverlo.
