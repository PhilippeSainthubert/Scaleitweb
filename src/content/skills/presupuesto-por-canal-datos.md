---
title: "Cómo repartir el presupuesto de marketing entre canales: skill"
description: "Skill que redistribuye tu presupuesto de marketing B2B entre canales con gasto, CAC y pipeline cerrado, y estima el impacto de cada movimiento."
nombre: "Reparto de presupuesto según datos"
tema: analitica
pubDate: 2026-12-13
necesita:
  - "Gasto, leads, oportunidades y clientes por canal y mes"
  - "Duración media del ciclo de venta"
  - "Presupuesto del próximo periodo"
  - "Restricciones y mínimos que no se pueden tocar"
  - "Cómo asigna el CRM el canal de origen"
entrega: "Una tabla de canales con coste por oportunidad y por cliente, la clasificación de cada uno y una lista de movimientos de dinero con su impacto estimado en rango, el plazo para verlo y la señal para revertir."
herramientas: ["Plataformas de anuncios", "CRM", "GA4", "Hoja de cálculo"]
preguntas:
  - p: "¿Cómo se reparte el presupuesto de marketing entre canales en B2B?"
    r: "Comparando lo que cuesta en cada canal una oportunidad o un cliente, no un lead, y mirando si el siguiente euro rendirá igual que los anteriores. Después se mueve dinero de forma gradual, de los canales caros con muestra suficiente a los que tienen buen coste y margen para crecer."
  - p: "¿Por qué no basta con mirar el coste por lead?"
    r: "Porque en B2B el canal con el lead más barato a menudo trae leads que nunca llegan a oportunidad. La skill enseña el ranking por lead al lado del ranking por oportunidad y por cliente, y si cambian de orden lo señala como el hallazgo principal."
  - p: "¿Cuántos meses de datos necesita?"
    r: "Al menos seis meses por canal, y más si el ciclo de venta es largo, porque los cierres de los meses recientes todavía no han llegado. Los meses más recientes que el ciclo de venta se usan solo para oportunidades, no para cierres."
  - p: "¿El impacto estimado es una previsión fiable?"
    r: "Es una estimación con dos escenarios, conservador y base, y los supuestos a la vista. Sirve para ordenar decisiones y fijar qué vigilar, no para prometer un resultado."
---

Esta skill te dice cómo repartir el presupuesto de marketing entre canales a partir de lo que cada uno ha generado de verdad: gasto, leads, oportunidades y clientes cerrados. Devuelve movimientos concretos de dinero, de qué canal a cuál y cuánto, con el impacto estimado de cada uno en rango, el plazo en que se verá y la señal que indica que hay que dar marcha atrás.

Compensa cuando hay tres o más canales con gasto, toca preparar el presupuesto del trimestre o del año y la conversación interna gira en torno a opiniones ("LinkedIn no funciona", "hay que meter más en Google") en lugar de en el pipeline que trae cada uno.

## Para qué sirve

El reparto de presupuesto suele decidirse por inercia: lo del año pasado con algún ajuste, o más dinero al canal que trae más leads. Ninguna de las dos cosas mira lo que importa, que es cuánto cuesta en cada canal una oportunidad y un cliente, y si el siguiente euro va a rendir como los anteriores.

Hecho a mano, los fallos se repiten. Se ordenan los canales por coste por lead, que en ciclos de venta largos [engaña de forma sistemática](/blog/cpl-enganoso-ciclos-largos). Se comparan cierres de este trimestre con gasto de este trimestre, cuando esos cierres vienen de leads de hace meses. Se extrapola en línea recta: si un canal da oportunidades a 400 euros, se supone que el doble de gasto dará el doble, sin mirar si ya está saturado. Y se recorta un canal de arriba del embudo porque el CRM, que guarda el último clic, no le atribuye nada.

Con un prompt suelto pasa algo parecido: el asistente devuelve un reparto en porcentajes que suena razonable, sin decir con qué datos ni qué pasa si sale mal.

## Cómo trabaja

El orden va de lo que invalida el análisis a lo que lo afina.

Primero comprueba que los datos se pueden comparar: agrupa los resultados por mes de creación del lead, separa los meses demasiado recientes para tener cierres, aparta los canales que no se pueden cruzar con el CRM y aplica umbrales de muestra. Un canal con tres clientes no tiene coste por cliente fiable, y la skill trabaja con oportunidades en su lugar.

Después ordena los canales por coste por oportunidad y por cliente, con el ranking por lead al lado. Si los rankings no coinciden, ese es el hallazgo que abre el informe.

El tercer paso es el que suele faltar: separar el rendimiento medio del marginal. Mira los meses con distinto nivel de gasto, la cuota de impresiones perdida por presupuesto en búsqueda o la frecuencia en social para saber si un canal tiene margen o está cerca del techo. Si el gasto ha sido plano todo el periodo, lo dice: escalar ahí es una prueba, no una certeza.

Con eso clasifica cada canal en escalar, mantener, recortar, probar o no tocar, y diseña los movimientos con límites: cambios graduales por canal, un mínimo para que cada canal siga dando conclusiones y el impacto neto calculado restando lo que pierde el canal que cede dinero. Cada movimiento sale con su indicador de control y su fecha de revisión.

Si antes necesitas el CAC completo con costes de equipo, empieza por el [cálculo de CAC por canal](/skills/modelo-cac-por-canal). Si dudas de cómo se atribuye el canal en tu CRM, la [atribución multicanal pragmática](/skills/atribucion-multicanal-pragmatica) te ayuda a decidir qué modelo usar antes de repartir.

## Un ejemplo

```text
Usa la skill de reparto de presupuesto según datos.

Te pego una tabla de los últimos 12 meses por canal y mes:
gasto, leads, oportunidades, clientes cerrados e importe.
Canales: Google Ads, LinkedIn Ads, Meta Ads, eventos y
patrocinio de una newsletter del sector.

Ciclo de venta: unos 3 meses.
Presupuesto del próximo trimestre: el mismo que este.
El contrato de eventos ya está firmado hasta junio.
El CRM guarda el origen por último clic.
Te paso también la cuota de impresiones perdida por
presupuesto de las campañas de búsqueda.
```

Lo que devuelve es un veredicto corto con el dinero que propone mover y el impacto neto estimado en rango, la tabla de canales con su coste por oportunidad y por cliente y la muestra de cada uno, la tabla de movimientos (por ejemplo, parte del gasto de un canal con coste por oportunidad alto hacia campañas de búsqueda que pierden impresiones por presupuesto), el reparto actual frente al propuesto y la lista de supuestos. En este caso marcaría eventos como "no tocar" por el contrato y avisaría de que el último clic puede estar infravalorando a LinkedIn.

## Cuándo no usarla

Si tus leads no se pueden cruzar con oportunidades y clientes en el CRM, la skill solo podrá trabajar con coste por lead y te lo dirá. Antes conviene arreglar el origen de los leads.

Si tienes un solo canal o dos con muy poco gasto, no hay reparto que optimizar: el trabajo es encontrar un canal que funcione. Y si lo que necesitas es decidir el presupuesto total o defenderlo ante dirección, eso es un caso de negocio, no una redistribución. Tampoco sustituye a la optimización dentro de cada canal: a veces un canal caro no necesita menos dinero, sino mejores campañas.
