---
title: "Cómo usar opiniones de clientes en anuncios: skill de reseñas"
description: "Skill que convierte reseñas y comentarios de clientes en un banco de citas literales por objeción, con su permiso y el anuncio o landing donde encaja."
nombre: "Banco de UGC a partir de reseñas y comentarios"
tema: influencers
pubDate: 2026-12-14
necesita:
  - "Export o texto de reseñas, comentarios o mensajes de clientes"
  - "Qué vendes y a quién, en una frase"
  - "Las objeciones que más oye ventas"
  - "Qué anuncios, landings y canales tienes hoy"
  - "Qué clientes han dado permiso para salir con nombre, si lo sabes"
entrega: "Un banco de citas textuales de clientes clasificadas por objeción, puntuadas y con el permiso que necesita cada una, más el mapa de qué cita va en qué anuncio, landing, email o post y qué objeciones se quedan sin prueba."
herramientas: ["G2", "Trustpilot", "Google Reviews", "CSV"]
preguntas:
  - p: "¿Puedo usar en un anuncio una reseña pública de un cliente?"
    r: "Que sea pública no significa que puedas usarla en publicidad. La skill marca cada cita según el permiso que consta y te pide revisar las condiciones de la plataforma de origen; en anuncios de pago no propone ninguna cita sin permiso confirmado."
  - p: "¿Se pueden retocar las frases de los clientes para que queden mejor?"
    r: "No. La skill solo permite cortar por delante o por detrás y marcar los cortes interiores con corchetes. Cambiar palabras convierte una cita real en un texto inventado, y eso es justo lo que la hace creíble."
  - p: "¿Cuántas reseñas hacen falta?"
    r: "Con unas 20 ya sale un banco útil, aunque corto. Por debajo de eso la skill trabaja igual, pero avisa de que los recuentos por objeción no indican nada."
  - p: "¿En qué se diferencia de escribir copy con la voz del cliente?"
    r: "Aquí la cita se publica tal cual, como prueba, con su atribución. Si lo que quieres es inspirarte en el lenguaje de los clientes para escribir tus propios titulares, eso es otra tarea."
---

Esta skill convierte tus reseñas de G2, Trustpilot o Google, los comentarios en redes y los mensajes de clientes en un banco de citas literales listas para usar en anuncios, landings, emails y posts. Si te preguntas cómo usar opiniones de clientes en anuncios, la respuesta corta es: eligiendo la frase que desactiva la duda que frena esa campaña, sin tocarle una palabra y con el permiso resuelto antes de publicar. La skill hace ese trabajo de criba, clasificación y asignación con lo que ya tienes escrito.

Compensa cuando tienes decenas de reseñas acumuladas que nadie ha leído con intención de usarlas, cuando vas a montar una landing o una tanda de anuncios y la sección de testimonios es un carrusel de "muy recomendable", o cuando ventas repite las mismas objeciones y no tiene una frase de cliente con la que contestarlas.

## Para qué sirve

La prueba social funciona cuando responde a una duda concreta en el momento en que el comprador la tiene. Un "excelente servicio" al pie de la página no responde a nada. Una frase de un cliente que dice que la implantación le llevó una tarde, colocada justo al lado del bloque que explica la implantación, sí.

Hecho a mano suele fallar por tres sitios. Se eligen las reseñas más entusiastas en lugar de las más específicas, y acabas con elogios que cualquier competidor tiene repetidos. Se recortan o se "pulen" las frases hasta que dejan de sonar a cliente. Y se olvida el permiso: una reseña pública acaba en un anuncio de pago con nombre y empresa sin que nadie lo haya preguntado.

Con un prompt suelto pasa otra cosa: el asistente resume las reseñas, parafrasea en vez de citar y, si le faltan testimonios para una objeción, se los inventa con toda naturalidad. La skill prohíbe las dos cosas por escrito.

## Cómo trabaja

Va de lo que no se puede inventar a lo que se decide al final.

Primero limpia el material: quita duplicados entre plataformas, separa lo que no escribió un cliente y anota la fecha de cada texto, porque una cita sobre una funcionalidad que ya cambió no sirve. Después extrae solo las frases vivas, las que tienen un antes y un después, una cifra del propio cliente, una comparación o la respuesta a una duda, y las copia letra a letra con su origen. También lee las reseñas negativas, que no dan citas pero dicen qué objeciones son reales.

Con las citas ya extraídas, las clasifica por la objeción que desactivan, cuenta cuántas hay por objeción y señala los huecos. Las puntúa por especificidad, credibilidad y brevedad, decide con qué atribución se puede publicar cada una y, solo al final, propone el destino: qué cita va en qué anuncio, en qué sección de la landing, en qué email o en qué post. Ese orden evita lo más común, que es empezar por la pieza y buscar después una frase que encaje a la fuerza.

Si las objeciones de ventas están poco claras, antes encaja [el análisis de motivos de pérdida](/skills/analisis-motivos-perdida). Y si el objetivo es colocar la prueba en tu web página por página, el paso siguiente natural es el [plan de prueba social para la web](/skills/prueba-social-conversion).

## Un ejemplo

```text
Usa la skill de banco de UGC a partir de reseñas.

Vendemos un software de control horario para empresas
de 20 a 200 empleados, en España.

Te pego un CSV con nuestras reseñas de G2 y de Google
(fecha, valoración, autor, texto) y 30 respuestas a la
pregunta abierta de la encuesta de satisfacción.

Objeciones que oye ventas: "ya lo hacemos con Excel",
"la plantilla no lo va a usar", "la implantación nos
quita semanas" y "es caro para lo que es".

Lo vamos a usar en anuncios de LinkedIn, en la landing
de la demo y en los emails de seguimiento. Solo dos
clientes han dado permiso para salir con nombre.
```

Lo que devuelve es el banco completo: la tabla de citas literales con fuente, fecha, objeción, puntuación, estado del permiso y destino; el mapa de objeciones con las que están cubiertas y las que no tienen ninguna cita; qué frase va en cada anuncio y en qué bloque de la landing; las citas descartadas con el motivo, y la lista de permisos y condiciones de plataforma que hay que confirmar antes de publicar.

## Cuándo no usarla

Si no tienes material de clientes, no sirve: no va a rellenar el banco con testimonios plausibles. Con media docena de reseñas genéricas, lo que toca es pedir opiniones a clientes concretos y volver después.

Tampoco escribe los anuncios ni la landing. Te dice qué cita va en cada sitio y por qué, pero el copy alrededor lo haces tú o con otra skill. Y si lo que buscas son arranques para vídeos grabados por creadores, el [banco de ganchos para vídeos UGC](/skills/banco-ganchos-ugc) está pensado para eso.

No sustituye una revisión legal. Marca qué permisos faltan y qué condiciones de plataforma hay que comprobar, pero la decisión de publicar una cita con nombre en un anuncio es tuya y del cliente.
