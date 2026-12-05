---
title: "Estrategia de pujas en Google Ads B2B: skill de CPA objetivo"
description: "Skill que decide la estrategia de puja y el CPA o ROAS objetivo de cada campaña de Google Ads desde tu valor de cliente y tu ciclo de venta."
nombre: "Plan de pujas y CPA objetivo"
tema: google-ads
pubDate: 2026-12-05
necesita:
  - "Informe de rendimiento por campaña de 90 días"
  - "Qué acción cuenta como conversión en cada campaña"
  - "Valor de cliente y margen bruto"
  - "Tasa de paso de lead a cliente"
  - "Ciclo de venta en días"
entrega: "Una tabla por campaña con la estrategia de puja recomendada, el CPA o ROAS objetivo y su primer paso, más el cálculo que sostiene ese número y el orden en que se aplican los cambios."
herramientas: ["Google Ads", "CRM", "Hoja de cálculo"]
preguntas:
  - p: "¿Cuántas conversiones hacen falta para poner un CPA objetivo?"
    r: "La skill trabaja con tramos: por debajo de 10 conversiones al mes el objetivo pujaría sobre ruido, entre 10 y 30 conviene automatizar sin objetivo o agrupar campañas parecidas, y por encima de 30 ya se puede fijar un objetivo por campaña. Son umbrales de trabajo, no requisitos oficiales de la plataforma, así que conviene contrastarlos con la documentación de Google."
  - p: "¿Sirve en B2B con ciclos de venta de meses?"
    r: "Sí, y es justo donde más falta hace. La skill compara el desfase entre el clic y la venta con el periodo que vas a evaluar, y si el desfase se come más de un tercio del periodo te dice que ese dato todavía no se puede leer."
  - p: "¿CPA objetivo o ROAS objetivo?"
    r: "ROAS objetivo solo tiene sentido si devuelves valores distintos por tipo de lead u oportunidad desde el CRM. Si todos los leads entran con el mismo valor fijo, es un CPA objetivo con otro nombre, y la skill te lo dice en vez de dejarte creer que estás optimizando por valor."
  - p: "¿La skill cambia algo en mi cuenta?"
    r: "No. Entrega el plan, los objetivos y el orden de los cambios. Los cambios los aplicas tú en Google Ads."
---

Esta skill decide qué estrategia de puja le toca a cada campaña de Google Ads y qué número poner como CPA o ROAS objetivo, partiendo de tu informe de rendimiento, de lo que vale un cliente y de cuánto tarda en firmarse. No empieza por la plataforma, empieza por la cuenta de resultados: primero calcula cuánto puedes pagar por un lead hasta llegar a cliente, y solo después mira si cada campaña tiene señal suficiente para sostener ese objetivo.

El resultado es una tabla por campaña con la estrategia recomendada, el objetivo final, el primer paso hacia él y la fecha en la que toca revisarlo, más el cálculo completo con sus supuestos a la vista.

## Para qué sirve

En B2B casi nadie sabe decir de dónde sale su CPA objetivo. Suele venir de una de estas tres fuentes: el CPA que salía solo antes de automatizar, un número redondo que alguien propuso en una reunión, o el objetivo de otra cuenta. Ninguno tiene relación con lo que vale un cliente.

Lo que sale mal cuando se hace a mano siempre es parecido. Se fija un objetivo demasiado bajo, el volumen se hunde en una semana y se vuelve atrás sin saber qué pasó. Se pone CPA objetivo a una campaña con cuatro conversiones al mes, y el sistema puja sobre ruido. Se baja el objetivo, el CPA mejora, y tres meses después nadie se explica por qué entran menos oportunidades: la campaña aprendió a traer leads baratos. O se toca el objetivo de una campaña que en realidad estaba limitada por presupuesto, que es el único caso en que mover la puja no cambia nada.

Un prompt suelto tipo "dime qué CPA poner" no resuelve esto porque no pregunta por el margen, ni por la tasa de cierre, ni por los días que tarda una venta en cerrarse. La skill lo pide todo de golpe al principio y, si falta algo, trabaja con escenarios en vez de inventarse el número.

## Cómo trabaja

El orden importa y es este. Primero valida los datos: descarta los días afectados por el retraso de las conversiones, busca si hay varias acciones contando como conversión a la vez y comprueba si lo que optimizas es un lead sin filtrar o un lead cualificado. Después calcula el CPA máximo encadenando margen bruto, fracción que aceptas gastar en captar y tasa de paso de lead a cliente, y deja el objetivo de trabajo algo por debajo de ese máximo.

Con el número en la mano, clasifica cada campaña por dos ejes: cuánta señal tiene (conversiones del último mes) y cuánto desfase hay entre el clic y la venta. De ahí sale la estrategia: acumular datos, automatizar sin objetivo, agrupar campañas parecidas para sumar señal, CPA objetivo por campaña o ROAS objetivo si de verdad devuelves valores distintos desde el CRM.

El último paso es el ritmo. Un cambio cada vez, bajadas de objetivo de como mucho un 15% por paso, nunca objetivo y presupuesto la misma semana, y una fecha de revisión calculada desde el desfase de cada campaña en vez de un "lo vemos en un mes" genérico. Si tu problema es antes que esto, el [orden correcto para optimizar campañas B2B](/blog/optimizar-campanas-google-ads-b2b) te sitúa dónde encaja la puja. Y si sospechas que el CPL que miras te está engañando, [esto pasa en todos los ciclos largos](/blog/cpl-enganoso-ciclos-largos).

## Un ejemplo

```text
Usa la skill plan-pujas-cpa-objetivo. Te paso el informe de rendimiento
por campaña de los últimos 90 días en CSV. Contrato medio 12.000 euros
al año, margen bruto del 60%, de cada 10 leads cerramos 1, ciclo de
venta de unos 70 días. Optimizamos hacia el formulario de contacto.
Quiero saber qué estrategia de puja le toca a cada campaña y qué CPA
objetivo poner, con el plan de cambios por semanas.
```

Lo que devuelve: el cálculo del CPA máximo con sus tres escenarios, la tabla por campaña con estrategia actual y recomendada, el objetivo y su primer paso, el plan de transición semana a semana, y una sección aparte con lo que has visto en los datos y no se arregla pujando. Las campañas sin conversiones salen marcadas como fuera del plan, con el motivo.

## Cuándo no usarla

No la uses si todavía no te fías de la medición. Si las conversiones están duplicadas o cuentan cosas que no son leads, el plan hereda el error y lo multiplica: optimizar hacia una señal rota es peor que no optimizar. Arregla primero la medición, y si tu problema es que los leads cualificados nunca vuelven a la plataforma, mira [cómo funcionan las conversiones desde servidor en B2B](/blog/conversiones-desde-servidor-b2b).

Tampoco es la skill si lo que tienes es un problema de estructura de cuenta, de presupuesto insuficiente para aprender o de calidad de landing. Y no sustituye a nadie en la decisión económica: cuánta parte del margen aceptas gastar en captar un cliente lo decide la empresa, no la skill. Ella propone escenarios y enseña qué implica cada uno.
