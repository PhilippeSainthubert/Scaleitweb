---
title: "Prompt para escribir posts de LinkedIn B2B de un directivo: skill"
description: "Skill que convierte notas de voz, opiniones y anécdotas de un directivo en un lote de posts de LinkedIn con su forma de hablar y sin cierres de manual."
nombre: "Posts de LinkedIn para un directivo"
tema: contenido
pubDate: 2026-12-10
necesita:
  - "Transcripción de notas de voz o de una entrevista"
  - "Entre 5 y 10 posts escritos por la propia persona"
  - "Cargo, empresa y a quién quiere llegar"
  - "Cuántos posts quiere en el lote"
  - "Temas, clientes o nombres vetados, si los hay"
entrega: "Un lote de posts listos para revisar y publicar en el perfil de la persona, con su ficha de voz, el inventario de material usado, lo que hay que confirmar antes de publicar y preguntas para la próxima entrevista si el material no daba para más."
herramientas: ["Notas de voz o entrevista", "Posts anteriores de la persona"]
preguntas:
  - p: "¿Por qué un prompt suelto para escribir posts de LinkedIn B2B da textos que suenan a IA?"
    r: "Porque le das un tema y no material. Sin opiniones, anécdotas ni datos de la persona, el asistente rellena con lo que diría cualquiera y lo cierra con una moraleja. La skill no escribe un post sin una pieza concreta sacada de la transcripción."
  - p: "¿Qué pasa si el directivo no ha publicado nunca?"
    r: "La skill usa la transcripción como única fuente de voz y lo avisa al principio. Funciona, pero con menos precisión: tras el primer lote publicado conviene volver a pasarle esos posts como muestra."
  - p: "¿Cuánto material hace falta para un lote?"
    r: "Depende de lo que diga la persona, no de los minutos. Si tras descartar lo genérico quedan menos piezas que posts pedidos, la skill entrega menos posts y te da las preguntas para la siguiente entrevista en lugar de rellenar."
  - p: "¿Puede publicar los posts directamente?"
    r: "No. Entrega el lote con las frases añadidas marcadas entre corchetes y una lista de cifras y menciones que la persona tiene que confirmar. El post sale con su nombre: lo lee entero antes."
---

Esta skill escribe un lote de posts de LinkedIn para el perfil personal de alguien del equipo, normalmente un CEO, un fundador o un director comercial, a partir de lo que esa persona ha dicho de verdad en notas de voz o en una entrevista. Si buscas un prompt para escribir posts de LinkedIn B2B que no suenen a plantilla, la diferencia no está en el prompt sino en el orden: primero se saca su forma de hablar y su material, y solo después se escribe.

Compensa cuando una persona del equipo tiene criterio y cosas que contar, pero no tiene tiempo de sentarse a escribir, y alguien (tú, un compañero o una agencia) hace de ghostwriter con sus audios.

## Para qué sirve

El problema habitual no es que falten ideas, es que los posts del directivo acaban sonando a cualquier otro directivo. Se le pide a un asistente "un post sobre liderazgo comercial" y sale un texto correcto, con un gancho de manual, tres frases cortas en lista y un "¿y tú qué opinas?" al final. La persona lo lee, no se reconoce, lo reescribe entero o, peor, lo publica tal cual.

Hecho a mano por un ghostwriter pasa algo parecido con el tiempo: el redactor impone su estilo, suaviza las opiniones que podían molestar y convierte "más o menos el doble" en "un 100% más". Las tres cosas restan credibilidad, y la última puede meter a la persona en un lío.

Con un prompt suelto, además, el asistente no tiene forma de distinguir una opinión propia de un tópico. Si no le das material, lo inventa.

## Cómo trabaja

La skill sigue seis pasos y el orden importa:

1. **Ficha de voz**: longitud de frase, cómo abre, palabras que repite, lo que nunca hace. Sale de sus posts anteriores y de la transcripción, y cuando chocan manda la voz hablada, porque los posts antiguos pueden estar retocados por otros.
2. **Inventario de material**: cada opinión discutible, anécdota con detalle, dato con fuente y error o cambio de opinión, con la cita literal. Lo que podría firmar cualquier competidor se descarta.
3. **Reparto del lote**: una idea por post, tipos mezclados y un objetivo para cada uno (que respondan, que guarden o que recuerden).
4. **Redacción**: arranca con la frase más fuerte de la persona y termina donde termina la idea, sin moraleja, sin "sígueme para más" y sin la pregunta genérica pegada al final.
5. **Pasada de voz**: cada post contra la ficha, y toda frase que no sale del material queda marcada entre corchetes.
6. **Revisión de riesgos**: cifras, clientes, terceros y críticas que la persona tiene que confirmar.

Se hace en este orden porque escribir antes de tener el inventario es lo que produce posts de relleno. Si el material no llega para el lote que pediste, la skill entrega menos posts y te da las preguntas para la próxima entrevista. Para las primeras líneas de cada post puedes apoyarte después en la skill de [ganchos para posts de LinkedIn](/skills/ganchos-post-linkedin), y para revisar el lote antes de enviarlo, en el [detector de texto que suena a IA](/skills/detector-texto-que-suena-a-ia).

## Un ejemplo

```text
Usa la skill de posts de LinkedIn para un directivo.

Es la directora comercial de una empresa de software de
gestión para despachos profesionales. Quiere llegar a socios
de despachos medianos en España. Te pego la transcripción de
dos notas de voz de unos 15 minutos cada una y seis posts
que escribió ella el año pasado. Quiero 6 posts. No se puede
nombrar a ningún cliente ni hablar de precios.
```

Lo que devuelve es la ficha de voz con ejemplos literales de cómo escribe, el inventario de piezas con su cita y las descartadas, el plan del lote, los posts listos para pegar con las frases añadidas entre corchetes y la lista de lo que ella debe confirmar. Si las notas solo daban para cuatro posts con sustancia, entrega cuatro y las preguntas para sacar el resto.

## Cuándo no usarla

Si no hay material de la persona, ni audios ni entrevista, no la uses para escribir: úsala solo para sacar el guion de preguntas y entrevistarla primero. Si lo que quieres es reciclar un artículo o un webinar en posts, el punto de partida es otro y la skill de [reciclar contenido largo en posts de LinkedIn](/skills/repurpose-contenido-a-linkedin) encaja mejor. Tampoco decide la estrategia: qué pilares toca la persona y con qué frecuencia publica conviene tenerlo resuelto antes. Y si la persona no quiere leer sus posts antes de que salgan, el problema no lo arregla ninguna skill.
