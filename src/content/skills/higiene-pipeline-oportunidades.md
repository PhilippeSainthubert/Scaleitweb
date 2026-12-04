---
title: "Cómo limpiar el pipeline de ventas: skill de higiene del CRM"
description: "Skill que analiza tu export de oportunidades abiertas, marca las estancadas, las fechas irreales y los importes dudosos, y entrega acciones por comercial."
nombre: "Revisión de higiene del pipeline abierto"
tema: crm
pubDate: 2026-12-04
necesita:
  - "Export de oportunidades abiertas en CSV"
  - "Lista ordenada de las etapas del pipeline"
  - "Fecha de corte del export"
  - "Opcional: histórico de operaciones cerradas de 12 meses"
  - "Opcional: campo de siguiente paso"
entrega: "Un diagnóstico de todas las oportunidades abiertas con sus banderas y un veredicto por operación (avanzar, reprogramar, degradar o cerrar perdida), más la lista de acciones de cada comercial y las tres cifras de pipeline: declarado, afectado y sostenible."
herramientas: ["Export de oportunidades", "HubSpot", "Salesforce", "Pipedrive"]
preguntas:
  - p: "¿Cada cuánto conviene hacer esta revisión?"
    r: "Una vez al mes para el pipeline entero y siempre antes de cerrar el forecast del trimestre. Si el ciclo de venta es muy corto, cada dos semanas."
  - p: "¿La skill cierra oportunidades en mi CRM?"
    r: "No. Solo lee el export y propone el movimiento de cada oportunidad con el dato que lo justifica. Los cambios los aplica una persona."
  - p: "¿Qué pasa si mi export no tiene fecha de última actividad?"
    r: "Usa la fecha de última modificación y te avisa de que eso mide el toque del registro, no la conversación con el cliente. Las comprobaciones que no se puedan hacer quedan marcadas."
  - p: "¿Sirve si no tengo histórico de operaciones cerradas?"
    r: "Sí, pero con umbrales por defecto en vez de tu ciclo de venta real. La skill marca como supuesto todo lo que no salga de tus datos."
---

Si quieres limpiar el pipeline de ventas, el trabajo no es mirar el total y decidir si suena bien: es revisar oportunidad por oportunidad y separar las que siguen vivas de las que solo siguen abiertas. Esta skill hace esa revisión con un export de tus oportunidades abiertas y devuelve un veredicto por cada una, el importe real que se sostiene y la lista de acciones de cada comercial para la semana.

Funciona con lo que exportas de HubSpot, Salesforce, Pipedrive o cualquier CRM que deje sacar un CSV. No necesita acceso a la herramienta ni modifica nada: lee los datos, los compara con tu propio ciclo de venta y marca lo que no cuadra.

## Para qué sirve

El pipeline abierto se infla solo. Nadie cierra una oportunidad en perdida, porque cerrarla duele y dejarla abierta no cuesta nada. El resultado es un número que el director comercial no puede usar: mitad operaciones reales, mitad fechas que caducaron en marzo y tratos que el cliente dio por muertos hace meses sin decirlo.

Hecho a mano, la revisión se cae por dos sitios. Uno, el tiempo: con doscientas oportunidades abiertas, nadie mira doscientas fichas, así que se revisan las diez grandes y el resto se arrastra. Dos, el criterio: cada comercial defiende sus operaciones con argumentos, no con datos, y la reunión acaba siendo una negociación en vez de una limpieza.

Con un prompt suelto pasa otra cosa: el modelo te devuelve consejos generales sobre higiene de CRM, o se inventa probabilidades de cierre por etapa que tú nunca le diste. Lo que necesitas es lo contrario, un criterio fijo aplicado a cada fila, con el dato concreto que justifica cada decisión. Es el mismo problema que describimos en [las señales de que tu CRM está frenando las ventas](/blog/senales-crm-frena-ventas): el dato existe, pero nadie lo convierte en una decisión.

## Cómo trabaja

Primero mira el export, no las oportunidades. Cuenta filas, columnas y huecos, porque si el campo de siguiente paso está vacío en el 60% de los registros, eso no son sesenta problemas individuales: es un problema de proceso y va aparte.

Después fija las referencias con tus datos: mediana del ciclo de venta de las operaciones ganadas, permanencia normal en cada etapa e importe típico. Este orden importa. Sin referencias propias, cualquier umbral de estancamiento es una cifra inventada, y la skill lo marca como supuesto cuando no puede calcularlo.

Solo entonces pasa cada oportunidad por siete banderas: estancada, fecha de cierre vencida, fecha irreal, sin siguiente paso, importe sospechoso, etapa incoherente con lo que muestran los campos, y empresa duplicada con varias oportunidades abiertas. Cada operación termina en un veredicto único (avanzar, reprogramar, degradar o cerrar perdida) y en una acción con verbo y fecha, agrupada por comercial.

Si al revisar descubres que el problema de fondo son las etapas, no las oportunidades, la skill de [rediseño de etapas del pipeline B2B](/skills/diseno-etapas-pipeline-b2b) es el paso siguiente: etapas con criterio de salida verificable hacen que esta limpieza casi no haga falta.

## Un ejemplo

```text
Usa la skill de higiene del pipeline. Te adjunto el export de
oportunidades abiertas (184 filas) con columnas: id, nombre, empresa,
propietario, etapa, importe, fecha de cierre prevista, fecha de creación,
última actividad y siguiente paso. Las etapas, en orden: Contacto,
Discovery, Propuesta, Negociación. Fecha de corte: hoy. Te paso también
las 60 operaciones cerradas del último año para que saques el ciclo medio.
```

Lo que recibes: el resumen con las tres cifras de pipeline, la tabla de diagnóstico con una fila por oportunidad marcada (banderas, veredicto y acción), el resumen por etapa para ver dónde se atasca todo, un bloque de acciones por comercial con fecha límite y, al final, las reglas de higiene que evitarían que vuelva a pasar y la lista de lo que no se pudo comprobar.

## Cuándo no usarla

No la uses si el export no tiene ni fecha de última actividad ni fecha de modificación: sin eso no hay forma de medir estancamiento y el diagnóstico se queda en comprobar fechas de cierre. Tampoco si lo que buscas es un forecast ponderado, porque la skill no inventa probabilidades por etapa.

Si el problema no es la suciedad del pipeline sino que entran pocas oportunidades o entran mal calificadas, esto no lo arregla: ahí el trabajo está antes, en [definir MQL, SAL y SQL con criterios medibles](/skills/definicion-mql-sql-sal). Y si tu equipo tiene menos de quince operaciones abiertas, una revisión manual en una reunión de treinta minutos te dará lo mismo.
