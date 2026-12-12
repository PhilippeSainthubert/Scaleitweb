---
title: "Cómo priorizar mejoras de conversión: skill de hoja de ruta CRO"
description: "Skill que puntúa tus mejoras de CRO con criterios explícitos, estima su efecto en ingresos y las reparte en un calendario trimestral de tests."
nombre: "Priorización y hoja de ruta de CRO"
tema: cro
pubDate: 2026-12-12
necesita:
  - "La lista de mejoras de conversión y de dónde sale cada una"
  - "Tráfico y conversión de las páginas o pasos afectados"
  - "Valor de una conversión: paso a oportunidad, a cliente y ticket"
  - "Horas de diseño y desarrollo disponibles para CRO"
  - "Opcional: resultados de tests anteriores y fechas bloqueadas"
entrega: "Una tabla de mejoras puntuadas con su efecto estimado en ingresos y la decisión de testear, implantar o investigar, más el calendario de tests del trimestre por página y lo que queda fuera con su motivo."
herramientas: ["Lista de mejoras", "Datos de tráfico y conversión", "Hoja de cálculo"]
preguntas:
  - p: "¿Qué modelo de puntuación usa: ICE, PIE o PXL?"
    r: "Usa uno propio con cuatro criterios de 0 a 3: valor en juego, evidencia, facilidad y velocidad de aprendizaje. Cada nivel tiene una definición objetiva, más cerca de PXL que de ICE, para que dos personas puntúen igual la misma idea."
  - p: "¿Cómo se estima el efecto en ingresos de una mejora que aún no se ha probado?"
    r: "Multiplicando el tráfico que ve el cambio por la conversión actual, el valor de cada conversión y una mejora supuesta en tres niveles iguales para todas las ideas. No es una previsión: sirve para comparar ideas con la misma vara."
  - p: "¿Qué pasa si mi web no tiene tráfico suficiente para hacer tests A/B?"
    r: "La skill lo calcula página a página y, si un test no llega a su muestra en un plazo razonable, propone implantar y vigilar, medir una métrica intermedia con más volumen o investigar antes. No programa tests que no van a concluir."
---

Priorizar mejoras de conversión consiste en decidir qué cambios de la web merecen tu tiempo y tu tráfico primero, según el ingreso que pueden mover, la evidencia que los apoya y lo que cuestan. Esta skill lo hace con tus datos de tráfico y conversión, puntúa cada mejora con criterios que se pueden discutir y termina en un calendario trimestral de tests que tu web puede sostener de verdad.

Compensa cuando tienes una lista de mejoras de CRO acumulada (de una auditoría, de grabaciones, de lo que pide ventas) y no sabes por dónde empezar, o cuando cada trimestre los tests se eligen por quién insiste más.

## Para qué sirve

El backlog de CRO suele mezclar cosas que no se pueden comparar: un formulario que falla en móvil, un cambio de titular, un rediseño de la página de precios y una idea vista en el LinkedIn de alguien. Sin un criterio común, se testea lo más llamativo o lo que pidió dirección.

Cuando se prioriza a mano, hay tres fallos habituales. El primero es ignorar dónde está el dinero: se trabaja la página que más gusta en vez del paso por el que pasa todo el pipeline. El segundo es planificar tests que nunca llegan a una conclusión, porque una web B2B con poco tráfico no alcanza la muestra en semanas, sino en meses. El tercero es lanzar dos cambios a la vez en la misma página y no saber cuál funcionó.

Un prompt suelto devuelve una lista ordenada y convincente, con puntuaciones sin justificar y sin comprobar si tu tráfico da para testear algo.

## Cómo trabaja

Primero normaliza la lista: cada mejora se reescribe con página, cambio, métrica y evidencia. Los errores se separan para arreglarlos ya, sin pasar por la cola, y los rediseños se apartan como proyectos.

Después calcula la línea base de cada paso del embudo: tráfico, conversión y valor por conversión. Va antes de puntuar porque el valor en juego de una mejora depende más de dónde está que de lo buena que parezca. Si aún no sabes en qué paso se pierde más, la skill de [mapa de fugas del embudo web](/skills/embudo-conversion-fugas) encaja antes que esta.

Con esa base estima el efecto en ingresos de cada mejora con tres niveles de mejora supuesta, iguales para todas, y calcula cuántas semanas necesitaría un test en esa página. Con eso decide si cada mejora se testea, se implanta y se vigila, se mide con una métrica intermedia o necesita más investigación.

Luego puntúa de 0 a 3 en valor en juego, evidencia, facilidad y velocidad de aprendizaje, con una línea de justificación por número. Por último reparte las mejores en 13 semanas por carriles, un test por página a la vez, con preparación, duración y lectura, y una reserva para imprevistos.

## Un ejemplo

```text
Quiero ordenar las mejoras de conversión de la web para el próximo
trimestre. Te pego la lista de 18 ideas (salen de una auditoría de la
landing de demo, de grabaciones de sesión y de lo que comenta ventas),
el tráfico y la conversión mensual de la home, la página de precios y
el formulario de demo de los últimos tres meses, y nuestras tasas de
demo a oportunidad y a cliente con el ticket medio. Tenemos una
diseñadora unas 20 horas al mes y desarrollo puntual. Usamos una
herramienta de test A/B. En febrero no se puede tocar la web por un
lanzamiento.
```

Con eso devuelve un resumen del paso con más ingreso en juego y de la principal limitación, la lista de errores para arreglar ya, la línea base por paso, la tabla de mejoras con su efecto estimado en tres niveles, las semanas de test y la puntuación justificada, el calendario semana a semana por página y la lista de lo que queda fuera del trimestre con su motivo. Si el tráfico solo da para uno o dos tests en todo el trimestre, lo dice y propone qué implantar directamente.

Para formular mejor cada idea antes de pasarla, sirve el [banco de hipótesis para test A/B](/skills/hipotesis-test-ab). Para dimensionar y leer cada test una vez lanzado, el [dimensionado y lectura de un test A/B](/skills/calculo-muestra-test-ab).

## Cuándo no usarla

Si no tienes ideas todavía, esta skill no las genera: necesitas antes una auditoría, grabaciones o una encuesta.

Tampoco sirve para priorizar iniciativas de growth de varios canales a la vez, como campañas, contenido y CRO mezclados: aquí todo se mide contra el tráfico y la conversión de páginas concretas.

Si no conoces la conversión ni el tráfico de tus páginas clave, la priorización quedará sin dimensionar. Arregla primero la medición. Y no tomes las cifras de ingresos como un objetivo: son estimaciones con un supuesto explícito para comparar ideas entre sí, no una previsión de lo que vas a ganar.
