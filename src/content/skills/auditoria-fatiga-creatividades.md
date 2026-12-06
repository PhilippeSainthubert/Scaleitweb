---
title: "Cómo saber si tus anuncios están quemados: la skill que lo audita"
description: "Cómo saber si tus anuncios están quemados: una skill que lee la evolución semanal de cada creatividad y decide cuál retirar, cuál renovar y cuál replicar."
nombre: "Auditoría de fatiga creativa"
tema: paid-social
pubDate: 2026-12-06
necesita:
  - "Export por anuncio y por semana de las últimas 8 a 16 semanas"
  - "Fecha de lanzamiento de cada creatividad"
  - "Historial de cambios de presupuesto, audiencia, landing y oferta"
  - "Qué cuenta como lead bueno, y datos del CRM si los tienes"
  - "Tamaño aproximado de cada audiencia"
entrega: "El estado de cada anuncio con la señal que lo justifica, el diagnóstico de si la causa es el creativo, la audiencia, la subasta o lo que pasa después del clic, las fichas de renovación y un calendario de rotación a 4 u 8 semanas."
herramientas: ["Export por anuncio y semana", "Meta Ads Manager", "LinkedIn Campaign Manager", "CRM"]
preguntas:
  - p: "¿Cómo sé si un anuncio está quemado y no es que la subasta esté más cara?"
    r: "Mirando qué métrica se mueve. Si el CTR cae y el CPM se mantiene, es fatiga del creativo. Si el CPM sube y el CTR aguanta, es subasta o audiencia estrecha, y se nota porque el CPM también sube en campañas con anuncios recién lanzados."
  - p: "¿A partir de qué frecuencia hay que cambiar una creatividad?"
    r: "No hay un número universal, y la skill no se inventa ninguno. Depende del tamaño de la audiencia y del formato. Lo que hace es buscar en tu propio histórico a qué frecuencia acumulada empezó a caer cada anuncio y usar ese nivel como umbral de aviso para esa cuenta."
  - p: "¿Sirve para Meta Ads y para LinkedIn Ads?"
    r: "Sí, siempre que el export tenga el corte por anuncio y por semana. El método es el mismo porque se basa en comparar cada creatividad consigo misma, no en particularidades de la plataforma."
  - p: "¿Qué hago si un anuncio nunca llegó a funcionar?"
    r: "No se renueva, se retira. Un anuncio que arrancó mal no está fatigado, es un concepto que no conecta. Producir otra versión del mismo ángulo es el gasto más común de este trabajo, y la skill lo separa de los quemados de verdad."
---

Esta skill te dice si tus anuncios están quemados y cuáles. Lee la evolución semana a semana de cada creatividad (frecuencia, CTR, CPM y coste por lead), la compara con su propia línea base de las primeras semanas y clasifica cada anuncio en quemado, en caída, sano, ganador replicable o nunca arrancó. Después entrega la decisión de cada uno y el calendario de rotación de las siguientes semanas.

Compensa cuando el coste por lead lleva un mes subiendo y nadie sabe si es el creativo, la audiencia o el mercado, y también cuando hay más creatividades activas de las que el presupuesto puede leer.

## Para qué sirve

La fatiga creativa se nota tarde. El panel de la plataforma muestra totales acumulados, y un acumulado esconde justo lo que importa: que un anuncio rindió muy bien tres semanas y lleva cinco arrastrando la media. Cuando el coste por lead del conjunto se vuelve insostenible, el creativo lleva semanas muerto.

Hecho a mano o con un prompt suelto pasan tres cosas. La primera, culpar al anuncio de una subida que venía de la subasta: se produce tanda nueva, se gasta el presupuesto de creatividad del trimestre y el CPM sigue donde estaba, porque también subía en las campañas con anuncios recién lanzados. La segunda, confundir un anuncio que nunca funcionó con uno fatigado, y reciclar un ángulo que no conectó nunca. La tercera, decidir con un umbral de frecuencia copiado de un post: en audiencias pequeñas de B2B se convive con frecuencias altas sin problema, y en audiencias amplias el mismo número significa otra cosa.

Y cuando la decisión es correcta, suele ejecutarse mal: se apaga todo a la vez, se queda la cuenta sin ninguna referencia probada y la semana siguiente nadie sabe si lo nuevo mejora o si lo que cambió fue el mercado.

## Cómo trabaja

Primero limpia: semanas completas, fuera la del lanzamiento y la del export, y un mínimo de volumen por anuncio y semana por debajo del cual no se juzga nada. Si la mitad del inventario no llega a ese mínimo, el diagnóstico es otro: sobran creatividades para el presupuesto que hay.

Luego construye la línea base de cada anuncio con sus dos o tres primeras semanas completas, porque cada creatividad se compara consigo misma y no con la media de la cuenta. Y exige dos semanas consecutivas en la misma dirección antes de llamarlo tendencia.

El paso que decide todo es la descomposición del coste por lead en CPM, CTR y conversión del clic al lead. Ahí se ve si el problema es el creativo (CTR a la baja con CPM estable), la subasta (CPM al alza con CTR estable) o lo que pasa después del clic (las dos estables y la conversión cayendo). Ese orden importa: clasificar anuncios antes de saber de dónde viene la subida lleva a rehacer el inventario entero para arreglar una landing.

Solo entonces clasifica, decide anuncio a anuncio y monta la rotación, con una regla fija: nunca cambiar todo a la vez, dejar siempre corriendo algo probado como referencia y ajustar la cadencia de entrada a lo que el equipo puede producir de verdad.

## Un ejemplo

```text
Usa la skill de auditoría de fatiga creativa.

Te pego el export de Meta Ads por anuncio y por semana de
las últimas 14 semanas: gasto, impresiones, alcance,
frecuencia, clics, CTR, CPM, leads y CPL.

Vendemos software de gestión documental a asesorías de 10
a 100 empleados. Lead bueno es uno de ese perfil que pide
demo; te paso también las oportunidades por anuncio del CRM.

En la semana 9 subimos el presupuesto diario un 50% y en
la 11 cambiamos la landing. Producimos como mucho tres
creatividades nuevas al mes.
```

Devuelve el veredicto con cuánto gasto está en anuncios quemados, la tabla de estado y la de evolución, el diagnóstico de causa, las fichas de renovación y el calendario de rotación con su cupo de producción.

## Cuándo no usarla

No escribe las creatividades nuevas. Para eso, el paso siguiente es generar [ángulos y copies para creatividades B2B](/skills/angulos-creatividades-paid-social-b2b) con lo que esta auditoría haya dejado claro que funciona.

No sustituye a un test A/B: compara cada anuncio consigo mismo a lo largo del tiempo, así que los veredictos son observacionales y pueden arrastrar cualquier cosa que cambiara a la vez. Si quieres aislar una variable, hace falta [diseñar el test](/skills/diseno-test-ab-anuncios-b2b).

Y no arregla una cuenta mal montada. Si el problema es la estructura, el presupuesto o el orden en el que se toca cada palanca, conviene empezar por [cómo optimizar campañas de Meta Ads en B2B](/blog/optimizar-campanas-meta-ads-b2b) y volver aquí después.
