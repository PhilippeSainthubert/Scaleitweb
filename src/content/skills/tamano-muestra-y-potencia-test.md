---
title: "Calcular el tamaño de muestra de un test A/B con poco tráfico: skill"
description: "Skill que calcula muestra, duración y efecto detectable de un test A/B con tu tráfico real, y propone alternativas cuando una web B2B no da para testear."
nombre: "Dimensionado de tests con poco tráfico"
tema: analitica
pubDate: 2026-12-14
necesita:
  - "Usuarios y conversiones por semana de la página, de 4 a 8 semanas"
  - "La conversión principal del test"
  - "El cambio que quieres probar"
  - "El plazo máximo que aceptas tener el test en marcha"
entrega: "La muestra por variante y las semanas que hacen falta, qué efecto puedes detectar en tu plazo y, si el test clásico no es viable, la alternativa recalculada o un plan sin test."
herramientas: ["GA4", "Hoja de cálculo"]
preguntas:
  - p: "¿Cómo se calcula el tamaño de muestra de un test A/B?"
    r: "Con la tasa de conversión base y la diferencia mínima que quieres detectar. A 95% de confianza y 80% de potencia, una aproximación válida es 16 × p × (1 - p) / d² usuarios por variante, donde p es la tasa base y d la diferencia absoluta."
  - p: "¿Cuántas visitas necesito para hacer un test A/B?"
    r: "Depende de tu tasa de conversión y del efecto que quieras ver, no hay una cifra fija. Cuanto más baja la tasa y más pequeño el efecto, más visitas: por eso la skill hace también el cálculo inverso, qué efecto puedes detectar con las visitas que tienes."
  - p: "¿Qué hago si mi web no tiene tráfico para testear?"
    r: "Probar, por este orden, una métrica más arriba en el embudo, agrupar varias páginas de la misma plantilla, un cambio más grande o bajar la confianza con el riesgo por escrito. Si nada basta, decidir sin test y documentar por qué."
  - p: "¿En qué se diferencia de la skill de dimensionado y lectura de un test A/B?"
    r: "Esta se centra en el caso de poco volumen: calcula qué puedes detectar en tu plazo y evalúa las alternativas una a una. La otra dimensiona el caso estándar y además lee los resultados cuando el test termina."
---

Esta skill calcula el tamaño de muestra de un test A/B a partir de tu tráfico real, tu tasa de conversión base y el efecto mínimo que te interesa detectar, y te dice cuántas semanas hacen falta. Compensa sobre todo en webs B2B con poco volumen, donde la pregunta de verdad no es cuánto dura el test sino si se puede hacer, y qué hacer en su lugar si no.

## Para qué sirve

En B2B lo normal es tener unos cientos o pocos miles de usuarios por semana en una landing y una tasa de conversión baja. Con esos números, un test clásico que busca una mejora del 10% puede necesitar meses. El problema es que eso casi nunca se calcula antes: se lanza el test, pasan tres semanas, alguien ve una variante por delante con una docena de conversiones y la declara ganadora.

Cuando se pide el cálculo a un asistente con un prompt suelto, suelen salir dos fallos. El primero, una cifra de muestra sin el cálculo inverso, así que nadie ve que en el plazo aceptable solo se detectaría una mejora enorme. El segundo, el consejo de "subir el efecto mínimo" para que salgan menos semanas, que no acorta nada: deja un test que no puede ver lo que probablemente vaya a pasar.

La skill parte de tus datos semanales, comprueba que la base es fiable y te enseña las dos caras del cálculo. Si el test no sale, no te deja con un "no": recalcula cada alternativa con tus números y te dice qué pierdes con cada una.

## Cómo trabaja

Primero revisa la serie semanal: tasa base, semanas raras que conviene excluir y si hay conversiones suficientes para que la tasa signifique algo. Si GA4 y el CRM cuentan cosas muy distintas, lo señala antes de calcular, porque una base mal medida estropea todo lo demás. Si sospechas de eso, conviene pasar antes por el [cuadre de leads entre GA4 y CRM](/skills/cuadre-ga4-vs-crm).

Después calcula en las dos direcciones: con tu efecto mínimo, cuántas semanas; con tu plazo máximo, qué efecto mínimo podrías detectar. Contrasta ese efecto con el tipo de cambio que quieres probar, porque un retoque cosmético no suele mover la conversión decenas de puntos.

Con eso da un veredicto (viable, viable con ajustes o no viable) y, si hace falta, recorre las alternativas en un orden fijo: métrica más arriba en el embudo con la conversión final como guardarraíl, agrupar páginas de una misma plantilla, un cambio más grande, bajar la confianza a 90% con el riesgo escrito y, al final, métodos sin test estadístico. El orden va de lo que menos rigor sacrifica a lo que más, y se para en la primera alternativa que funcione.

Termina con la ficha del test cerrada antes de lanzarlo: métrica, guardarraíles, muestra, fecha de fin y qué decisión se toma en cada resultado.

## Un ejemplo

```text
Quiero testear la landing de solicitud de demo.

Datos de GA4 de las últimas 6 semanas, usuarios / conversiones:
S1 1.150 / 27, S2 1.240 / 31, S3 1.090 / 25,
S4 1.310 / 34, S5 1.180 / 28, S6 1.220 / 30.

Cambio: formulario de 8 campos a 4 y nuevo titular.
Plazo máximo: 6 semanas. Me interesa detectar un +15%.
En el CRM, algo menos de la mitad de las demos pasan a oportunidad.
```

La skill devuelve la tabla semanal con la tasa base, el cálculo directo para el +15% con la fórmula y las cifras sustituidas, la tabla inversa con el efecto detectable a 2, 4, 6 y 8 semanas y el veredicto. Si no es viable, evalúa las alternativas con sus propios números, por ejemplo el inicio de formulario como métrica y la tasa de paso a oportunidad como guardarraíl, porque quitar campos puede subir el volumen y empeorar la calidad. Cierra con la ficha del test o con el plan sin test. Las cifras del mensaje son ilustrativas.

## Cuándo no usarla

No sirve para leer un test ya terminado ni para casos con tráfico holgado: para eso está el [dimensionado y lectura de un test A/B](/skills/calculo-muestra-test-ab), que además calcula significancia e intervalos.

Tampoco para métricas que no son de "convierte o no convierte", como ingresos por sesión o tiempo en página: la fórmula no aplica. Ni para tests dentro de plataformas de anuncios, que reparten el tráfico con su propio criterio.

Si aún no sabes qué cambio probar, el dimensionado llega pronto: primero toca tener hipótesis concretas, por ejemplo con el [banco de hipótesis para test A/B](/skills/hipotesis-test-ab).

Y no convierte un volumen bajo en un test fiable. Cuando el tráfico no da, lo dice, y las alternativas sin test se presentan como lo que son: evidencia más débil que un experimento.
