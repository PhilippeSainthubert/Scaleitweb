---
title: "Email de seguimiento tras una reunión comercial: skill con plantilla"
description: "Cómo escribir el email de seguimiento después de una reunión comercial: una skill que convierte tus notas en el correo con lo acordado y los próximos pasos."
nombre: "Email de seguimiento post reunión"
tema: ventas
pubDate: 2026-12-02
necesita:
  - "Las notas de la reunión o la transcripción"
  - "Quién estuvo y quién recibe el email"
  - "Qué tipo de reunión fue"
  - "Lo que prometiste enviar"
entrega: "El email de seguimiento listo para copiar, con asunto, recapitulación de lo acordado, próximos pasos con dueño y fecha y la lista de lo prometido, más una versión corta, la tabla de compromisos y el texto del recordatorio si no contestan."
herramientas: ["Notas de llamada", "Acuerdos de la reunión", "Correo electrónico"]
preguntas:
  - p: "¿Qué pasa si no se acordó ningún próximo paso en la reunión?"
    r: "La skill no se lo inventa. Lo marca como el punto débil de la reunión y hace que el email proponga el siguiente paso con dos franjas concretas de agenda, para que el cliente solo tenga que elegir una."
  - p: "¿Cuánto debería ocupar un email de seguimiento?"
    r: "Entre 150 y 200 palabras en la mayoría de casos, porque se lee en el móvil. Si recapitula una propuesta puede llegar a 300. Lo que no cabe ahí se convierte en adjunto, no en párrafos."
  - p: "¿Sirve si mis notas son cuatro frases escritas de memoria?"
    r: "Sí, pero el email será más corto y sin citas literales. Con notas de memoria la skill parafrasea en lugar de citar y te marca aparte todo lo que ha dado por cierto, para que lo valides antes de enviar."
  - p: "¿En qué se diferencia del resumen de la llamada para el CRM?"
    r: "El resumen va hacia dentro y sirve para que tu equipo entienda la cuenta. Este email va hacia fuera y busca que el cliente confirme lo acordado y cumpla un compromiso con fecha. Son dos textos distintos."
---

Esta skill escribe el email de seguimiento que se manda después de una reunión comercial, a partir de las notas de la llamada. Devuelve el asunto, la recapitulación de lo acordado con las palabras del cliente, los próximos pasos con dueño y fecha concreta y la lista de lo que prometiste enviar, todo listo para copiar y pegar.

Compensa cuando se tienen varias reuniones a la semana y el correo de después se escribe a las once de la noche, o cuando hace falta que lo acordado quede por escrito antes de que cada parte lo recuerde a su manera.

## Para qué sirve

El email de después de la reunión es donde se pierden la mitad de las oportunidades. No porque esté mal escrito, sino porque sale tarde, no dice nada que el cliente no sepa y acaba con un "quedo a la espera de tus comentarios" que no obliga a nadie a hacer nada. Dos semanas más tarde, nadie se acuerda de qué se acordó exactamente y la conversación vuelve a empezar desde cero.

Hecho a mano aparecen siempre los mismos fallos. El agradecimiento ocupa el primer párrafo entero. El recap repite el argumentario de producto en vez de recoger el problema con las palabras del cliente. Los próximos pasos dicen "la semana que viene" y por tanto no tienen dueño ni fecha. Y lo más caro: se da por acordado algo que el cliente no acordó, porque en la reunión dijo "suena bien" y eso se tradujo en un compromiso. Cuando lo lee, lo corrige o, peor, no contesta.

Con un prompt suelto del tipo "escríbeme el email de seguimiento de esta reunión" sale un correo correcto, largo y entusiasta, con adjetivos que no aportan, una urgencia que nadie mencionó y compromisos inventados para que el texto quede redondo. Y muchas veces ignora al decisor que no estuvo en la sala, que es justo quien va a leer el reenvío. Esto conecta con el mismo problema de fondo que hace que [el outbound no falle por el copy](/blog/outbound-no-falla-por-el-copy): el texto no es el problema, el problema es que no hay un siguiente paso concreto detrás.

## Cómo trabaja

Primero clasifica cada punto de las notas en acuerdo, pendiente o suposición. Ese orden importa, porque solo el primer grupo puede aparecer en el email como un hecho, el segundo entra como pregunta y el tercero no entra nunca como afirmación. Si no se separan antes de escribir, la redacción los mezcla sola y el correo se llena de acuerdos que el cliente no reconoce.

Después decide destinatarios dando por hecho que el correo se reenvía a alguien que no estuvo, y ajusta el peso de cada bloque según el tipo de reunión: en un descubrimiento manda el recap del problema, en una demo mandan las dudas que quedaron abiertas, en una negociación manda dejar por escrito lo acordado sin suavizarlo.

Solo entonces escribe: asunto que se pueda buscar meses después, tres a cinco puntos de recapitulación con el vocabulario del cliente y una invitación explícita a corregir, próximos pasos con fecha de día y mes, y la lista de lo prometido con una línea de para qué sirve cada cosa. Al final pasa un filtro de limpieza que quita la cortesía vacía y cualquier urgencia que no sea real, y entrega además una versión corta y el recordatorio para enviar si no hay respuesta.

## Un ejemplo

```text
Usa la skill de email de seguimiento post reunión.

Ayer tuve una demo de 45 minutos con una empresa de
logística. Por su parte estaban la responsable de
operaciones y el director financiero. Por la mía, yo.
Vendemos software de planificación de rutas.

Te pego mis notas. Quedé en mandarles el caso de un
cliente parecido y una estimación de ahorro con sus
propios datos de kilómetros. El caso lo tengo, la
estimación necesito dos días.

Escribo de tú y el email lo recibe ella, con él en copia.

[notas]
```

Lo que devuelve son dos asuntos con una recomendación, el email completo listo para pegar, una versión corta de cinco líneas, la tabla de compromisos separando lo acordado de lo que propone la skill, la comprobación previa al envío y el texto del recordatorio con su fecha.

## Cuándo no usarla

No prepara la reunión ni decide qué preguntar: para eso está la [preparación de la reunión comercial](/skills/preparacion-reunion-comercial-b2b), que se usa antes.

No rellena el CRM. Si lo que necesitas es que la cuenta quede documentada por dentro, con el dolor, los riesgos y los campos, eso lo hace la skill de [notas de llamada a resumen para CRM](/skills/notas-llamada-a-resumen-crm), y las dos se complementan.

No arregla una reunión en la que no se acordó nada. Lo dirá con claridad y propondrá un siguiente paso, pero un email no convierte una conversación sin interés en una oportunidad.

Y no redacta la propuesta comercial ni negocia condiciones. Recoge lo que se habló, no añade precios ni concesiones nuevas.
