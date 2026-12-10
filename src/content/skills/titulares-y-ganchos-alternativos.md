---
title: "Cómo escribir titulares que funcionen en B2B: skill de alternativas"
description: "Skill que genera titulares y primeros párrafos alternativos para un artículo B2B, cada uno con su ángulo y para quién funciona, usando tus datos de clics."
nombre: "Titulares y primeros párrafos alternativos"
tema: contenido
pubDate: 2026-12-10
necesita:
  - "El artículo o borrador completo"
  - "A quién va dirigido y cuánto sabe del tema"
  - "Dónde aparecerá el titular: búsqueda, blog, newsletter o LinkedIn"
  - "Qué tiene que pasar después de leerlo"
  - "Datos de clics de titulares anteriores, si existen"
entrega: "Entre seis y nueve parejas de titular y párrafo de apertura, cada una con un ángulo distinto, una nota de para quién y en qué canal funciona mejor, su riesgo y su puntuación, más una recomendación principal y una alternativa para probar."
herramientas: ["Google Search Console", "Analítica de la newsletter", "Analítica de LinkedIn"]
preguntas:
  - p: "¿Qué hace que un titular funcione en B2B?"
    r: "Que prometa algo concreto que el artículo cumple, dicho para un lector que reconoce su situación en él. Los titulares ingeniosos que esconden el tema pueden atraer un clic, pero en B2B el lector decepcionado no vuelve al siguiente artículo."
  - p: "¿Por qué la skill escribe también el primer párrafo?"
    r: "Porque el titular promete y el primer párrafo decide si esa promesa se cumple. Cada ángulo necesita una apertura distinta: la que sostiene una opinión contraria no es la misma que la que responde a una pregunta de búsqueda."
  - p: "¿Puedo usar el CTR de Search Console para elegir titular?"
    r: "Sí, con cuidado. El CTR depende mucho de la posición, así que la skill solo compara titulares con posiciones parecidas y trata como anécdota lo que tiene pocas impresiones."
  - p: "¿Sirve para títulos SEO y para posts de LinkedIn a la vez?"
    r: "Sirve para los dos, pero no con la misma frase. La skill entrega una versión por canal de las opciones recomendadas, porque quien busca y quien hace scroll leen de forma distinta."
---

Esta skill responde a una pregunta práctica: cómo escribir titulares que funcionen en B2B para un texto que ya tienes escrito. Le das el artículo o el borrador y te devuelve varias parejas de titular y primer párrafo, cada una con un ángulo distinto sacado del propio texto, una nota de para quién funciona mejor y una recomendación razonada.

Compensa cuando el artículo está terminado y el titular se va a decidir en dos minutos, cuando un texto bueno lleva semanas publicado sin que nadie lo abra, o cuando tienes datos de clics de titulares anteriores y quieres aprender algo de ellos en vez de seguir a ojo.

## Para qué sirve

El titular suele escribirse al final, con prisa, y casi siempre sale de la introducción, que es la parte más genérica del artículo. El resultado es un título que podría llevar el texto de cualquier competidor.

Hecho a mano, lo habitual es escribir tres opciones que son la misma frase con sinónimos. Con un prompt suelto salen veinte titulares correctos y vacíos, llenos de "guía definitiva" y "todo lo que necesitas saber", y muchos prometen cosas que el artículo no dice porque el modelo no lo ha leído con atención. Y el primer párrafo se queda como estaba, aunque el titular nuevo prometa otra cosa.

Con los datos pasa algo parecido. Se compara el CTR de un titular en segunda posición con otro en octava, o el de una newsletter con el de búsqueda, y se saca una conclusión que no aguanta. O se copian las palabras del titular que funcionó, cuando lo que se podía aprender era el ángulo.

## Cómo trabaja

Primero lee el texto y escribe en una frase qué se lleva el lector si llega al final, junto con las pruebas concretas que contiene: un dato, un caso, una opinión que choca con lo habitual. Todos los titulares salen de ahí. Si esa frase no se puede escribir, la skill lo dice antes de generar nada, porque el problema está en el texto.

Después sitúa el canal. Quien busca en Google ya tiene una pregunta; quien abre una newsletter o hace scroll en LinkedIn no buscaba nada. Lo que gana en uno no gana en el otro.

Si hay datos de clics, los lee con reglas: mismo canal, posiciones parecidas, suficientes impresiones, y patrones de ángulo en vez de palabras sueltas.

Luego genera entre seis y nueve titulares con ángulos distintos (resultado, problema, dato, opinión contraria, pregunta del comprador, método, error frecuente, segmento) y siempre uno descriptivo plano que hace de control. Cada uno lleva su propio párrafo de apertura, que continúa la promesa en vez de repetirla. Al final descarta lo que el texto no cumple, puntúa el resto con la misma rúbrica, con la fidelidad al texto pesando doble, y recomienda una opción y una alternativa para probar.

El orden importa: sin promesa clara no hay titular honesto, y sin canal no hay forma de saber cuál de los buenos conviene.

## Un ejemplo

```text
Usa la skill de titulares y primeros párrafos alternativos.

Texto: te pego abajo el artículo sobre cómo reducir el plazo
de cobro a clientes industriales. Incluye una tabla con
nuestros plazos medios por sector y un caso de un cliente.

Lector: directores financieros de pymes industriales en
España. Conocen el problema, no conocen nuestro método.

Canal: blog con tráfico de búsqueda y la newsletter mensual.

Objetivo: que lean hasta la tabla y descarguen la plantilla.

Datos: te paso un CSV de Search Console con los títulos de
los últimos quince artículos, impresiones, clics y posición.
```

Lo que devuelve es una ficha con la promesa del texto y las suposiciones marcadas, lo que dicen o no dicen los datos de clics, una tabla con cada titular, su ángulo, para quién funciona, su canal, su riesgo y su puntuación, los párrafos de apertura numerados, la recomendación con su versión para búsqueda y para newsletter, las opciones descartadas con su motivo y lo que el autor tiene que verificar.

## Cuándo no usarla

No arregla un artículo flojo. Si el texto no tiene nada concreto que prometer, un titular mejor solo consigue más lectores decepcionados; antes conviene una [revisión editorial](/skills/revision-editorial-con-comentarios).

Si lo que necesitas es reescribir los titles y meta descripciones de muchas URLs a la vez a partir de su CTR, usa la skill de [titles y metas](/skills/optimizar-titles-metas), que trabaja por lotes.

Para la primera línea de un post de LinkedIn que no enlaza a ningún artículo, la skill de [ganchos para LinkedIn](/skills/ganchos-post-linkedin) encaja mejor.

Y no promete resultados. Entrega opciones con criterio y una forma honesta de probarlas, no una subida garantizada de clics.
