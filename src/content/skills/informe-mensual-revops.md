---
title: "Plantilla de informe mensual de ventas para dirección: skill para IA"
description: "Skill que convierte pipeline, cierres y actividad del mes en el informe de RevOps para el comité: métricas, variaciones, tres causas y decisiones."
nombre: "Informe mensual de RevOps para comité"
tema: crm
pubDate: 2026-12-10
necesita:
  - "Mes a informar y cuota del mes y del trimestre"
  - "Export de oportunidades de los últimos 13 meses"
  - "Export de actividad comercial por comercial"
  - "Qué pasó ese mes: altas, bajas, cambios de precio o de proceso"
  - "Quién forma el comité y qué decisiones hay sobre la mesa"
entrega: "Un informe de unas dos páginas con resumen ejecutivo, decisiones que se piden al comité con opciones y recomendación, tabla de métricas contra mes anterior, año anterior y objetivo, el puente de lo ganado, las tres causas con su certeza y la cobertura del trimestre."
herramientas: ["Exports del CRM", "HubSpot", "Salesforce", "Pipedrive", "Hoja de cálculo", "Documento de informe"]
preguntas:
  - p: "¿Qué métricas debe llevar un informe mensual de ventas para dirección?"
    r: "Pipeline creado, ganado, tasa de cierre, ticket medio, ciclo de venta y cobertura del trimestre, cada una comparada contra el mes anterior, el mismo mes del año pasado y el objetivo. Lo importante es que cada métrica tenga una definición escrita, porque si no el comité discute palabras en vez de números."
  - p: "¿En qué se diferencia del informe mensual de marketing?"
    r: "El de marketing va de tráfico, leads, canales y gasto. Este empieza donde hay oportunidad: pipeline, cierres, actividad comercial y lo que el comité tiene que decidir sobre equipo, precio o prioridades."
  - p: "¿Qué hago si en el mes hubo muy pocos cierres?"
    r: "La skill da el número absoluto y la tasa de cierre de los últimos tres meses, en lugar de un porcentaje mensual que con pocas operaciones es ruido. Si una sola operación explica más de la mitad de la variación, lo dice en la primera línea."
  - p: "¿La skill se conecta a mi CRM?"
    r: "No. Trabaja con los exports que le pegues o adjuntes. Así sirve con cualquier CRM y cualquier asistente, y cada cifra del informe sale de un fichero que puedes volver a abrir."
---

Esta skill sirve de plantilla de informe mensual de ventas para dirección, pero con el método dentro: coge los exports del CRM de un mes cerrado y devuelve el informe de RevOps que se presenta al comité, con las métricas clave, la variación frente al mes anterior, las tres causas que la explican y las decisiones que se piden. Compensa cuando el informe del comité se monta a mano cada mes, ocupa veinte diapositivas y la reunión termina sin que nadie haya decidido nada.

## Para qué sirve

Un informe de ventas para dirección tiene un trabajo: que el comité salga de la sala con decisiones. La mayoría no lo consigue porque describe en vez de explicar. Se enseña el ganado del mes, una flecha roja y un gráfico de embudo, y la conversación se va a buscar culpables o a discutir qué cuenta como pipeline.

Hecho a mano, los fallos se repiten. Se compara solo contra el mes anterior, que mezcla cierres de trimestre y festivos. Se calcula la tasa de cierre con seis operaciones y se saca una conclusión. Se lee el pipeline del export de hoy como si fuera el del último día del mes. Y una limpieza del CRM que cierra cuarenta oportunidades perdidas de golpe aparece como un desplome de la tasa de cierre.

Con un prompt suelto sale algo distinto pero igual de inútil: prosa que repite la tabla, una causa que suena bien y no tiene evidencia, y recomendaciones del tipo "reforzar el seguimiento de oportunidades".

## Cómo trabaja

El orden va de lo que puede invalidar el informe hacia lo que decide.

Primero escribe las definiciones de cada métrica: qué es pipeline creado, qué cuenta como ganado, cómo se calcula la tasa de cierre y la cobertura. Después revisa la calidad de los datos, porque un 15 % del pipeline sin importe o una limpieza masiva cambian la lectura de todo lo que viene detrás.

Con eso monta la tabla de métricas contra cuatro referencias: mes anterior, mismo mes del año pasado, objetivo y media de seis meses. Separa lo creado en el mes de lo cerrado en el mes y trata las bases pequeñas como lo que son. Si quieres más contexto sobre qué indicadores merecen estar ahí, el artículo sobre [qué KPIs de ventas B2B importan de verdad](/blog/kpis-ventas-b2b) va en la misma línea.

Luego descompone la variación de lo ganado en tres efectos: cuántas oportunidades llegaron a decisión, con qué tasa se cerraron y a qué ticket. Ese puente dice dónde mirar antes de buscar causas. Las causas se recorren en orden fijo, de la más barata a la más cara de comprobar: datos y proceso, calendario, capacidad del equipo, entrada de pipeline, ejecución y mercado. Se queda con tres, cada una con evidencia, importe afectado y certeza.

Las decisiones salen de las causas, y solo pasan al comité las que el equipo no puede tomar solo. El resumen se escribe al final.

## Un ejemplo

```text
Usa la skill de informe mensual de RevOps.

Mes: noviembre. Cuota del mes: 180.000 euros. Cuota del
trimestre: 520.000 euros.

Adjunto el export de oportunidades de los últimos 13 meses
(creación, etapa, importe, cierre previsto y real, estado,
motivo de pérdida, comercial y origen) y la actividad por
comercial de octubre y noviembre.

Contexto: entró una comercial nueva el día 3, subimos precios
un 8 % el 1 de noviembre y el día 20 cerramos como perdidas
todas las oportunidades sin actividad en 90 días. El comité
está valorando contratar un SDR más.
```

Lo que devuelve es el resumen de cinco líneas, la tabla de decisiones con opciones y recomendación (la del SDR conectada a la causa que la justifique, o descartada si los datos no la sostienen), la tabla de métricas con su lectura, el puente de lo ganado, las tres causas con su certeza, la cobertura del trimestre con la fecha de la foto y una sección de calidad de datos donde la limpieza del día 20 aparece aparte, sin contaminar la tasa de cierre.

## Cuándo no usarla

Si lo que necesitas es revisar operación por operación qué está en riesgo y montar el forecast del trimestre, eso es [la revisión de pipeline y forecast](/skills/revision-pipeline-y-forecast), no un informe de comité. Si el informe es de marketing (tráfico, leads, canales y gasto), usa el [informe mensual de marketing B2B](/skills/informe-mensual-marketing).

Tampoco sirve si el CRM no tiene fechas de cierre reales ni importes fiables: el informe saldrá lleno de avisos y la conversación útil será arreglar el registro antes de reportar. Y con menos de tres o cuatro meses de histórico, ninguna variación se podrá separar del ruido.
