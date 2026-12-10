---
title: "Cómo analizar la SERP de una keyword: skill de análisis SERP"
description: "Skill que analiza la primera página de Google para una keyword y decide qué tipo de página, formato, profundidad y ángulo necesitas para competir."
nombre: "Análisis de SERP y ángulo diferencial"
tema: seo
pubDate: 2026-12-10
necesita:
  - "La keyword, el país y el idioma"
  - "Los resultados de la primera página, pegados en orden"
  - "El texto de los tres a cinco primeros resultados"
  - "Qué vende la empresa, a quién y su dominio"
  - "Opcional: export de Search Console de la consulta"
entrega: "Un veredicto con tipo de página, formato, profundidad mínima, ángulo diferencial y viabilidad, apoyado en la tabla de la SERP, la matriz de subtemas y las debilidades de los que rankean."
herramientas: ["Resultados de búsqueda pegados", "Contenido de competidores", "Search Console"]
preguntas:
  - p: "¿Cómo se analiza la SERP de una keyword?"
    r: "Clasificando los diez resultados por tipo de sitio y de página, leyendo los elementos que acompañan a los resultados (fragmento destacado, preguntas, respuesta de IA, vídeos) y comparando qué subtemas cubren los primeros. El tipo de página que domina te dice qué hay que construir; lo que ninguno resuelve te da el ángulo."
  - p: "¿Por qué la skill pide los resultados pegados en vez de buscarlos ella?"
    r: "Porque la SERP cambia con el país, el dispositivo y el historial, y muchos asistentes no pueden buscar o lo hacen desde otra ubicación. Con los resultados pegados, todo el análisis se apoya en lo que tú ves y nada se reconstruye de memoria."
  - p: "¿Me dice cuántas palabras tiene que tener el artículo?"
    r: "No. Mide la profundidad en subtemas resueltos y en nivel de concreción: qué cubren tres o más competidores, que es obligatorio, y qué no cubre ninguno, que puede ser tu diferencial."
  - p: "¿Sirve si no tengo herramientas SEO de pago?"
    r: "Sí. No estima volúmenes ni dificultades: juzga la viabilidad con señales que se ven en la propia SERP y, si los tienes, con tus datos de Search Console."
---

Esta skill analiza la SERP de una keyword, es decir, los resultados que hoy ocupan la primera página, y decide qué página tienes que construir para competir con ellos: tipo, formato, profundidad mínima y ángulo diferencial. Tú pegas los resultados y el texto de los primeros competidores, y la skill devuelve un veredicto razonado, con la viabilidad de la keyword incluida.

Compensa justo antes de encargar o escribir una página nueva para una keyword que importa, sobre todo cuando no está claro si toca un artículo, una página de servicio o una comparativa.

## Para qué sirve

El error más caro en SEO no es escribir mal, es construir el tipo de página equivocado. Si la primera página está llena de páginas de servicio y tú publicas una guía, da igual lo buena que sea. Y si ya tienes una URL en posición 12 para esa consulta, lo que toca es mejorarla, no crear otra que compita con ella.

Hecho a mano o con un prompt suelto, el análisis suele fallar por los mismos sitios. Se mira el título de los resultados y no su contenido, así que una "guía" que en realidad es una página de venta cuenta como artículo. Se ignoran los elementos de la SERP, cuando un fragmento destacado en forma de tabla o una respuesta de IA cambian por completo qué conviene ofrecer. Se confunde profundidad con extensión y se acaba escribiendo más largo que el primero sin cubrir lo que falta. Y el asistente, si no tiene los resultados delante, se los inventa con total seguridad.

## Cómo trabaja

El orden va de lo que no se puede discutir a lo que se puede elegir.

Primero, la ficha de cada uno de los diez resultados: tipo de sitio, tipo de página, formato, fecha y a qué público habla. Con eso se decide la intención dominante con umbrales explícitos: si siete o más resultados son del mismo tipo, ese es el tipo de página que hay que hacer, aunque no sea lo que tenías pensado.

Después, los elementos de la SERP. Cada uno se traduce en una decisión: la forma del fragmento destacado marca la forma de un bloque de tu página, las preguntas relacionadas son candidatas a secciones, y una respuesta de IA arriba obliga a ofrecer lo que una respuesta corta no da.

Luego, la profundidad mínima, con una matriz de subtemas por competidor. Lo que cubren tres o más es obligatorio; lo que no cubre ninguno es candidato a diferencial.

Con eso ya se puede juzgar la viabilidad sin inventar métricas de autoridad: qué tipo de sitios ocupan el top, si hay foros o páginas antiguas, y qué dice Search Console si ya tienes impresiones para esa consulta. Si hay una URL propia en segunda página, la recomendación cambia a mejorarla, y para eso encaja la [skill de oportunidades en posiciones 4 a 20](/skills/oportunidades-posicion-4-20).

El ángulo diferencial va al final a propósito: tiene que respetar la intención, cubrir los mínimos y aportar algo que ningún resultado da y que la empresa puede sostener. Si quieres desarrollar ese ángulo hasta un esquema completo con sus pruebas, el siguiente paso es la [skill de esquema de artículo con ángulo propio](/skills/esquema-articulo-con-angulo-propio).

## Un ejemplo

```text
Usa la skill de análisis de SERP.

Keyword: "software de control horario para empresas"
País: España. Idioma: español.

Te pego los diez resultados orgánicos con título, URL y
fragmento, en orden. Arriba había anuncios y un bloque de
preguntas relacionadas, que también te pego.

Abajo va el texto completo de los cuatro primeros.

Vendemos un software de control horario para empresas de
50 a 500 empleados con turnos. Dominio: ejemplo.es.
Adjunto el export de Search Console de las consultas que
contienen "control horario".
```

Lo que devuelve es un veredicto de cinco líneas (tipo de página, formato, profundidad mínima, ángulo y viabilidad), la tabla de la SERP con la clasificación de cada resultado, qué implica cada elemento de la página de resultados, la matriz de subtemas, las debilidades comunes de los competidores con el resultado que muestra cada una, un ángulo principal con uno alternativo y los descartados, la lectura de Search Console y lo que queda pendiente de verificar.

## Cuándo no usarla

No sustituye al brief. Te dice qué página hacer y desde qué ángulo, pero no define la estructura completa, los enlaces del cluster ni los datos on-page. Para eso está el brief SEO que se explica en la [skill de SEO para IA](/blog/skill-seo-para-ia).

No sirve para comparar muchas keywords a la vez ni para elegir cuáles atacar de una lista: analiza una SERP en profundidad. Tampoco da números de volumen ni de dificultad, y no puede adivinar una SERP que no le pegues. Si solo le das títulos y URLs, el formato y la profundidad quedarán pendientes.

Y es una foto: los resultados cambian. Si pasan meses entre el análisis y la publicación, conviene repetirlo.
