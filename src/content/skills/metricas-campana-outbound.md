---
title: "Métricas de una campaña de outbound: skill para analizarlas"
description: "Skill que calcula entrega, respuesta, positivas y reuniones de tu campaña en frío por paso y segmento, y dice dónde se rompe el embudo y qué cambiar primero."
nombre: "Analizar métricas de una campaña en frío"
tema: outbound
pubDate: 2026-12-12
necesita:
  - "El export de la herramienta de secuencias, por contacto o por envío"
  - "El segmento de cada contacto: sector, tamaño, cargo o variante"
  - "Fechas de la campaña y pasos de la secuencia con sus días"
  - "Las reuniones u oportunidades del CRM, si las tienes"
entrega: "El embudo de la campaña por paso, por segmento y por buzón, con cifras absolutas y denominadores, la etapa donde se rompe y la primera acción a tomar con la métrica que debería moverse."
herramientas: ["Export de la herramienta de secuencias", "Hoja de cálculo", "CRM"]
preguntas:
  - p: "¿Cuáles son las métricas de una campaña de outbound que hay que mirar?"
    r: "Entrega, respuesta, respuestas positivas y reuniones, calculadas sobre contactos y no sobre emails enviados. La apertura se puede mirar como señal para comparar buzones, pero no como resultado, porque el rastreo por píxel no es fiable."
  - p: "¿La tasa de respuesta se calcula sobre emails enviados o sobre contactos?"
    r: "Sobre contactos entregados. Si divides por emails enviados, una secuencia de cinco pasos multiplica el denominador por cinco y la respuesta parece mucho peor de lo que es."
  - p: "¿Cuántos contactos hacen falta para comparar dos segmentos?"
    r: "La skill usa como criterio de trabajo unos 100 contactos entregados por segmento para comparar respuesta y al menos 5 positivas para comparar positivas. Por debajo, una o dos respuestas cambian el resultado y lo marca como sin muestra."
---

Las métricas de una campaña de outbound que deciden algo son cuatro: entrega, respuesta, respuestas positivas y reuniones, medidas sobre contactos y separadas por paso y por segmento. Esta skill toma el export de tu herramienta de secuencias, y el del CRM si lo tienes, calcula ese embudo con los denominadores correctos y te dice en qué etapa se rompe y qué cambiar primero.

Compensa cuando una campaña lleva unas semanas enviando, las reuniones no llegan y el equipo discute si el problema es el copy, la lista o el dominio. También cuando tienes varias variantes o segmentos en marcha y quieres saber cuál merece más volumen sin fiarte de dos respuestas sueltas.

## Para qué sirve

El panel de la herramienta de envío suele dar totales por campaña y tasas calculadas sobre emails. Con eso pasan cosas previsibles: la respuesta parece hundida porque cada contacto cuenta cinco veces en el denominador; se celebra una apertura alta que en parte son aperturas automáticas; se mezclan contactos que ya terminaron la secuencia con otros que llevan dos días dentro; y se reescribe el copy cuando el problema era que la mitad de los emails caían en spam o rebotaban.

Con un prompt suelto la IA te devuelve una lista de porcentajes y consejos genéricos del tipo "mejora el asunto". Lo que falta es el orden: si la entrega está rota, nada de lo que pase después tiene arreglo en el mensaje. Como explicamos en [tus secuencias de outbound no fallan por el copy](/blog/outbound-no-falla-por-el-copy), el copy suele ser lo último que hay que tocar.

## Cómo trabaja

Primero limpia el export y fija la unidad: contactos, no envíos. Quita duplicados, aparta los contactos que todavía están dentro de la secuencia y separa las respuestas automáticas, que no cuentan.

Después calcula el embudo con su denominador en cada fila y la cifra absoluta junto al porcentaje. La apertura la trata como una señal para comparar grupos que comparten configuración de envío, nunca como resultado. Si las respuestas no vienen etiquetadas, las clasifica en positiva, derivación, no ahora, negativa y baja, y lo dudoso no lo suma a las positivas.

Luego desglosa por paso, atribuyendo cada respuesta al último email enviado antes de que llegara, y por segmento y buzón. Los segmentos sin muestra suficiente se agrupan o se marcan, para no declarar ganadores con dos respuestas.

Por último recorre el embudo en orden y se para en la primera etapa que falla: entrega, colocación en bandeja, respuesta, calidad de la respuesta y paso de positiva a reunión. Ese orden importa porque cada etapa limita a la siguiente. De ahí sale una acción principal, con la métrica que debería moverse y cuántos contactos harán falta para leerla.

## Un ejemplo

```text
Usa la skill de métricas de campaña en frío.

Adjunto el export de la secuencia (CSV por contacto) y el
export de reuniones del CRM de los últimos dos meses.
Secuencia de 4 pasos: días 0, 3, 7 y 14. Pedíamos una
llamada de 20 minutos. Enviamos desde dos buzones.
Segmentos en la columna "segmento": logística, industria
y retail, y cargos de dirección de operaciones y compras.
Quiero saber por qué hay respuestas pero casi ninguna
reunión.
```

Lo que devuelve es un veredicto de tres líneas, la tabla del embudo global con sus denominadores, una tabla por paso, otra por segmento y un corte por los dos buzones. Con un caso como este, la skill comprobaría primero que la entrega y los buzones están bien, luego miraría qué parte de las respuestas son positivas y cuántas positivas acaban en reunión. Si las positivas están pero las reuniones no, el diagnóstico apuntaría al seguimiento, por ejemplo al tiempo que se tardó en contestar a los interesados, y no al copy. Si un segmento tiene muy pocos contactos, lo marcaría como sin muestra en lugar de compararlo.

## Cuándo no usarla

No sirve para arreglar la entregabilidad. Si el diagnóstico apunta a rebotes o a spam, el siguiente paso es [auditar la entregabilidad del dominio de envío](/skills/auditoria-deliverability-frio), y conviene leer [por qué tus emails fríos acaban en spam](/blog/entregabilidad-email-frio).

No escribe los emails nuevos ni contesta a las respuestas: te dice qué cambiar y dónde, y la redacción va aparte.

No es para campañas de newsletter o email marketing a tu propia base, donde las métricas y los denominadores son otros.

Y con muy poco volumen no va a sacar conclusiones. Si la campaña ha llegado a unas decenas de contactos, la skill te lo dirá y la recomendación será seguir enviando hasta tener muestra.
