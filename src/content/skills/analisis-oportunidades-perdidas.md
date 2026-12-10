---
title: "Análisis win loss: cómo hacerlo con una skill de IA"
description: "Skill que compara tus oportunidades ganadas y perdidas, cuantifica cada causa de pérdida y propone cambios de mensaje, segmento y proceso comercial."
nombre: "Análisis de oportunidades ganadas y perdidas"
tema: estrategia
pubDate: 2026-12-10
necesita:
  - "Export de oportunidades ganadas y perdidas"
  - "Notas de los comerciales de ambas"
  - "Qué vendes, a quién y etapas del pipeline"
  - "Opcional: sector, tamaño, origen y competidor"
  - "Opcional: entrevistas de cierre con clientes"
entrega: "Un análisis win loss con la tasa de cierre por segmento, origen y competidor, las causas de pérdida con su importe y su cita, las señales que distinguen a las ganadas y entre tres y seis cambios de mensaje, segmento y proceso."
herramientas: ["Export de oportunidades del CRM", "Notas de comerciales", "Hoja de cálculo"]
preguntas:
  - p: "¿Qué diferencia hay entre un análisis win loss y un análisis de motivos de pérdida?"
    r: "El de motivos de pérdida solo mira por qué se pierde y ordena esas causas. El win loss compara ganadas con perdidas, así que además te dice dónde ganas, qué hacen distinto las operaciones que cierras y qué segmentos conviene priorizar o abandonar."
  - p: "¿Cuántas oportunidades cerradas hacen falta?"
    r: "Al menos 30 cerradas en total para calcular tasas de cierre, y 10 por grupo para comparar segmentos o competidores. Por debajo, la skill trabaja caso a caso y avisa de que no se puede generalizar."
  - p: "¿Sirve si el motivo de cierre del CRM está mal rellenado?"
    r: "Sí. Mide primero cuánto del campo está vacío o es genérico y, si pasa del 40%, usa las notas como fuente principal. Cada causa asignada lleva la cita que la justifica y un nivel de confianza."
---

Un análisis win loss se hace comparando las oportunidades que ganas con las que pierdes, no mirando solo las perdidas: lo que te dice qué cambiar es la diferencia entre unas y otras. Esta skill toma el export de oportunidades cerradas de tu CRM y las notas de los comerciales, calcula dónde cierras mejor y peor, clasifica las causas de pérdida con su importe y te devuelve cambios concretos de mensaje, segmento y proceso.

Compensa cuando tienes al menos unas decenas de operaciones cerradas en el último año, sospechas que el problema no es solo el precio y necesitas algo más sólido que la opinión del equipo comercial para decidir dónde poner el esfuerzo del trimestre siguiente.

## Para qué sirve

Casi todas las empresas B2B tienen la sensación de saber por qué pierden. Los comerciales dicen precio, marketing dice que los leads no encajan y dirección dice que falta proceso. Las tres cosas pueden ser verdad a la vez, en segmentos distintos, y sin datos gana quien habla más alto.

Hecho a mano, el análisis suele fallar en tres sitios. Se miran solo las perdidas, así que no hay contra qué comparar: que el 60% de las perdidas no tuviera demo no dice nada si las ganadas tampoco la tuvieron. Se confía en el campo de motivo de cierre, que se rellena con prisa el día que se cierra la operación. Y se sacan conclusiones de grupos de seis operaciones.

Con un prompt suelto pasa otra cosa: el modelo te da una lista genérica de motivos de pérdida y recomendaciones de manual que valen para cualquier empresa. No calcula tasas por segmento, no separa correlación de causa y no te dice cuándo la muestra no da para más.

## Cómo trabaja

Primero limpia la base: quita los descalificados, que no son pérdidas, y fija la tasa de cierre de referencia por número y por importe. Si las dos difieren mucho, ya sabes si ganas las pequeñas y pierdes las grandes.

Después calcula la tasa de cierre por cada corte disponible (sector, tamaño, origen, tramo de importe, comercial y competidor) con un mínimo de operaciones por grupo, y mira en qué etapa mueren las perdidas, porque morir en discovery y morir en negociación se arreglan de formas distintas.

Luego lee las notas para clasificar las causas de pérdida con cita y nivel de confianza, y compara qué señales de proceso aparecen en las ganadas y no en las perdidas: decisor implicado antes de la propuesta, discovery documentado, demo adaptada, varias personas del cliente. Si quieres un catálogo de motivos para configurar en el CRM, eso lo hace el [análisis de motivos de pérdida y no decisión](/skills/analisis-motivos-perdida); aquí la clasificación es el medio, no el fin.

Al final cuantifica el importe de cada causa y propone entre tres y seis cambios, cada uno con el dato que lo respalda y la señal con la que comprobarás en tres meses si funcionó. El orden importa: sin una base limpia y una referencia fija, cualquier diferencia entre segmentos es ruido. Los cambios de segmento suelen acabar en revisar a quién te diriges, algo que puedes llevar después a [definir el ICP y buyer persona B2B](/skills/definir-icp-b2b).

## Un ejemplo

```text
Usa la skill de análisis de oportunidades ganadas y perdidas. Te adjunto
el export de oportunidades cerradas de enero a noviembre, ganadas y
perdidas, con columnas: id, empresa, sector, empleados, origen, importe,
estado, fecha de creación, fecha de cierre, última etapa, comercial,
motivo de cierre y competidor. En otro fichero van las notas de cada
operación. Vendemos software de planificación de turnos a empresas de
logística y retail. Etapas: Discovery, Demo, Propuesta, Negociación.
```

Lo que recibes es un informe con este orden: un resumen corto, la calidad de los datos, la tabla de tasa de cierre por cada corte con los grupos pequeños marcados como indicativos, el cara a cara con cada competidor, las causas de pérdida con su importe, la comparación de señales entre ganadas y perdidas, citas literales de clientes de ambos lados y la tabla de cambios propuestos con responsable y señal de seguimiento. Los escenarios de importe en juego van etiquetados como supuestos, no como previsión.

## Cuándo no usarla

Si tienes menos de 30 oportunidades cerradas, una conversación con los comerciales repasando cada operación te dará lo mismo en menos tiempo. Tampoco sirve si no hay ni una línea de notas: sin texto, el análisis se queda en tasas por segmento y no puede decir por qué.

No es una herramienta de previsión. Si lo que necesitas es saber cuánto vas a cerrar este trimestre, esto te explica el pasado, no el pipeline abierto. Y si tu problema es que entran pocas oportunidades, aquí verás por qué se pierden las que hay, no cómo conseguir más. Para entender qué métricas comerciales seguir después, mira [qué KPIs de ventas B2B importan de verdad](/blog/kpis-ventas-b2b).
