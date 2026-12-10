---
title: "Cómo responder un RFP: skill con plantilla de respuesta punto a punto"
description: "Skill que convierte un RFP o pliego y tu documentación en un borrador de respuesta punto por punto, con lo que cumples, lo parcial y lo que preguntar."
nombre: "Respuesta a RFP o pliego de requisitos"
tema: ventas
pubDate: 2026-12-10
necesita:
  - "El RFP o pliego completo, con anexos"
  - "Documentación de producto, certificaciones y políticas"
  - "Fecha de entrega y plazo de preguntas"
  - "Respuestas a RFP anteriores, si las hay"
entrega: "Una matriz de cumplimiento con estado y fuente de cada requisito, el borrador de cada respuesta y las preguntas pendientes para el cliente y para tu equipo, con una recomendación de presentarse o no."
herramientas: ["Pliego o RFP", "Documentación de producto", "Respuestas anteriores"]
preguntas:
  - p: "¿Qué es una matriz de cumplimiento en un RFP?"
    r: "Es una tabla con cada requisito del pliego, su referencia y si lo cumples, en parte o no, con la prueba que lo respalda. Sirve para decidir si presentarse y para que nadie conteste un requisito sin haberlo comprobado."
  - p: "¿Puedo reutilizar las respuestas de un RFP anterior?"
    r: "Como punto de partida, sí. La skill las usa, pero las marca como por confirmar si son antiguas, si el producto ha cambiado o si la pregunta no es exactamente la misma, porque ahí es donde se cuelan nombres de otros clientes y certificaciones caducadas."
  - p: "¿Sirve para licitaciones públicas?"
    r: "Sirve para despiezar el pliego técnico y redactar la respuesta. La documentación administrativa, la oferta económica y la interpretación de cláusulas quedan fuera: la skill las señala para que las revise quien corresponda."
  - p: "¿Escribe la oferta entera?"
    r: "Escribe el borrador de cada respuesta y las respuestas largas por apartado. La maquetación, el precio y la firma de compromisos siguen siendo tuyos."
---

Esta skill responde un RFP o un pliego de requisitos punto por punto: despieza el documento, contrasta cada requisito con tu documentación interna y redacta la respuesta marcando qué cumples, qué cumples en parte y qué falta preguntar. Es la plantilla de respuesta a un RFP, pero con el trabajo de comprobación hecho antes de escribir.

Compensa cuando recibes RFP, pliegos técnicos o cuestionarios de proveedor con cierta frecuencia, el plazo es corto y la información está repartida entre fichas de producto, políticas de seguridad y ofertas antiguas que nadie sabe si siguen siendo ciertas.

## Para qué sirve

Responder un RFP suele fallar en tres sitios, y ninguno es la redacción.

El primero es empezar a escribir sin haber leído el pliego entero. Se descubre en la página 40 un requisito excluyente que no se cumple, después de dos semanas de trabajo. O se pierde una oferta por un requisito formal: una plantilla que no se usó, una extensión que se pasó, un anexo que no se adjuntó.

El segundo es el "sí" optimista. Un requisito compuesto se contesta con un "sí" porque se cumple la mitad, o se da por hecho algo que "seguro que hacemos" y que nadie ha comprobado. Eso sale caro si ganas: el cliente lo descubre en la implantación.

El tercero es copiar de la oferta anterior. Es lo más rápido, y es como acaban en la respuesta el nombre de otro cliente, una versión del producto que ya no existe o una certificación caducada.

Con un prompt suelto, un asistente de IA redacta respuestas fluidas y seguras de sí mismas a todo, que es justo el problema: no distingue lo que está documentado de lo que suena bien.

## Cómo trabaja

La skill sigue un orden pensado para no gastar esfuerzo en ofertas que no van a ningún sitio.

Primero despieza el pliego en requisitos sueltos, cada uno con su referencia, y los clasifica en excluyentes, puntuables, informativos y formales. Los requisitos compuestos se dividen, porque cada parte puede tener un estado distinto.

Después cruza los excluyentes con tu documentación y te da un veredicto de ir, ir con condiciones o no ir, con el peso de la puntuación que cubres de verdad. La decisión es tuya; la skill pone el argumento.

Solo entonces mapea cada requisito contra una fuente concreta. La regla es simple: sin fuente no hay "cumple". Lo que no está documentado queda como "por confirmar" con la persona que lo tiene que validar.

La redacción va al final, con una estructura fija: la primera frase responde, luego cómo se cumple, luego la prueba. Los parciales dicen qué cubren, qué no y qué alternativa hay, sin disfrazarlos de "sí". Por último separa las preguntas al cliente de las preguntas internas, y lista los compromisos que asumes si ganas para que alguien con autoridad los revise.

Si ya tienes una [propuesta comercial](/skills/propuesta-comercial-b2b) armada para el cliente, esta skill la complementa: la propuesta vende, la respuesta al pliego demuestra que cumples.

## Un ejemplo

```text
Usa la skill de respuesta a RFP o pliego.

Adjunto el RFP de una aseguradora para un software de gestión
de expedientes: pliego técnico, anexo de seguridad y plantilla
de respuesta en Excel con 120 preguntas.

También adjunto nuestra ficha de producto, la política de
seguridad, el certificado ISO 27001 y la respuesta que mandamos
a otro RFP parecido en marzo.

Entrega: 15 de enero. Preguntas al cliente hasta el 22 de diciembre.
Nos interesa sobre todo el lote 1. No sé si cumplimos la parte
de alojamiento de datos en la UE.
```

Devuelve un veredicto de unas pocas líneas sobre si conviene presentarse al lote 1, la matriz con los requisitos en el orden del pliego, su tipo, estado, fuente y borrador de respuesta, las respuestas largas por apartado, una lista numerada de preguntas para la aseguradora antes del 22 de diciembre, las preguntas internas con responsable y fecha, y los compromisos de servicio que la oferta asumiría. El alojamiento de datos aparecería como "por confirmar" si la política de seguridad no lo dice de forma expresa.

## Cuándo no usarla

No sustituye la revisión jurídica ni la de quien firma. Las cláusulas de penalización, responsabilidad o propiedad intelectual quedan señaladas, no interpretadas.

No calcula el precio. Si el pliego pide oferta económica, la skill deja el hueco marcado.

No inventa lo que tu documentación no dice. Si tu documentación está dispersa o desactualizada, el resultado será una lista larga de "por confirmar". Merece la pena ordenarla una vez: la skill de [base de conocimiento](/skills/base-de-conocimiento-para-agente) convierte esos documentos en fichas con respuesta canónica y fecha de revisión, que luego sirven para cada RFP.

Y no gana licitaciones por sí sola. Te ahorra el trabajo de comprobación y redacción, y te avisa pronto cuando no merece la pena presentarse.
