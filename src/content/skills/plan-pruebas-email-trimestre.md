---
title: "Plan de tests para email marketing: skill trimestral"
description: "Skill que convierte tus resultados de email y sus puntos débiles en una cola de pruebas trimestral con hipótesis, métrica, muestra y orden."
nombre: "Plan de pruebas de email por trimestre"
tema: email
pubDate: 2026-12-19
necesita:
  - "Export de campañas de 3 a 6 meses, por envío"
  - "Flujos activos con entradas al mes"
  - "Tamaño de segmentos y envíos previstos"
  - "Puntos débiles detectados"
  - "Qué cuenta como éxito: clic, lead o reunión"
  - "Opcional: tests anteriores y datos del CRM"
entrega: "Una cola de 4 a 8 pruebas de email para el trimestre, cada una con hipótesis, evidencia, métrica principal y de guarda, muestra por variante, semanas y regla de decisión, más calendario, descartes y hoja de seguimiento."
herramientas: ["Informes de campañas", "Plataforma de email", "Hoja de seguimiento de tests"]
preguntas:
  - p: "¿Cuántos tests de email puedo hacer en un trimestre?"
    r: "Los que tu lista pueda leer. La skill calcula cuántos contactos pasan por cada envío y cada flujo en trece semanas y qué diferencia mínima se puede detectar con eso; con listas pequeñas suelen caber pocas pruebas y solo de cambios grandes."
  - p: "¿Puedo decidir un test de asunto por la tasa de apertura?"
    r: "No conviene. Algunos clientes de correo cargan las imágenes de forma automática y la apertura deja de reflejar lo que hace la persona. La skill mide los tests de asunto por clic o conversión y usa la apertura solo como señal orientativa."
  - p: "¿Puedo probar varias cosas a la vez en la misma newsletter?"
    r: "En el mismo segmento y envío, una prueba cada vez: si cambian dos cosas no sabrás cuál movió el resultado. Lo que sí se puede es probar en flujos y en campañas en paralelo, si las audiencias no se solapan."
---

Un plan de tests para email marketing decide, antes de lanzar nada, qué se va a probar en el trimestre, con qué métrica, cuántos contactos hacen falta por variante y en qué orden. Esta skill parte de los resultados recientes de tus campañas y flujos y de los puntos débiles que ya has visto, y te devuelve una cola de pruebas ordenada y dimensionada con el volumen real de tu lista.

Compensa cuando tienes una newsletter o unos flujos en marcha con varios meses de datos, sabes que algo flojea y quieres dejar de cambiar cosas sin saber cuáles funcionaron.

## Para qué sirve

Casi todos los equipos de email "hacen tests", pero pocos sacan conclusiones que aguanten. Hecho a mano suele fallar en los mismos puntos.

Se comparan dos newsletters de semanas distintas y se atribuye la diferencia al asunto, cuando entre dos envíos normales ya hay más variación que esa. Se decide por aperturas, una métrica que hoy distorsionan los propios clientes de correo. Se cuentan clics que hacen los filtros de seguridad de las empresas, no las personas. Y se gasta la poca lista que hay probando dos palabras del asunto, un cambio demasiado pequeño para verse con unos pocos miles de contactos.

Un prompt suelto suele empeorarlo: te propone quince ideas de test sin preguntar cuánta gente recibe cada envío, así que la mitad nunca llegará a un resultado legible.

## Cómo trabaja

Primero comprueba que los datos se pueden medir: si hay señales de problemas de entrega, un test de contenido medirá la bandeja y no el mensaje, así que el plan empieza por ahí. También revisa si las aperturas y los clics son fiables.

Después fija la línea base por segmento y tipo de envío y el rango de variación normal entre envíos parecidos. Con esa base y el volumen de trece semanas calcula la muestra por variante y la diferencia mínima detectable en cada punto de prueba. Ese cálculo decide qué entra en la cola: si solo se pueden ver saltos grandes, solo se prueban cambios grandes.

Con eso convierte cada punto débil en una hipótesis apoyada en tus datos, le asigna una métrica principal y métricas de guarda (bajas, quejas, rebotes) y puntúa impacto, confianza y viabilidad. El orden sigue una lógica de dependencia: frecuencia y remitente antes que contenido, contenido antes que asunto, y los flujos arrancan pronto porque acumulan muestra despacio. Cierra con la regla de decisión de cada prueba, incluido qué hacer si sale empate.

Si necesitas el cálculo de muestra de un test concreto con más detalle, la skill de [dimensionado y lectura de un test A/B](/skills/calculo-muestra-test-ab) va a fondo con eso. Y si todavía no sabes dónde flojean tus envíos, empieza por el [análisis de resultados de campañas](/skills/analisis-resultados-campanas).

## Un ejemplo

```text
Usa la skill de plan de pruebas de email por trimestre.

Adjunto el export de los últimos 5 meses: newsletter
quincenal a 3 segmentos (clientes, leads de contenido y
leads que pidieron demo) y un flujo de nurturing de 6
emails para leads de contenido, con entradas por mes.
Te paso los envíos previstos de enero a marzo.
Puntos débiles que vemos: el clic de la newsletter baja
en leads de contenido y el flujo se cae a partir del
email 3. Para nosotros el éxito es la solicitud de demo,
pero hay pocas. Nunca hemos registrado los tests.
```

Lo que devuelve es un punto de partida en pocas líneas, una tabla de capacidad con la línea base y la diferencia mínima detectable de cada segmento y del flujo, y la cola de pruebas con hipótesis, evidencia, variantes, métrica principal y de guarda, muestra por variante, puntuación, semanas y regla de decisión. Añade el calendario semana a semana, las ideas descartadas con su motivo y las columnas de la hoja de seguimiento para copiar. Las cifras salen de tus datos; donde falta un dato, la celda lo dice.

## Cuándo no usarla

Si tu lista es muy pequeña, la skill te dirá que casi nada se puede testear con rigor y que compensa más mejorar por criterio que esperar meses a un resultado. Si tus emails tienen problemas de entrega, arregla eso primero con una [auditoría de entregabilidad](/skills/auditoria-entregabilidad-email). Si lo que quieres es leer un test que ya terminó, o escribir las variantes de asunto, hay skills específicas para eso. Y no sirve para emails en frío: ahí el volumen, las métricas y los riesgos son otros.
