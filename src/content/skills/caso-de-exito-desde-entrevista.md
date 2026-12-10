---
title: "Cómo escribir un caso de éxito B2B desde una entrevista: skill"
description: "Skill que convierte la entrevista con un cliente en un caso de éxito B2B con citas literales, resultados contrastados y versión para tu equipo comercial."
nombre: "Caso de éxito desde entrevista a cliente"
tema: ventas
pubDate: 2026-12-10
necesita:
  - "Transcripción completa de la entrevista"
  - "Nombre, cargo y empresa del entrevistado"
  - "Qué se le vendió y desde cuándo es cliente"
  - "Qué se puede publicar y qué no"
  - "Datos de resultados propios, si los hay"
entrega: "El caso de éxito con situación, intervención y resultados, las tablas de citas y de resultados con su origen, una versión corta, una versión para el equipo comercial y el paquete de aprobación para el cliente."
herramientas: ["Transcripción de entrevista", "Datos de resultados", "CRM", "Aprobación del cliente"]
preguntas:
  - p: "¿Qué estructura tiene un caso de éxito B2B hecho desde una entrevista?"
    r: "Situación, intervención y resultados. La situación cuenta el dolor y el detonante desde el punto de vista del cliente, la intervención qué se hizo y qué costó, y los resultados lo medido en tabla y lo cualitativo con las citas que lo sostienen."
  - p: "¿Puedo retocar lo que dijo el cliente para que quede mejor?"
    r: "Puedes quitar muletillas, repeticiones y arranques en falso, y cortar con [...]. No puedes cambiar palabras, juntar frases de momentos distintos ni añadir cifras. La skill deja al lado de cada cita editada el texto original para que el cliente lo apruebe."
  - p: "¿Qué hago si el cliente da cifras que no puedo comprobar?"
    r: "Se citan como lo que él percibe, con su nombre y cargo, no como un resultado medido. Si tienes datos propios que lo confirman, se pone el dato con su fuente; si los datos dicen otra cosa, gana el dato."
  - p: "¿En qué se diferencia la versión para comercial de la versión corta?"
    r: "La versión corta es un texto para publicar en la web o en una propuesta. La versión para comercial es material de conversación: a qué cuentas sirve, la historia en tres frases, la objeción que desmonta y lo que el comercial no puede afirmar."
---

Esta skill convierte la transcripción de una entrevista con un cliente satisfecho en un caso de éxito B2B con estructura de situación, intervención y resultados, y con citas literales localizadas en la transcripción. Además saca una versión corta para la web y las propuestas, y una versión pensada para que el equipo comercial la cuente en una reunión.

Compensa cuando ya tienes la conversación grabada, el cliente está contento y dispuesto a salir, y lo que falta es convertir una hora de charla en una pieza que se pueda publicar y usar en ventas sin que nadie tenga que reescuchar la grabación.

## Para qué sirve

Una entrevista a cliente es el mejor material que tiene un equipo de ventas B2B, y también el que más se desperdicia. Se graba, alguien saca tres frases bonitas y el resto se queda en una carpeta.

Cuando se hace a mano o con un prompt suelto, los fallos se repiten. Se cita como palabra del cliente lo que en realidad dijo el entrevistador y el cliente solo confirmó con un "sí, exacto". Se pegan frases de minutos distintos como si fueran una sola. Una estimación al vuelo ("habremos ahorrado la mitad de tiempo") acaba en el titular como si fuera un dato medido. Y se elige la cita más elogiosa, que suele ser la menos útil, en lugar de la que describe el problema con detalle y hace que otro comprador se reconozca.

El otro fallo es de uso. El caso sale pensado para la web y el comercial no tiene nada que pueda decir en voz alta en treinta segundos, ni sabe qué parte de la historia está respaldada y cuál no.

## Cómo trabaja

Primero marca la transcripción entera: situación, detonante, alternativas que miraron, intervención, resultados, objeciones superadas y citas candidatas, cada una con su referencia. Así todo lo que acaba en el caso se puede rastrear hasta un momento de la conversación.

Después separa lo dicho de lo demostrable. Cada resultado se clasifica como cifra del cliente, cifra de tus datos, resultado cualitativo o frase vaga. Las percepciones se citan como percepciones, los datos van con su fuente y periodo, y lo que el propio cliente explica por otras causas no se atribuye a la intervención. Si solo tienes datos y no entrevista, la skill hermana es [el caso de éxito B2B con datos reales](/skills/caso-de-exito-b2b-desde-datos).

Luego elige las citas, de tres a cinco, priorizando las que describen el dolor de antes y el cambio en el trabajo diario por delante del elogio. Edita solo muletillas y repeticiones, y deja el original al lado.

Con eso decide el ángulo: el problema que más se repite entre tus compradores, siempre que tenga un resultado que lo respalde. Solo entonces redacta, y saca las dos versiones derivadas. El orden importa: si se redacta antes de separar lo dicho de lo demostrable, el texto acaba prometiendo lo que nadie puede sostener.

## Un ejemplo

```text
Usa la skill de caso de éxito desde entrevista a cliente.

Te pego la transcripción de una entrevista de 40 minutos
con la directora de operaciones de una empresa de logística
de unas 80 personas. Es cliente nuestra desde hace un año
de un software de planificación de rutas.

Podemos poner su nombre y el de la empresa, pero ningún
importe. Tengo un informe del panel con el número de rutas
planificadas por semana antes y después de la implantación.

El caso lo va a usar ventas con empresas de distribución
que todavía planifican en hojas de cálculo.
```

Lo que devuelve es la ficha del caso, el ángulo elegido y por qué, el caso redactado con sus tres secciones, la tabla de resultados que separa lo que dijo la directora de lo que sale del panel, la tabla de citas con su minuto y su original, la versión corta, la versión para comercial con la objeción que desmonta y lo que no se puede afirmar, el paquete de aprobación para enviar a la cliente y la lista de preguntas pendientes.

## Cuándo no usarla

No sirve para preparar la entrevista. Si todavía no la has hecho, empieza por [el guion de entrevistas a clientes](/skills/guion-entrevista-clientes) y pregunta desde el principio por cifras, alternativas y dificultades, porque la skill no puede sacar del texto lo que nadie preguntó.

Tampoco es la herramienta para encontrar patrones entre varias entrevistas: eso es investigación, no un caso. Y no decide si el caso se puede publicar. Eso lo aprueba el cliente, y la skill solo prepara lo que tiene que revisar para que esa aprobación sea rápida.

Si el material es una entrevista con alguien de tu propio equipo sobre el proyecto, y no con el cliente, no tienes citas de cliente: lo que tienes es un artículo, y lo trata mejor [la skill de artículo desde entrevista a un experto](/skills/articulo-b2b-desde-entrevista-experto).
