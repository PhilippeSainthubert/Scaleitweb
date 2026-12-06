---
title: "Plantilla de forecast de ventas trimestral: skill de previsión"
description: "Skill que calcula la previsión de ventas del trimestre en escenario bajo, base y alto con tus tasas reales por etapa, y mide el hueco respecto al objetivo."
nombre: "Previsión de ventas por ponderación y escenarios"
tema: crm
pubDate: 2026-12-06
necesita:
  - "Export de oportunidades abiertas en CSV"
  - "Histórico de operaciones cerradas de 12 meses"
  - "Lista ordenada de las etapas del pipeline"
  - "Objetivo del trimestre y fechas de inicio y fin"
  - "Opcional: lo ya cerrado ganado en el trimestre"
  - "Opcional: campo de siguiente paso con fecha"
entrega: "La previsión de cierre del trimestre en escenario bajo, base y alto, cada uno con su regla de inclusión, más el hueco respecto al objetivo y tres listas de operaciones: las que deciden el resultado, las de palanca y las de riesgo."
herramientas: ["Export de oportunidades", "Histórico de cierres", "Hoja de cálculo"]
preguntas:
  - p: "¿Sirve si no tengo histórico de operaciones cerradas?"
    r: "Solo a medias. Sin histórico no hay tasas propias por etapa, así que la skill usa las que tú le des o las que trae configuradas el CRM, y las etiqueta como declaradas y no verificadas en todas las tablas."
  - p: "¿Por qué tres escenarios y no un número único?"
    r: "Porque un número único esconde de qué depende. Cada escenario lleva escrita su regla de inclusión, así que en la revisión se discute el criterio y no la corazonada de cada comercial."
  - p: "¿En qué se diferencia de la previsión que ya da mi CRM?"
    r: "El CRM pondera con los porcentajes por etapa que alguien configuró al montarlo. Esta skill los recalcula con tus cierres reales y además descarta las operaciones cuyo ciclo restante no cabe en el trimestre."
  - p: "¿Puedo usarla a mitad de trimestre?"
    r: "Sí, es su mejor momento. Cuanto menos tiempo queda, más operaciones quedan fuera por fecha, y ahí es donde la previsión del CRM más se separa de lo que acaba pasando."
---

Si buscas una plantilla de forecast de ventas trimestral, lo que necesitas no es una hoja con celdas vacías: es el criterio que decide qué entra en cada escenario y con qué porcentaje se pondera. Esta skill calcula la previsión del trimestre desde tu pipeline abierto y tu histórico de cierres, la presenta en escenario bajo, base y alto, mide el hueco respecto al objetivo y te dice qué operaciones lo deciden.

Trabaja con lo que exportas del CRM y con las operaciones que cerraste el último año. No toca nada en la herramienta: lee, calcula las tasas reales de cada etapa y deja a la vista de dónde sale cada parte del número.

## Para qué sirve

La previsión que sale del CRM se construye con los porcentajes por etapa que alguien dejó configurados el día que se montó. Nadie los ha comprobado desde entonces. El resultado es un número que nadie defiende en la reunión de dirección y que todo el mundo corrige a ojo antes de enseñarlo.

Hecho a mano en una hoja de cálculo, el problema se mueve de sitio. Se arrastra la fórmula, se multiplica importe por probabilidad y sale una cifra que ignora lo único que decide un trimestre: el tiempo. Una operación en propuesta por 80.000 euros, con un ciclo mediano de 70 días desde esa etapa, no aporta nada a un trimestre al que le quedan tres semanas, aunque la fecha prevista diga que cierra el 28. Sumarla igual es lo que hace que el forecast falle siempre por el mismo lado.

Con un prompt suelto el fallo es más caro todavía: el modelo se inventa tasas de conversión por etapa que suenan razonables y te devuelve un número con dos decimales. El detalle de qué KPIs conviene mirar en esta conversación está en [qué KPIs de ventas B2B importan de verdad](/blog/kpis-ventas-b2b).

## Cómo trabaja

Primero encaja la ventana del trimestre y separa lo ya ganado de lo abierto, porque lo cerrado es un hecho y no se pondera nunca. Después calcula las tasas por etapa con tus cierres reales, por cohortes de entrada a la etapa, y comprueba que suben según avanza el pipeline. Si una etapa tardía convierte peor que una anterior, lo dice: eso significa que la etapa se marca sin cumplir su criterio, y ningún forecast arregla eso.

Solo entonces pondera operación a operación, multiplicando importe por tasa y por un factor de fecha que compara el ciclo restante de esa etapa con los días que quedan de trimestre. Ese orden importa: ponderar antes de corregir fechas es lo que infla el número.

Los tres escenarios no son el base más o menos un porcentaje. Cada uno lleva su regla de inclusión escrita, así que en la revisión se discute el criterio y no la intuición de cada comercial. Al final salen tres listas: las operaciones que deciden el trimestre, las de palanca (donde avanzar una etapa añade más importe esperado, que casi nunca son las más grandes) y las de riesgo.

Antes de lanzarla conviene tener el pipeline razonablemente limpio, con la [revisión de higiene del pipeline abierto](/skills/higiene-pipeline-oportunidades). Ponderar fechas vencidas y operaciones zombis solo da un número falso con más decimales.

## Un ejemplo

```text
Usa la skill de previsión de ventas ponderada. Te paso el export de
oportunidades abiertas (142 filas) con columnas: id, empresa, comercial,
etapa, importe, fecha de cierre prevista, fecha de creación, última
actividad y siguiente paso. Adjunto también las operaciones cerradas de
los últimos 12 meses, ganadas y perdidas, con fecha de creación y de
cierre. Etapas, en orden: Contacto, Discovery, Propuesta, Negociación.
Trimestre: del 1 de enero al 31 de marzo. Objetivo: 600.000 euros.
Ya cerrado ganado en el trimestre: 180.000 euros.
```

Lo que recibes: el titular con el escenario base y el rango, la tabla de tasas por etapa indicando de cuántas operaciones sale cada una, la previsión operación a operación con su tasa y su factor de fecha, la tabla de los tres escenarios, el hueco respecto al objetivo con su cobertura, las tres listas con acción y fecha, el arrastre al trimestre siguiente y el bloque de supuestos.

## Cuándo no usarla

No la uses si no tienes histórico de cierres y tampoco tasas propias: sin eso solo puedes ponderar con los porcentajes por defecto del CRM, y eso ya lo hace el CRM. Tampoco si tienes menos de veinte operaciones abiertas, porque con esa muestra la ponderación añade ruido y conviene revisar una a una.

Si al mirar las tasas descubres que las etapas no significan lo mismo para cada comercial, el trabajo está antes: ahí es el momento de pasar por el [rediseño de etapas del pipeline B2B](/skills/diseno-etapas-pipeline-b2b). Y si lo que necesitas es decidir a quién llamar mañana, no un número para dirección, esta skill te dará más de lo que pides.
