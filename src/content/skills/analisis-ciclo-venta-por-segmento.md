---
title: "Cómo calcular el ciclo de venta por segmento: skill para B2B"
description: "Skill que calcula cuánto tarda en cerrar cada segmento, tamaño, canal y producto con tus oportunidades cerradas y dónde se pierden los días."
nombre: "Análisis del ciclo de venta por segmento"
tema: crm
pubDate: 2026-12-18
necesita:
  - "Export de oportunidades ganadas y perdidas"
  - "Fechas de creación y cierre, importe y resultado"
  - "Segmento, tamaño, canal y producto"
  - "Etapas del pipeline en orden"
  - "Opcional: historial de etapas y fechas de actividad"
entrega: "Ciclo mediano de ganadas y perdidas por segmento, tamaño, canal y producto, el mapa de etapas donde se acumulan los días muertos y una lista corta de cambios de proceso con su evidencia."
herramientas: ["Export de oportunidades cerradas", "CRM", "Hoja de cálculo"]
preguntas:
  - p: "¿Cómo se calcula el ciclo de venta?"
    r: "Como los días entre la creación de la oportunidad y su cierre, calculados sobre oportunidades cerradas y por separado para ganadas y perdidas. Conviene usar la mediana y no la media, porque unas pocas operaciones muy largas distorsionan la media."
  - p: "¿Por qué no basta con la media del CRM?"
    r: "Porque suele mezclar ganadas y perdidas, incluye oportunidades creadas el mismo día de la firma y cierres masivos por limpieza, y no distingue segmentos. La cifra resultante no describe ninguna venta real."
  - p: "¿Qué pasa si mi CRM no guarda el historial de etapas?"
    r: "La skill calcula igualmente el ciclo total por segmento, tamaño, canal y producto, pero no puede decir en qué etapa se pierde el tiempo. En ese caso te indica qué campos empezar a registrar para poder medirlo más adelante."
  - p: "¿Cuántas oportunidades hacen falta?"
    r: "Cuantas más mejor, pero lo que importa es el número por grupo. Con menos de 10 ganadas en un grupo la skill marca la cifra como orientativa, y con menos de 5 no da mediana, solo el rango observado."
---

Para calcular el ciclo de venta por segmento necesitas las oportunidades cerradas con su fecha de creación y de cierre, separar ganadas de perdidas y medir la mediana de días de cada grupo, no la media global del CRM. Esta skill hace ese cálculo con tu export de oportunidades ganadas y perdidas: te dice cuánto tarda en cerrar cada segmento, tamaño de empresa, canal y producto, en qué etapas se acumulan los días en que nadie mueve la venta y qué cambios de proceso tienen más margen para acortar el ciclo.

Compensa cuando el equipo siente que "todo va lento" sin saber dónde, cuando tienes que planificar capacidad o previsiones con plazos realistas por tipo de cliente, o cuando has abierto un segmento o un canal nuevo y quieres saber si cierra al mismo ritmo que el resto.

## Para qué sirve

El dato de ciclo que da el CRM por defecto suele ser una sola cifra para todo. Esconde lo que de verdad interesa: que un segmento tarda el doble que otro, que las oportunidades que se pierden pasan meses abiertas consumiendo tiempo comercial, o que casi todo el retraso se concentra en una espera concreta, como la revisión legal o el silencio después de enviar la propuesta.

Hecho a mano en una hoja falla en sitios predecibles. Se calcula la media y dos operaciones de un año la disparan. Se mezclan ganadas y perdidas. Entran oportunidades creadas el día de la firma, que parecen ventas de un día, y cierres masivos de una limpieza del CRM, que parecen ventas eternas. Y se concluye que "las empresas grandes tardan más" sin comprobar si lo que alarga el ciclo es el tamaño o el importe.

Con un prompt suelto, el modelo devuelve consejos genéricos para acortar el ciclo y compara con "estándares del sector" que no salen de ninguna parte.

## Cómo trabaja

Primero limpia el export: aparta los ciclos de cero días, las fechas imposibles, las renovaciones, los duplicados y los cierres masivos, y te dice cuántas oportunidades quedan fuera y por qué. Si se aparta demasiado, te avisa antes de seguir, porque el resultado dependería más del registro que de la venta.

Después calcula el ciclo base con mediana y percentiles, siempre separando ganadas de perdidas, y lee la relación entre las dos: si las perdidas duran mucho más, el equipo tarda en descartar y ahí suele estar el ahorro más fácil. Luego repite el cálculo por segmento, tamaño, canal y producto, con tasa de cierre e importe, y cruza las dimensiones para no atribuir al tamaño lo que en realidad es el ticket.

Con historial de etapas o fechas de actividad, localiza los puntos donde se acumulan los días: etapas que se llevan buena parte del ciclo, etapas con mucha dispersión y huecos largos sin actividad. Mide también a partir de qué edad una oportunidad prácticamente deja de cerrarse, para fijar un umbral de revisión del pipeline.

Por último propone cambios de proceso, como mucho dos por punto de acumulación, cada uno con la evidencia que lo justifica, el margen observado presentado como hipótesis y cómo medir si funciona.

El orden importa: medir sobre datos sucios da conclusiones falsas y proponer cambios sin saber dónde se pierden los días es volver al prompt genérico. Si quieres ver también la conversión entre etapas, el [análisis de conversión y fugas por etapa](/skills/analisis-conversion-por-etapa) complementa este trabajo.

## Un ejemplo

```text
Usa la skill de análisis del ciclo de venta por segmento. Te paso el
export de oportunidades cerradas de 2025 y 2026 (ganadas y perdidas)
con fecha de creación, fecha de cierre, importe, sector, número de
empleados, origen (inbound, outbound, partner) y producto. En nuestro
CRM la oportunidad se crea cuando hay una primera reunión hecha. Las
etapas son: descubrimiento, demo, propuesta, negociación y firma.
También te paso el historial de cambios de etapa. En marzo hicimos una
limpieza grande del pipeline.
```

Lo que recibes: un resumen de cinco líneas con el ciclo mediano de ganadas y perdidas y el punto principal de días muertos, el recuento de oportunidades analizadas y apartadas (incluidas las de la limpieza de marzo), la tabla de ciclo por sector, tamaño, origen y producto con su fiabilidad, la lectura cruzada con el importe, el tiempo por etapa, la tasa de cierre por edad con el umbral de revisión y la lista de cambios de proceso priorizados. Es un ejemplo ilustrativo: las cifras salen siempre de tu export.

## Cuándo no usarla

No sirve para revisar el pipeline abierto ni para hacer la previsión del trimestre: trabaja con oportunidades ya cerradas. Tampoco mide cuánto tarda un contacto en convertirse en lead u oportunidad antes de que exista la oportunidad; para eso está el [análisis de ciclo y ventana de conversión](/skills/analisis-ventana-conversion-b2b). Y no explica por qué se pierden las ventas, solo cuánto duran.

Si tienes pocas decenas de oportunidades cerradas, el desglose por cuatro dimensiones dará grupos demasiado pequeños: quédate con el ciclo total y una sola dimensión. Si las fechas de creación no se registran con un criterio estable, el resultado medirá la disciplina de registro más que la venta.

Los cambios que propone son hipótesis con evidencia, no ahorros garantizados. Para el cambio más habitual en las esperas del final, la firma, el [plan mutuo de cierre con el cliente](/skills/plan-mutuo-de-cierre) te ayuda a ponerlo en marcha.
