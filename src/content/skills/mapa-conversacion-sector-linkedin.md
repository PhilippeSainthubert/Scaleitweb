---
title: "Cómo analizar lo que publica la competencia en LinkedIn: skill"
description: "Skill que agrupa los posts de LinkedIn de competidores y referentes de tu sector en temas saturados, huecos y ángulos libres para posicionarte."
nombre: "Mapa de conversación del sector en LinkedIn"
tema: linkedin
pubDate: 2026-12-14
necesita:
  - "Entre 30 y 150 posts pegados, con autor y fecha"
  - "Quién es cada autor: competidor, referente, medio"
  - "Qué vende tu empresa y a quién"
  - "Qué puedes demostrar: datos, casos, experiencia"
  - "Opcional: preguntas de clientes y comentarios de los posts"
entrega: "Una tabla de temas con su estado (saturado, disputado, poco tocado o ausente), los huecos separados por demanda y entre 3 y 5 ángulos libres con su postura, su prueba y tres ideas de post cada uno."
herramientas: ["Posts de competidores copiados", "Listas de referentes", "Búsquedas de LinkedIn"]
preguntas:
  - p: "¿Cuántos posts necesito para que el mapa sirva?"
    r: "Con menos de 30 posts o menos de 5 autores la skill hace una primera lectura y lo avisa, pero no da para decidir una línea editorial. Lo razonable es entre 60 y 150 posts de los últimos 3 a 6 meses."
  - p: "¿Puede buscar ella los posts de la competencia?"
    r: "No. Trabaja solo con lo que pegas, y te recuerda que ese corpus depende de tu red y de tus búsquedas. Así no hay posts inventados ni resúmenes de perfiles que no ha leído."
  - p: "¿Qué diferencia hay entre un tema libre y un ángulo libre?"
    r: "Un tema libre es una pregunta que casi nadie responde. Un ángulo libre puede estar dentro de un tema muy tratado: si todos opinan y nadie aporta datos, o todos defienden lo mismo, la forma de entrar es el hueco."
  - p: "¿Compara el alcance de mis competidores?"
    r: "No. La interacción depende del tamaño de la red de cada autor, así que la skill solo usa las métricas como orientación dentro de un mismo autor y presta más atención a las preguntas sin respuesta en los comentarios."
---

Para analizar lo que publica la competencia en LinkedIn, esta skill toma una selección de posts de competidores y referentes del sector, los agrupa por la pregunta de fondo que responde cada uno y te dice qué temas están saturados, cuáles se discuten y cuáles casi nadie toca. Al final te propone entre 3 y 5 ángulos libres que puedes ocupar con lo que tu empresa ya puede demostrar.

Compensa antes de fijar o revisar la línea editorial de LinkedIn, cuando tienes la sensación de que todo el sector dice lo mismo y no sabes por dónde entrar, o cuando el fundador quiere publicar y no hay acuerdo sobre de qué hablar.

## Para qué sirve

Mirar a la competencia en LinkedIn suele acabar de dos maneras. O se hace scroll por los perfiles y se saca una impresión vaga ("todos hablan de IA"), o se copian los formatos que parecen funcionar. Ninguna de las dos te dice dónde hay sitio.

Hecho a mano, los fallos se repiten. Se agrupa por palabra y no por pregunta, de modo que dos posts que dicen lo mismo con otras palabras cuentan como temas distintos. Un autor que publica a diario hace parecer dominante su tema favorito. Y se da por hueco cualquier cosa de la que nadie habla, sin preguntarse si alguien quiere leerla.

Con un prompt suelto aparece otro problema: el asistente rellena con lo que "se suele publicar en el sector", que se inventa, y propone ángulos que suenan bien pero que tu empresa no puede sostener con ninguna prueba.

## Cómo trabaja

Primero limpia el corpus: quita reposts sin opinión y anuncios de empleo, cuenta posts por autor y señala si uno solo pesa demasiado o si una noticia concentra media muestra. También te recuerda que lo que has pegado es lo que tú has visto, no todo lo que se publica.

Después etiqueta cada post con la pregunta de fondo, la postura del autor, el tipo de prueba que aporta, el formato y a quién habla. Es el paso que permite todo lo demás: sin la pregunta y la postura solo puedes contar temas, no ver huecos.

Con eso agrupa en 8 a 15 temas y clasifica cada uno como saturado, disputado, poco tocado o ausente, con un estado intermedio muy útil: temas saturados en los que todos entran igual, por ejemplo con pura opinión y sin un solo dato. Ahí el hueco es el ángulo, no el tema.

Luego separa los huecos con demanda (aparecen en preguntas de clientes, objeciones o comentarios sin contestar) de los que no tienen ninguna señal y de los que tu empresa no puede ocupar por falta de pruebas. Solo al final construye los ángulos, y cada uno pasa tres filtros: que puedas demostrarlo, que dé para al menos seis posts y que lleve hacia lo que vendes. El orden importa porque un ángulo elegido antes de ver el mapa suele ser el que ya usan tres competidores.

Lo que sale encaja como punto de partida para [definir los pilares de contenido](/skills/pilares-contenido-linkedin), y los temas disputados son buen material para [posts de opinión con postura propia](/skills/post-opinion-contraria).

## Un ejemplo

```text
Usa la skill de mapa de conversación del sector en LinkedIn.

Te pego 84 posts de los últimos cuatro meses, con autor y fecha.
Son de 4 competidores directos (dos empresas y sus fundadores),
3 consultores que publican mucho sobre el sector y 2 directores
de operaciones de empresas que podrían ser clientes.

Vendemos software de planificación de turnos para cadenas de
clínicas. Podemos demostrar: datos agregados de uso de nuestros
clientes, tres casos con nombre y la experiencia del fundador,
que fue gerente de clínica diez años.

También te paso las 15 preguntas que más nos hacen en las demos.
```

Lo que devuelve es la ficha del corpus con lo descartado y los sesgos, la tabla de temas ordenada por número de autores con su estado, una línea por autor con lo que defiende, la tabla de huecos con la señal de demanda de cada uno y los ángulos propuestos, cada uno con su postura, la prueba que lo sostiene, el formato recomendado y tres ideas de post. Cierra con lo que no se puede concluir con ese corpus.

## Cuándo no usarla

Si tienes menos de 30 posts o menos de 5 autores, el mapa es una primera lectura y poco más. Tampoco sirve para medir quién tiene más alcance o qué competidor funciona mejor en LinkedIn: las métricas de cada autor dependen de su red y no son comparables.

Si lo que quieres es analizar sus anuncios, no su contenido orgánico, usa el [análisis de anuncios de la competencia](/skills/auditoria-anuncios-competencia). Y si todavía no tienes claro qué puedes demostrar, el mapa te dirá dónde hay sitio pero no podrá proponerte ángulos que aguanten: ese trabajo va antes.
