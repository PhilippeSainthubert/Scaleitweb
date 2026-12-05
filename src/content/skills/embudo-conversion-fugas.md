---
title: "Skill para detectar las fugas del embudo de conversión web"
description: "Cómo detectar fugas en el embudo de conversión: una skill que calcula dónde se pierde más valor paso a paso y en qué escalón conviene intervenir primero."
nombre: "Mapa de fugas del embudo web"
tema: cro
pubDate: 2026-12-05
necesita:
  - "Los pasos del embudo en orden, con su evento o su página"
  - "Export con visitas y conversiones de cada paso en un periodo cerrado"
  - "El mismo export abierto por canal, dispositivo o formulario"
  - "Valor por lead y tasa de lead a cliente, si los tienes"
entrega: "El embudo descompuesto con la tasa de paso, la acumulada y la pérdida de cada escalón, las fugas ordenadas por conversiones y dinero recuperables, el reparto de cada fuga por segmento y la decisión de en qué paso intervenir primero."
herramientas: ["GA4", "Herramienta de formularios", "CRM", "Hoja de cálculo"]
preguntas:
  - p: "¿Qué diferencia hay entre la mayor caída y la mayor fuga?"
    r: "La caída es el porcentaje que se pierde en un escalón; la fuga es cuánto valor se va por ahí. Un paso que pierde el 85% de 300 visitas tira 255 personas, y otro que pierde el 25% de 20.000 tira 5.000. La skill ordena por valor recuperable, no por el porcentaje más feo."
  - p: "¿Usa benchmarks del sector para saber si un paso convierte mal?"
    r: "No. Los benchmarks que circulan comparan negocios distintos y no se pueden comprobar. El techo de cada paso sale de tus propios datos: el mejor segmento de ese mismo escalón, un periodo anterior mejor o un formulario parecido tuyo. Si no hay ninguno, lo deja marcado como supuesto."
  - p: "¿Me vale si mi web tiene poco tráfico?"
    r: "Vale para ver la forma del embudo, pero la skill marca como no concluyentes los pasos con volumen insuficiente en vez de priorizarlos. Con pocos datos conviene ampliar el periodo antes de tomar decisiones sobre tasas que se mueven solas."
  - p: "¿Incluye el rediseño de la página o del formulario?"
    r: "No. Entrega el escalón donde intervenir, qué cambiar, qué métrica tiene que moverse y cuál no debe empeorar. El rediseño o el test concreto es el trabajo siguiente."
---

Esta skill detecta en qué punto del embudo de conversión se pierde más valor y dice en qué escalón conviene intervenir primero. Toma tu export de pasos con visitas y conversiones, calcula la tasa de paso y la acumulada de cada etapa, traduce cada fuga a conversiones y dinero recuperables, y ordena el trabajo por lo que cuesta cada agujero, no por el porcentaje que peor pinta tiene.

Compensa cuando sabes que la web convierte poco pero no sabes dónde. No es un diagnóstico de caída: aquí no ha pasado nada raro, el embudo lleva meses funcionando así y lo que hay que decidir es qué escalón se toca el mes que viene con el equipo que tienes.

## Para qué sirve

El problema de mirar un embudo es que casi todo el mundo se queda con el porcentaje más llamativo. El paso que pierde el 90% salta a la vista, pero si por ahí pasan trescientas personas, arreglarlo entero cambia poco. Mientras tanto, un escalón que pierde un cuarto de veinte mil visitas se lleva miles de personas sin que nadie lo mire.

A mano suele fallar por tres cosas. La primera es que el embudo que se analiza no es una secuencia real: hay pasos opcionales, entradas laterales desde anuncios o eventos duplicados que hacen que una tasa pase del 100%, y entonces las tasas no significan nada. La segunda es confundir una fuga con un evento mal medido: si un escalón pierde casi todo y el siguiente funciona de maravilla, lo más probable es que falte medición, y ahí el arreglo es una [auditoría de eventos de GA4](/skills/auditoria-eventos-ga4) y no un rediseño. La tercera es valorar las mejoras de arriba sin multiplicar por lo que convierten los pasos de abajo, que es lo que infla las promesas.

Con un prompt suelto sale un resumen descriptivo: te repite las cifras que ya estaban en el CSV, señala el porcentaje más bajo y recomienda "mejorar la experiencia de usuario".

## Cómo trabaja

El orden está pensado para no priorizar sobre números que no se sostienen.

Primero valida que los pasos forman una secuencia de verdad y que las unidades son las mismas. Después calcula las tres cifras de cada escalón: tasa de paso, tasa acumulada y pérdida absoluta, que es la que manda. Luego separa lo que es fuga real de lo que es ruido por volumen bajo o artefacto de medición, porque arreglar la medición suele ser la intervención más barata del lote.

Con eso limpio, fija un techo realista para cada paso usando tus propios segmentos: si en escritorio ese escalón convierte al doble que en móvil, ya sabes que la misma página puede hacerlo mejor. Ese techo es el que permite calcular las conversiones recuperables, multiplicadas por las tasas de los pasos siguientes y, si das el valor por lead, convertidas en euros.

Al final abre cada fuga grande por dispositivo, canal y formulario para ver si es de todos o de una parte, y elige un solo paso para empezar, con la regla de arreglar de abajo arriba: traer más gente a un embudo que gotea abajo es la forma más cara de crecer.

## Un ejemplo

```text
Usa la skill de mapa de fugas del embudo web.

Adjunto el export de GA4 de los últimos 90 días con los pasos
en este orden: sesiones, vista de página de servicio, vista de
/demo, inicio de formulario, envío de formulario. Va también el
mismo export abierto por dispositivo y por fuente/medio, y el
export del CRM con leads creados y reuniones agendadas.

Un lead nos vale unos 400 euros de media y cierra alrededor
del 15%. Quiero saber qué escalón arreglamos primero en enero.
```

Lo que devuelve es el veredicto con la fuga mayor y el paso recomendado, la tabla del embudo con las tasas y la pérdida de cada escalón, la tabla de fugas ordenada por conversiones recuperables con su techo y de dónde sale, el reparto de las fugas grandes por dispositivo y canal, los avisos de medición y los supuestos que ha usado para estimar.

## Cuándo no usarla

Si lo que ha pasado es una bajada reciente con fecha, esto no es lo tuyo: eso se investiga con un [diagnóstico de caída de conversiones](/skills/checklist-caida-conversiones), que cruza periodos y cambios desplegados. Si tu web recibe muy poco tráfico, las tasas se mueven solas y la priorización no se sostiene. Si no tienes el embudo medido por pasos y solo sabes sesiones y leads, primero hay que medir. Y si ya sabes qué escalón quieres arreglar, sáltate el mapa y ve directo a la intervención, por ejemplo a [optimizar el formulario de captación](/skills/optimizar-formulario-captacion).
