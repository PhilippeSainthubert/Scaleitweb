---
title: "Cómo preparar una reunión de renovación de contrato: skill"
description: "Skill que prepara la reunión de renovación de un cliente B2B: evidencias de valor, riesgo de fuga, argumentos ante una subida de precio y ampliación a proponer."
nombre: "Conversación de renovación y ampliación"
tema: ventas
pubDate: 2026-12-19
necesita:
  - "Contrato vigente: importe, renovación, preaviso y revisión de precio"
  - "Datos de uso o resultados del cliente, con su evolución"
  - "Histórico de incidencias y cómo se cerraron"
  - "Quién asiste a la reunión y quién firma"
  - "Precio nuevo, si sube, y ampliaciones que puedes ofrecer"
  - "Opcional: objetivos que el cliente fijó al firmar"
entrega: "Un dossier de dos o tres páginas con evidencias de valor clasificadas, riesgo de fuga con su dato, argumentos de precio, una propuesta de ampliación o el motivo para no hacerla, y el guion de la reunión."
herramientas: ["Datos de uso o resultados del cliente", "Contrato vigente", "Histórico de incidencias"]
preguntas:
  - p: "¿Cuándo hay que preparar la reunión de renovación de un contrato?"
    r: "Con margen suficiente antes de la fecha de preaviso, no de la de renovación, porque el preaviso es cuando el cliente puede irse sin coste. Si el cliente necesita aprobar el gasto en un comité, hay que empezar antes. La skill calcula los días que quedan y avisa si ya no da tiempo a negociar una subida o una ampliación."
  - p: "¿Se puede proponer una ampliación en la misma reunión de renovación?"
    r: "Sí, si hay una señal en los datos que la justifique y el cliente no tiene problemas abiertos. La skill la deja para el final de la reunión y, si detecta riesgo de fuga, recomienda resolver primero lo que preocupa al cliente y aplazar la ampliación."
  - p: "¿Cómo se justifica una subida de precio a un cliente actual?"
    r: "Con el importe exacto, la fecha desde la que aplica y argumentos basados en lo que el cliente ha conseguido, no en tus costes. La skill prepara esos argumentos, las respuestas a las objeciones probables y qué concesiones puedes hacer a cambio de algo."
---

Para preparar una reunión de renovación de contrato hacen falta tres cosas antes de entrar: saber qué valor puedes demostrar con datos, qué riesgo hay de que el cliente no renueve y qué vas a pedir, ya sea renovar tal cual, con subida de precio o con una ampliación. Esta skill prepara todo eso para un cliente concreto a partir de su contrato, sus datos de uso o resultados y su histórico de incidencias. Compensa con las cuentas que pesan en tu facturación, con las que llegan a la renovación con algún problema y con las que sube el precio.

## Para qué sirve

La reunión de renovación suele prepararse la víspera. Alguien saca cuatro gráficas de uso, añade una diapositiva sobre lo bien que va la relación y deja el precio para el final, a ver qué pasa. En la reunión aparece el director financiero del cliente, pregunta qué ha cambiado en su negocio gracias al servicio, y nadie tiene una respuesta con datos. Después saca la incidencia de hace cuatro meses que el equipo daba por olvidada. Y la ampliación que se llevaba preparada suena a querer vender más a alguien que todavía no está convencido de lo que ya paga.

Con un prompt suelto el resultado tampoco mejora mucho: el asistente escribe frases sobre el valor entregado sin distinguir lo que se puede probar de lo que es opinión, propone descuentos que nadie ha autorizado y recomienda una ampliación aunque los datos digan que el cliente usa la mitad de lo que tiene. Esta skill obliga a leer el contrato y los datos antes de escribir una sola frase para la reunión.

## Cómo trabaja

Empieza por las fechas: cuántos días quedan hasta el preaviso y qué dice el contrato sobre la revisión de precio. Eso decide qué se puede negociar y qué no. Después clasifica cada evidencia de valor en demostrable, atribuible con supuestos o declarada, y la compara con los objetivos que el cliente puso al firmar. Si un objetivo no se cumplió, lo lleva a la reunión con su explicación en vez de esconderlo.

Con eso puntúa el riesgo de fuga con señales concretas: uso a la baja, cambio de interlocutor, incidencias repetidas, cambios en el negocio del cliente, contactos con otros proveedores. Cada señal lleva el dato que la sostiene o la marca "sin dato". Solo entonces prepara el precio y la ampliación. Si hay riesgo y señales de ampliación a la vez, gana el riesgo.

El orden tiene un motivo: los argumentos de precio y la propuesta de ampliación se apoyan en las evidencias, y lo que se puede pedir depende del riesgo. Hacerlo al revés, decidir qué vender y buscar después con qué justificarlo, es lo que hace que un cliente dude de todo lo demás. Si lo que necesitas es revisar todas las renovaciones del año y ver cuáles tienen datos rotos o no tienen dueño, empieza por la [auditoría de datos de renovación y riesgo de baja](/skills/auditoria-datos-renovacion-churn) y usa esta skill después con las cuentas que importan.

## Un ejemplo

```text
Usa la skill de conversación de renovación y ampliación. Somos una
consultora de ciberseguridad con servicio de monitorización mensual.
El cliente es una cadena de clínicas; renueva en marzo con preaviso
de 90 días. Te pego el contrato, el informe de alertas gestionadas de
los últimos 12 meses y los 7 tickets del año. Al firmar querían pasar
la auditoría de su aseguradora. El contacto cambió en septiembre.
Subimos el precio en la renovación y podemos ofrecer formación al
personal. A la reunión vienen la nueva responsable de IT y el
director financiero.
```

Con algo así, la skill devuelve un resumen arriba con los días que quedan hasta el preaviso y el nivel de riesgo, donde el cambio de contacto pesaría como señal a tratar. Después vienen la tabla de evidencias, que separa lo que sale del informe de alertas de lo que solo es opinión, y la tabla de riesgo con el dato de cada señal. Siguen los argumentos de la subida con sus objeciones y contrapartidas, la propuesta de formación solo si algún ticket o dato la justifica, y un guion de reunión que empieza por el objetivo de la auditoría. Cierra con la lista de lo que falta confirmar.

## Cuándo no usarla

No escribe la secuencia de emails de renovación a varias cuentas: para eso está la skill de [emails de renovación y ampliación de cuenta](/skills/mensajes-renovacion-y-upsell). Tampoco prepara una negociación de precio larga, con varias rondas y compras de por medio; cuando el cliente ya ha contestado pidiendo rebaja, encaja mejor la [preparación de negociación de precio](/skills/negociacion-precio-y-descuentos).

Si no tienes ningún dato de uso o resultados, la skill puede ordenar la reunión, pero no puede defender el valor: te dirá que el riesgo es desconocido y que la reunión se apoya en opiniones. Y no sustituye la revisión de un contrato por quien lleve los temas legales cuando hay dudas sobre cláusulas de salida o de revisión de precio.
