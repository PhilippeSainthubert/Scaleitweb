---
title: "Skill de mensajes para conectar en LinkedIn, con ejemplos"
description: "Mensaje para conectar en LinkedIn con ejemplos: una skill que escribe la nota de invitación, el primer mensaje y los seguimientos según el grado de relación."
nombre: "Mensajes de conexión y primer contacto"
tema: linkedin
pubDate: 2026-12-04
necesita:
  - "El perfil del destinatario, pegado"
  - "El motivo real por el que le escribes"
  - "Qué vendes y a quién, en una frase"
  - "Qué relación hay ya con esa persona"
  - "Lo que puedes compartir: caso, dato o recurso"
entrega: "Para cada destinatario o grupo: dos variantes de nota de invitación con su recuento de caracteres, dos ángulos de primer mensaje, los dos seguimientos con su día, las respuestas a las objeciones habituales y la hoja de registro."
herramientas: ["LinkedIn", "Perfil del destinatario", "CRM o hoja de seguimiento"]
preguntas:
  - p: "¿Es mejor enviar la invitación con nota o sin nota?"
    r: "Depende de si tienes algo concreto que decir. Si la única personalización posible es el sector o el cargo, la nota alarga sin añadir nada y la skill recomienda enviar sin ella. Con una señal real, contacto común, evento compartido o interacción previa, la nota compensa."
  - p: "¿Cuánto debe ocupar la nota de invitación?"
    r: "Es un campo corto y el límite depende del tipo de cuenta y de cómo envíes la invitación. La skill escribe por debajo de 300 caracteres y te da el recuento de cada variante, para que compruebes el contador al pegarla."
  - p: "¿Puedo mandar el primer mensaje justo cuando me aceptan?"
    r: "Es el error más repetido. Un mensaje en el mismo minuto de la aceptación se lee como secuencia automática. La skill lo deja para uno o dos días después y escribe un texto que no empieza dando las gracias por conectar."
  - p: "¿Sirve para revisar las plantillas que ya uso?"
    r: "Sí. Le pasas tus notas y mensajes actuales y te marca la personalización falsa, la venta metida en la invitación, las peticiones demasiado grandes y los seguimientos que solo son recordatorios, con la reescritura de cada pieza."
---

Esta skill escribe los mensajes para conectar en LinkedIn: la nota de invitación, el primer mensaje que mandas cuando te aceptan y los dos seguimientos, a partir del perfil del destinatario y del motivo real por el que le escribes. Entrega dos variantes de cada pieza y te dice qué parte de tu personalización es de verdad y cuál es relleno que alarga el texto sin añadir nada.

Compensa cuando ya tienes la lista de personas y lo que falta es el texto, y sobre todo cuando mandas invitaciones y te las aceptan, pero la conversación se muere en el primer mensaje.

## Para qué sirve

Hay dos sitios donde se rompe esto, y se arreglan con piezas distintas. El primero es la aceptación: si no te aceptan, el problema casi nunca está en la nota, está en que tu perfil no explica a quién ayudas, o en que la nota ya huele a venta desde la segunda línea. El segundo es la respuesta: te aceptan, mandas el mensaje y no contesta nadie.

Los fallos se repiten siempre. La personalización falsa, ese "veo que trabajas en logística" que vale para doscientas personas. El halago a un post que la persona compartió sin escribir nada. La nota que mete producto, enlace y propuesta de reunión en tres líneas. El mensaje automático que llega en el mismo minuto de la aceptación y que empieza agradeciendo la conexión, gastando la única línea que se ve en la bandeja. Y la petición desproporcionada: treinta minutos de agenda a alguien que te aceptó hace dos días porque le sonaba el titular.

Un prompt suelto te devuelve una plantilla amable con un hueco para el nombre. El problema es que lo que hay que decidir antes no es el texto, es el grado de relación y si hay algo real que contar. Si tu perfil no sostiene la invitación, el trabajo previo es otro: ahí encaja la [skill para optimizar el perfil de LinkedIn](/skills/optimizar-perfil-linkedin-b2b).

## Cómo trabaja

El orden va de la materia prima al texto.

Primero separa lo que sabes del destinatario en señal real y relleno. Señal es algo que solo se aplica a esa persona: un post con una idea concreta, un cambio de puesto, una oferta de empleo de su equipo, un cliente común. Relleno es el sector y el tamaño de empresa. Si solo hay relleno, no se usa, y la skill te lo dice en lugar de disimularlo con una frase bonita.

Después clasifica la relación en cinco niveles, de desconocido total a alguien que viene de inbound, pasando por contacto común, interacción previa y haberos visto en un evento. El nivel decide el formato, incluso si la invitación va con nota o sin ella.

Luego la nota, con una regla dura: en la invitación no hay venta, ni enlaces, ni preguntas de calificación disfrazadas. Solo por qué tú, por qué ahora y quién eres en relación a eso. La nota es la puerta, no la conversación.

Y después el mensaje posterior a la aceptación, que es el que decide de verdad: entre 50 y 90 palabras, una sola petición y lo más pequeña posible, transparencia sobre para qué escribes. Cierra con dos seguimientos con ángulo propio, la salida para quien no responde y las respuestas a las tres reacciones habituales, incluida la más útil de todas, el "no soy yo quien lo lleva".

## Un ejemplo

```text
Usa la skill de mensajes de conexión y primer contacto.

Vendemos un software de gestión de flotas a empresas de
transporte de 20 a 200 vehículos en España. Te paso seis
perfiles de responsables de operaciones con su titular y
su "acerca de" pegado.

Dos de ellos comentaron un post mío hace un par de semanas,
uno coincidió conmigo en una feria del sector y los otros
tres son totalmente fríos. Tenemos un caso de un cliente
parecido que podemos compartir. Queremos una conversación
corta, no una demo.
```

Lo que devuelve es la tabla de los seis con su nivel de relación y la señal real detectada en cada uno, las dos variantes de nota con su recuento de caracteres, los dos ángulos de primer mensaje, los seguimientos con su día, lo que ha descartado por ser relleno y la hoja para ir anotando aceptaciones y respuestas por separado.

## Cuándo no usarla

Si lo que necesitas es la cadencia completa de una campaña, con email, llamadas y días hábiles, esto se queda corto: eso lo monta la [skill de secuencia multicanal en frío](/skills/secuencia-multicanal-frio), y esta se encarga solo de los textos de LinkedIn. Si además dudas de cómo repartir el trabajo entre los dos canales, el criterio está en [LinkedIn y email combinados](/blog/linkedin-y-email-combinados).

Tampoco busca los perfiles por ti ni envía nada: trabaja con lo que le pegues y termina en el texto escrito. Y no va a decirte qué tasa de aceptación vas a tener. Cualquier porcentaje dado de entrada es inventado; lo que sí hace es dejarte el registro montado para que lo midas con tus propios envíos.
