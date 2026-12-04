---
title: "Cómo analizar grabaciones de sesión de usuarios: skill de IA"
description: "Skill que agrupa las fricciones repetidas de varias grabaciones de sesión, las cuantifica sobre el total visto y ordena las soluciones por frecuencia."
nombre: "Análisis de grabaciones de sesión"
tema: cro
pubDate: 2026-12-04
necesita:
  - "Notas o transcripciones de cada grabación, separadas por sesión"
  - "Cuántas sesiones se han visto y cómo se eligieron"
  - "Qué flujo o página se mira y qué cuenta como éxito"
  - "Dispositivo, fuente y desenlace de cada sesión"
  - "Métricas del mismo periodo, si las hay"
entrega: "Un informe con las fricciones agrupadas por tema, cuantificadas sobre el total de sesiones vistas y con una solución concreta por tema, ordenadas por frecuencia y severidad."
herramientas: ["Microsoft Clarity", "Hotjar", "GA4"]
preguntas:
  - p: "¿Cuántas grabaciones hay que ver para sacar algo?"
    r: "Con menos de cinco sesiones no hay patrones, hay hipótesis. Entre cinco y quince se ve qué se repite pero no se mide, y a partir de ahí las frecuencias empiezan a aguantar peso. La skill te dice en qué tramo estás antes de concluir nada."
  - p: "¿Puedo pasarle las transcripciones en vez de ver los vídeos yo?"
    r: "La skill trabaja con notas o transcripciones, no ve vídeo. Alguien tiene que describir cada sesión, aunque sea en cuatro líneas: por dónde entró, qué pasos dio, dónde se atascó y cómo terminó."
  - p: "¿Sirve si solo tengo grabaciones de gente que abandonó?"
    r: "Sirve para encontrar fricciones, pero no para decir que esas fricciones causaron el abandono. Sin sesiones que sí convirtieran no hay contra qué comparar, y la skill lo marca como sesgo de la muestra en la primera sección del informe."
  - p: "¿En qué se diferencia de leer un mapa de calor?"
    r: "El mapa de calor es un promedio de muchas visitas y te dice dónde se hace clic y hasta dónde se baja. Las grabaciones te dan el orden de los hechos de una persona concreta: qué intentó, qué reintentó y en qué momento se rindió."
---

Analizar grabaciones de sesión de usuarios consiste en ver varias sesiones seguidas, anotar dónde se atasca la gente y contar cuántas veces se repite cada atasco. Esta skill hace la segunda mitad de ese trabajo, que es la que casi nadie termina: le pasas las notas o transcripciones de las sesiones que has visto, y te devuelve las fricciones agrupadas por tema, cuantificadas sobre el total de sesiones y con una solución concreta por tema, ordenadas por frecuencia y severidad.

Lo que no hace es ver los vídeos. Alguien tiene que describir cada sesión, aunque sea en cuatro líneas. A cambio, la skill impone el rigor que se pierde cuando llevas hora y media mirando grabaciones: declarar el sesgo de la muestra, no mezclar temas distintos y no convertir dos casos en una verdad general.

## Para qué sirve

Las grabaciones tienen un problema de formato: se ven de una en una y se olvidan de una en una. Ves cinco sesiones el martes, te quedas con la que más rabia te dio, y acabas pidiendo un cambio en la página por culpa de una persona que quizá estaba haciendo otra cosa. Dos semanas después nadie recuerda si aquello pasaba mucho o poco.

Cuando se hace a mano, o con un prompt suelto, se repiten cuatro errores. El primero es el sesgo invisible de la muestra: si las grabaciones se filtraron por clic de rabia o por abandono, lo que salga describe a quien se atascó, no a tu tráfico, y extrapolarlo lleva a rediseñar cosas que funcionan. El segundo es confundir "no puede" con "no quiere": alguien que ve doce campos y cierra no tiene un problema de usabilidad, tiene un problema con lo que le pides a cambio, y eso no se arregla moviendo botones. El tercero es agrupar mal, con temas tan amplios como "el formulario confunde", donde cabe todo y no se puede ejecutar nada. Y el cuarto es no contar: sin un "4 de 12 sesiones" delante, la prioridad la acaba decidiendo quién habla más alto en la reunión.

## Cómo trabaja

El orden está pensado para que lo frágil se declare antes de que nadie se enamore de un hallazgo. Primero fija la muestra y su sesgo, porque de ahí depende si puedes ordenar por frecuencia o solo describir. Después reescribe cada sesión con la misma estructura, ya que las notas siempre llegan desiguales y no se puede comparar una ficha de doce líneas con un "abandonó en el paso dos".

Luego clasifica cada episodio de fricción en uno de cinco tipos: no encuentra, no entiende, no puede, no quiere y sobra. El tipo es lo que decide la solución, así que va antes que la solución. Solo entonces agrupa, con una regla estricta: mismo paso, mismo tipo y misma causa probable, o van separados.

La cuantificación llega al final y siempre con denominador, además de la severidad y de cuántas de esas sesiones acabaron convirtiendo, que es lo que distingue un fastidio de un muro. El último cruce es con los números que tengas de GA4 o de tu herramienta de grabación: las sesiones dicen qué pasa, los datos dicen cuánto pasa, y la prioridad sale de juntar las dos cosas.

Encaja justo después de una [lectura de mapas de calor y scroll](/skills/lectura-mapa-de-calor), que te dice dónde mirar, y justo antes del [banco de hipótesis para test A/B](/skills/hipotesis-test-ab), que convierte estas fricciones en experimentos con métrica.

## Un ejemplo

```text
Usa la skill de análisis de grabaciones de sesión con esto.

Flujo: alta de prueba gratuita, tres pasos. Éxito = cuenta creada.
He visto 14 grabaciones del 10 al 24 de noviembre, filtradas por
"abandono en el paso 2", más 4 sesiones que sí completaron.
Abajo van las notas de cada una, separadas por sesión.
GA4 del mismo periodo: 1.900 entradas al paso 1, 740 al paso 2,
310 cuentas creadas. El 70% es móvil.
```

Lo que recibes es una primera sección que dice en voz alta que la muestra está filtrada por abandono y qué no se puede concluir con ella, una tabla con las 18 sesiones, una tabla de fricciones agrupadas con su frecuencia y su severidad, y una lista de cambios ordenada con lo que debería dejar de verse en cada uno. Más dos o tres filtros para la siguiente tanda de grabaciones.

## Cuándo no usarla

Si has visto dos o tres sesiones, no la uses todavía para priorizar: te dará un informe con pinta de conclusión sobre material que es anecdótico. Ve más sesiones primero.

Tampoco la uses para demostrar causalidad. Que una fricción aparezca en ocho de diez abandonos no prueba que sea el motivo del abandono; eso lo decide un cambio medido, no una observación. Y si el flujo que miras es un formulario y ya sabes que el problema está ahí, vas más rápido con [optimizar el formulario de captación](/skills/optimizar-formulario-captacion), que lo revisa campo a campo sin necesidad de grabaciones.

Por último, ojo con los datos personales: las grabaciones recogen lo que la gente escribe. Antes de pegar las notas, quita nombres, correos y teléfonos. La skill anonimiza lo que encuentra, pero lo mejor es que esos datos no salgan de tu herramienta.
