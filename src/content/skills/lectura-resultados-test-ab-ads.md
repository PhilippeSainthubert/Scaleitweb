---
title: "¿Mi test A/B es significativo? La skill que lo lee"
description: "Cómo saber si un test A/B de anuncios tiene resultados significativos: una skill que dicta si hay diferencia real, qué variante gana y con qué margen."
nombre: "Lectura de resultados de un test A/B"
tema: paid-social
pubDate: 2026-12-03
necesita:
  - "Números por variante: impresiones, clics, gasto y leads"
  - "Qué se cambió entre variantes y qué se mantuvo igual"
  - "Fechas de inicio y fin de cada variante"
  - "Qué cuenta como lead bueno y cuánto tarda ventas en saberlo"
  - "La regla de parada, si se escribió antes de lanzar"
entrega: "Un veredicto con la variante ganadora o el empate, la diferencia con su intervalo de confianza y la validez del test, más la tabla de resultados, el cálculo a la vista, el diagnóstico de en qué paso del embudo se produce la diferencia y el aprendizaje para el siguiente test."
herramientas: ["Export de resultados por variante", "Meta Ads", "LinkedIn Ads", "CRM"]
preguntas:
  - p: "¿Cuántos leads por variante hacen falta para que un test A/B sea significativo?"
    r: "No hay un número fijo, depende de lo distintas que sean las variantes. Como referencia, la incertidumbre de un recuento ronda 1,96 dividido entre la raíz de los eventos: con 25 leads el margen es de casi el 40% arriba y abajo. La skill calcula ese margen con tus cifras y te dice si la decisión aguanta."
  - p: "¿Puedo leer un test si una variante ha gastado mucho más que la otra?"
    r: "Sí, pero solo en tasas y en coste por resultado, nunca en totales. La skill lo marca como aviso de validez y, si las variantes convivían en el mismo conjunto de anuncios, explica que el reparto lo hizo la plataforma y baja el nivel de certeza del informe."
  - p: "¿Y si el ganador por CPL trae peores leads?"
    r: "Es lo habitual en B2B y la skill lo busca a propósito: recalcula la calidad solo sobre los leads que ya ha dado tiempo a calificar y, si el ganador por coste pierde por lead calificado, lo presenta como señal a vigilar en lugar de taparla con el CPL."
  - p: "¿Sirve para Meta Ads y LinkedIn Ads?"
    r: "Sí. El cálculo no depende de la plataforma, solo de los números por variante que pegues. Lo que cambia es el nombre de cada columna del export, y la skill trabaja con lo que le das sin inventarse informes ni menús."
---

Esta skill lee los resultados de un test A/B de anuncios y responde a la pregunta real: si la diferencia entre variantes es significativa o es ruido. A partir de las impresiones, clics, gasto y leads de cada variante calcula el intervalo de confianza de la diferencia, dicta quién gana o si hay empate, y marca cuándo el test directamente no se puede leer.

Compensa cuando el test ha terminado y la discusión del equipo es "pues la B va un 18% mejor" contra "ya, pero son doce leads". Y también cuando el que lo lanzó ya no está y lo único que queda es el export.

## Para qué sirve

Lo que suele fallar no es el cálculo, es lo de antes y lo de después.

Antes: nadie comprueba si hay test. Las variantes arrancaron con cinco días de diferencia, una cambió creatividad y destino a la vez, o convivían dentro del mismo conjunto de anuncios y fue la plataforma la que repartió las impresiones según lo que creía que iba a funcionar. Eso último no es asignación aleatoria, y una variante llega infradotada por diseño. Si no se dice, el informe parece riguroso y no lo es.

Después: se declara ganador por el porcentaje de mejora, sin intervalo. Con 20 y 28 leads, un CPL que parece un 20% mejor es perfectamente compatible con ser un 40% peor. El equipo escala la variante, el resultado no se reproduce y la conclusión que queda es que "los tests no sirven".

Y por el camino, el juez equivocado: decidir una prueba de oferta por CTR premia al anuncio que más curiosos trae, el patrón de [el CPL que engaña en ciclos de venta largos](/blog/cpl-enganoso-ciclos-largos). En B2B el ganador por coste por lead a veces es el perdedor por lead calificado, y eso solo se ve si se mira el CRM con el desfase correcto.

## Cómo trabaja

Primero comprueba que el test se puede leer: una sola variable, periodos solapados, reparto de gasto, entrega automática, cambios a mitad. Ese orden importa, porque calcular significancia sobre un test inválido solo le pone un decimal a una conclusión falsa.

Después elige la métrica que decide: la más profunda que tenga volumen suficiente, con las de arriba como diagnóstico. Comprueba el volumen con la incertidumbre del recuento antes de calcular nada, para no hacer aritmética fina sobre quince leads.

Solo entonces viene el cálculo: z sobre la métrica de decisión, con el umbral subido si hay tres o más variantes, y el intervalo de confianza en absoluto y en relativo. El intervalo manda sobre el z.

Y cierra con lo que casi nunca se hace: diagnosticar en qué paso del embudo aparece la diferencia, corregir la calidad por el desfase de calificación y escribir el aprendizaje al nivel de la hipótesis, no del archivo. "Gana el ángulo de ahorro de tiempo" sirve seis meses; "gana el vídeo 3" caduca cuando se cansa la audiencia.

## Un ejemplo

```text
Usa la skill de lectura de resultados de un test A/B.

Probamos dos ángulos de anuncio en LinkedIn, mismo público,
misma landing y mismo formulario. Las dos corrieron del 3 al
24 de noviembre con 40 euros al día cada una.

A (ahorro de tiempo): 61.400 impresiones, 338 clics,
840 euros, 22 leads.
B (coste de los errores): 58.900 impresiones, 402 clics,
840 euros, 28 leads.

Lead bueno es responsable de planta con reunión agendada.
Ventas tarda unos 10 días en calificarlo. Te paso también
el estado en el CRM de cada lead.
```

Devuelve el veredicto en tres líneas, la tabla por variante, las comprobaciones de validez, el z y el intervalo con las cifras sustituidas a la vista, dónde se produce la diferencia en el embudo y qué probar en el siguiente test.

## Cuándo no usarla

No diseña el test. Si aún no has lanzado, lo que necesitas es aislar la variable y calcular los días por adelantado con la skill de [diseño de test A/B en paid social](/skills/diseno-test-ab-anuncios-b2b), y volver aquí cuando haya datos.

No vale para tests de web. Un experimento de landing o de formulario reparte visitantes, no impresiones de subasta, y se lee con [dimensionado y lectura de un test A/B](/skills/calculo-muestra-test-ab).

Y no arregla la falta de volumen. Si el test terminó con una decena de leads por variante, lo que vas a recibir es "no hay decisión" con los días que faltan, no un ganador inventado.
