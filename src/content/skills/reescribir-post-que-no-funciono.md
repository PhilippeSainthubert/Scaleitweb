---
title: "Por qué tu post de LinkedIn no tuvo alcance: skill para reescribirlo"
description: "Skill que compara un post de LinkedIn flojo con tu histórico, decide si falló el gancho, el desarrollo, el formato o el tema y te da dos reescrituras."
nombre: "Reescribir un post que no funcionó"
tema: linkedin
pubDate: 2026-12-13
necesita:
  - "Texto completo del post y su formato"
  - "Métricas del post y días que lleva publicado"
  - "Métricas de 8 a 10 posts anteriores"
  - "Objetivo del post y a quién iba dirigido"
  - "Opcional: hora, enlaces, comentarios y si se promocionó"
entrega: "Un veredicto sobre si el post falló frente a tu propia mediana, el diagnóstico de gancho, desarrollo, formato y tema, y dos versiones listas para republicar, cada una con un cambio distinto."
herramientas: ["Texto del post", "Métricas del post", "Histórico de publicaciones"]
preguntas:
  - p: "¿Puedo usarla sin el histórico de mis posts?"
    r: "Sí, pero el diagnóstico será orientativo. Sin histórico no se puede saber si el post fue malo o normal para tu cuenta, así que la skill lo avisa y no da umbrales."
  - p: "¿Es buena idea republicar un post que no funcionó?"
    r: "Depende de por qué falló. Si el tema interesa y falló la ejecución, una versión con otro gancho o formato tiene sentido. Si el tema no le importa a tu público, la skill te dirá que no lo republiques."
  - p: "¿Qué diferencia hay con el diagnóstico de caída de alcance?"
    r: "El diagnóstico de caída compara dos periodos para explicar por qué baja la cuenta entera. Esta skill trabaja con un post concreto, localiza qué parte falló y lo reescribe."
---

Si te preguntas por qué tu post de LinkedIn no tuvo alcance y cómo reescribirlo, esta skill compara sus métricas con la mediana de tus propios posts y decide si falló el gancho, el desarrollo, el formato o el tema. Después te entrega dos versiones listas para republicar, cada una con un cambio distinto, o te dice que no merece la pena volver a publicarlo.

Compensa cuando tienes un post en el que creías y se quedó muy por debajo de lo habitual, y quieres darle una segunda oportunidad sin limitarte a cambiar dos frases y cruzar los dedos.

## Para qué sirve

Cuando un post sale mal, lo normal es culpar al gancho o al algoritmo y reescribir la primera línea. A veces acierta, pero muchas veces el problema estaba en otro sitio: el post lo vio poca gente porque se publicó un día raro, o lo vio la gente de siempre y nadie tenía nada que contestar, o el tema no le importaba a quien iba dirigido. Cada caso pide un arreglo distinto, y cambiar el gancho de un post cuyo tema no interesa no sirve de nada.

Con un prompt suelto suele pasar algo parecido: te devuelve una versión "mejorada" con más emojis, una pregunta genérica al final y alguna frase de plantilla, sin mirar si el post fue de verdad peor que los anteriores. Y tampoco te dice qué estás probando al republicar, así que si la nueva versión funciona no sabes por qué.

## Cómo trabaja

Primero comprueba que el post falló de verdad. Calcula la mediana de tus posts anteriores, aparta los promocionados y los que aún no han madurado, y sitúa el post frente a ella. Si está dentro de lo normal, te lo dice: a veces lo que falla es la expectativa.

Después separa dos cosas que suelen mezclarse: cuánta gente vio el post y qué hizo la gente que lo vio. Pocas impresiones con buena interacción apuntan al gancho o al momento de publicación. Impresiones normales con poca interacción apuntan al desarrollo o al cierre. Ese cruce decide dónde mirar primero.

Antes de tocar el texto descarta las causas externas: horario distinto del habitual, enlace en el texto cuando tus otros posts no lo llevan, comentarios sin responder, una semana de festivo. Si el texto se parece a otros que funcionaron, reescribir no arregla nada.

Solo entonces revisa gancho, desarrollo, formato y tema, cada uno con la frase concreta que justifica el juicio, y decide entre reescribir, cambiar de ángulo o no republicar. Las dos versiones cambian cosas distintas: la primera corrige la causa principal y conserva el resto; la segunda prueba otro ángulo o formato. No inventan datos ni casos: si una versión mejoraría con una cifra que no está, deja el hueco marcado para que lo rellenes.

Si el problema es el gancho, puedes profundizar con la skill para [escribir ganchos para posts de LinkedIn](/skills/ganchos-post-linkedin). Y si ves que varios posts seguidos rinden peor, no es un post: es la cuenta, y ahí encaja el [diagnóstico de caída de alcance en LinkedIn](/skills/diagnostico-alcance-linkedin).

## Un ejemplo

```text
Usa la skill para reescribir un post que no funcionó.

Te pego un post que publiqué hace seis días sobre por qué
los proyectos de implantación de ERP se retrasan. Era solo
texto, sin enlace. Iba dirigido a directores financieros
de empresas medianas y quería que comentaran su experiencia.

Debajo tienes sus métricas y las de mis últimos 12 posts,
con fecha, formato y tema de cada uno. Lo publiqué un lunes
a las 8, como casi siempre, y respondí los comentarios
el mismo día.
```

Lo que devuelve es un veredicto de tres líneas con el porcentaje del post sobre tu mediana y la causa principal, una tabla con las métricas frente al histórico, el diagnóstico de cada pieza con la frase que lo justifica, las causas externas descartadas y dos versiones completas: por ejemplo, una con el gancho rehecho a partir de una frase que estaba enterrada en el cuarto párrafo y otra que convierte el mismo contenido en una lista de señales de retraso. Cierra con cuándo republicar y qué métrica mirar para saber si la prueba salió bien.

## Cuándo no usarla

Si no tienes histórico o tienes muy pocos posts, la skill no puede saber qué es normal para tu cuenta. Te dará un diagnóstico orientativo del texto, pero no un veredicto.

Tampoco sirve para posts promocionados con dinero ni para anuncios: ahí pesan la segmentación y la puja, y es otro análisis. Y no te va a explicar qué ha cambiado dentro de LinkedIn ni a garantizar que la nueva versión llegue a más gente: te da una prueba bien planteada y el criterio para leerla.

Si lo que quieres es entender qué formatos y temas te funcionan en general, no rescatar un post concreto, empieza por el [análisis de rendimiento de posts de LinkedIn](/skills/analisis-rendimiento-posts-linkedin).
