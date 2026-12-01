---
title: "Cómo saber si un influencer tiene seguidores falsos: skill"
description: "Cómo auditar la audiencia de un creador antes de pagarle: una skill que recalcula su engagement, lee comentarios y mide cuánta audiencia está en tu mercado."
nombre: "Auditoría de audiencia falsa de un perfil"
tema: influencers
pubDate: 2026-12-02
necesita:
  - "El media kit del creador, pegado tal cual"
  - "Capturas de sus estadísticas: audiencia por país, edad y crecimiento"
  - "Métricas de sus últimas 10 a 15 publicaciones"
  - "Comentarios en bruto de tres publicaciones"
  - "Tu mercado objetivo y lo que te pide cobrar"
entrega: "Un dictamen de seguir, pedir datos o descartar, con las tasas de interacción recalculadas publicación a publicación, la comparación entre lo declarado y lo capturado, el análisis de comentarios por tipo, el porcentaje de audiencia dentro de tu mercado y el precio recalculado sobre esa audiencia."
herramientas: ["Media kit del creador", "Capturas de estadísticas del perfil", "Comentarios de las publicaciones", "Hoja de cálculo"]
preguntas:
  - p: "¿Se puede demostrar que un influencer ha comprado seguidores?"
    r: "Desde fuera, no. Lo que sí se demuestra es que sus números no son coherentes entre sí: likes que no encajan con el alcance, comentarios genéricos de las mismas cuentas o audiencia concentrada en países donde no publica. La skill nunca afirma que haya comprado nada, describe qué no cuadra y qué falta por comprobar."
  - p: "¿Qué tasa de engagement es normal en un influencer?"
    r: "No hay una cifra universal, y desconfía de quien te dé una: cambia por plataforma, formato, tamaño de cuenta y sector. La skill compara contra la mediana del propio perfil, contra la dispersión entre sus publicaciones y contra los otros candidatos del mismo tamaño que estés evaluando."
  - p: "¿Sirve si el creador solo me manda el media kit en PDF?"
    r: "Sirve, pero el dictamen sale incompleto y la skill lo dice. Con el media kit solo se revisan las incoherencias del documento. Para el resto hacen falta capturas con el periodo visible y los comentarios en bruto, y la skill te deja el mensaje escrito para pedirlos."
  - p: "¿Qué hago si un perfil tiene audiencia falsa pero me interesa igual?"
    r: "Recalcular el precio sobre la audiencia real de tu mercado y negociar desde ahí, o hacer una colaboración pequeña de prueba con enlace propio y medirla en tu lado. Una publicación pagada barata dice más que cualquier auditoría hecha desde fuera."
---

Esta skill audita la audiencia de un creador antes de que le pagues, a partir de su media kit, de capturas de sus estadísticas y de los comentarios de sus últimas publicaciones. Para saber si un influencer tiene seguidores falsos no mira el número de seguidores: recalcula sus tasas de interacción desde los datos crudos, busca incoherencias entre lo que declara y lo que enseña, clasifica los comentarios uno a uno y mide qué parte de su audiencia está de verdad en tu mercado.

Compensa cuando ya tienes dos o tres candidatos y vas a firmar, cuando un media kit trae cifras que parecen demasiado buenas, o cuando una campaña anterior llegó a mucha gente y no movió nada.

## Para qué sirve

El fraude de audiencia no suele ser un perfil entero falso. Suele ser un perfil real con los números maquillados: unos miles de seguidores comprados hace año y medio, likes contratados en cada publicación, un grupo de intercambio que comenta en los primeros minutos, o una audiencia que nunca fue de tu país. El media kit, que lo escribe el propio creador, enseña justo lo que tapa eso.

Hecho a mano se cae por tres sitios. El primero es mirar el porcentaje de engagement que viene en el documento sin recalcularlo: casi siempre sale de las mejores publicaciones, no de las últimas quince. El segundo es confundir volumen con coherencia, cuando lo que delata una audiencia comprada no es el tamaño de las cifras sino su forma: likes idénticos semana tras semana, alcance bajísimo con interacción alta, cero guardados. El tercero es no abrir los comentarios, que es donde está la prueba más barata de todas.

Con un prompt suelto pasa algo peor. El asistente no tiene los datos, así que te devuelve una lista genérica de señales y, si le preguntas por umbrales, se inventa un porcentaje de engagement "normal" que suena creíble y no lo es.

## Cómo trabaja

El orden existe para que ninguna conclusión se apoye en un dato sin fecha.

Primero inventaría cada dato con su origen y su periodo, y marca si está capturado, declarado, observado o calculado por ti. Los media kits mezclan periodos sin avisar, y ese inventario es lo que lo deja a la vista.

Después recalcula las tasas publicación a publicación, por seguidores y por alcance, y trabaja con la mediana en vez de con la media para que un vídeo que explotó no arrastre el análisis. Luego mira la forma de las cifras: dispersión entre publicaciones, comentarios por cada cien likes, guardados y compartidos, y escalones en la curva de seguidores que nadie explique.

A continuación lee los comentarios y los clasifica en específicos, genéricos, spam y fuera de idioma, contando siempre cuántos ha revisado. Cruza la geografía declarada con la de quien comenta y con el idioma del contenido, y recalcula el precio sobre la audiencia que sí está en tu mercado.

Cierra con un dictamen de tres opciones, seguir, pedir datos o descartar, con la evidencia al lado de cada señal. Una señal suelta nunca basta: hacen falta varias que se refuercen entre bloques distintos.

## Un ejemplo

```text
Usa la skill de auditoría de audiencia falsa de un perfil.

Te pego el media kit de una creadora de Instagram que habla de
logística y comercio exterior, cuatro capturas de sus estadísticas
(países, edades, crecimiento a 90 días y alcance del mes) y las
métricas de sus últimas 14 publicaciones. También te paso los 25
primeros comentarios de tres posts, copiados tal cual. Vendemos
software de gestión de almacén en España y Portugal, y nos pide
2.500 euros por un reel más tres stories.
```

Lo que devuelve es la tabla de cada métrica con su origen y su periodo, la tabla por publicación con las dos tasas recalculadas y sus medianas, la comparación entre lo que declara el media kit y lo que sale de los datos, el reparto de comentarios por tipo con ejemplos literales, el porcentaje de audiencia dentro de España y Portugal con el precio recalculado sobre esa parte, la tabla de señales con su fuerza y la posible explicación de cada una, y el mensaje listo para pedirle lo que falta. Si el perfil pasa el filtro, el siguiente paso es [qué negociar además del precio](/blog/cuanto-cobra-un-creador-y-que-negociar).

## Cuándo no usarla

Si todavía no tienes candidatos, esto llega tarde: empieza por [buscar microinfluencers de tu nicho](/skills/buscar-microinfluencers-nicho-b2b) y audita después. Si el creador no te pasa ninguna captura y solo tienes un PDF de diseño, el dictamen se queda en las incoherencias del documento, y la skill te lo dirá en vez de rellenar los huecos.

Tampoco sirve para decidir si ese creador le habla a tu comprador: eso es encaje, no fraude, y se mira antes, cuando toca [auditar al creador en conjunto](/blog/auditar-un-creador-antes-de-pagar). Y si el presupuesto es pequeño, muchas veces sale más a cuenta saltarse la auditoría larga y hacer una colaboración de prueba medida con enlace propio.
