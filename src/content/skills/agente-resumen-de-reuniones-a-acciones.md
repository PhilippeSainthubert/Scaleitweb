---
title: "Prompt para resumir reuniones y sacar tareas: la skill"
description: "Skill que convierte la transcripción o las notas de una reunión en acuerdos, tareas con responsable y fecha, riesgos y correo de seguimiento."
nombre: "Agente de reuniones a acciones y seguimiento"
tema: agentes
pubDate: 2026-12-11
necesita:
  - "La transcripción o las notas de la reunión"
  - "La fecha de la reunión"
  - "Los asistentes con su rol"
  - "Opcional: orden del día, acta anterior y columnas de tu gestor de tareas"
entrega: "Un acta con formato fijo: decisiones, tareas con responsable, fecha y origen, lo pendiente de asignar, riesgos y temas abiertos, más las filas para el gestor de tareas y el borrador del correo de seguimiento."
herramientas: ["Transcripciones", "Notas de reunión", "Gestor de tareas"]
preguntas:
  - p: "¿En qué se diferencia de pedirle a ChatGPT que resuma la reunión?"
    r: "Un prompt suelto cuenta la conversación en orden y suele convertir propuestas en acuerdos. La skill separa decisión, propuesta y comentario, exige responsable y fecha a cada tarea, marca lo que no se dijo y devuelve siempre el mismo formato."
  - p: "¿Crea las tareas directamente en mi gestor de tareas?"
    r: "No por sí sola. Devuelve una tabla con las columnas de tu herramienta lista para copiar o importar. Si la conectas a una automatización, el formato fijo hace que se pueda procesar sin retoques."
  - p: "¿Qué pasa si en la reunión nadie dijo quién hacía qué?"
    r: "La tarea aparece igual, pero en el bloque de pendiente de asignar y con la pregunta que lo resuelve. Esa pregunta va en el correo de seguimiento para que la respuesta llegue por escrito."
  - p: "¿Sirve para reuniones con clientes?"
    r: "Sí. Si le dices que el correo va a un cliente, quita los comentarios internos y los riesgos que solo afectan a tu equipo, y te avisa de lo que ha dejado fuera."
---

Esta skill es el prompt para resumir reuniones y sacar tareas que se puede usar todas las semanas sin retocarlo: convierte la transcripción o las notas en decisiones, tareas con responsable y fecha, riesgos y un correo de seguimiento. El acta sale siempre con las mismas secciones y en el mismo orden, así que sirve igual si la lanzas a mano o si la metes dentro de una automatización que procesa cada reunión.

Compensa en equipos con muchas reuniones de proyecto, comités o seguimientos con clientes, donde el problema no es tomar notas sino que, una semana después, nadie sabe qué se decidió ni quién se había quedado con cada cosa.

## Para qué sirve

Las reuniones fallan después, no durante. Se acuerdan cinco cosas, se apuntan tres, y de esas tres una no tiene dueño porque se asignó a "nosotros". A la semana siguiente se repite la conversación.

Hecho a mano, el acta la escribe quien menos ganas tiene, una hora más tarde y con el recuerdo de los últimos minutos. Lo que sale es una lista de temas tratados, no de compromisos. Las fechas quedan como "la semana que viene" y nadie sabe cuál era.

Con un prompt suelto del tipo "resume esta reunión" el resultado es un texto ordenado y peligroso: cuenta la conversación de principio a fin, da por acordado lo que alguien propuso y nadie discutió, atribuye frases a la persona equivocada cuando la transcripción confunde hablantes y, si falta un responsable, a veces se lo inventa. Además el formato cambia cada vez, así que no se puede pasar a ninguna herramienta sin rehacerlo.

## Cómo trabaja

Primero ordena la fuente y comprueba quién dice qué, porque todo lo demás depende de eso. Lo que no se puede atribuir con seguridad queda marcado.

Después clasifica cada punto en decisión, propuesta sin cerrar o comentario. Es el paso que más se salta y el que más errores evita: el silencio no cuenta como acuerdo, y una decisión que se reabre al final de la reunión se recoge en su versión final.

Solo entonces extrae las tareas, cada una con verbo, resultado, responsable, fecha exacta calculada desde la fecha de la reunión, origen (asignada, autoasignada o deducida) y dependencias. Lo que no tiene responsable o fecha va a un bloque aparte, en vez de rellenarse con una suposición. Luego vienen los riesgos concretos, incluida la persona que acumula demasiadas tareas para la misma semana, y lo que quedó sin tratar.

Lo último son las filas para el gestor de tareas y el correo de seguimiento. Van al final porque dependen de todo lo anterior: el correo tiene que preguntar justo lo que quedó sin dueño.

Si estás montando un agente que haga esto cada vez que termina una reunión, antes conviene pensar [qué procesos tiene sentido darle a un agente](/blog/que-procesos-dar-a-un-agente) y qué paso debe revisar una persona antes de que se envíe nada.

## Un ejemplo

```text
Usa la skill de reuniones a acciones y seguimiento.

Reunión de seguimiento del proyecto de nueva web, 10 de
diciembre de 2026, 50 minutos.
Asistentes: Laura (directora de marketing, cliente),
Jorge (IT, cliente), Marta (jefa de proyecto, nosotros)
y yo (diseño).

Te pego la transcripción automática. El orden del día era:
revisión de maquetas, migración de contenidos y fecha
de salida.

Las tareas van a nuestro gestor con estas columnas:
Título, Responsable, Fecha límite, Estado (Pendiente /
En curso) y Proyecto.

El correo de seguimiento va a Laura y Jorge.

[transcripción]
```

Devuelve la ficha de la reunión con avisos sobre la transcripción, un resumen de pocas líneas, la tabla de decisiones con quién las tomó, la tabla de tareas con responsable, fecha y origen, el bloque de lo pendiente de asignar, los riesgos con a qué afectan, los puntos del orden del día que no se cerraron, las filas con tus columnas exactas y un correo corto para el cliente sin los comentarios internos.

## Cuándo no usarla

Si la reunión era una llamada de ventas y lo que necesitas es el dolor del cliente, quién decide y los campos del CRM, usa [notas de llamada a resumen para CRM](/skills/notas-llamada-a-resumen-crm). Si solo quieres el correo comercial después de una reunión con un prospecto, el [email de seguimiento post reunión](/skills/email-seguimiento-post-reunion) va más al grano.

No transcribe audio: trabaja con el texto que le pegues o que le pase tu herramienta de grabación.

No arregla una reunión sin decisiones. Si nadie cerró nada, el acta lo dirá con una lista larga de temas abiertos, y eso también es información útil.

Y no sustituye la revisión humana antes de enviar. El borrador del correo está pensado para que alguien que estuvo en la reunión lo lea en un minuto, corrija lo que haga falta y lo mande.
