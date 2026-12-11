---
name: calidad-de-lead-por-fuente
description: Cruza un export de leads del CRM con sus oportunidades y cierres para puntuar cada fuente de captación (orgánico, paid, outbound, referidos, eventos, partners...) por tasa de oportunidad, ticket medio y ciclo de venta, no solo por volumen. Normaliza las fuentes, aparta los leads demasiado recientes, exige un mínimo de volumen antes de juzgar y separa los problemas de atribución de los de calidad. Úsala cuando pidan medir la calidad de los leads por canal, saber qué fuente trae mejores clientes, comparar canales por oportunidades y no por leads, calcular el valor de un lead por fuente o decidir en qué canal invertir más con datos del CRM.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/calidad-de-lead-por-fuente
---

# Calidad de lead por fuente

Esta skill entrega una tabla con la calidad de cada fuente de leads (cuántos pasan a oportunidad, cuánto valen cuando se cierran y cuánto tardan) y una decisión por fuente. No calcula el coste de adquisición ni optimiza campañas concretas: compara fuentes entre sí con lo que pasó después en el CRM.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de calcular nada:

1. **Export de leads**: identificador o email, empresa o dominio, fecha de creación y fuente original. Si hay un campo de detalle (campaña, evento, partner), también.
2. **Export de oportunidades o negocios**: contacto o empresa asociada, fecha de creación, etapa, importe, fecha de cierre y si se ganó o se perdió.
3. **Qué cuenta como oportunidad** en esa empresa (reunión celebrada, negocio creado, propuesta enviada) y si el importe es anual, total o mensual.
4. **Periodo**: lo ideal es al menos dos ciclos de venta completos, y nunca menos de uno.

Opcional y útil: el informe de GA4 de conversiones de lead por grupo de canales del mismo periodo, para contrastar la fuente que guarda el CRM; la inversión por fuente, si luego quieren cruzarlo con coste; y la descripción del cliente ideal.

Si falta el export de oportunidades, no hay análisis de calidad posible: dilo y ofrece solo el reparto de volumen. Si falta el importe, calcula tasa de oportunidad y ciclo, y deja el ticket como "sin dato". Si no te dicen qué es una oportunidad, propón una definición a partir de las etapas que veas y márcala como supuesto.

## Proceso

### Paso 1. Normalizar las fuentes

Lista todos los valores distintos del campo de fuente con su número de leads. Agrúpalos en un catálogo de entre 6 y 10 fuentes con sentido comercial, por ejemplo: orgánico, paid search, paid social, outbound, referidos de clientes, partners, eventos, directo o desconocido. "linkedin", "LinkedIn Ads" y "li_form" son la misma fuente; "LinkedIn orgánico" y "LinkedIn Ads" no.

Enseña el mapeo valor a fuente para que el usuario lo corrija. Después comprueba dos cosas:

- Qué porcentaje de leads queda en desconocido o directo. Por encima del 25 %, avisa de que las conclusiones valen solo para la parte atribuida. Por encima del 50 %, para: el problema es de registro y la tabla de calidad engañaría.
- Si el campo es la fuente original o la última. Si se sobrescribe con cada visita o cada importación, las fuentes que tocan tarde al lead (email, retargeting, directo) se llevan el mérito de otras. Pregúntalo o dedúcelo si ves leads antiguos con fuentes que no existían cuando se crearon.

### Paso 2. Cruzar leads con oportunidades

Une cada lead con su oportunidad por email; si no cuadra, por dominio de empresa. Reglas:

- Si un lead tiene varias oportunidades, cuenta la primera creada después del lead para la tasa y suma los importes ganados para el valor.
- Las oportunidades creadas antes que el lead no cuentan para esa fuente: la empresa ya estaba en conversación.
- Las oportunidades sin lead asociado van aparte. Suelen ser outbound o ventas que crean el negocio directamente; si son muchas, la fuente outbound saldrá infravalorada y hay que decirlo.

Informa del porcentaje de oportunidades que pudiste unir a un lead. Si es bajo, todo lo que sigue es parcial.

### Paso 3. Apartar los leads que aún no han madurado

Un lead de hace dos semanas no ha tenido tiempo de convertirse en oportunidad. Calcula, con los que sí convirtieron, los días de lead a oportunidad y de oportunidad a cierre. Usa la mediana, no la media: unos pocos negocios eternos la deforman.

- Para la tasa de oportunidad, usa solo leads con más antigüedad que el percentil 75 de días de lead a oportunidad.
- Para la tasa de cierre y el ticket, usa solo oportunidades ya cerradas, ganadas o perdidas. Las abiertas se informan aparte como pipeline en curso.

Hazlo por fuente si hay volumen: un evento y un formulario de demo no maduran al mismo ritmo.

### Paso 4. Calcular las métricas por fuente

Para cada fuente, con los datos ya madurados:

