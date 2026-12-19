---
title: "Cómo calcular el pipeline que genera el outbound: skill"
description: "Skill que calcula el pipeline e ingresos de cada campaña de outbound B2B, lo que falta por madurar de lo ya enviado y en qué escalón se rompe cada una."
nombre: "Pipeline generado y pendiente por campaña de outbound"
tema: outbound
pubDate: 2026-12-19
necesita:
  - "Listado de campañas con contactos, positivas y reuniones, en números absolutos"
  - "Export del CRM de reuniones y oportunidades de outbound"
  - "Cómo se marcan el origen y la campaña en el CRM"
  - "Coste por campaña y objetivo de pipeline, si los tienes"
entrega: "Una tabla por campaña con el pipeline creado, ganado, abierto y pendiente de madurar, el calendario mensual de lo que falta por llegar y el escalón que falla en cada campaña con la decisión de repetir, ajustar o parar. Si das un objetivo de pipeline mensual, el hueco en euros por mes."
herramientas: ["Export del CRM", "Hoja de cálculo", "Histórico de campañas"]
preguntas:
  - p: "¿Cómo se calcula el pipeline que genera el outbound?"
    r: "Se atribuye cada oportunidad a la campaña de la que salió su primera reunión y se suman, campaña a campaña, el pipeline creado, el ganado y el abierto. Después se pasa a cifras por cada 100 contactos para comparar campañas de tamaños distintos."
  - p: "¿Por qué una campaña reciente parece peor de lo que es?"
    r: "Porque el outbound convierte con retraso: sus reuniones, oportunidades y cierres siguen llegando durante meses. La skill mide esos retrasos con tus fechas y estima lo que falta por madurar, en vez de juzgar la campaña por lo que ha dado hasta hoy."
  - p: "¿Qué pasa si mi CRM no guarda la campaña de cada oportunidad?"
    r: "La skill intenta cruzar por email o dominio del contacto con las listas de cada campaña. Si no se puede, agrupa por mes de inicio y te avisa de que el análisis por campaña no es posible hasta que se registre ese dato."
---

Para calcular el pipeline que genera el outbound hay que atribuir cada oportunidad a la campaña de la que salió y sumar, campaña a campaña, lo creado, lo ganado y lo que sigue abierto, más lo que todavía va a llegar de lo ya enviado. Esta skill hace esa cuenta con tu histórico y tu CRM, reparte lo pendiente por mes y te dice en qué escalón se rompe cada campaña.

Compensa cuando tienes varias campañas lanzadas y no sabes cuáles han traído oportunidades de verdad y cuáles solo llenaron la agenda, cuando dirección pregunta cuánto ha aportado el outbound o cuando tienes que decidir qué campañas repetir antes de cargar la siguiente lista.

## Para qué sirve

La mayoría de equipos mide el outbound hasta la reunión, porque es lo que da la herramienta de envíos. El pipeline y los ingresos están en el CRM, y casi nadie cruza las dos cosas campaña a campaña. El resultado es que se repiten campañas con muchas reuniones que nunca pasaron a oportunidad y se abandonan otras que traían menos reuniones pero mejores.

Hecho a mano, salen siempre los mismos fallos. El origen de las oportunidades está a medio rellenar y se pierde la campaña. Se juzga una campaña de hace un mes como si ya hubiera dado todo. Se calcula la tasa de cierre con oportunidades aún abiertas, y sale baja. Y se compara en números absolutos, así que la campaña más grande siempre parece la mejor.

Con un prompt suelto aparece otro problema: el modelo rellena con tasas de cierre y ciclos que suenan razonables y devuelve un ranking limpio sobre números que nadie ha medido. Esta skill solo calcula con tus datos y marca cada supuesto.

## Cómo trabaja

Primero fija una regla para atribuir cada oportunidad a una campaña, porque el origen en el CRM casi nunca está limpio. Después reconstruye lo que ha dado cada campaña, de contactos a ingresos, y lo pasa a cifras por cada 100 contactos.

Luego mide con tus fechas cuánto tarda cada salto, con mediana y percentil 80, y clasifica cada campaña como madura, en curso o reciente. Ese orden importa: solo las maduras sirven para medir la tasa de cierre, y con ellas se estima lo que les falta por dar a las demás, repartido por mes y en escenario bajo, base y alto. Nada sale de campañas que aún no se han lanzado.

Por último compara cada escalón de cada campaña con la mediana de las maduras, señala el que falla y propone repetir, ajustar o parar. Si le das un objetivo de pipeline mensual, suma lo creado y lo pendiente de cada mes en escenario base y bajo y te da el hueco en euros por mes, con las campañas de las que viene. Si las cifras de envío y respuesta están en duda, antes conviene [analizar las métricas de tu campaña en frío](/skills/metricas-campana-outbound) por paso y segmento.

## Un ejemplo

```text
Usa la skill de pipeline generado por campaña de outbound. Te pego
las campañas de los últimos ocho meses: nombre, segmento, fecha de
inicio, contactos, positivas, agendadas y celebradas. Adjunto el
export del CRM con reuniones y oportunidades de origen outbound, con
fechas, etapa, importe y resultado. La campaña la marca el comercial
en el campo "campaña". Tengo el coste de datos y herramientas de cada
campaña. Nos piden [importe] de pipeline al mes desde outbound.
```

Lo que recibes: un veredicto en la primera línea con el pipeline total generado y el pendiente, la tabla por campaña con su estado y su pipeline por cada 100 contactos, los retrasos entre escalones, el calendario de lo que falta por madurar y el diagnóstico de cada campaña con el escalón que falla y la decisión, y la comparación con el objetivo mensual que has dado, con el hueco en euros por mes y las campañas de las que viene. Cada fórmula va con sus números para pasarla a tu hoja de cálculo.

## Cuándo no usarla

No planifica campañas nuevas ni calcula cuántos buzones, dominios o envíos diarios necesitas: para eso está la skill de [calcular volumen y buzones para llegar al objetivo](/skills/calculo-volumen-outbound). Tampoco hace una previsión de todos los canales juntos: si quieres proyectar inbound, paid y outbound hacia los próximos trimestres, usa el [forecast de leads y pipeline](/skills/forecast-leads-y-pipeline).

Si llevas menos de tres meses haciendo outbound, el resultado útil será lo ocurrido hasta hoy y la lista de datos que faltan, no una estimación de cierres. Y si tu CRM no registra fechas de reunión ni de creación de oportunidad, los retrasos no se pueden medir: primero hay que arreglar el registro.
