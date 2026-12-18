---
title: "Cómo hacer un playbook de ventas outbound: skill para onboarding"
description: "Skill que reúne ICP, mensajes, secuencias y objeciones en un playbook de outbound con rutina diaria y checklist de arranque para un comercial nuevo."
nombre: "Playbook de outbound para onboarding del equipo"
tema: outbound
pubDate: 2026-12-18
necesita:
  - "Qué vendes, a quién y ticket medio"
  - "ICP o ejemplos de cuentas buenas"
  - "Plantillas y secuencias activas"
  - "Cómo se registra el outbound en el CRM"
  - "Perfil y objetivo del comercial que entra"
  - "Opcional: objeciones reales y métricas por secuencia"
entrega: "Un playbook en markdown para pegar en un documento compartido: ICP comprobable, secuencias, plantillas, objeciones, triaje de respuestas, reglas del CRM, rutina diaria y checklist de las dos primeras semanas, más la lista de huecos y contradicciones con quién debe resolverlos."
herramientas: ["Materiales de campaña existentes", "CRM", "Documento compartido"]
preguntas:
  - p: "¿Qué debe incluir un playbook de ventas outbound?"
    r: "Como mínimo: a quién se prospecta con criterios comprobables, qué secuencias y plantillas se usan en cada caso, cómo se responde a las objeciones y a cada tipo de respuesta, qué se registra en el CRM y cómo es un día de trabajo. Sin rutina ni criterios de calidad, el documento se lee una vez y no se vuelve a abrir."
  - p: "¿La skill escribe secuencias o plantillas nuevas?"
    r: "No. Documenta lo que el equipo ya usa y señala lo que falla o falta en una sección de huecos. Si necesitas crear las secuencias desde cero, eso es otra tarea y conviene hacerla antes."
  - p: "¿Sirve si el equipo es solo el fundador y un comercial?"
    r: "Sí, y suele ser cuando más compensa, porque casi todo está en la cabeza del fundador. La skill te obliga a escribir lo que hoy se decide de memoria y te dice qué partes no están definidas."
---

Esta skill te ayuda a hacer un playbook de ventas outbound a partir de lo que tu equipo ya tiene: reúne el ICP, las plantillas, las secuencias, las objeciones y las reglas del CRM en un manual operativo con rutina diaria, criterios de calidad y checklist de arranque. Está pensada para el momento en que entra un comercial nuevo y descubres que la forma de prospectar está repartida entre un deck, tres carpetas, la herramienta de envíos y la cabeza de quien lleva más tiempo.

Compensa cuando ya hay outbound funcionando, aunque sea de forma desordenada, y quieres que la persona que entra no tarde semanas en entender qué se envía, a quién y por qué.

## Para qué sirve

El problema de un onboarding de outbound casi nunca es la falta de material, sino el exceso de material sin jerarquía. Hay dos definiciones de ICP que no coinciden, plantillas que nadie usa desde hace meses, objeciones que el equipo contesta de memoria y una idea vaga de qué cuenta como reunión buena. El comercial nuevo lo lee todo y sale sin saber qué hacer el lunes a las nueve.

Hecho a mano, el playbook suele acabar siendo una recopilación: se pega todo en un documento y se da por cerrado. Con un prompt suelto pasa lo contrario: el asistente rellena los huecos con buenas prácticas genéricas, inventa cuotas de actividad y respuestas a objeciones que tu equipo nunca ha dado, y el resultado suena profesional pero no describe cómo trabajáis.

## Cómo trabaja

Empieza por un inventario de lo que le das: cada pieza con su fecha, quién la usa y si está vigente, obsoleta, duplicada o en contradicción con otra. No elige entre versiones que chocan; las anota y te pide la decisión, porque esa elección es tuya y no del asistente.

Después convierte el ICP en criterios que se puedan comprobar con información pública, con exclusiones y con los cargos por los que se empieza. Va antes que nada porque todo lo demás depende de él: una secuencia que no apunta a un segmento claro no se puede explicar a nadie. Si te falta claridad en esta parte, merece la pena repasar [cómo definir el ICP sin inventártelo](/blog/definir-icp-b2b) antes de lanzar la skill.

Con el ICP fijado, documenta las secuencias (segmento, pasos, días, salida) y separa en cada plantilla lo fijo de lo que personaliza el comercial. Luego monta la tabla de objeciones con la frase literal del prospecto y el triaje de respuestas con su cambio en el CRM. Al final vienen las reglas de registro, los criterios de calidad de un mensaje y de una reunión, la rutina diaria y semanal y el checklist de las dos primeras semanas, con hitos que se pueden comprobar.

Lo que no existe en tu material no se inventa: va a una tabla de huecos con quién lo decide y, si procede, una propuesta provisional marcada como tal.

## Un ejemplo

```text
Usa la skill de playbook de outbound para onboarding.

Vendemos software de planificación de turnos a cadenas de
clínicas y residencias, ticket anual de unos 12.000 euros.
Te paso el deck comercial, la hoja con nuestro ICP, las
plantillas de email y LinkedIn y el export de pasos de las
dos secuencias activas. En el CRM usamos los estados
"contactado", "respondió", "reunión" y "descartado".

Entra una SDR con experiencia en otro sector. Usará email
y LinkedIn, sin teléfono. El objetivo es 8 reuniones al mes.
Te pego también respuestas reales de prospectos del último
trimestre.
```

Lo que devuelve es un documento con la ficha del playbook, un resumen de una página, el ICP operativo en tabla, las dos secuencias documentadas, las plantillas con la parte variable entre corchetes, las objeciones sacadas de las respuestas pegadas, el triaje con su acción en el CRM, la rutina diaria y el checklist por días. Si el deck y la hoja de ICP no coinciden en el tamaño de empresa, o si no hay forma de saber en el CRM quién pidió la baja, lo encontrarás en la tabla de huecos y no resuelto por su cuenta.

## Cuándo no usarla

Si todavía no tienes outbound en marcha, no hay nada que documentar: primero hace falta diseñar la prospección, por ejemplo con una [secuencia multicanal en frío](/skills/secuencia-multicanal-frio), y probarla unas semanas. Un playbook escrito antes de tener datos describe intenciones, no un proceso.

Tampoco arregla una campaña que no funciona. Si las respuestas no llegan, el problema suele estar en la lista o en la oferta, como se explica en [por qué el outbound no falla por el copy](/blog/outbound-no-falla-por-el-copy), y documentarlo solo lo deja por escrito.

Y no sustituye al acompañamiento: el checklist marca qué revisar y cuándo soltar la revisión, pero alguien del equipo tiene que hacerla.
