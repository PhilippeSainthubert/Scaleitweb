---
title: "Guion para vídeo de LinkedIn B2B desde un post: skill de IA"
description: "Skill que convierte un post de LinkedIn que funcionó en un guion de vídeo nativo de menos de 90 segundos, con apertura, bloques, rótulos y copy del pie."
nombre: "Guion de vídeo nativo para LinkedIn desde un post"
tema: linkedin
pubDate: 2026-12-14
necesita:
  - "El post que funcionó, completo"
  - "Métricas del post y la mediana del autor"
  - "Los comentarios del post, si los hay"
  - "Notas de producto si se enseña algo"
  - "Quién graba y con qué móvil o pantalla"
entrega: "El diagnóstico de qué funcionó del post, tres aperturas, el guion por bloques con lo que se dice, lo que se ve y el texto en pantalla, y el copy del pie que acompaña al vídeo."
herramientas: ["Post de origen", "Comentarios y métricas del post", "Notas de producto", "Grabación con móvil"]
preguntas:
  - p: "¿Puedo leer mi post a cámara y subirlo como vídeo?"
    r: "Puedes, pero suele sonar a texto leído y repite algo que tu público ya vio. La skill traduce el post a lenguaje hablado y busca qué aporta el vídeo de nuevo, normalmente la duda que salió en los comentarios o algo que se puede enseñar."
  - p: "¿Qué pongo en el texto que acompaña al vídeo?"
    r: "No el post original pegado otra vez. La skill escribe un copy cuyas dos primeras líneas dan un motivo para ver el vídeo y cuyo resto añade lo que el vídeo no cuenta, con la misma acción que el cierre."
  - p: "¿En qué se diferencia de la skill de guion de vídeo corto?"
    r: "Las dos entregan el mismo tipo de guion: lo que cambia es el origen. Esta parte de un post publicado y empieza por diagnosticar qué funcionó y si aguanta el paso a vídeo. La de guion de vídeo corto trabaja desde una idea o un artículo."
---

Esta skill convierte un post de LinkedIn que funcionó en el guion de un vídeo nativo de menos de noventa segundos que alguien de tu equipo graba con el móvil. Te devuelve la apertura, los bloques con lo que se dice y lo que se ve, el texto en pantalla y el copy del pie, después de averiguar qué hizo funcionar al post y si ese motivo sobrevive al cambio de formato. El guion que entrega es el de cualquier vídeo corto; lo único que cambia es que parte de un post publicado y de sus métricas y comentarios.

Compensa cuando tienes un post que destacó sobre lo normal del autor y quieres sacarle una segunda vida sin repetir lo mismo, sobre todo si hay algo de producto que se entiende mejor enseñándolo que contándolo.

## Para qué sirve

Pasar un post a vídeo parece fácil: lo lees a cámara y listo. Ahí empiezan los problemas.

El primero es que el post funcionó por algo y nadie se para a averiguar qué. A veces fue la idea, y eso se traslada. A veces fue la forma escrita: una lista bien maquetada, una frase corta que hacía de remate. Eso no se traslada solo. Y a veces fue el contexto del día, que no se repite. Si no separas las tres cosas, haces el vídeo de lo que no importaba.

El segundo es que lo escrito no se dice igual. Frases largas, flechas, saltos de línea y siglas funcionan leyendo y suenan raras en voz alta. Un prompt suelto tipo "convierte este post en guion" devuelve justo eso: el mismo texto partido en párrafos, sin plano, sin rótulo y sin cronómetro.

El tercero es el copy del pie. Pegar el post original debajo del vídeo es lo habitual, y es desperdiciar el sitio donde más gente va a leer sin pulsar el play, muchos de ellos los mismos que ya leyeron el post.

## Cómo trabaja

1. **Qué funcionó del post**: compara sus métricas con la mediana del autor y lee los comentarios para separar idea, forma escrita y contexto.
2. **Si aguanta el paso a vídeo**: qué se puede enseñar, si cabe en noventa segundos y qué aporta de nuevo a quien ya leyó el post. Si no aguanta, lo dice y no escribe el guion.
3. **De escrito a hablado**: frases de una idea, fuera la maquetación, números redondos en voz y exactos en pantalla, y la voz como idea por bloque salvo lo que tenga que ser literal.
4. **Tres aperturas**: la del post adaptada, la que sale de los comentarios y una visual, con lo que se ve y el rótulo.
5. **Bloques y cronómetro**: de tres a cinco bloques con apoyos que se pueden grabar con un móvil, y si se pasa de noventa segundos se quita un bloque entero.
6. **Texto en pantalla**: una capa aparte de los subtítulos, que se entiende leyendo solo los rótulos.
7. **Copy del pie y notas de grabación**: dos primeras líneas que dan un motivo para ver el vídeo y el resto con lo que el vídeo no dice.

El diagnóstico va primero porque decide qué se conserva y si merece la pena grabar. El cronómetro va antes del copy porque lo que se cae del vídeo suele acabar en el pie.

Si todavía no sabes qué posts tuyos funcionan, empieza por [analizar el rendimiento de tus posts de LinkedIn](/skills/analisis-rendimiento-posts-linkedin) y elige desde ahí el candidato.

## Un ejemplo

```text
Usa la skill guion-video-nativo-linkedin.

Post de origen: te pego el texto completo y los 40 comentarios.
Métricas: te pego las del post y las de mis últimos 15 posts.
Graba: yo, con el móvil. Puedo grabar la pantalla del portátil.
Producto: quiero enseñar cómo se configura el informe semanal,
tengo una cuenta de prueba con datos ficticios.
Objetivo: que me escriban por mensaje quienes tengan el mismo
problema.
```

Te devuelve una cabecera con lo que parece que funcionó y con qué evidencia (por ejemplo, que los comentarios discuten la tesis más que la forma), si conviene el vídeo y qué aporta nuevo, la tabla de tres aperturas con la elegida, el guion por bloques con tiempos, lo que se dice, lo que se ve y los rótulos, el copy del pie, la lista de pantallas y datos de prueba que hay que preparar y los pendientes por confirmar. Los resultados del post se usan para decidir, no se prometen para el vídeo.

## Cuándo no usarla

- **Si no tienes un post publicado.** Para trabajar desde una idea o un artículo encaja mejor [guion de vídeo corto para LinkedIn](/skills/guion-video-corto-b2b), que entrega el mismo tipo de guion sin el diagnóstico previo.
- **Si el post funcionó por el contexto del día.** Una noticia o una mención no se repiten, y la skill te recomendará no grabarlo o cambiar el ángulo.
- **Si el contenido no cabe en noventa segundos.** Siete pasos o una demo completa piden otro formato.
- **Si el vídeo es un anuncio para campañas de pago.** El criterio es otro y aquí no se cubre.
- **Si lo que necesitas es edición.** La skill entrega texto, apoyos y notas de grabación; el montaje y los subtítulos los pones tú.
