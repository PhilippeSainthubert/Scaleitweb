---
title: "Cómo hacer seguimiento cuando no responden al email: skill"
description: "Skill que escribe cuatro seguimientos con un ángulo nuevo cada uno y el email de cierre de hilo, a partir del email en frío que ya enviaste y nadie contestó."
nombre: "Seguimientos para quien no contesta"
tema: outbound
pubDate: 2026-12-10
necesita:
  - "El primer email enviado, con asunto y fecha"
  - "A quién iba: cargo, empresa y sector"
  - "Qué vendes, en una frase"
  - "Casos, datos o recursos que existan de verdad"
  - "Quién firma"
entrega: "Cuatro seguimientos con ángulo y petición distintos, el email de cierre de hilo, la tabla con días y hilo de cada envío y las reglas para parar la cadena según la respuesta."
herramientas: ["Hilo de email enviado"]
preguntas:
  - p: "¿Cuántos seguimientos hay que enviar si no contestan?"
    r: "No hay un número mágico: depende de cuántas razones nuevas tengas para escribir. La skill propone cuatro más el cierre, y entrega menos si tu material no sostiene cuatro ángulos distintos, porque un seguimiento sin nada nuevo resta en vez de sumar."
  - p: "¿Los seguimientos van en el mismo hilo o en uno nuevo?"
    r: "Los dos primeros, en el mismo hilo, para que el email anterior quede debajo como contexto. A partir del tercero, si el ángulo cambia mucho, puede ir en un hilo nuevo con su propio asunto, y la skill lo indica en cada email."
  - p: "¿Qué es el email de cierre de hilo?"
    r: "Es el último mensaje de la cadena: dice que dejas de escribir sobre el tema, da una salida fácil para decir que no o señalar a otra persona y deja una puerta para más adelante. Después de enviarlo, no se vuelve a escribir."
  - p: "¿Sirve para contactos que ya fueron clientes o leads de inbound?"
    r: "No es para eso. Está pensada para un primer email en frío sin respuesta. Si la conversación ya existió, el punto de partida es lo que se habló, y encaja mejor una skill de reactivación."
---

Para hacer seguimiento cuando no responden a un email en frío, cada nuevo mensaje necesita una razón nueva para escribir, no un recordatorio del anterior. Esta skill parte del primer email que ya enviaste y escribe cuatro seguimientos con un ángulo distinto en cada uno, más el email que cierra el hilo, con el calendario y las reglas para parar.

Compensa cuando tienes una campaña en marcha con buena parte de la lista en silencio y no quieres que los siguientes toques sean cuatro versiones de "¿pudiste ver mi email?". También cuando el primer email pedía demasiado y quieres que la cadena lo corrija en lugar de repetirlo.

## Para qué sirve

El silencio después del primer email es lo normal, y casi nunca significa un no. Puede ser mal momento, el email se quedó debajo de otros veinte o le estás escribiendo a quien no le toca. El seguimiento existe para dar una segunda, tercera y cuarta oportunidad de que el mensaje caiga en buen momento, y cada una tiene que valer por sí sola.

Hecho a mano, se rompe de tres formas. La primera es la insistencia vacía: "solo quería volver a ponerme en contacto", "subo esto a tu bandeja", que no le dan al lector ningún motivo nuevo para contestar. La segunda es repetir la misma petición grande, una reunión de media hora, cuatro veces con otras palabras. La tercera es el cierre manipulador, el "debo suponer que no te interesa" o el "¿te ha pasado algo?", que deja peor recuerdo de la marca que no haber escrito.

Con un prompt suelto aparece otro problema: el asistente rellena los huecos. Si le pides cuatro seguimientos con ángulos distintos, se inventa un caso de cliente, un porcentaje de mejora o una noticia de la empresa para tener de qué hablar. Esta skill hace lo contrario: si tu material solo sostiene dos ángulos, te entrega dos seguimientos y te dice qué falta. Sobre cuántos toques tiene sentido dar antes de rendirse, hay más contexto en [cuántos toques hacen falta en outbound](/blog/cuantos-toques-en-outbound).

## Cómo trabaja

Empieza por el primer email, porque los seguimientos se definen por lo que no repiten. Anota su ángulo, su prueba, su petición y su longitud, y busca los fallos que explican el silencio mejor que la falta de insistencia, como una petición demasiado grande o una apertura que habla de uno mismo.

Después hace la lista de ángulos que tu material puede sostener: una señal nueva en la cuenta, un caso parecido, una observación concreta, un recurso útil que se regala sin pedir nada, una pregunta corta de diagnóstico, el coste de no hacer nada o la pregunta de a quién le toca el tema. Elige cuatro distintos entre sí y del primer email, y los ordena para que las peticiones vayan siendo cada vez más fáciles de contestar.

Luego fija el calendario y el hilo de cada envío, escribe cada seguimiento con menos palabras que el primero y una sola petición, y redacta el cierre, que dice con claridad que es el último email y deja una salida fácil. Termina con las reglas de parada (respuesta, ausencia, persona equivocada, rebote, baja) y una revisión que busca frases repetidas y cifras sin origen.

El orden importa porque, si se escribe antes de diagnosticar el primer email y de cerrar la lista de ángulos, los seguimientos acaban repitiéndose entre sí.

## Un ejemplo

```text
Usa la skill de seguimientos para quien no contesta.

Primer email, enviado el lunes 30 de noviembre:
Asunto: Rutas de reparto en [empresa]
"Hola [nombre], he visto que buscáis coordinador de transporte
para optimizar rutas. Hacemos software de planificación de rutas
para distribuidoras. ¿Te encaja una llamada de 30 minutos
la semana que viene?"

Iba a responsables de operaciones de distribuidoras industriales
en España, de 50 a 200 personas. Tenemos un caso de una
distribuidora de Zaragoza que no podemos nombrar y una plantilla
para medir el tiempo de planificación diaria. Firma el fundador.
```

Devuelve el diagnóstico del primer email (en este caso, una petición de reunión grande para un primer contacto y una prueba que no aparece), la tabla de la cadena con día, hilo, ángulo, prueba y petición de cada envío, los cuatro seguimientos y el cierre completos con lo que hay que personalizar a mano, las reglas de parada y lo que queda pendiente de verificar. Si con ese material no salen cuatro ángulos sólidos, lo dice y entrega menos.

## Cuándo no usarla

Si todavía no has enviado el primer email, el orden es el contrario: primero la [skill del email en frío de primer contacto](/skills/email-frio-primer-contacto) y después esta. Si lo que necesitas es la secuencia completa con LinkedIn y teléfono, con sus días y sus salidas, encaja mejor la [secuencia multicanal en frío](/skills/secuencia-multicanal-frio).

Tampoco arregla problemas que no son de texto. Si tus emails no llegan a la bandeja de entrada, cuatro seguimientos más solo agravan el problema del dominio. Y si la lista está mal hecha, escribir mejor a la persona equivocada no cambia nada: el silencio es la respuesta correcta.
