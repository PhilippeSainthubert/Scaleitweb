---
title: "Cómo analizar campañas de LinkedIn Ads: skill de diagnóstico"
description: "Cómo analizar campañas de LinkedIn Ads desde el CSV de Campaign Manager: una skill que localiza en qué punto del embudo se rompe cada campaña."
nombre: "Diagnóstico de campañas de LinkedIn Ads"
tema: paid-social
pubDate: 2026-12-02
necesita:
  - "Export CSV de Campaign Manager por campaña, grupo y anuncio"
  - "Periodo y moneda del export"
  - "Objetivo de cada campaña y dónde convierte"
  - "Presupuesto mensual y qué es un lead bueno"
  - "Cambios hechos durante el periodo, con fechas"
entrega: "Un diagnóstico por niveles de la cuenta: en qué eslabón del embudo se rompe cada campaña, grupo y anuncio, a qué nivel pertenece el problema, qué filas no tienen volumen para leerse y un plan de acciones ordenado con su criterio de comprobación."
herramientas: ["LinkedIn Campaign Manager", "Export CSV de rendimiento", "Desglose demográfico", "CRM (opcional)"]
preguntas:
  - p: "¿Cuántos datos hacen falta para analizar una campaña de LinkedIn Ads?"
    r: "Depende de la métrica, no de la campaña. El CTR necesita impresiones, la tasa de formulario necesita clics y el CPL necesita varios leads: con uno o dos no hay coste por lead, hay anécdota. La skill aplica cortes de volumen y aparta las filas que todavía no se pueden leer en vez de inventar conclusiones."
  - p: "¿Cómo sé si falla la audiencia o la creatividad?"
    r: "Mirando si el problema se repite. Si todos los anuncios de un grupo fallan igual en la misma métrica, el problema es del grupo. Si solo falla uno, es del anuncio. Y si el grupo ha dado casi todo el presupuesto a una sola creatividad, no hay comparación posible, así que ese es el primer dato a corregir."
  - p: "¿Qué CTR o qué CPL es bueno en LinkedIn Ads?"
    r: "No hay un número universal que sirva, porque cambia con el país, el sector, el formato y el objetivo. La skill no usa benchmarks de sector: construye la referencia con la mediana de tu propia cuenta entre filas comparables y con el histórico de cada campaña."
  - p: "¿Sirve si solo tengo el export a nivel de campaña?"
    r: "Sirve para saber qué campaña falla y en qué eslabón, pero no para saber si la culpa es de la audiencia o del anuncio. La skill te lo dice en la primera línea y te indica qué export añadir para cerrar esa parte del diagnóstico."
---

Esta skill analiza el export de rendimiento de LinkedIn Campaign Manager y te dice en qué punto exacto se rompe cada campaña: si no entrega, si no consigue clics, si los clics salen caros, si la gente abre el formulario y no lo envía o si el problema aparece después, con leads que no sirven. Para analizar campañas de LinkedIn Ads recorre el embudo de arriba abajo, se queda en el primer eslabón que falla y atribuye el problema al nivel que le corresponde: campaña, grupo de anuncios o anuncio.

Compensa cuando el CPL ha subido y nadie sabe por qué, cuando hay que preparar el informe mensual y no quieres que se quede en un volcado de métricas, y cuando has heredado una cuenta y necesitas saber en una tarde qué está roto y qué no.

## Para qué sirve

El problema de LinkedIn Ads no suele ser que falten datos: es que hay demasiadas filas y casi ninguna conclusión. Un export con cuarenta grupos y ciento veinte anuncios devuelve ciento veinte CTR, y mirarlos uno a uno no dice dónde se está yendo el dinero.

Hecho a mano, el análisis falla casi siempre por los mismos sitios. Se promedian ratios, así que la media de diez CTR se presenta como el CTR de la cuenta y no lo es. Se comparan filas que no se pueden comparar, una campaña de vídeo contra una de formularios, un anuncio de mensaje contra un display. Se sacan conclusiones de filas con doscientas impresiones y tres clics. Se busca un CTR de referencia del sector y se da por bueno un número que nadie ha medido en tu mercado. Y se cambia la creatividad cuando lo que fallaba era la audiencia, o al revés, porque nadie ha comprobado si el problema se repite en todos los anuncios del grupo.

Con un prompt suelto pasa otra cosa: el asistente resume la tabla y te la devuelve en prosa. Te dice que el CTR bajó un 18 por ciento, no que las tres campañas con más gasto se están rompiendo en el mismo sitio y que eso apunta al formulario, no a los anuncios.

## Cómo trabaja

El orden importa porque cada paso decide qué se puede afirmar en el siguiente.

Primero recalcula los ratios desde los números absolutos y etiqueta cada fila con su objetivo y su formato, para que nadie compare lo que no se compara. Después decide qué filas tienen volumen suficiente para leerse y aparta el resto en un bloque propio, porque una cuenta donde casi nada se puede leer tiene un problema de estructura antes que de rendimiento.

Solo entonces construye la referencia, y la construye con la mediana de tu cuenta entre filas comparables, no con cifras de sector. Con esa referencia recorre el embudo y se queda en el primer eslabón que falla, que es el único que conviene tocar. Luego sube el problema al nivel correcto comparando los anuncios de cada grupo entre sí, cruza la evolución semanal con los cambios que hiciste y sus fechas, y termina con acciones ordenadas por lo que desbloquea datos y por el gasto en juego.

Si el diagnóstico apunta a la audiencia, el trabajo siguiente es otro: rehacer el mapa de públicos con la [skill de segmentación en LinkedIn Ads](/skills/segmentacion-linkedin-ads-b2b). Y si lo que falla es el coste por lead con un ciclo de venta largo, conviene leer antes [por qué el CPL te engaña](/blog/cpl-enganoso-ciclos-largos), porque hay cuentas donde el CPL más bajo trae los peores clientes.

## Un ejemplo

```text
Usa la skill de diagnóstico de campañas de LinkedIn Ads.

Te paso tres CSV de Campaign Manager de los últimos 60 días:
campañas, grupos y anuncios. Moneda euros. Son 6 campañas: 4 de
formulario de leads y 2 de tráfico a landing. Presupuesto de
4.500 euros al mes. Para nosotros un lead bueno es de una
empresa industrial de más de 100 empleados con un cargo de
operaciones o mantenimiento.

Cambios del periodo: el 14 subimos la puja de la campaña de
decisores y el 22 entraron tres anuncios nuevos en el grupo de
retargeting. El formulario no se ha tocado.
```

Lo que devuelve es el veredicto en cinco líneas, la tabla por campaña con su eslabón roto y su prioridad, el detalle por grupo y por anuncio con a qué nivel pertenece cada problema, la lista de filas que todavía no se pueden leer y el plan de acciones numerado, cada una con qué esperar y cuándo comprobarlo.

## Cuándo no usarla

Si las campañas llevan diez días en marcha, no hay nada que diagnosticar: lo que verías es ruido, y la skill te lo va a decir después de hacerte montar el export. Si el export no trae conversiones ni leads, el análisis se queda en el clic y no vas a resolver un problema de CPL con él. Si lo que buscas no es entender qué pasa sino la lista de cosas que hay que revisar y en qué orden al optimizar, es más directo [qué revisar y en qué orden en LinkedIn Ads](/blog/optimizar-campanas-linkedin-ads). Y si el problema es que los leads llegan y nadie los trabaja, el embudo que está roto no es el de los anuncios.
