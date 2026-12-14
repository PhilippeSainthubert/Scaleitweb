---
title: "Cómo analizar el churn de clientes y sus motivos: skill B2B"
description: "Skill que agrupa los motivos reales de baja de tus clientes B2B, detecta en qué segmento y plan se concentran y propone acciones de retención."
nombre: "Análisis de bajas y motivos de churn"
tema: estrategia
pubDate: 2026-12-14
necesita:
  - "Listado de bajas con fecha de alta y de baja"
  - "Plan e ingreso recurrente de cada cuenta"
  - "Motivo de baja registrado"
  - "Clientes activos al inicio y al final del periodo"
  - "Opcional: encuesta de baja, notas del CRM y datos de uso"
entrega: "Un diagnóstico de por qué se van tus clientes, con cada baja clasificada y su evidencia, el ingreso perdido por causa, los patrones por segmento y antigüedad y las acciones de retención con su señal de alerta."
herramientas: ["Export de CRM", "Facturación y suscripciones", "Encuestas de baja"]
preguntas:
  - p: "¿Cuántas bajas hacen falta para sacar conclusiones?"
    r: "Con menos de 20 bajas la skill trabaja caso a caso y no da porcentajes. En los cruces por segmento solo habla de patrón si el grupo tiene al menos cinco bajas; por debajo, lo marca como indicio."
  - p: "¿Sirve si el motivo de baja del CRM está mal rellenado?"
    r: "Sí. Contrasta el motivo declarado con la encuesta, las notas y el uso de cada cuenta, y te dice en qué porcentaje no coinciden. Si solo tienes el desplegable, te avisa de que el análisis no puede ir más allá de él."
  - p: "¿En qué se diferencia de un análisis de cohortes?"
    r: "Las cohortes te dicen cuándo y cuánto se van los clientes. Esta skill te dice por qué se van y qué hacer con cada causa. Se complementan: primero ves dónde cae la curva y luego lees los motivos de esas bajas."
---

Para analizar el churn de clientes no basta con contar bajas y mirar el desplegable de motivo: hay que separar lo evitable de lo inevitable, reconstruir el motivo real de cada cuenta y ver en qué segmento, plan y momento se concentra cada causa. Esta skill hace ese trabajo con tu listado de bajas, el plan y el ingreso de cada cuenta y, si los tienes, la encuesta de salida, las notas del CRM y los datos de uso.

Compensa cuando tienes un negocio B2B con ingresos recurrentes, las bajas empiezan a pesar en la facturación y nadie sabe decir con datos por qué se van. Funciona con un CSV y texto pegado: no necesita acceso a tu CRM ni a tu herramienta de facturación.

## Para qué sirve

El motivo de baja suele ser el campo peor cuidado de la cartera. Lo rellena quien gestiona la cancelación, con prisa, eligiendo entre cinco opciones que alguien configuró hace años. Así, "precio" y "otros" acaban acumulando media lista, y la conclusión de cada trimestre es la misma: somos caros. Muchas veces el cliente marcó precio porque es la respuesta menos incómoda, cuando en realidad dejó de usar el producto meses antes o se le fue la persona que lo había contratado.

Hecho a mano, el análisis falla por tres sitios. Se mezclan bajas que no son pérdidas (fusiones, impagos por tarjeta caducada, empresas que cerraron) con las que sí lo son. Se ordena por número de bajas en vez de por ingreso perdido, y diez cuentas pequeñas tapan a dos grandes. Y se concluye que un sector "se va más" sin comparar con su peso en la cartera activa.

Con un prompt suelto, el modelo te devuelve la lista genérica de causas de churn de cualquier artículo y una batería de acciones de manual, en lugar de las causas que salen de tus propios datos.

## Cómo trabaja

Primero limpia: aparta bajas técnicas, impagos sin intención de irse, bajas inevitables y bajadas de plan, y las cuenta por separado. Todo lo demás se calcula sobre las bajas evitables, porque son las únicas sobre las que puedes actuar.

Después reconstruye el motivo de cada cuenta contrastando lo que dijo el cliente, lo que dicen las notas de los meses anteriores y lo que dice el uso. Cada clasificación lleva su cita o su dato y un nivel de confianza. Solo entonces agrupa en categorías, y las crea a partir de lo leído, con una regla: dos categorías que se arreglan con la misma acción son una sola.

Con las causas claras, cruza con antigüedad, plan, ingreso, sector y canal. La antigüedad suele ser el cruce que más explica: irse en los primeros meses apunta a la venta o al arranque, irse en la primera renovación apunta a valor no percibido. Al final busca la señal que avisaba antes de cada baja y propone acciones de prevención y de rescate con su responsable y su forma de medirlas.

El orden importa porque cada paso depende del anterior: si no limpias, las tasas salen infladas; si agrupas antes de leer, las categorías son las de siempre y no las tuyas.

Si quieres ver primero cuándo cae la retención, empieza por el [análisis de cohortes de clientes](/skills/cohortes-retencion-clientes). Si lo que te preocupa es que el dato de renovaciones esté roto, la [auditoría de datos de renovación y riesgo de baja](/skills/auditoria-datos-renovacion-churn) va antes que esta.

## Un ejemplo

```text
Usa la skill de análisis de bajas y motivos de churn. Te adjunto el
listado de cuentas que se dieron de baja entre enero y noviembre, con
columnas: id, sector, nº de empleados, plan, ingreso mensual, fecha de
alta, fecha de baja, motivo registrado y gestor. En otra pestaña van
las respuestas de la encuesta de cancelación y el último acceso de cada
cuenta. Teníamos 410 clientes activos en enero y 388 en noviembre.
Vendemos software de gestión con contrato anual.
```

Lo que recibes: un resumen con bajas evitables, ingreso perdido y las dos causas que más pesan; la tabla de limpieza; las causas ordenadas por ingreso con su definición y confianza; el cruce entre motivo declarado y motivo real; los patrones por segmento y antigüedad comparados con la cartera; las señales previas de las causas prioritarias; la tabla de acciones; y el detalle cuenta por cuenta con su evidencia. Las cifras del ejemplo son ilustrativas.

## Cuándo no usarla

No la uses si tu problema es que no consigues clientes nuevos: te dirá por qué se van los que tienes, no cómo traer más. Tampoco si las bajas son tan pocas que puedes llamar a cada cliente; con menos de veinte, una conversación con cada uno te dará más que cualquier tabla.

Si solo tienes el recuento de bajas sin plan, ingreso ni fechas, el análisis se queda corto: primero arregla el dato. Y si lo que buscas es recuperar oportunidades comerciales perdidas antes de firmar, eso es otro análisis: el de [motivos de pérdida y no decisión](/skills/analisis-motivos-perdida).