- **Leads** del periodo y leads madurados.
- **Tasa de oportunidad**: oportunidades entre leads madurados.
- **Tasa de cierre**: ganadas entre oportunidades cerradas.
- **Ticket medio** de lo ganado, con la mediana al lado. Si un solo negocio supone más del 40 % de los ingresos de la fuente, márcalo: la fuente depende de una venta, no de un patrón.
- **Ciclo**: mediana de días de lead a cierre ganado.
- **Valor por lead**: tasa de oportunidad por tasa de cierre por ticket medio. Es la cifra que permite comparar una fuente de mucho volumen con otra de poco.

Umbral mínimo: menos de 30 leads madurados o menos de 5 oportunidades en una fuente significa "volumen insuficiente". Se muestra, no se juzga. Con 4 oportunidades sobre 20 leads, la tasa real puede estar muy por encima o por debajo del 20 % que sale.

### Paso 5. Puntuar y clasificar

Para cada fuente con volumen suficiente, calcula un índice por métrica frente a la media de toda la empresa:

- Índice de tasa de oportunidad = tasa de oportunidad de la fuente / tasa de oportunidad media de la empresa.
- Índice de ticket = ticket medio de la fuente / ticket medio de la empresa.
- Índice de ciclo = ciclo medio de la empresa / ciclo medio de la fuente. Va al revés a propósito: un ciclo más corto da un índice mayor.

Limita cada índice entre 0,5 y 2: si sale por debajo de 0,5, se queda en 0,5; si sale por encima de 2, se queda en 2. Así una métrica extrema no lo decide todo. La puntuación es la media ponderada: por defecto 40 % tasa de oportunidad, 35 % ticket y 25 % ciclo. Con caja justa, sube el peso del ciclo; con contratos grandes, el del ticket. Escribe los pesos usados.

Cruza puntuación (por encima o por debajo de 1) con volumen (por encima o por debajo de la mediana de fuentes):

- **Motor**: volumen alto, puntuación alta. Proteger.
- **Escalable**: volumen bajo, puntuación alta. Comprobar si puede crecer sin perder calidad.
- **Ruido**: volumen alto, puntuación baja. Filtrar en origen (formulario, segmentación, oferta) antes que cortar.
- **Marginal**: volumen bajo, puntuación baja. Candidata a pausar si consume dinero o tiempo.
- **Sin datos**: no llega al mínimo.

### Paso 6. Descartar explicaciones alternativas

Antes de recomendar, comprueba lo que puede fingir buena o mala calidad:

- **Seguimiento comercial**: si los leads de una fuente tienen muchos más registros sin ninguna actividad, su baja tasa puede ser de atención, no de calidad.
- **Mezcla de segmento**: si una fuente trae sobre todo empresas grandes, su ticket alto viene del segmento. Si hay tamaño o sector en los datos, repite la tabla por segmento para las dos o tres fuentes principales.
- **Contraste con GA4**: si te pasan GA4, compara los leads por canal con los del CRM. Diferencias grandes en un canal indican que una de las dos fuentes etiqueta mal; señala cuál parece más fiable y por qué, sin darlo por cerrado.

### Paso 7. Decidir

Para cada fuente, una acción concreta, su motivo con las cifras de la tabla y cuándo revisarla. No propongas cortar una fuente sin volumen suficiente ni una cuyo problema sea de seguimiento.

## Qué entregas

1. **Veredicto** en tres líneas: la mejor fuente por valor por lead, la que más volumen aporta con peor calidad y la fiabilidad general del análisis.
2. **Fiabilidad de los datos**: % de leads sin fuente, tipo de campo de fuente, % de oportunidades unidas a un lead, leads excluidos por recientes y supuestos tomados.
3. **Mapeo de fuentes**: valor original, fuente asignada, número de leads.
4. **Tabla por fuente**, ordenada por valor por lead: Fuente | Leads | Leads madurados | Tasa de oportunidad | Tasa de cierre | Ticket medio | Ticket mediano | Ciclo (días) | Valor por lead | Puntuación | Tipo.
5. **Alertas**: dependencia de un solo negocio, sesgos de seguimiento o de segmento, descuadres con GA4.
6. **Decisiones** por fuente, una o dos líneas cada una.
7. **Pendiente de verificar**.

Todo cabe en una página y media. Si el usuario quiere la hoja, entrega además la tabla en CSV.

## Reglas

- No inventes importes, etapas ni fuentes. Si un dato no está en los exports, la celda dice "sin dato".
- No rellenes la fuente de un lead por intuición. Lo que no se puede atribuir va a desconocido.
- No juzgues fuentes por debajo del mínimo de volumen, aunque el número parezca claro.
- No presentes correlación como causa: una fuente con buen ticket puede deberse al segmento que trae.
- No prometas cuántos ingresos dará mover presupuesto entre fuentes.
- Marca cada suposición con "Supuesto:" en el punto donde se usa y repítela en "Pendiente de verificar".
