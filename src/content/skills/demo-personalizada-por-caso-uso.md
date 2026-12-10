---
title: "Cómo preparar una demo de ventas personalizada: skill"
description: "Skill que convierte tus notas de discovery y tus funcionalidades en el guion de una demo en directo: casos de uso, orden de pantallas y preguntas."
nombre: "Guion de demo personalizada"
tema: ventas
pubDate: 2026-12-10
necesita:
  - "Notas de discovery de la cuenta"
  - "Quién asiste a la demo y quién decide"
  - "Lista de funcionalidades con su nombre real"
  - "Duración de la reunión y entorno de demo"
  - "Casos de uso o clientes citables, si los hay"
entrega: "El guion de la demo minuto a minuto, con los casos de uso elegidos, la pantalla y el mensaje clave de cada bloque, los momentos de pregunta con sus señales, los desvíos previstos y el siguiente paso que conviene proponer."
herramientas: ["Notas de discovery", "Lista de funcionalidades", "Casos de uso", "CRM"]
preguntas:
  - p: "¿Cuántas funcionalidades hay que enseñar en una demo de ventas?"
    r: "Las que resuelven los dos o tres casos de uso que más le duelen a quien decide, y ninguna más. La skill deja el resto en una lista de cosas que solo se enseñan si el cliente pregunta."
  - p: "¿Qué pasa si no he hecho discovery antes de la demo?"
    r: "La skill lo avisa y no finge personalización. Te da las preguntas para los primeros minutos de la reunión y un guion con dos caminos según lo que responda el cliente."
  - p: "¿En qué se diferencia de la skill de demo grabada?"
    r: "La demo grabada es un vídeo cerrado, igual para todos. Esta prepara una reunión en directo con una cuenta concreta: parte de su discovery, para a preguntar y prevé los desvíos."
---

Para preparar una demo de ventas personalizada, el punto de partida no es el producto sino lo que el cliente te contó en discovery: esta skill convierte esas notas y tu lista de funcionalidades en el guion de una demo en directo, con los casos de uso elegidos, el orden de pantallas, el mensaje clave de cada una y los momentos en que hay que parar a preguntar. Compensa cuando ya has tenido la primera conversación con una cuenta y la siguiente reunión es la demo.

Es útil sobre todo cuando cada comercial hace la demo a su manera, cuando las demos se alargan sin llegar a un siguiente paso o cuando en la sala hay varias personas con preocupaciones distintas y no sabes por dónde empezar.

## Para qué sirve

La demo que falla casi nunca falla por el producto. Falla porque se hace la misma para todos: login, menú, módulo a módulo, y la pantalla que resolvía el problema del cliente aparece en el minuto 25, cuando ya nadie atiende. El discovery se hizo, pero no se usó.

El segundo fallo es hablar sin parar. Cuarenta minutos de recorrido y ninguna pregunta: el comercial no sabe si lo que enseña encaja, y el cliente no tiene ocasión de poner en palabras qué le resolvería. Sin eso, después no hay nada que llevar a su reunión interna.

El tercero es enseñar de más. Cada funcionalidad que nadie había pedido abre una duda nueva, sobre todo con perfiles técnicos o de compras.

Un prompt suelto del tipo "prepárame una demo para este cliente" suele devolver una lista de funcionalidades con frases de folleto. No separa lo que el cliente dijo de lo que tú supones, no ordena por dolor y no dice dónde parar a preguntar ni qué hacer con la respuesta.

## Cómo trabaja

La skill sigue un orden en el que cada paso recorta el siguiente:

1. **Dolores con coste**: saca de las notas cada problema, a quién afecta y qué cuesta, y marca si está confirmado, solo mencionado o es una suposición tuya. Solo los confirmados abren la demo; los supuestos se convierten en preguntas.
2. **Dos o tres casos de uso**: empareja dolores con funcionalidades y puntúa cada caso por cuánto le duele a quien decide y cómo de claro se ve en pantalla. El resto va a la lista de "no enseñar salvo que pregunten".
3. **Orden de la demo**: apertura con el resumen del discovery y confirmación, resultado final primero, casos de uso de mayor a menor dolor y un margen reservado para el cierre.
4. **Mensaje clave por pantalla**: una frase que el cliente pueda repetir en su reunión interna, más lo que se clica y los datos que tiene que haber en la cuenta de demo.
5. **Momentos de pregunta**: de comprobación, de impacto y de proceso, cada una con la respuesta que indica interés y la que indica que no encaja.
6. **Desvíos previstos**: objeciones conocidas, el competidor, integraciones y precio, con la decisión de enseñarlo, apuntarlo o reconocer que no existe.
7. **Siguiente paso concreto**, con fecha y responsable.

Los dolores van antes que las pantallas porque, si eliges primero qué enseñar, acabas buscando un dolor que lo justifique. Y la confirmación al principio importa porque un discovery de hace tres semanas puede haberse quedado viejo.

## Un ejemplo

```text
Usa la skill demo-personalizada-por-caso-uso.

Cuenta: distribuidora de material eléctrico, unas 120 personas.
Discovery: te pego las notas de la llamada con la directora
financiera y el responsable de almacén. Dicen que el cierre de mes
les lleva cuatro días porque cruzan albaranes a mano y que el año
pasado perdieron un cliente por un error de facturación.
Asistentes a la demo: los dos, más el director general, que decide.
Funcionalidades: te pego la lista del producto, con los nombres tal
cual salen en pantalla.
Reunión: 45 minutos, tenemos una cuenta de demo con datos de prueba.
Evalúan también a otro proveedor que tiene app móvil.
```

Devuelve la ficha de la demo, la tabla de dolores marcando cuáles están confirmados, los casos de uso elegidos con su puntuación, el guion minuto a minuto con pantalla, mensaje y pregunta, las señales a leer en cada respuesta, los desvíos previstos (incluida la pregunta por la app móvil) y la propuesta de siguiente paso. Lo que no esté en tu lista de funcionalidades lo deja en "pendiente de confirmar" en lugar de darlo por hecho.

Si todavía no has hecho la llamada de descubrimiento, empieza por [el guion de discovery consultivo](/skills/guion-discovery-consultivo). Si el problema es saber quién está realmente detrás de la decisión, encaja antes [el mapa del comité de compra](/skills/mapa-comite-compra). Y para después de la demo, [el email de seguimiento post reunión](/skills/email-seguimiento-post-reunion) recoge lo acordado.

## Cuándo no usarla

- **Si la demo es un vídeo grabado e igual para todos.** Ahí no hay preguntas ni desvíos, y el criterio es otro.
- **Si no hay ninguna información de la cuenta.** La skill te dará preguntas y un guion condicional, pero no puede personalizar lo que no conoce.
- **Si tu entorno de demo está vacío o no refleja el sector del cliente.** El guion te dirá qué datos hacen falta, pero sin ellos la personalización se queda en el discurso.
- **Si la venta es transaccional y de bajo importe.** Preparar cada demo a medida no compensa cuando el cliente compra en una sola llamada.
- **Si lo que falla es que no llegan reuniones.** Eso se arregla antes de la demo, no en ella.
