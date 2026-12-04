---
title: "Skill para diseñar una secuencia de prospección multicanal"
description: "Cómo diseñar una secuencia de prospección multicanal: una skill que monta de 8 a 12 toques por email, LinkedIn y teléfono con días, ángulos y salidas."
nombre: "Diseñar secuencia multicanal en frío"
tema: outbound
pubDate: 2026-12-04
necesita:
  - "Qué vendes, a quién y a qué problema responde"
  - "El segmento y el cargo al que va la secuencia"
  - "Qué datos tienes de cada contacto: email, teléfono, LinkedIn"
  - "Capacidad semanal del equipo y tiempo por toque"
  - "Qué pide la secuencia y qué cuenta como éxito"
entrega: "La secuencia completa toque a toque: día hábil, canal, ángulo y petición de cada paso, el brief para redactarlo, la tabla de condiciones de salida por tipo de respuesta y el plan de paso a nurturing con su disparador de reentrada."
herramientas: ["Herramienta de secuencias", "LinkedIn", "CRM", "Calendario de pasos"]
preguntas:
  - p: "¿Cuántos toques debe tener una secuencia en frío?"
    r: "La skill trabaja entre 8 y 12 repartidos en tres a cinco semanas, pero el número lo fija tu capacidad, no una cifra de referencia. Si el equipo no puede personalizar los primeros toques al volumen que entra, la skill recorta el alcance antes de entregar."
  - p: "¿Escribe los emails de la secuencia?"
    r: "No. Entrega el ángulo, el objetivo, la petición y el brief de cada toque, más la apertura de las llamadas. La redacción completa de cada mensaje es otro trabajo y se hace después, con el brief delante."
  - p: "¿Sirve para revisar una secuencia que ya está corriendo?"
    r: "Sí. Le pasas los pasos actuales con sus días y canales y te marca los toques sin ángulo propio, los que repiten mensaje, las salidas que faltan y qué pasa con quien no contesta."
  - p: "¿Qué pasa con los contactos que terminan la secuencia sin responder?"
    r: "Salen a nurturing con una espera en meses, un estado concreto en el CRM y un disparador escrito que los reactiva. Sin ese disparador nadie vuelve a tocarlos, y volver a meterlos en la misma secuencia no es una opción."
---

Esta skill diseña una secuencia de prospección multicanal completa: de 8 a 12 toques repartidos entre email, LinkedIn y teléfono, con el día de cada paso contado en días hábiles, un ángulo distinto en cada uno y las condiciones por las que un contacto sale. No redacta los mensajes: monta el esqueleto que luego se rellena y que determina si el esfuerzo de redactarlos sirve de algo.

Compensa cuando ya sabes a quién escribes y lo que falta es el plan: cuántas veces, por dónde, cada cuántos días y qué se dice distinto cada vez.

## Para qué sirve

Casi todo el mundo monta la secuencia al revés: escribe un primer email bueno, le añade tres seguimientos, programa la invitación de LinkedIn cuando se acuerda y llama cuando tiene un hueco. El resultado es una cadencia que nadie diseñó y que falla por sitios que no tienen que ver con el texto.

Los fallos se repiten. El primero es el toque sin contenido propio, ese "¿has podido verlo?" que solo comunica que sigues ahí. El segundo es la duración mal calculada: secuencias de cinco toques que se apagan justo cuando empezaban a ser reconocibles, o de veinte que nadie puede sostener a volumen. El tercero, y el más caro, son las salidas: contactos que reciben el toque cinco después de haber contestado, o que terminan la secuencia y desaparecen del mapa porque nadie definió dónde caen. El cuarto es usar los tres canales para decir lo mismo tres veces.

Un prompt suelto tampoco lo arregla: devuelve una tabla bonita de ocho emails con días redondos, sin contar si el equipo puede ejecutarla y sin una sola condición de salida. El fondo del asunto está en [por qué tus secuencias de outbound no fallan por el copy](/blog/outbound-no-falla-por-el-copy).

## Cómo trabaja

El orden va de la restricción al contenido, no al revés.

Primero la capacidad: contactos nuevos por semana, toques manuales y minutos por toque. Si no cabe en las horas disponibles, la skill recorta el alcance ahí, antes de diseñar nada, en lugar de entregar un plan que se abandona en la semana dos.

Después reparte los canales por lo que cada uno hace bien, y eso depende de los datos que tengas. El email sostiene la secuencia porque escala y deja registro. LinkedIn sirve para dejar de ser un desconocido antes del primer correo y para llegar a quien tiene el buzón blindado. El teléfono rompe el patrón y da respuesta inmediata, aunque sea un no. Sin teléfono directo, esos toques se redistribuyen. Si el email es deducido y no verificado, LinkedIn va primero. El reparto fino entre los dos canales principales está en [LinkedIn y email combinados](/blog/linkedin-y-email-combinados).

Luego el calendario, con densidad decreciente: los primeros toques juntos, los últimos espaciados. Y un ángulo por paso, de una lista cerrada, sin repetir ninguno: señal, dolor, prueba, recurso, perspectiva contraria, pregunta de ruta, otro uso del producto, cierre. Si un toque no tiene ángulo propio, se elimina. Nueve toques con contenido valen más que doce con relleno.

Al final, lo que casi nadie escribe: la tabla de salidas por tipo de respuesta, el límite de personas por cuenta y el paso a nurturing con su disparador de vuelta.

## Un ejemplo

```text
Usa la skill de diseñar secuencia multicanal en frío.

Vendemos software de control horario a empresas industriales
de 50 a 300 empleados en España. La secuencia va a responsables
de RRHH. Tenemos email verificado de casi todos, LinkedIn de
todos y teléfono directo de uno de cada cuatro.

Entran 60 contactos nuevos a la semana y somos dos personas
a media jornada en prospección. Pedimos una llamada de
veinte minutos. Te paso la secuencia de cinco emails que
usamos ahora y un caso de cliente que podemos contar.
```

Lo que devuelve es la tabla de la secuencia toque a toque con su día hábil, canal, ángulo y petición, el brief de cada uno para quien lo redacte, los toques de calentamiento listados aparte, la tabla de salidas, el plan de nurturing con su disparador, el cálculo de minutos manuales por semana frente a la capacidad declarada y lo que se cae si no cuadra.

## Cuándo no usarla

Si no tienes clara la lista ni el cargo, esto no es lo primero: una secuencia excelente sobre una lista mala sigue siendo una secuencia mala, y la skill te lo va a decir en el primer mensaje. Tampoco es el sitio para decidir si vale la pena insistir tanto, un debate que tiene su propia discusión en [cuántos toques hacen falta antes de rendirse](/blog/cuantos-toques-en-outbound).

No escribe el copy final de los mensajes ni audita tu entregabilidad, y no va a estimar tu tasa de respuesta: ningún diseño de cadencia predice eso, y cualquier número que te den de entrada es inventado. Para los contactos que ya han levantado la mano o que vienen de inbound, el formato es otro: ahí encaja la [skill de flujo de nurturing B2B](/skills/flujo-nurturing-b2b), no una secuencia en frío.
