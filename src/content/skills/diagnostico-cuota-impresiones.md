---
title: "Cuota de impresiones perdida por presupuesto: skill de diagnóstico"
description: "Skill de IA que lee la cuota de impresiones perdida por presupuesto y por ranking de Google Ads y decide dónde subir, dónde pujar y dónde recortar."
nombre: "Diagnóstico de cuota de impresiones perdida"
tema: google-ads
pubDate: 2026-12-08
necesita:
  - "Export del informe de campañas con cuota de impresiones y cuota perdida"
  - "Presupuesto mensual total y si hay margen para subirlo"
  - "CPA o ROAS objetivo y qué conversión cuenta de verdad"
  - "Estrategia de puja de cada campaña y presupuestos compartidos"
entrega: "Un diagnóstico por campaña con semáforo de rentabilidad y una tabla de movimientos de presupuesto que cuadra a cero, más las acciones de puja y calidad con su fecha de revisión."
herramientas: ["Google Ads", "Informe de cuota de impresiones", "Informe de presupuestos"]
preguntas:
  - p: "¿Qué significa cuota de impresiones perdida por presupuesto?"
    r: "Es el porcentaje de veces que tu anuncio podía haber salido y no salió porque la campaña se quedó sin presupuesto. No significa que ese tráfico fuera a convertir: solo dice que existía y no lo compraste."
  - p: "¿Hay que subir el presupuesto siempre que haya cuota perdida?"
    r: "No. Solo tiene sentido en campañas que ya cumplen su objetivo de CPA o ROAS. En una campaña que pierde dinero, la cuota perdida por presupuesto te está ahorrando gasto, no quitándote oportunidades."
  - p: "¿Qué diferencia hay entre perder cuota por presupuesto y perderla por ranking?"
    r: "Por presupuesto significa que te quedaste sin dinero. Por ranking significa que participabas en la subasta y no ganabas, por puja baja, por calidad floja o porque competías en consultas que no te tocaban. La acción es distinta en cada caso."
  - p: "¿Conviene llegar al 100% de cuota de impresiones?"
    r: "Casi nunca fuera de las campañas de marca. Las últimas subastas son las más caras y las más disputadas, así que el coste por conversión sube mucho antes de llegar a ese techo."
---

La cuota de impresiones perdida por presupuesto te dice cuántas veces podías haber aparecido y no apareciste porque la campaña se quedó sin dinero. Esta skill coge ese dato, lo cruza con la cuota perdida por ranking y con el rendimiento real de cada campaña, y devuelve una decisión concreta: dónde subir presupuesto, dónde mover la puja, dónde trabajar la calidad y de qué campañas sale ese dinero. Es para quien gestiona una cuenta de Google Ads B2B y tiene un presupuesto que repartir, no infinito.

## Para qué sirve

El error habitual es leer la columna de cuota perdida por presupuesto como una lista de oportunidades. Se ordena de mayor a menor, se sube el presupuesto de las tres primeras y se da por hecho que entrará más volumen al mismo coste. Pasan dos cosas: la campaña que más cuota perdía resulta ser la que peor convierte, y el tráfico adicional sale más caro que el que ya tenías, porque las subastas que compras después son las que antes descartabas.

El segundo error es confundir las dos cuotas perdidas. Una campaña que pierde por ranking no se arregla con más presupuesto: ya tenía dinero de sobra y aun así no ganaba la subasta. Y dentro del ranking hay tres problemas distintos, con tres soluciones que no se parecen: puja corta, calidad floja o keywords que compiten donde no deberían.

El tercero es no comprobar si el presupuesto limita de verdad. Un presupuesto compartido agotado por otra campaña, una estrategia de puja que infla el consumo o un pico de un día concreto dejan la misma huella en el informe que una campaña genuinamente estrangulada.

## Cómo trabaja

El orden importa, y es deliberado. Primero monta la tabla y comprueba que cuadra: las tres cifras de cuota deberían sumar aproximadamente el total, y si no lo hacen suele haber redes mezcladas o un filtro puesto. Las campañas con pocas impresiones quedan fuera de cualquier decisión de dinero, porque sus porcentajes no son fiables.

Después clasifica cada campaña con un semáforo según su CPA o su ROAS frente al objetivo, exigiendo un mínimo de conversiones para fiarse del dato. Esa clasificación manda sobre todo lo demás: en verde la cuota perdida es dinero que no ganas, en rojo es dinero que no pierdes.

Solo entonces entra en el presupuesto, con tramos para saber si la pérdida es ruido o estrangulamiento, y con cuatro comprobaciones antes de recomendar una subida. Las subidas van en pasos, no de golpe, con fecha de revisión. Luego separa las tres causas del ranking y asigna la acción que corresponde a cada una. Al final busca de dónde sale el dinero si el presupuesto está cerrado, trata aparte los casos que no se comparan (marca, estacionalidad, campañas nuevas) y asigna un solo movimiento por campaña y ciclo, para que la siguiente lectura signifique algo. Es el mismo criterio de orden que se aplica al [optimizar campañas de Google Ads en B2B](/blog/optimizar-campanas-google-ads-b2b): primero decides qué merece inversión y después cuánta.

## Un ejemplo

```text
Usa la skill de diagnóstico de cuota de impresiones.
Te paso el export de campañas de los últimos 60 días con cuota de
impresiones, cuota perdida por presupuesto y cuota perdida por ranking.
Presupuesto: 6.000 euros al mes, cerrado, sin margen para subirlo.
Objetivo: CPA por debajo de 120 euros en formularios de demo.
Dos campañas comparten presupuesto y tres usan CPA objetivo.
```

Lo que devuelve es un veredicto corto, una tabla de diagnóstico con una fila por campaña (semáforo, las dos cuotas perdidas y la acción), una tabla de movimientos de presupuesto donde las subidas y las bajadas cuadran con los 6.000 euros, las acciones de puja y calidad por separado, una lista de campañas que no hay que tocar con su motivo, y los supuestos que ha tenido que asumir.

## Cuándo no usarla

No la uses si el export no trae conversiones: sin rentabilidad, el diagnóstico se queda en volumen y las recomendaciones de presupuesto pierden su fundamento. Tampoco si la cuenta lleva menos de dos o tres semanas estable o acaba de pasar por una reestructura, porque toda la cuota es provisional.

No sustituye al trabajo de fondo cuando el problema es de relevancia: si la pérdida por ranking viene de anuncios y keywords mal emparejados, lo que toca es un [diagnóstico de nivel de calidad](/skills/diagnostico-nivel-calidad), no mover presupuesto. Y si lo que necesitas es decidir la estrategia de puja y el CPA objetivo de cada campaña desde cero, eso lo cubre el [plan de pujas y CPA objetivo](/skills/plan-pujas-cpa-objetivo).

Tampoco la uses como informe para dirección: entrega decisiones operativas, no una narrativa de resultados del mes.
