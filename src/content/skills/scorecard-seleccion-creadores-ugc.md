---
title: "Cómo elegir creadores de contenido UGC: skill de scorecard"
description: "Cómo elegir creadores de contenido UGC: una skill que puntúa a cada candidato con pesos según tu objetivo y decide a quién contratar, probar o descartar."
nombre: "Scorecard para elegir creadores de UGC"
tema: influencers
pubDate: 2026-12-02
necesita:
  - "Para qué usarás el contenido: tus anuncios o su canal"
  - "Lista de candidatos con su enlace, idealmente cuatro o más"
  - "Las métricas que tengas de cada uno, aunque estén incompletas"
  - "Dos a cuatro ejemplos de contenido por candidato"
  - "Qué pide cada uno y qué incluye ese precio"
  - "Tu producto, tu comprador y el presupuesto de la campaña"
entrega: "Una tabla de puntuación ponderada con la nota de cada candidato criterio a criterio, su coste por pieza utilizable y una decisión de contratar, probar o descartar. Además, el reparto del presupuesto entre una apuesta principal y varias pruebas pequeñas."
herramientas: ["Hoja de cálculo", "Portfolios y media kits de los creadores", "Perfiles públicos de los candidatos"]
preguntas:
  - p: "¿Cuántos creadores de UGC hacen falta para que el scorecard sirva?"
    r: "Cuatro como mínimo. Con dos o tres, las notas relativas de precio y de calidad no separan nada y acabas poniendo números a una decisión que ya habías tomado. Si solo tienes dos candidatos, la skill te lo dice y recomienda ampliar la lista antes de puntuar."
  - p: "¿Importa el número de seguidores si el contenido es para mis anuncios?"
    r: "Casi nada. Si vas a publicar tú el contenido en tus campañas, lo que compras es material: calidad de ejecución, encaje con el producto y derechos de uso. Por eso la skill reparte los pesos según el modo de uso y deja el encaje de audiencia en un peso mínimo cuando el creador no publica."
  - p: "¿Qué hago con un candidato que puntúa alto pero tiene pocos datos?"
    r: "Va a la banda de probar, no a la de contratar. La skill marca la confianza de cada fila y baja a prueba cualquier nota alta que se apoye sobre todo en lo que declara el propio creador. Una colaboración pequeña y medida cuesta menos que descubrirlo con el presupuesto entero comprometido."
  - p: "¿Puedo cambiar los pesos de los criterios?"
    r: "Sí, y conviene adaptarlos a tu caso, pero antes de ver a los candidatos. Si los tocas después de ver las notas, estás justificando una preferencia. La skill fija los pesos en el primer paso y, si hay que cambiarlos, obliga a explicar el motivo y a enseñar las dos versiones."
---

Esta skill convierte una lista de candidatos a creador de UGC en una tabla de puntuación ponderada con una decisión por nombre: contratar, probar o descartar. Para elegir creadores de contenido UGC no compara portfolios a ojo: fija primero cuánto pesa cada criterio según para qué vas a usar el contenido, aplica filtros eliminatorios, puntúa con anclajes escritos, recalcula el precio por pieza utilizable y reparte el presupuesto entre una apuesta y varias pruebas.

Compensa cuando tienes entre cuatro y quince candidatos sobre la mesa, cuando hay varias personas opinando y cada una mira una cosa distinta, o cuando el presupuesto solo da para dos o tres contrataciones y hay que justificar cuáles.

## Para qué sirve

Elegir creadores a ojo falla por un motivo concreto: cada candidato gana en algo. Uno graba precioso pero habla de otro tema, otro tiene justo tu audiencia pero el audio es malo, un tercero es barato y no cede derechos para anuncios. Sin pesos declarados, gana el que viste el último o el que mejor escribe los correos.

Hecho a mano se rompe por tres sitios. El primero es no distinguir el modo de uso: si el contenido lo vas a publicar tú en tus campañas, su audiencia da casi igual y lo que compras es material, pero casi todas las comparativas siguen ordenando por seguidores. El segundo es comparar precios brutos, cuando lo comparable es el coste por pieza que de verdad puedes publicar, con los extras que no venían en la tarifa. El tercero es dejar los criterios eliminatorios para el final, y descubrir cuando ya has elegido que el ganador no cede los derechos el tiempo que necesitas.

Con un prompt suelto sale un ranking sin método: notas que no se pueden auditar, criterios que cambian entre candidato y candidato, y a veces cifras de engagement inventadas para rellenar las celdas vacías.

## Cómo trabaja

El orden está pensado para que nadie pueda mover la regla a mitad de partido.

Primero fija los pesos sobre el objetivo, antes de mirar a ningún candidato, con un reparto de partida distinto según si el contenido va a tus anuncios o al canal del creador, y con un tope por criterio para que uno solo no decida por los demás.

Después normaliza los datos y marca el origen de cada uno: capturado, declarado, observado o calculado. Esa marca da el nivel de confianza de la fila, que viaja hasta la decisión final. Luego pasa los eliminatorios, que son binarios y van antes de la nota, porque una media alta no compensa un derecho de uso que caduca antes que tu campaña.

Solo entonces puntúa, de 0 a 3, con los anclajes escritos al lado para que la nota sea reproducible por otra persona. Recalcula el precio en coste por pieza utilizable y, si procede, por mil de audiencia útil, sumando aparte lo que no venía en la tarifa. Traduce la ponderada a tres bandas y cierra componiendo la cartera, porque los cinco primeros de la tabla suelen ser cinco perfiles clonados.

## Un ejemplo

```text
Usa la skill de scorecard para elegir creadores de UGC.

Vendemos un software de control horario para empresas de
30 a 200 empleados en España. Quiero vídeos para nuestras
campañas de Meta e Instagram, publicados desde nuestra cuenta,
aunque dos de los candidatos también podrían publicar en la suya.

Te paso siete candidatos con su enlace, lo que me ha mandado
cada uno (media kit o captura), tres ejemplos de vídeo por
persona y su tarifa con lo que incluye. Presupuesto total:
6.000 euros para el trimestre.
```

Lo que devuelve es la tabla de pesos con su justificación, la tabla de datos con el origen de cada cifra, quién cae por eliminatorio y por qué, el scorecard con la nota de cada criterio y la ponderada sobre 100, la tabla de precios con el coste por pieza utilizable y los extras, el reparto del presupuesto entre una apuesta y dos pruebas, y el mensaje para pedir a cada candidato lo que falta. Si alguna tarifa te parece alta, el siguiente paso es ver [qué se negocia además del precio](/blog/cuanto-cobra-un-creador-y-que-negociar).

## Cuándo no usarla

Si todavía no tienes la lista, esto llega pronto: empieza por [buscar microinfluencers de tu nicho](/skills/buscar-microinfluencers-nicho-b2b) y puntúa después. Con dos candidatos tampoco aporta, porque las notas relativas dejan de separar.

Tampoco sustituye a la comprobación de que una audiencia es real: el scorecard puntúa lo que le das, y si lo que le das viene de un media kit, la nota hereda esa fragilidad. Cuando un perfil vaya a publicar en su canal y las cifras sean buenas de más, pasa antes por la [auditoría de audiencia falsa](/skills/auditoria-audiencia-falsa-influencer). Y si vas a contratar a una sola persona para una prueba de 300 euros, el método completo es más caro que la decisión: mira los ejemplos de contenido, pide los derechos por escrito y lanza.
