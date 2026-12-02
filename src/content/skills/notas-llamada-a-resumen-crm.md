---
title: "Resumir una llamada de ventas con IA: la skill para tu CRM"
description: "Cómo resumir una llamada de ventas con IA: una skill que convierte la transcripción o tus notas en un resumen estructurado y en los campos del CRM."
nombre: "Notas de llamada a resumen para CRM"
tema: ventas
pubDate: 2026-12-02
necesita:
  - "La transcripción de la llamada o tus notas"
  - "Quién estaba y con qué cargo"
  - "Qué tipo de llamada era"
  - "Los campos del CRM y sus valores permitidos"
entrega: "Un resumen estructurado de la llamada con el dolor y su cita literal, la situación actual, quién decide y con qué plazos, objeciones, riesgos, las preguntas que quedaron sin respuesta y los próximos pasos con dueño y fecha, más un bloque de campos listos para pegar en el CRM."
herramientas: ["Transcripción de llamada", "Notas manuales", "Campos del CRM"]
preguntas:
  - p: "¿Vale con notas sueltas o hace falta transcripción?"
    r: "Vale con las dos cosas. Con transcripción salen citas literales y el resumen es más fino; con notas de memoria el resumen es más corto y la lista de preguntas sin respuesta es más larga. La skill no rellena lo que falta, lo marca."
  - p: "¿Puede meter el resumen directamente en el CRM?"
    r: "No por sí sola. Devuelve un bloque de campos con el valor y su origen para que lo pegues o lo pases a tu automatización. Si le das los nombres y valores exactos de tus campos, el bloque sale listo para copiar."
  - p: "¿Califica la oportunidad o dice si va a cerrarse?"
    r: "No. Describe lo que pasó en la llamada y separa lo dicho de lo deducido. Puntuar la oportunidad es otra decisión, y conviene tomarla con un criterio fijo del equipo y no con el tono de una conversación."
  - p: "¿Qué hace si la llamada la grabó una herramienta que confunde a los hablantes?"
    r: "Comprueba la coherencia antes de citar a nadie y, si una frase no se puede atribuir con seguridad, no la atribuye. También evita el error clásico de apuntarle al cliente un dolor que describió el comercial."
---

Esta skill convierte la transcripción o las notas crudas de una llamada de ventas en un resumen estructurado y en los campos listos para pegar en el CRM. Saca el dolor con su cita literal, la situación actual, quién decide y con qué plazos, las objeciones, los riesgos, las preguntas que se quedaron sin respuesta y los próximos pasos con nombre y fecha.

Compensa cuando se hacen varias llamadas a la semana y el CRM se queda con un campo de notas que nadie vuelve a leer, o cuando quien retoma la cuenta dos semanas después no es quien estuvo en la llamada.

## Para qué sirve

El problema no es que no se tomen notas, es que las notas no sirven para decidir nada. En el CRM queda "buena llamada, muy interesados, les mando propuesta" y, cuando alguien lo lee un mes más tarde, no sabe quién firma, qué problema resuelve esto en su empresa ni por qué hay prisa. La oportunidad se reabre desde cero y se vuelve a preguntar lo que ya se preguntó.

Hecho a mano pasa casi siempre lo mismo: el resumen se escribe veinte minutos después, con el recuerdo de los últimos cinco minutos, y recoge lo que el comercial quería oír. Un "sí, claro" del cliente se convierte en dolor confirmado, un "lo miramos para el año que viene" se convierte en plazo, y lo que no se preguntó desaparece sin dejar rastro. Nadie apunta los huecos, que es justo lo que decide la siguiente llamada.

Con un prompt suelto del tipo "resume esta transcripción" el resultado es un párrafo correcto y vacío: se pierde la cita literal, se mezcla lo que dijo el comercial con lo que dijo el cliente, se inventa un impacto en horas que nadie mencionó y no hay forma de pegar nada en el CRM sin reescribirlo entero. Un resumen que no distingue lo dicho de lo supuesto ensucia la base de datos en lugar de llenarla, que es [una de las señales de que el CRM está frenando las ventas](/blog/senales-crm-frena-ventas).

## Cómo trabaja

Primero ordena la fuente y separa quién dijo qué, porque todo lo demás depende de eso: las etiquetas de hablante de una transcripción automática fallan, y el dolor que describió el comercial en su discurso no es el dolor del cliente.

Después monta la ficha de quién estaba y con qué papel en la compra, saca hasta tres problemas con su cita y su impacto solo si dieron la cifra, y recoge la decisión en cuatro bloques: quién aprueba, qué plazo hay y por qué, qué presupuesto y contra qué alternativas se compara. Cada bloque va etiquetado como dicho, deducido o no preguntado, que es la parte que casi nadie escribe y la que de verdad cambia la llamada siguiente.

Solo al final llegan los próximos pasos con dueño y fecha, y los campos del CRM con sus valores exactos de lista, su límite de caracteres y los campos que se dejan vacíos a propósito. Ese orden importa: los campos se rellenan cuando ya está claro qué se sabe y qué no, nunca antes.

## Un ejemplo

```text
Usa la skill de notas de llamada a resumen para CRM.

Te pego la transcripción de una llamada de descubrimiento
de 32 minutos con una empresa de instalaciones eléctricas.
Por su parte estaban la directora de operaciones y un jefe
de obra. Por la nuestra, yo.

Vendemos software de parte de trabajo para empresas de
servicios de campo.

Campos del CRM donde va esto: Resumen (texto, 2.000
caracteres), Dolor principal (texto), Fuente del dolor
(lista: cita / deducido), Decisor identificado (sí/no),
Presupuesto (lista: confirmado / estimado / desconocido),
Próximo paso (texto) y Fecha próximo paso (fecha).

[transcripción]
```

Lo que devuelve es el resumen en cinco líneas, la ficha con el papel de cada asistente, la tabla de problemas con sus citas, la tabla de decisión con el estado de cada bloque, las objeciones y riesgos, la lista de preguntas sin respuesta con cuándo hacerlas, los próximos pasos y el bloque de campos listo para copiar.

## Cuándo no usarla

No prepara la llamada, la ordena después. Para lo primero están la [preparación de la reunión](/skills/preparacion-reunion-comercial-b2b) y el [guion de discovery](/skills/guion-discovery-consultivo), que deciden qué vas a preguntar.

No arregla una llamada en la que no se preguntó nada. Si no se habló de quién decide ni de plazos, el resumen lo dirá, pero no puede sacar de la nada lo que no se dijo.

No transcribe audio ni sustituye a tu herramienta de grabación: trabaja con el texto que le pegues.

Y no decide si la oportunidad avanza. Describe lo que pasó, marca lo que falta y deja la decisión donde tiene que estar, en el equipo.
