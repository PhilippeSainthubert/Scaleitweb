---
title: "Skill: qué preguntas usar para medir visibilidad en IA"
description: "Qué preguntas usar para medir la visibilidad en IA: una skill que monta un panel fijo de 40 a 80 preguntas del embudo B2B para repetirlo cada mes."
nombre: "Set de prompts para medir visibilidad IA"
tema: geo
pubDate: 2026-12-01
necesita:
  - "Qué vendes, a quién y cómo llama el mercado a tu categoría"
  - "Segmentos del ICP, mercados e idiomas a medir"
  - "Lista de competidores"
  - "Mapa de keywords o export de Search Console"
  - "Notas de ventas: preguntas, objeciones y motivos de pérdida"
entrega: "Un catálogo versionado de 40 a 80 preguntas con su ID, bloque de embudo, segmento, fuente de origen y criterio de aparición, más el plan de ejecución, el esquema de la hoja de registro y la regla de qué se congela y qué rota."
herramientas: ["Mapa de keywords", "Search Console", "Notas de ventas", "Hoja de cálculo"]
preguntas:
  - p: "¿Qué preguntas hay que usar para medir la visibilidad en IA?"
    r: "Las que haría un comprador que no te conoce, repartidas por etapa del embudo: problema, categoría, comparación entre marcas, alternativas, precio, integraciones y marca propia. La skill las saca de tu mapa de keywords y de tus notas de ventas, no de lo que suene bien."
  - p: "¿Cuántas preguntas hacen falta?"
    r: "Entre 40 y 80 por mercado. El límite real no es el catálogo, son las capturas: 50 preguntas por 3 motores por 3 repeticiones son 450 ejecuciones. Si ese número no es asumible, la skill recorta preguntas antes que repeticiones."
  - p: "¿Puedo meter el nombre de mi marca en las preguntas?"
    r: "Solo en el bloque de marca propia, que sirve para ver si la IA te describe bien. En problema, categoría, alternativas, precio e integraciones no: si nombras la marca dejas de medir si te recomiendan y mides si te conocen."
  - p: "¿Esta skill ejecuta la medición?"
    r: "No. Construye el instrumento y la hoja donde se registran las ejecuciones. Medir, codificar las respuestas y calcular tasas es la pasada siguiente."
---

Esta skill monta el set de preguntas con el que vas a medir, mes a mes, si los asistentes de IA mencionan tu empresa. Entre 40 y 80 preguntas por mercado, repartidas por etapa del embudo, cada una con su ID estable, su segmento, de dónde salió y qué cuenta como aparición en ella. Sale del lenguaje real de tus keywords y de tus notas de ventas, no de lo que a nadie se le ocurra el día de la medición.

Compensa cuando ya tienes claro que quieres seguir tu visibilidad en IA de forma periódica y lo que te falta es el instrumento: una batería fija que se ejecute igual cada vez y permita comparar.

## Para qué sirve

El problema de medir la visibilidad en IA no suele ser la medición, es la regla. Alguien abre ChatGPT, escribe seis preguntas que se le ocurren, apunta si sale la marca y al mes siguiente escribe otras seis distintas. Los dos números no se pueden comparar, así que la serie no dice nada: cualquier subida o bajada puede ser el panel, no el mercado.

Hecho a mano falla por sitios muy concretos. Se escriben preguntas con el nombre de la marca dentro, con lo que se mide notoriedad y no recomendación. Se cubre solo la parte de categoría ("mejor software de X") y se deja fuera precio, integraciones y alternativas, que es donde el comprador decide de verdad. Se escribe en jerga interna, que nadie teclea en un chat. Y se cambian preguntas a mitad de camino sin apuntar el cambio, que es la forma más rápida de romper doce meses de datos.

Con un prompt suelto suele salir una lista de 20 preguntas plausibles, todas parecidas entre sí, sin segmento, sin ID y sin ninguna manera de saber cuál vino de un cliente real. El contexto de qué se puede medir aquí y qué no está en [cómo medir si la IA te está citando](/blog/medir-si-la-ia-te-cita).

## Cómo trabaja

El orden existe para que el panel aguante un año.

Primero el vocabulario: cómo llama el comprador a la categoría, cómo describe el problema cuando aún no sabe que existe una categoría, y qué calificadores usa (sector, tamaño, país, el sistema con el que tiene que integrarse). Sale de las keywords y de las notas de ventas, y cada término se anota con su origen.

Después el tamaño y el reparto, en ese orden, porque la restricción no es escribir preguntas sino ejecutarlas. La skill multiplica preguntas por motores por repeticiones delante de ti antes de fijar nada. Luego reparte por bloques: problema, categoría y selección, comparación entre marcas, alternativas, precio, integraciones y marca propia, con un porcentaje objetivo para cada uno.

Luego la redacción, con reglas duras: una intención por pregunta, sin tu marca en los bloques de descubrimiento, sin jerga, sin preguntas de sí o no, sin años ni versiones dentro, y mezclando formatos (pregunta directa, petición de lista, petición de recomendación con contexto).

Y al final lo que convierte una lista en un instrumento: ID estable por pregunta, criterio explícito de qué cuenta como aparición, depuración de duplicados semánticos y de preguntas que responden sin nombrar ninguna marca, un piloto de 8 a 12 preguntas antes de congelar, y la regla de versiones: un núcleo del 70% que no se toca en doce meses y un 30% rotatorio que se lee aparte.

## Un ejemplo

```text
Usa la skill del set de prompts de seguimiento GEO.

Vendemos software de mantenimiento industrial a fábricas de 100
a 1.000 empleados en España. Competidores: A, B, C y D.
Te paso el export de Search Console y mis notas de las últimas
20 llamadas de ventas.

Queremos medir mensualmente en ChatGPT, Perplexity y Gemini,
y lo ejecutará una sola persona.
```

Lo que devuelve es el catálogo completo en tabla, con el ID, el bloque y el segmento de cada pregunta; la tabla de reparto frente al objetivo; el cálculo de capturas por pasada con el tiempo que supone para esa única persona; el esquema de la hoja de registro con una fila de ejemplo; las preguntas descartadas con su motivo; y el control de versiones con qué queda congelado. Esa hoja es la que alimenta después la medición.

## Cuándo no usarla

No mide nada. Si lo que quieres es la foto de dónde apareces, con qué competidores y qué fuentes cita la IA, eso lo hace la [auditoría de menciones de marca en IA](/skills/auditoria-menciones-ia-marca), que es el paso siguiente y usa justo este panel como entrada.

Tampoco tiene sentido si no vas a ejecutar la medición más de una vez: todo el coste de montar IDs, núcleo congelado y control de versiones existe para comparar pasadas, y con una sola pasada sobra. Y si la conclusión que buscas es cómo mejorar lo que midas, el trabajo está en otro sitio: [conseguir que ChatGPT recomiende tu empresa B2B](/blog/aparecer-en-chatgpt-b2b).
