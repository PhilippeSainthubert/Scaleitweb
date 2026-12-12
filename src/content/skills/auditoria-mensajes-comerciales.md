---
title: "Cómo mejorar tus correos de ventas con IA: skill de auditoría"
description: "Skill que revisa los correos y mensajes comerciales que ya envió tu equipo, señala qué falla en cada uno, los reescribe y fija tres reglas."
nombre: "Auditoría de mensajes comerciales enviados"
tema: ventas
pubDate: 2026-12-13
necesita:
  - "Entre 15 y 40 mensajes reales enviados"
  - "Tipo y destinatario de cada mensaje"
  - "Qué pasó con cada uno: respuesta o silencio"
  - "Qué vendes, a quién y el objetivo de los mensajes"
  - "Tasas de respuesta por plantilla, si las hay"
entrega: "Una tabla con los fallos de cada mensaje y la frase que los justifica, los patrones del equipo cruzados con las respuestas, la reescritura de los peores mensajes y tres reglas que se pueden comprobar antes de enviar."
herramientas: ["Correos enviados", "Mensajes de LinkedIn", "Tasas de respuesta"]
preguntas:
  - p: "¿Puede la IA mejorar mis correos de ventas?"
    r: "Sí, si le das los correos reales que enviaste y lo que pasó con cada uno. Con eso puede señalar fallos concretos y reescribirlos; con un prompt genérico solo devuelve consejos que valen para cualquiera."
  - p: "¿Cuántos mensajes hacen falta para sacar conclusiones?"
    r: "Lo ideal son entre 15 y 40. Con menos de 8, la skill avisa de que lo que sale son observaciones sueltas, no patrones. Para hablar de señal en un tipo de mensaje hacen falta al menos 20 de ese tipo con su resultado; con menos, lo marca como indicio."
  - p: "¿Y si nadie contesta a ningún correo?"
    r: "Entonces el problema probablemente no es el texto. La skill lo avisa y recomienda revisar antes la entregabilidad, la lista y el momento de envío, porque reescribir correos que no llegan a la bandeja no cambia nada."
---

Esta skill audita los correos y mensajes comerciales que tu equipo ya ha enviado y te dice qué falla en cada uno, con la frase concreta que lo demuestra. Es la forma práctica de mejorar tus correos de ventas con IA: en vez de pedirle que escriba uno nuevo, le das los reales con su resultado y te devuelve el diagnóstico, la reescritura de los peores y las tres reglas que el equipo debería aplicar siempre.

Compensa cuando varias personas escriben a clientes y prospectos por email y LinkedIn, las respuestas no llegan y nadie sabe si el problema está en el texto, en la plantilla heredada o en otra parte.

## Para qué sirve

Cuando se revisan correos de ventas a mano, cada uno opina según su gusto: a uno le parecen largos, a otro poco cercanos, y la reunión termina sin nada que cambiar. Si se hace con un prompt suelto ("mejora este correo"), el asistente devuelve una versión más pulida del mismo mensaje y consejos generales sobre personalizar y ser breve, sin decir qué tenía mal el original ni si ese fallo se repite en el resto del equipo.

Lo que suele salir mal es más concreto. Correos que valen igual para cualquier empresa del sector. Primeras líneas gastadas en presentarse. Peticiones de media hora de demo a alguien que no te conoce. Seguimientos que solo preguntan si vieron el anterior. Variables sin rellenar que nadie detecta porque nadie relee lo que sale de la secuencia. Y, sobre todo, conclusiones sacadas de tres mensajes, o culpas al copy cuando el correo ni siquiera llegaba a la bandeja. Sobre esto último merece la pena leer [por qué las secuencias de outbound no fallan por el copy](/blog/outbound-no-falla-por-el-copy).

## Cómo trabaja

Primero numera y clasifica los mensajes por tipo (primer contacto, seguimiento, LinkedIn, tras reunión, propuesta), porque cada uno se juzga con su propia vara. Después lee cada mensaje como lo leería el destinatario en diez segundos: por qué me escriben a mí, por qué ahora y qué me piden.

Luego aplica una lista fija de diez códigos de fallo, desde la falta de motivo específico hasta los errores de ejecución y los riesgos de cumplimiento en frío. Cada código lleva la frase citada que lo justifica; sin frase, no hay código. Eso evita la revisión de gusto personal.

Con los resultados delante, cruza cada fallo con los mensajes que recibieron respuesta positiva y los que no. Solo habla de señal cuando hay volumen suficiente del mismo tipo; si no, lo marca como indicio. Si casi nada recibe respuesta, sea bueno o malo, apunta a la entregabilidad o la lista antes que al texto.

Al final agrupa los fallos en patrones del equipo, distingue si vienen de una persona o de la plantilla, reescribe los mensajes críticos sin inventar datos (lo que falta queda marcado para completar) y destila tres reglas que se pueden comprobar antes de pulsar enviar. El orden importa: si reescribes antes de saber qué se repite, arreglas mensajes; si lo haces después, arreglas la forma de escribir del equipo.

## Un ejemplo

```text
Usa la skill de auditoría de mensajes comerciales.

Vendemos software de planificación de turnos a cadenas de
clínicas y residencias en España. Objetivo: conseguir una
primera llamada con dirección de operaciones.

Te pego 24 mensajes del último trimestre: 12 primeros
contactos por email, 7 seguimientos y 5 mensajes de LinkedIn.
Junto a cada uno pongo el cargo del destinatario y si contestó
(positivo, negativo o nada). He quitado nombres y emails.

También adjunto las tasas de respuesta de las dos plantillas
de la secuencia y la plantilla oficial del primer correo.
```

La skill devuelve un resumen de cinco líneas, la tabla de los 24 mensajes con sus códigos de fallo y la frase que los motiva, los patrones con su aparición en mensajes con y sin respuesta, los rasgos de los que sí funcionaron, la reescritura de los peores (por ejemplo, un seguimiento que solo recordaba el correo anterior pasaría a aportar un dato nuevo, marcado como `[completar]` si no lo tiene) y tres reglas para el equipo. Si el fallo principal viene de la plantilla oficial, lo dice, porque corregirla ahí arregla todos los envíos futuros. Para profundizar en el primer contacto en frío, tienes también [cómo escribir un primer email en frío que se conteste](/blog/primer-email-que-se-contesta).

## Cuándo no usarla

Si no tienes mensajes enviados todavía, esta skill no tiene nada que auditar: empieza por escribir el primero. Si lo que quieres son seguimientos nuevos para un correo concreto que nadie contestó, la skill de [seguimientos sin respuesta](/skills/seguimientos-sin-respuesta) va más directa.

Tampoco sustituye a una revisión de entregabilidad ni a un análisis de métricas de campaña: detecta cuándo el problema parece estar fuera del texto, pero no lo diagnostica. Y con muy pocos mensajes, o sin saber qué pasó con cada uno, la auditoría se queda en criterio de escritura: útil, pero sin poder decir qué fallo te está costando respuestas.
