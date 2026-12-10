---
title: "Experimentos en Google Ads: cómo hacerlos, skill de plan de pruebas"
description: "Skill que convierte tus ideas para Google Ads en una cola de experimentos con hipótesis, métrica, duración mínima y criterio de decisión según tu volumen."
nombre: "Plan de pruebas y experimentos en Google Ads"
tema: google-ads
pubDate: 2026-12-10
necesita:
  - "La lista de ideas que quieres probar"
  - "Informe por campaña y semana de las últimas 8 a 12 semanas"
  - "Qué conversión cuenta para el negocio"
  - "Estrategia de puja de cada campaña"
entrega: "Una cola de experimentos priorizada, con método, métrica principal y de control, duración mínima calculada y regla de decisión de cada prueba. Y la lista de ideas descartadas o que conviene aplicar sin experimento."
herramientas: ["Informe de rendimiento de Google Ads", "Datos de volumen de conversiones", "CRM (opcional)"]
preguntas:
  - p: "¿Cuánto tiempo tiene que durar un experimento en Google Ads?"
    r: "Lo que tarde cada versión en acumular los clics necesarios para detectar el efecto mínimo que te importa, redondeado a semanas completas y con al menos dos. Después hay que sumar el retraso de conversión y, si cambias la puja, descontar el periodo de aprendizaje."
  - p: "¿Puedo hacer experimentos con pocas conversiones?"
    r: "Con menos de unas diez conversiones semanales en la campaña, la conversión no sirve como métrica de la prueba. La skill te propone una métrica más arriba del embudo, agrupar campañas o hacer el cambio directamente y vigilarlo, sin llamarlo experimento."
  - p: "¿Puedo probar varias cosas a la vez en la misma campaña?"
    r: "No. Si cambias la puja y los anuncios a la vez en la misma campaña, no sabrás qué movió el resultado. La skill reparte las pruebas en el calendario para que cada unidad tenga una sola en curso."
---

Para hacer experimentos en Google Ads que sirvan, primero hay que saber cuánto volumen de conversiones tiene cada campaña, porque eso decide qué puedes probar y cuánto tiempo necesitas. Esta skill coge tu lista de ideas, mide ese volumen con tu informe de rendimiento y devuelve una cola de experimentos ordenada, cada uno con su hipótesis, su métrica, su duración mínima y la regla para decidir antes de lanzarlo. Compensa cuando tienes más ideas que campañas en las que probarlas y no quieres gastar dos meses en una prueba que nunca iba a dar una respuesta.

## Para qué sirve

La mayoría de las cuentas B2B no tienen problema de ideas: probar concordancia amplia, pasar a CPA objetivo, una landing más corta, otro ángulo en los anuncios. El problema es que se prueban mal.

Lo que suele salir mal cuando se hace a mano o con un prompt suelto:

- Se lanza una prueba en una campaña con seis conversiones a la semana y se lee a las tres semanas. La diferencia que aparece es ruido, pero se aplica igual.
- Se cambian dos cosas en la misma campaña a la vez y después nadie sabe cuál funcionó.
- No se decide de antemano qué significa ganar. Si la variante trae más leads pero el CPA sube, cada uno lo lee como le conviene.
- Se mezclan arreglos con experimentos. Una conversión duplicada no se prueba, se corrige.
- Se ordena por entusiasmo y no por lo que mueve la cuenta.

Un prompt genérico te devuelve una lista de "buenas prácticas para testear". Esta skill trabaja con tus números y te dice qué cabe en tu cuenta y qué no.

## Cómo trabaja

El orden importa porque cada paso limita al siguiente:

1. **Volumen por unidad.** Calcula conversiones y clics semanales de cada campaña con la conversión que de verdad cuenta, y clasifica cada una en volumen alto, medio o bajo. Esto va primero porque decide qué métrica puede usar cada prueba.
2. **Hipótesis o descarte.** Reescribe cada idea como un cambio concreto con efecto esperado y motivo. Saca los arreglos, las ideas sin cambio concreto y las que se solapan.
3. **Método.** Elige entre experimento con reparto de tráfico, variantes de anuncio, antes y después con una campaña de control o cambio directo con seguimiento, y dice lo que cada uno permite concluir.
4. **Duración mínima.** Con la tasa de conversión actual y el efecto mínimo que te importa, calcula los clics necesarios por versión y los pasa a semanas, sumando el retraso de conversión y descontando el aprendizaje de la puja. Si salen más de ocho semanas, la prueba se rediseña o se descarta.
5. **Prioridad.** Puntúa impacto, evidencia y riesgo, y luego aplica las restricciones: una prueba por campaña, pujas antes que anuncios, nada que coincida con cambios en la web.
6. **Criterio de decisión.** Para cada prueba deja escrito el umbral, la métrica que no puede empeorar, qué hacer si gana, pierde o empata, y cuándo se puede parar antes.

Calcular la duración antes de priorizar evita que la prueba más atractiva sea también la que tu cuenta no puede contestar. Si te interesa el contexto de dónde encaja cada tipo de cambio, el artículo sobre [cómo optimizar campañas de Google Ads en B2B](/blog/optimizar-campanas-google-ads-b2b) explica el orden en que conviene tocar la cuenta.

## Un ejemplo

```text
Monta el plan de pruebas de esta cuenta.

Ideas:
- Pasar la campaña de marca a CPA objetivo
- Probar concordancia amplia en la campaña de software de nóminas
- Landing con formulario de 3 campos en vez de 6
- Anuncios con el precio en el titular
- Quitar la conversión de "clic en teléfono", que cuenta doble

Conversión que cuenta: solicitud de demo (importamos oportunidades
del CRM pero con poco volumen).
Adjunto informe por campaña y semana de las últimas 10 semanas.
Pujas: maximizar conversiones en todas.
En febrero cambiamos la web.
```

Te devuelve una tabla con el volumen de cada campaña y su nivel, la cola de experimentos ordenada con método, métricas, efecto mínimo, semanas y fecha de inicio, y la ficha completa de las tres primeras pruebas con el cálculo de duración a la vista. La conversión duplicada aparece en descartadas como arreglo inmediato, y el calendario evita que ninguna prueba coincida con el cambio de web. Si alguna campaña no tiene volumen para ninguna prueba con conversiones, te lo dice y te propone qué hacer en su lugar.

## Cuándo no usarla

No sirve para leer los resultados de un experimento que ya terminó. Para eso está la [lectura de resultados de un test A/B](/skills/lectura-resultados-test-ab-ads), y para dimensionar pruebas de landing fuera de Google Ads, el [dimensionado de test A/B](/skills/calculo-muestra-test-ab).

Si tu medición de conversiones está rota o cuenta lo que no debe, arréglala antes: cualquier duración calculada sobre conversiones infladas es falsa. Tampoco te genera ideas nuevas ni configura nada en la cuenta: ordena y prepara las que tienes.

Y si la cuenta entera tiene pocas conversiones a la semana, el plan va a ser corto y va a estar lleno de cambios directos. Es la respuesta honesta, no un fallo de la skill.
