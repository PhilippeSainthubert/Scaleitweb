---
title: "Plantilla de agenda y acta de reunión comercial: la skill"
description: "Skill que prepara la agenda cronometrada de una reunión comercial con varios asistentes y convierte las notas en acta con desacuerdos y compromisos."
nombre: "Agenda y acta de reunión con varios asistentes"
tema: ventas
pubDate: 2026-12-13
necesita:
  - "El objetivo de la reunión en una frase"
  - "Los asistentes con cargo, empresa y papel en la compra"
  - "La duración y la etapa de la oportunidad"
  - "Después: las notas en bruto o la transcripción"
  - "Opcional: la invitación de calendario y el acta anterior"
entrega: "Antes de la reunión, una agenda con minutos, responsable y pregunta por bloque, más el texto de la invitación. Después, un acta con decisiones, desacuerdos detectados, compromisos por persona y el cruce con la agenda."
herramientas: ["Invitación de calendario", "Notas en bruto", "Transcripción"]
preguntas:
  - p: "¿Por qué hacer la agenda y el acta con la misma skill?"
    r: "Porque la agenda fija qué pregunta tenía que quedar contestada en cada bloque, y el acta comprueba si se contestó. Sin agenda, el acta solo puede resumir; con ella, puede decir si la reunión cumplió su objetivo."
  - p: "¿Cómo detecta los desacuerdos si nadie discutió abiertamente?"
    r: "Busca señales en las notas: un sí con condiciones, una pregunta que la misma persona repite, un tema que se cierra cambiando de asunto o un tengo que verlo con otra área. Recoge la postura de cada parte con sus palabras y no decide quién tiene razón."
  - p: "¿Puedo mandar el acta tal cual al cliente?"
    r: "La skill prepara una versión aparte para enviar, sin notas internas, con los desacuerdos redactados de forma neutral y sin datos de una empresa que no deban ver las demás. Te dice qué ha quitado para que lo revises antes de enviar."
---

Esta skill es una plantilla de agenda y acta de reunión comercial que trabaja en dos tiempos: antes de la reunión prepara una agenda cronometrada a partir del objetivo y la lista de asistentes, y después convierte tus notas o la transcripción en un acta con decisiones, desacuerdos y compromisos por persona. Compensa sobre todo cuando en la mesa hay varias personas del cliente, cada una con su interés, o cuando se sientan juntas varias empresas, como el cliente, un integrador y tu equipo.

Con dos personas, una reunión se ordena sola. Con seis, sin agenda acaba hablando quien más habla, y el acta posterior dice que "se avanzó" sin que nadie sepa en qué.

## Para qué sirve

El problema de las reuniones comerciales con comité es doble. Antes, la agenda suele ser el índice de la presentación del vendedor: cuarenta minutos de tu equipo hablando y diez de preguntas al final, cuando el de compras ya se ha ido. Las personas que pueden bloquear la compra no tienen su momento, y sus objeciones llegan después por correo, o no llegan.

Después, el acta se escribe tarde y por temas. Recoge lo que se presentó, no lo que se decidió, y casi nunca recoge los desacuerdos entre los asistentes del cliente: que IT ve un riesgo que negocio no ve, o que el director financiero pidió un plazo que el responsable del proyecto no quiere. Esos desacuerdos son lo que más información da sobre cómo va a ir la venta, y son lo primero que se pierde.

Con un prompt suelto del tipo "resume esta reunión" pasa algo parecido: el resultado es un texto ordenado que convierte propuestas en acuerdos, suaviza las tensiones hasta que desaparecen y agrupa las tareas por tema, de forma que nadie sabe qué le toca a quién.

## Cómo trabaja

En la fase de agenda, primero convierte el objetivo en un resultado comprobable y añade un resultado mínimo, lo que haría que la reunión mereciera la pena aunque no se logre lo principal. Después hace un mapa de asistentes: qué necesita cada uno, qué puede bloquear y qué pregunta tiene que contestar. Solo entonces reparte los minutos, con lo que decide la reunión en el primer tercio, un colchón de tiempo y un bloque final para repasar compromisos en voz alta. Los temas que solo afectan a una persona, como una objeción de precio, se sacan a una llamada aparte.

En la fase de acta, compara quién estaba previsto con quién estuvo de verdad, clasifica cada punto en decisión, propuesta abierta, desacuerdo o información, y agrupa los compromisos por persona con fecha exacta y origen: asignado, asumido o deducido. Al final cruza el acta con la agenda bloque a bloque.

El orden importa porque el mapa de asistentes alimenta las dos fases: decide cómo se reparte el tiempo y, después, dónde buscar desacuerdos y compromisos que faltan. Si quieres preparar ese mapa con más detalle, la skill de [mapear el comité de compra de una cuenta](/skills/mapa-comite-compra) va antes que esta.

## Un ejemplo

```text
Usa la skill de agenda y acta de reunión con varios asistentes.
Fase: agenda.

Objetivo: salir con fecha acordada para arrancar la prueba piloto.
Duración: 60 minutos, por videollamada.
Etapa: propuesta enviada hace dos semanas.

Asistentes del cliente: Elena (directora de operaciones, la
que impulsa el proyecto), Raúl (IT, preocupado por la
integración), Sonia (compras, no ha estado en reuniones
anteriores).
Integrador: Pablo, jefe de proyecto.
Nuestro lado: yo (cuenta) y Andrea (preventa).

Te pego el acta de la reunión anterior y la invitación.
```

Devuelve el objetivo reformulado con su resultado mínimo, la tabla de asistentes con lo que puede bloquear cada uno, la agenda con hora, minutos, responsable y pregunta por bloque, los temas que conviene tratar aparte (por ejemplo, las condiciones con compras sin el integrador delante) y el texto de la invitación. Cuando le pases las notas de la reunión, devuelve el acta con el resultado frente al objetivo, decisiones, desacuerdos con la postura de cada parte, compromisos por persona y una versión limpia para enviar.

## Cuándo no usarla

Si la reunión es una primera llamada uno a uno, no necesitas esto: prepárala con la [preparación de reunión comercial B2B](/skills/preparacion-reunion-comercial-b2b) y resume con notas para el CRM.

Si lo que buscas es un proceso automático que saque tareas de cualquier reunión interna o de proyecto, la skill de [reuniones a acciones y seguimiento](/skills/agente-resumen-de-reuniones-a-acciones) está pensada para eso.

No transcribe audio ni adivina quién habló: si tu transcripción no identifica a los hablantes, el acta marcará como dudosas las posturas y los compromisos que no pueda atribuir.
