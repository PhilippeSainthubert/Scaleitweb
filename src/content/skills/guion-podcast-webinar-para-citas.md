---
title: "Cómo hacer que la IA cite tu podcast o webinar: skill de guion"
description: "Skill que convierte tu tema y tus datos propios en un guion con frases citables y la transcripción en una página lista para que la IA la cite."
nombre: "Guion de podcast o webinar que genera citas"
tema: geo
pubDate: 2026-12-14
necesita:
  - "Tema y la pregunta que debe responder el episodio"
  - "Ponentes con nombre, cargo y permiso para citarlos"
  - "Datos propios con fuente, base y periodo"
  - "La transcripción, si ya está grabado"
entrega: "Antes de grabar, un guion por bloques con las afirmaciones citables y el inventario de datos. Después, la transcripción convertida en una página con preguntas como encabezados, atribución por ponente y tabla de datos."
herramientas: ["Transcripciones", "Notas del evento", "Datos propios"]
preguntas:
  - p: "¿La IA puede citar un podcast si solo está en audio?"
    r: "Lo que los asistentes leen con facilidad es texto. Si el episodio solo existe como audio o vídeo, lo normal es que no tengan nada que citar, por eso la skill termina en una transcripción publicada como página del sitio."
  - p: "¿Sirve si el webinar ya está grabado y no se preparó con guion?"
    r: "Sí. La skill tiene un modo para después de grabar: reestructura la transcripción, destaca solo las frases que se dijeron de verdad y marca las cifras que no cuadran con tus datos."
  - p: "¿Puedo retocar lo que dijo un ponente para que quede más citable?"
    r: "No. La skill limpia muletillas y repeticiones, pero no cambia el sentido ni añade afirmaciones. Si una cifra se dijo mal, se corrige con una nota del editor, y las citas de invitados se marcan como pendientes de su aprobación."
---

Para que la IA cite tu podcast o tu webinar, el episodio tiene que existir como texto publicado y contener frases que se entiendan solas: una afirmación clara, quién la dice y el dato con su base. Esta skill prepara las dos partes: antes de grabar, un guion por bloques con las afirmaciones citables y las cifras atribuibles que los ponentes dirán en voz alta; después, la transcripción convertida en una página estructurada lista para publicar.

Compensa cuando ya grabas episodios o webinars con cierta regularidad y ves que se quedan en el reproductor: se escuchan una vez y no vuelven a aparecer en ningún sitio, ni en Google ni en las respuestas de los asistentes.

## Para qué sirve

Un podcast o un webinar B2B suele ser el sitio donde una empresa dice las cosas más interesantes que sabe. El problema es que lo dice de una forma que no se puede citar: en audio, repartido en una conversación de 45 minutos, con "esto" y "lo que comentábamos" en lugar de sujetos, y con las cifras dentro de una diapositiva que nunca se leyó en voz alta.

Cuando se intenta arreglar a mano o con un prompt suelto, falla en sitios previsibles. La transcripción se publica en bruto, ilegible, o se pasa a un resumen tan pulido que ya no es lo que dijo nadie. Las cifras se redondean o se amplían ("en nuestros clientes" pasa a ser "en el sector"). Y se ponen en boca de un invitado frases que no dijo, que es la forma más rápida de perder un ponente.

La skill separa lo que se puede decidir antes (qué pregunta responde el episodio, qué datos aguantan una cita, qué frases tienen que salir) de lo que solo se puede hacer después (ordenar lo que realmente se dijo y publicarlo bien).

## Cómo trabaja

Empieza por una sola pregunta, formulada como la escribiría un comprador en un asistente. Un tema de conversación da una charla agradable; una pregunta da algo que responder, y eso es lo único que se cita.

Después hace inventario de tus datos y clasifica cada cifra en atribuible, indicio o no publicable, según tenga fuente, base y periodo. Va antes del guion a propósito: si escribes primero las frases, acabas buscando el dato que las confirme. Con los datos fijados, redacta entre 5 y 8 afirmaciones citables con sujeto explícito y la cifra en la misma frase, y al menos dos con opinión propia, que es la parte que no puede copiar un competidor.

El guion pone la respuesta en la apertura, un bloque por pregunta con la pregunta dicha en voz alta, un bloque de matices y un cierre que repite las cifras. En webinars, obliga a verbalizar todo lo que está en las diapositivas.

Con la transcripción, aplica la misma lógica de bloques autocontenidos que explicamos en [cómo escribir contenido que la IA pueda citar](/blog/escribir-para-que-la-ia-te-cite): preguntas como encabezados, respuesta en las primeras frases, atribución por ponente, marcas de tiempo y tabla de datos. Y compara lo dicho con el inventario para que ninguna cifra mal dicha se publique como buena.

## Un ejemplo

```text
Usa la skill guion-podcast-webinar-para-citas.

Momento: antes de grabar.
Formato: webinar de 40 minutos, dos ponentes: nuestra directora
de operaciones y un cliente (responsable de IT, ha aceptado que
lo citemos con nombre y cargo).
Tema: cuánto tarda de verdad implantar un ERP en una empresa
industrial de 50 a 200 empleados.
Vendemos implantación de ERP a pymes industriales.
Datos: tiempos de implantación de nuestros proyectos cerrados
en 2025 y 2026 (CSV adjunto), y una encuesta a clientes con
fecha de campo y número de respuestas indicados en la hoja.
Preguntas que nos hacen siempre en ventas: van en un documento
aparte.
```

Lo que devuelve: la pregunta principal y las secundarias con su origen, la tabla de datos clasificados con cómo decir cada cifra, las afirmaciones citables asignadas a cada ponente, el guion bloque a bloque con minuto, pregunta exacta, dato y repregunta, y una lista de pendientes (por ejemplo, cifras con base demasiado pequeña para dar en porcentaje). Si después le pasas la transcripción, devuelve la página: título, resumen, transcripción con encabezados y atribución, citas destacadas y las incidencias encontradas.

## Cuándo no usarla

Si no tienes nada propio que decir, ni datos ni una postura, el guion quedará correcto y será intercambiable con el de cualquier competidor. En ese caso, antes conviene trabajar los datos: el [dossier de datos propios citables](/skills/dossier-de-datos-propios) convierte encuestas y exports en cifras publicables.

Tampoco es una skill de promoción: no escribe la landing, los emails ni los posts del evento. Para los correos de invitación y seguimiento está la skill de [emails de un webinar o evento](/skills/email-eventos-webinars).

Y no garantiza nada. Hace que el episodio sea citable; que acabe citado depende también de la autoridad de tu sitio, de lo que publique la competencia sobre la misma pregunta y de que la página se publique y se pueda leer como texto.
