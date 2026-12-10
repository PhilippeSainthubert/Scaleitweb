---
title: "Preguntas para calificar un lead B2B y cerrar la reunión: skill"
description: "Skill que lee el hilo de email con un lead interesado, evalúa su encaje con el ICP, elige las tres preguntas que faltan y redacta el mensaje con fecha y hora."
nombre: "Calificar el lead y cerrar la reunión"
tema: outbound
pubDate: 2026-12-10
necesita:
  - "El hilo de email completo, con fechas y firmas"
  - "Tus criterios de ICP y qué descarta a una cuenta"
  - "Qué vendes y el ticket aproximado"
  - "Tres o cuatro huecos reales de calendario, con huso horario"
entrega: "La tabla de encaje con el ICP con la evidencia de cada criterio, las tres preguntas de calificación que faltan y dónde hacerlas, y el email que cierra la reunión con dos huecos concretos, más el texto de la invitación."
herramientas: ["Hilo de email", "Criterios de ICP", "Calendario"]
preguntas:
  - p: "¿Qué preguntas hay que hacer para calificar un lead B2B?"
    r: "Las que cambian tu decisión de seguir: si encaja en tamaño y sector, qué problema tiene y por qué ahora, quién más decide y cómo compran. La skill no te da una lista fija: elige las tres que te faltan en ese hilo concreto."
  - p: "¿Hago las preguntas por email o en la llamada?"
    r: "Casi todas en la llamada. En el email de cierre solo cabe una, y solo si es eliminatoria o cambia quién tiene que asistir. Más preguntas en ese email suelen retrasar la respuesta."
  - p: "¿Puedo mandar solo el enlace de mi agenda?"
    r: "Puedes, pero en un primer cierre traslada el trabajo al prospecto. La skill propone dos huecos concretos y deja el enlace como alternativa."
  - p: "¿Qué pasa si el lead no encaja?"
    r: "La skill no propone reunión comercial: redacta una respuesta honesta que lo dice y, si tiene sentido, ofrece algo útil o deriva a quien pueda ayudarle."
---

Para calificar un lead B2B que ha contestado con interés necesitas saber tres cosas antes de proponer la llamada: si de verdad encaja con tu ICP, qué te falta por saber y cómo fijar la reunión sin cinco emails de ida y vuelta. Esta skill hace las tres a partir del hilo de email: evalúa el encaje criterio a criterio con lo que el prospecto ha dicho, elige las tres preguntas de calificación que faltan y redacta el mensaje que cierra fecha y hora.

Compensa sobre todo en outbound, en ese momento en el que alguien responde "suena interesante, hablamos" y el comercial tiene que decidir rápido si esa reunión merece la pena y cómo conseguirla.

## Para qué sirve

Cuando alguien responde con interés a un email en frío, conviene decidir con criterio si esa reunión merece la pena. Dos cosas suelen fallar. La primera: se agenda la reunión con cualquiera que conteste con buen tono, y a la semana siguiente el comercial descubre en la llamada que la empresa tiene la mitad del tamaño mínimo o que quien escribió no tiene nada que decidir. La segunda: el email de respuesta se convierte en un "¿cuándo te viene bien?" que abre una negociación de agenda de varios días, y el interés se enfría por el camino.

Con un prompt suelto suele salir un email simpático, una lista de diez preguntas de calificación de manual y ningún criterio para saber cuáles importan en este caso. El modelo además tiende a rellenar lo que no sabe: si el prospecto firma como "Head of Operations", da por hecho que decide. Esta skill separa lo que el prospecto ha dicho de lo que se deduce y de lo que nadie sabe, y trabaja solo sobre eso. Si todavía no tienes el ICP escrito, antes conviene leer [cómo definir tu ICP en B2B sin inventártelo](/blog/definir-icp-b2b).

## Cómo trabaja

Empieza leyendo el hilo: la cita literal del último mensaje, el nivel de interés real, los días que han pasado y de quién es el turno. Si el último mensaje es tuyo y nadie ha respondido, se para y lo dice, porque eso pide un seguimiento y no un cierre.

Después pone cada criterio del ICP en una tabla con la evidencia que lo sostiene y lo etiqueta como cumple dicho, cumple deducido, no cumple o desconocido. Con eso da un veredicto: encaja, encaje dudoso o no encaja. El orden importa: si se redacta el email antes de calificar, el email decide por ti y acabas proponiendo reunión a quien no deberías.

Luego elige las tres preguntas que faltan, ordenadas por cuánto cambian la decisión: primero lo eliminatorio que sigue en el aire, después lo que define quién tiene que estar en la reunión, y al final lo que sirve para prepararla. Como mucho una va en el email; las otras dos, en los primeros minutos de la llamada.

Por último, diseña la propuesta (duración, para qué le sirve al prospecto, quién asiste, dos huecos en días y franjas distintas, huso horario) y redacta el mensaje de cierre en dos versiones, el texto de la invitación y la pauta si no contesta. Si lo que tienes es una bandeja entera de respuestas por clasificar, empieza antes por el [triaje de respuestas de la bandeja](/skills/triaje-respuestas-bandeja); y una vez agendada, la [preparación de la reunión comercial](/skills/preparacion-reunion-comercial-b2b) toma el relevo.

## Un ejemplo

```text
Te pego el hilo con una directora de operaciones de una empresa de
distribución que ha contestado a mi segundo email diciendo "nos puede
encajar, ¿cómo lo hacéis vosotros?". Nuestro ICP: distribuidoras de
50 a 500 empleados en España, con almacén propio, decide dirección de
operaciones o dirección general. Vendemos software de gestión de
almacén, ticket anual entre 15.000 y 40.000 euros. Huecos: martes 15
a las 10:00, miércoles 16 a las 16:30 y jueves 17 a las 12:00, hora
peninsular, 30 minutos por videollamada.
```

Lo que recibes: la cita del último mensaje y la lectura del interés, la tabla de encaje con cada criterio y su evidencia (por ejemplo, el tamaño en desconocido si el hilo no lo dice), el veredicto con su motivo, las tres preguntas redactadas con dónde hacer cada una, el email de cierre que responde primero a su pregunta y propone dos de los huecos, una versión alternativa, el texto de la invitación y los dos mensajes por si no contesta.

## Cuándo no usarla

No sirve para leads que no han respondido: ahí lo que toca es un seguimiento con un ángulo nuevo. Tampoco sustituye a la calificación de una oportunidad avanzada: después de la primera reunión, los criterios son otros y hacen falta notas de discovery, no un hilo de email.

Si tu venta es de ticket bajo y ciclo de días, calificar criterio a criterio te sobra: un enlace de agenda con dos preguntas en el formulario resuelve lo mismo. Y si no tienes ningún criterio de ICP, ni escrito ni en la cabeza, la evaluación de encaje saldrá casi entera en desconocido. La skill lo marcará como provisional, pero conviene definirlo antes.
