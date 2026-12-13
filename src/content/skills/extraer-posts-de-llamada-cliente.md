---
title: "Convertir una llamada en posts de LinkedIn: skill para IA"
description: "Skill que convierte la transcripción de una llamada de ventas u onboarding en ideas de posts de LinkedIn con su borrador, sin exponer al cliente."
nombre: "Sacar posts de una llamada con cliente"
tema: linkedin
pubDate: 2026-12-13
necesita:
  - "La transcripción o las notas de la llamada"
  - "Si es de venta o de onboarding"
  - "Quién firma los posts y a quién quiere llegar"
  - "Qué se puede contar del cliente"
  - "Si lo que salió se repite con otros clientes"
entrega: "Una tabla con los momentos de la llamada que dan para post, su riesgo de confidencialidad y la decisión sobre cada uno, más un borrador listo para pegar por cada idea elegida y la lista de lo que hay que confirmar."
herramientas: ["Transcripción de llamada", "Notas de reunión", "Grabaciones transcritas"]
preguntas:
  - p: "¿Puedo citar en LinkedIn lo que dijo un cliente en una llamada?"
    r: "Solo con su permiso si se le puede reconocer. Sin permiso, la skill convierte la frase en lenguaje del propio post o la atribuye a alguien imposible de identificar, y avisa cuando el sector y el tamaño bastan para saber quién es."
  - p: "¿Sirve con notas a mano en vez de una transcripción?"
    r: "Sí, pero no habrá frases literales, solo paráfrasis, y la skill no las pondrá entre comillas. Con notas salen menos ideas, porque se pierde justo la forma en que el cliente describe su problema."
  - p: "¿Cuántos posts salen de una llamada?"
    r: "Depende de la llamada, y a veces ninguno. La skill puntúa cada momento por si el lector lo reconocería y por si quien firma puede aportar algo nuevo, y solo escribe los que aprueban en los dos."
---

Esta skill toma la transcripción o las notas de una llamada de ventas o de onboarding y saca de ella las objeciones, las frases del cliente y los malentendidos que dan para un post de LinkedIn, con un borrador de cada uno. Para convertir una transcripción de llamada en contenido de LinkedIn sin que suene a anuncio ni deje expuesto al cliente, primero hay que filtrar qué se puede contar y separar lo que es un patrón de lo que fue una conversación concreta.

Compensa cuando tu equipo comercial o de cuentas tiene muchas llamadas grabadas, quien firma en LinkedIn se queda sin temas y el contenido que publica no se parece a lo que oyen en esas llamadas.

## Para qué sirve

Las llamadas con clientes son la mejor fuente de contenido B2B que tiene una empresa: ahí aparece cómo describe el comprador su problema, qué le frena y qué no entiende de tu categoría. Casi nunca se aprovechan, porque nadie tiene tiempo de releer una hora de transcripción buscando ideas.

Cuando se intenta a mano, pasan tres cosas. Se elige el momento en el que el cliente elogió el producto, que es el que menos interesa a un lector y el que más permiso necesita. Se publica una frase reconocible del cliente sin pensar que él también está en LinkedIn. Y se generaliza a partir de una sola conversación: "los directores financieros creen que..." cuando lo dijo uno.

Con un prompt suelto del tipo "sácame posts de esta transcripción" sale una lista de temas genéricos que podrían venir de cualquier llamada, con frases del comercial atribuidas al cliente porque la transcripción automática mezcló los hablantes.

## Cómo trabaja

El orden importa porque cada paso evita un error del siguiente:

1. **Atribuir bien**: revisa quién dice cada cosa y marca lo que parece mal transcrito. Una frase mal atribuida da la vuelta al post entero.
2. **Marcar momentos**: objeciones, frases literales, malentendidos, preguntas, cambios de opinión y errores propios. En onboarding pesa más lo que el cliente esperaba y no coincidía con lo vendido.
3. **Filtrar**: descarta lo que identifica al cliente, revela algo interno suyo, lo deja mal o toca un tema que la empresa no quiere tratar en público.
4. **Patrón o anécdota**: si no sabes si eso se repite con otros clientes, el post se escribe como experiencia de una llamada, no como tendencia.
5. **Elegir**: puntúa cada momento por reconocimiento (¿lo sentiría propio tu público?) y aportación (¿puede quien firma decir algo que el lector no sepa?).
6. **Escribir**: un borrador por idea, de 120 a 250 palabras, que empieza por la situación, explica qué hay detrás y da el criterio de quien firma, sin convertir la objeción en un anuncio del producto.

Si después quieres probar varias primeras líneas para un borrador, usa la skill de [escribir ganchos para posts de LinkedIn](/skills/ganchos-post-linkedin). Si lo que necesitas de la misma llamada es el resumen para el CRM, eso lo hace la de [notas de llamada a resumen para CRM](/skills/notas-llamada-a-resumen-crm).

## Un ejemplo

```text
Usa la skill de sacar posts de una llamada con cliente.

Te pego la transcripción de una llamada de descubrimiento de
45 minutos con el responsable de operaciones de una empresa
de logística. Los posts los firma nuestro fundador y escribe
para directores de operaciones de empresas medianas. Del
cliente solo podemos decir el sector, sin nombre ni ciudad.
La objeción de "ya tenemos un Excel que funciona" la oímos en
casi todas las llamadas; lo demás no lo sé.
```

Lo que devuelve: los avisos sobre turnos dudosos de la transcripción, la tabla de momentos con su tipo, el texto literal o la paráfrasis, el riesgo de confidencialidad, la puntuación y la decisión de escribir, guardar o descartar. Después, un borrador por idea elegida, con una nota de lo que se quitó para no identificar al cliente. Al final, lo que tienes que confirmar antes de publicar, como si otra objeción también se repite o si una frase la dijo el cliente o el comercial.

## Cuándo no usarla

Si tienes diez o veinte entrevistas y quieres saber qué patrones se repiten entre ellas, eso es investigación, no contenido: usa la skill de [análisis de entrevistas de clientes](/skills/analisis-entrevistas-clientes) y saca los posts después. Si lo que quieres contar es un proyecto terminado con su resultado, el formato es un caso, no una llamada. Y si la conversación fue con un cliente que no sabe que se grabó, o hay una cláusula de confidencialidad que cubre lo hablado, no la uses para contenido: ningún filtro arregla eso.
