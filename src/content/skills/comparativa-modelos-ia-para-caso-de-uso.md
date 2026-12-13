---
title: "Qué modelo de IA elegir para tu caso de uso: skill de comparativa"
description: "Skill que compara varios modelos de IA con el mismo prompt y tus casos reales y entrega una tabla de calidad, latencia y coste con una recomendación."
nombre: "Comparativa de modelos de IA para un caso de uso"
tema: agentes
pubDate: 2026-12-13
necesita:
  - "La tarea en dos o tres frases"
  - "El prompt completo con su formato de salida"
  - "Entre 20 y 50 ejemplos reales de entrada"
  - "De dos a cuatro modelos candidatos"
  - "Precios vigentes copiados de la web de cada proveedor"
  - "Volumen mensual y límites de latencia, presupuesto y privacidad"
entrega: "Una tabla por modelo con tasa de aprobado, fallos críticos, latencia mediana y p90, coste por ejecución, coste por respuesta válida y coste mensual, el desglose por casos fáciles, típicos y difíciles, y una recomendación que dice qué regla la decide."
herramientas: ["OpenAI", "Anthropic", "Google AI Studio", "Hoja de cálculo"]
preguntas:
  - p: "¿Qué modelo de IA es mejor para una empresa?"
    r: "No hay uno mejor en general: depende de la tarea, del prompt y de cuánto pesan la latencia y el coste. Por eso la skill no usa rankings públicos y compara los modelos con tus propios casos."
  - p: "¿Cuántos ejemplos hacen falta para comparar modelos?"
    r: "La skill pide 20 como mínimo y 40 o 50 si los modelos quedan parecidos. Con lotes pequeños, una diferencia de dos o tres aciertos puede ser azar, y la skill la trata como empate."
  - p: "¿Tiene que ejecutar las pruebas el propio asistente?"
    r: "Si tiene acceso a las APIs, sí. Si no, te entrega la hoja de ejecución con sus columnas y fórmulas, pegas las salidas de cada modelo y la skill puntúa y calcula a partir de ahí."
  - p: "¿Por qué compara el coste por respuesta válida y no el precio por token?"
    r: "Porque un modelo barato que falla uno de cada cuatro casos obliga a repetir o corregir esas respuestas. Dividir el coste por ejecución entre la tasa de aprobado da lo que cuesta de verdad cada resultado utilizable."
---

Esta skill responde a qué modelo de IA elegir para tu caso de uso con una prueba hecha sobre tus propios datos: pasa el mismo prompt y el mismo lote de ejemplos reales por dos a cuatro modelos y entrega una tabla de calidad, latencia y coste con una recomendación justificada. No te dice qué modelo es mejor en general, te dice cuál conviene para esa tarea, con ese prompt y ese volumen.

Compensa cuando vas a montar un agente o una automatización y tienes que decidir el modelo, cuando sospechas que uno más barato bastaría, o cuando alguien propone cambiar de proveedor y hace falta algo más que una impresión.

## Para qué sirve

Elegir modelo suele hacerse de una de tres formas: el que ya usa el equipo, el que encabeza algún ranking esta semana o el que dio la mejor respuesta en tres pruebas a mano. Ninguna mide lo que importa en producción.

Las pruebas a mano fallan por los mismos sitios. Se usan los ejemplos con los que se escribió el prompt, que salen bien con cualquier modelo. Se decide qué es una buena respuesta después de leerlas, y el criterio acaba describiendo al modelo que gustó. Se sabe qué modelo dio cada respuesta, y eso pesa. Y se compara el precio por token, cuando lo que cuesta es cada respuesta utilizable: un modelo barato que falla mucho sale caro en reintentos y revisión manual.

Con un prompt suelto a un asistente pasa otra cosa: opina sobre los modelos de memoria, mezcla precios desfasados y declara ganador con una diferencia que cabe en el azar.

## Cómo trabaja

El orden es lo que hace que el resultado se pueda defender.

Primero fija qué cuenta como respuesta aceptable: fallos críticos que invalidan una salida, de tres a cinco criterios de aprobado y una nota de 1 a 5 con su descripción. Todo antes de ver ninguna salida.

Después revisa el lote: etiqueta cada caso como fácil, típico o difícil, pide más difíciles si faltan, retira los que se usaron para escribir el prompt y quita datos personales antes de enviarlos a ningún proveedor.

Luego fija las condiciones, que tienen que ser iguales para todos: mismo prompt, mismo formato, mismo límite de salida, y el identificador exacto de cada modelo con la fecha. Ejecuta y registra salida, tokens según la propia API, latencia y errores. Un error cuenta como suspenso.

La puntuación se hace a ciegas, con las salidas mezcladas y etiquetadas con letras. Si se usa un modelo como juez, primero se calibra contra diez respuestas puntuadas a mano, y si no coincide, se puntúa a mano.

Con eso calcula la tasa de aprobado, la latencia mediana y la del percentil 90, el coste por ejecución y el coste por respuesta válida. La decisión sigue reglas escritas: primero se descarta lo que incumple un límite, luego se compara calidad, y si la diferencia es pequeña para el tamaño del lote, gana el más barato por respuesta válida. Si el modelo barato solo falla en los casos difíciles y estos se pueden reconocer antes, propone repartir el trabajo entre dos modelos.

Si lo que necesitas es solo la rúbrica para puntuar respuestas, está la skill de [rúbrica para puntuar respuestas de IA](/skills/rubrica-evaluacion-calidad-respuestas). Y si ya tienes modelo y quieres saber cuánto costará el agente al mes con topes de gasto, la de [estimación de coste y límites de un agente](/skills/coste-y-limites-de-un-agente).

## Un ejemplo

```text
Usa la skill de comparativa de modelos de IA.

Tarea: leer los correos que llegan al buzón de contacto y
devolver un JSON con categoría, urgencia y un resumen de una
línea para el equipo comercial.

Te pego el prompt actual y 40 correos reales anonimizados.
Hay una columna con la categoría que les puso una persona.

Queremos comparar tres modelos, uno de cada proveedor. Te
pego los precios de entrada y salida que aparecen hoy en sus
webs. Entran unos 3.000 correos al mes, la respuesta tiene que
llegar en menos de 5 segundos y el JSON lo lee el CRM, así que
un JSON roto es fallo crítico.
```

Lo que devuelve es una tabla de condiciones con el identificador de cada modelo y la fuente de cada precio, la tabla comparativa con aprobados, fallos críticos, latencias y costes, el desglose por correos fáciles, típicos y difíciles, y unos pocos fallos concretos con su número de caso. La recomendación dice qué regla del proceso la decide, si hay empates y cuándo conviene repetir la prueba. Las cifras dependen por completo de tus datos: el ejemplo solo muestra la forma.

## Cuándo no usarla

Si no tienes ejemplos reales de la tarea, todavía no toca comparar modelos. Con casos inventados el resultado no dice nada de lo que pasará en producción.

Tampoco sirve para decidir si la tarea debería hacerla una IA. Eso va antes, y lo trata el artículo sobre [qué procesos conviene dar a un agente de IA](/blog/que-procesos-dar-a-un-agente).

Y si ningún modelo da resultados aceptables, la skill lo dirá, pero no arregla el prompt. El resultado vale para esa versión de cada modelo y ese lote: cuando cambian el modelo, el prompt o los precios, hay que repetir la prueba.
