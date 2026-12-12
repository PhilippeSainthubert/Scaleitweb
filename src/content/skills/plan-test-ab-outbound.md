---
title: "Cómo hacer test A/B en emails en frío: skill de outbound"
description: "Skill que convierte los resultados de tu outbound en una cola de tests A/B con hipótesis, métrica, lote por variante y regla de decisión."
nombre: "Plan de tests A/B para outbound"
tema: outbound
pubDate: 2026-12-12
necesita:
  - "Resultados de campañas por paso y segmento"
  - "La secuencia actual: asuntos, aperturas, oferta y canales"
  - "Contactos nuevos por semana"
  - "A quién escribes y qué vendes"
  - "Qué cuenta como éxito: respuesta positiva o reunión"
  - "Opcional: tests anteriores y número de buzones"
entrega: "Una cola ordenada de tests de oferta, apertura, canal y asunto, cada uno con hipótesis, variantes, métrica, contactos por variante, semanas y regla de decisión, más la lista de tests que tu volumen no puede leer."
herramientas: ["Datos de campañas previas", "Herramienta de secuencias"]
preguntas:
  - p: "¿Puedo decidir un test de asunto en frío por la tasa de apertura?"
    r: "No conviene. Varios clientes de correo cargan las imágenes de forma automática o las bloquean, así que la apertura no refleja lo que hace la persona. La skill decide todos los tests por respuesta positiva sobre entregados."
  - p: "¿Cuántos contactos necesito para un test A/B en outbound?"
    r: "Depende de tu tasa de respuesta y de la diferencia que quieras detectar. La skill lo calcula con tus números, y con tasas bajas suele salir más de mil contactos por variante para diferencias pequeñas, por eso prioriza cambios grandes."
  - p: "¿Puedo probar asunto y oferta a la vez?"
    r: "En el mismo segmento, no: si cambian las dos cosas a la vez no sabrás cuál movió el resultado. La skill pone un test cada vez por segmento y solo junta cambios cuando el volumen no da para separarlos, avisándote de lo que pierdes."
---

Para hacer un test A/B en emails en frío que sirva de algo hay que decidir antes de lanzar qué se prueba, con qué métrica, cuántos contactos hacen falta por variante y qué resultado cuenta como victoria. Esta skill parte de los resultados actuales de tu campaña de outbound y te devuelve una cola de tests de oferta, apertura, asunto y canal, ordenada y dimensionada con tu volumen real, con la regla de decisión escrita para cada uno.

Compensa cuando ya tienes una secuencia en marcha con unas semanas de datos y quieres mejorarla sin ir a ciegas, o cuando llevas tiempo cambiando cosas y no sabes cuáles funcionaron.

## Para qué sirve

La mayoría de tests en outbound no dan una respuesta, aunque lo parezca. Hecho a mano suele fallar en los mismos sitios.

Se decide por aperturas, que en frío no miden bien lo que hace la persona. Se comparan variantes enviadas en semanas distintas, con buzones distintos o a segmentos distintos, y la diferencia sale de ahí y no del texto. Se declara ganador con doscientos contactos por lado porque una variante tuvo nueve respuestas y la otra cuatro, algo que puede ser puro azar. Y se gasta el poco volumen que hay en cambiar dos palabras del asunto, una diferencia demasiado pequeña para verse con lotes de outbound.

Un prompt suelto suele empeorarlo: propone una docena de ideas de test sin preguntar cuántos contactos envías a la semana, así que la mitad nunca llegarán a un resultado legible.

## Cómo trabaja

Primero comprueba que el punto de partida se puede medir. Si hay señales de problemas de entregabilidad, un test de copy medirá la entrega y no el mensaje, así que la cola empieza por ahí. También separa las respuestas positivas de los fuera de oficina y de las negativas, porque mezcladas no sirven como métrica.

Después fija la tasa base por segmento con varias semanas de datos y calcula, con tu volumen semanal, qué diferencia mínima se puede detectar en un plazo razonable. Ese cálculo decide qué entra en la cola: si solo puedes ver saltos grandes, solo se prueban cambios grandes.

Con eso propone hipótesis por palanca apoyadas en tus datos y las ordena: oferta primero, porque suele mover más la respuesta; luego apertura; luego canal y cadencia; el asunto al final. Cierra con las reglas de montaje (reparto al azar por cuenta, mismas fechas y mismos buzones) y la regla de decisión de cada test, incluido qué hacer si sale empate.

Si lo que quieres es saber dónde se rompe tu embudo antes de pensar en tests, empieza por [analizar las métricas de tu campaña en frío](/skills/metricas-campana-outbound). Y si ya sabes que lo que toca es el asunto y necesitas las variantes escritas, la skill de [asuntos de email en frío](/skills/variantes-asunto-email-frio) se encarga de eso.

## Un ejemplo

```text
Usa la skill de plan de tests A/B para outbound.

Adjunto el export de las últimas 8 semanas de nuestra
secuencia: 4 pasos solo por email, resultados por paso
y por segmento (directores de operaciones y directores
financieros de empresas logísticas de 50 a 500 empleados).
Metemos unos 300 contactos nuevos por semana con 3 buzones.
Pegamos también los asuntos, la primera línea de cada paso
y la petición del primer email (reunión de 20 minutos).
Para nosotros el éxito es la respuesta positiva.
Nunca hemos hecho un test controlado.
```

Lo que devuelve es un punto de partida en pocas líneas, con la tasa base de cada segmento y la diferencia mínima que se puede detectar con esos 300 contactos semanales. Después, una tabla con la cola de tests, cada uno con su hipótesis, las dos variantes, la métrica principal y las de guarda, los contactos por variante, las semanas estimadas y la regla de decisión. Añade la lista de tests descartados porque tu volumen no los puede leer, las reglas de montaje comunes y una plantilla para registrar cada resultado.

## Cuándo no usarla

Si envías muy pocos contactos a la semana, la skill te dirá que casi nada se puede testear con rigor y que conviene más mejorar lista y oferta por criterio que esperar meses a un resultado. Si tus emails tienen problemas de entrega, arregla eso primero. Y si las respuestas no llegan por mucho que cambies el texto, puede que el problema no sea el copy sino a quién escribes y cuándo, como se explica en [por qué tus secuencias de outbound no fallan por el copy](/blog/outbound-no-falla-por-el-copy).
