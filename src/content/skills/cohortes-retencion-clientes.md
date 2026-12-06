---
title: "Análisis de cohortes: cómo se hace, con una skill de IA"
description: "Skill que convierte tu export de clientes en una tabla de cohortes de retención e ingresos y la lee: dónde cae la curva, qué cohorte mejora y qué es ruido."
nombre: "Análisis de cohortes de clientes"
tema: analitica
pubDate: 2026-12-06
necesita:
  - "Export de clientes con identificador y fecha de alta"
  - "Actividad o facturación mes a mes de cada cliente"
  - "Qué cuenta como cliente activo"
  - "Periodo cubierto y fecha de corte del export"
  - "Opcional: canal de adquisición, plan, tamaño y país"
entrega: "La tabla de cohortes de retención de clientes y, si hay importes, la de ingresos bruta y neta, con su lectura horizontal, vertical y diagonal, los hallazgos priorizados y los avisos de muestra corta."
herramientas: ["Export de facturación", "CRM", "Hoja de cálculo"]
preguntas:
  - p: "¿Cómo se hace un análisis de cohortes, en una frase?"
    r: "Agrupas a los clientes por el mes en que se dieron de alta y mides qué porcentaje de cada grupo sigue activo en su mes 1, 2, 3 y siguientes. Lo que convierte eso en análisis no es la tabla, es leerla por filas, por columnas y por diagonales."
  - p: "¿Cuántos clientes hacen falta para que la tabla diga algo?"
    r: "Depende del tamaño de cada cohorte, no del total. Por debajo de 20 o 30 clientes por cohorte un solo cliente mueve varios puntos, así que la skill agrupa por trimestre y avisa de qué comparaciones no aguantan."
  - p: "¿Sirve si vendo con contratos anuales?"
    r: "Sí, pero cambia la lectura. Con contrato anual solo hay decisión de renovar en el mes 12, así que la permanencia se mide en los meses 12, 24 y 36, y en los intermedios se mira actividad o ampliación de contrato."
  - p: "¿Me calcula el LTV?"
    r: "Solo si la curva de retención se aplana. Si sigue cayendo mes a mes, cualquier valor de vida del cliente sería una extrapolación, y la skill lo marca como no estimable en vez de dar un número."
---

Si buscas cómo se hace un análisis de cohortes, la parte difícil no es la tabla: es decidir qué cuenta como cliente activo, qué celdas están incompletas y qué diferencias entre cohortes son señal y cuáles son tamaño de muestra. Esta skill monta la tabla desde tu export de clientes, con una fila por mes de alta y una columna por mes de vida, y después la lee para decirte dónde cae la curva, qué cohortes se comportan distinto y qué decisión sale de ahí.

Trabaja con lo que exportas de la facturación o del CRM. No se conecta a nada ni toca tus sistemas: lee el fichero, deja a la vista lo que descarta y explica de dónde sale cada número.

## Para qué sirve

La métrica de bajas mensual dice cuánto se te escapa, pero no cuándo ni a quién. Una media del 4% puede ser una base estable con alguna baja suelta o un goteo constante del primer mes que te obliga a captar sin parar solo para no encoger. Son dos negocios distintos y la misma cifra los tapa a los dos.

Hecho a mano en una hoja de cálculo, aparecen siempre los mismos tres fallos. El primero es leer la última columna de la tabla como si fuese real cuando el mes está a medias, y concluir que la retención se ha hundido. El segundo es recalcular el porcentaje sobre los clientes que quedan vivos en vez de sobre el tamaño original de la cohorte, con lo que la curva se aplana sola. El tercero es comparar cohortes de doce clientes y montar una reunión alrededor de una diferencia que mueve una sola baja.

Con un prompt suelto suele pasar algo peor: el modelo rellena las celdas que no tienen observación, dibuja un triángulo completo y da una retención a 24 meses de cohortes que llevan tres meses vivas.

## Cómo trabaja

Primero fija las definiciones y las enseña: qué es estar activo, si la unidad es la empresa o la suscripción, qué pasa con los clientes que se van y vuelven, y si las cohortes son mensuales o trimestrales según el volumen de cada una. Ese orden importa, porque cambiar cualquiera de esas cuatro cosas después obliga a rehacer la tabla entera.

Luego limpia: cuentas internas, duplicados de la misma empresa con dos registros, altas sin actividad en el mes 0 y altas falsas creadas por una migración de sistema. Deja el recuento de descartes a la vista para que la tabla se pueda auditar.

Con eso monta la matriz, siempre sobre el tamaño original de cada cohorte, y añade la versión de ingresos bruta y neta cuando hay importes. Las dos juntas, porque la retención neta por encima del 100% con la de clientes cayendo significa que unas pocas cuentas sostienen el número.

La lectura va en tres direcciones: la fila da la forma de la curva y el mes del escalón, la columna compara el mismo mes de vida entre cohortes para ver si algo mejoró, y la diagonal delata los eventos de calendario, desde una subida de precios hasta agosto. Antes de afirmar nada compara la diferencia con lo que mueven dos clientes en la cohorte más pequeña.

Si quieres pasar de la retención al valor del cliente, el siguiente paso natural es el [modelo de LTV y ratio LTV CAC](/skills/modelo-ltv-suscripcion), que necesita exactamente la curva que produce esta skill.

## Un ejemplo

```text
Usa la skill de análisis de cohortes. Te paso un CSV con 1.840 clientes
y columnas: id_cliente, empresa, fecha_alta, fecha_baja, plan, canal,
pais y una columna de facturación por mes desde enero de 2024 hasta
noviembre de 2026. Activo = factura pagada en el mes. Unidad: empresa.
Suscripción mensual. Fecha de corte del export: 30 de noviembre de 2026.
Quiero saber si las cohortes de este año retienen mejor que las del
anterior y en qué mes se concentra la caída.
```

Lo que recibes: el bloque de definiciones, el recuento de filas descartadas, la tabla de retención de clientes con la diagonal incompleta marcada, las tablas de ingresos bruta y neta, la lectura por filas, columnas y diagonales, las tablas por canal y plan donde haya muestra, y de tres a cinco hallazgos con su acción.

## Cuándo no usarla

No la uses si no tienes identificador y fecha de alta por cliente. Con un total de clientes por mes se puede calcular la baja mensual, pero no cohortes, y la skill te lo dirá en vez de inventarlo.

Tampoco si llevas menos de seis meses facturando: tendrás dos o tres cohortes y ninguna curva que leer. Y si lo que buscas es dónde se pierden los visitantes antes de convertirse en clientes, el análisis que necesitas es otro, el del [mapa de fugas del embudo web](/skills/embudo-conversion-fugas). Las cohortes empiezan donde termina el embudo.
