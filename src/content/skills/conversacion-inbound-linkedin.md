---
title: "Skill para responder mensajes de LinkedIn y cerrar reuniones"
description: "Cómo responder mensajes de LinkedIn para cerrar reuniones: una skill que lee el hilo pegado y escribe la siguiente respuesta en tres niveles de intensidad."
nombre: "Responder mensajes entrantes de LinkedIn"
tema: linkedin
pubDate: 2026-12-06
necesita:
  - "El hilo de mensajes completo, pegado con fechas"
  - "Qué vendes y a quién, con el precio de entrada"
  - "Tus criterios de calificación"
  - "Qué quieres que pase después"
  - "Dos o tres huecos reales de tu agenda"
entrega: "La lectura del hilo y el estado de calificación, la objeción real del último mensaje y la siguiente respuesta en tres versiones (suave, directa y de cierre), con el árbol de qué contestar según lo que digan y la línea para el CRM."
herramientas: ["LinkedIn", "Hilo de mensajes", "Criterios de calificación", "CRM o hoja de seguimiento"]
preguntas:
  - p: "¿Por qué tres versiones de la misma respuesta y no una?"
    r: "Porque el acierto depende de cuánto calienta el hilo, y eso lo sabes tú mejor que nadie al leerlo. La skill te da la suave, la directa y la de cierre con el criterio de cuándo va cada una, y te recomienda una. Tú decides en diez segundos en lugar de reescribir."
  - p: "¿Qué contesto cuando preguntan el precio por mensaje?"
    r: "Dar el rango o el punto de partida y explicar de qué depende. Responder solo 'depende' o 'te lo cuento en una llamada' suele costar la respuesta siguiente, porque se lee como una evasiva. La skill escribe esa respuesta con tu precio, nunca con uno inventado."
  - p: "¿Sirve si el último mensaje es mío y no me han contestado?"
    r: "Sí, pero cambia el entregable. La skill detecta de quién es el turno y, si el silencio es tuyo, escribe un seguimiento con ángulo nuevo en vez de una respuesta, además de decirte cuándo conviene parar."
  - p: "¿Puede mandar los mensajes por mí?"
    r: "No. Termina en el texto escrito y listo para copiar. No entra en tu cuenta, no automatiza envíos ni propone herramientas que lo hagan."
---

Esta skill lee el hilo de LinkedIn que le pegues y escribe la siguiente respuesta, con un objetivo claro: calificar a quien escribe, resolver la pega que acaba de poner y proponer la llamada en el momento en que toca. Devuelve tres versiones del mismo mensaje, una suave, una directa y una de cierre, con el criterio de cuándo usar cada una y qué contestar después según lo que te digan.

Compensa cuando los mensajes entran bien, con gente interesada, y se quedan en un intercambio simpático que nunca llega a una fecha en la agenda.

## Para qué sirve

La bandeja de LinkedIn es un sitio raro para vender. La conversación avanza a trozos, con días de por medio, y cada mensaje se lee en el móvil entre dos cosas. Ahí el fallo no suele ser la falta de ganas, sino el ritmo.

Los errores se repiten. Mandar cuatro preguntas de calificación en el mismo mensaje, que se contestan con una frase o con nada. Esquivar la pregunta del precio con un "depende" y perder a alguien que solo quería saber si estaba en su rango. Proponer una demo de 45 minutos a quien acaba de preguntar qué hacéis. Seguir calificando cuando ya sabes que encaja, que es la manera más fina de enfriar un hilo caliente. Y el contrario: celebrar un "me interesa mucho" sin poner una fecha encima de la mesa.

Un prompt suelto te devuelve un mensaje educado y largo que responde a la conversación que te gustaría tener, no a la que está escrita. El trabajo previo es otro: saber de quién es el turno, cuánto hace del último mensaje, qué falta por calificar de verdad y qué significa la última frase que ha escrito la otra persona. Si lo que necesitas es el primer contacto y no la continuación, eso lo cubre la [skill de mensajes de conexión](/skills/mensajes-conexion-linkedin).

## Cómo trabaja

El orden va de leer a escribir, y ese orden es el que evita responder de más.

Primero sitúa el hilo: quién abrió, de quién es el turno y cuántos días han pasado. Si el último mensaje es tuyo, el entregable deja de ser una respuesta y pasa a ser un seguimiento con ángulo nuevo. Después clasifica quién escribe, porque buena parte de lo que entra por LinkedIn no es un comprador, sino alguien que te vende a ti, un reclutador o un curioso del sector, y a esos se les responde corto y honesto.

Luego pone lo que sabes contra tus criterios de calificación y marca cada uno como confirmado, deducido o desconocido, con una regla de ritmo dura: dos preguntas como máximo por mensaje, una sola si es tu primera respuesta. Y elige la que más decisiones cambia, no la lista entera.

Con eso ya se puede escribir. La skill clasifica la última frase de la otra persona (pide información, pregunta el precio, ya tiene proveedor, no es el momento, no es quien decide) y elige el tamaño de la petición, sin saltar dos escalones de golpe. Entonces redacta las tres intensidades, entre 40 y 80 palabras cada una, con una sola petición y, cuando propone llamada, con duración, motivo y qué pasa después. Cierra con el árbol de respuestas para el sí, la pega nueva, el "ya te digo algo" y el silencio.

## Un ejemplo

```text
Usa la skill de responder mensajes entrantes de LinkedIn.

Te pego el hilo con un responsable de operaciones de una
empresa de 80 personas. Me escribió él después de un post,
hay cinco mensajes y el último es suyo, de hace dos días:
"Pinta bien, pero ahora mismo estamos con otra cosa.
¿Me puedes mandar precios y lo vemos en enero?".

Vendemos implantación de software de gestión a empresas
industriales de 50 a 300 empleados, desde 8.000 euros.
Califico por tamaño, por si hay un proceso manual
identificado y por si habla quien decide.
Tengo hueco el jueves por la mañana y el viernes a las 16h,
30 minutos.
```

Lo que devuelve es la lectura del hilo con el turno y la frase sobre la que trabaja, qué tienes confirmado y qué no de tus tres criterios, el diagnóstico de la pega (aplazamiento con petición de precio, que no es lo mismo que un no) y las tres respuestas listas para copiar, con la recomendada marcada y lo que toca contestar si acepta, si insiste en enero o si no responde.

## Cuándo no usarla

No busca contactos ni escribe mensajes en frío a quien no te ha escrito nunca. Si el trabajo es la campaña entera con sus toques por email y teléfono, esto se queda corto y el reparto entre canales está en [LinkedIn y email combinados](/blog/linkedin-y-email-combinados).

Tampoco es la skill de objeciones a fondo: aquí la pega se resuelve en el tamaño de un mensaje de bandeja. Si quieres el banco completo de respuestas con prueba y siguiente paso para usarlo en llamada, eso lo monta la [skill de manejo de objeciones](/skills/manejo-objeciones-ventas).

Y no promete reuniones. No hay porcentaje honesto que darte de entrada: lo que hace es escribir la respuesta y dejarte apuntado qué pasó, para que lo midas con tus propios hilos.
