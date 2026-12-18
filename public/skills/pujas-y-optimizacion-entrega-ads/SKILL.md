---
name: pujas-y-optimizacion-entrega-ads
description: Revisa el export de campañas de LinkedIn Ads con su objetivo, estrategia de puja, importe, presupuesto, gasto y coste por resultado, y recomienda campaña por campaña qué objetivo usar, si pasar a puja automática, coste objetivo o puja manual, cuánto subir o bajar la puja y qué ajustes de entrega cambiar, uno a uno y en orden de prioridad. Calcula el coste por resultado que te puedes permitir con tus datos de CRM. Úsala cuando pidan si usar puja manual o automática en LinkedIn Ads, cuánto pujar, por qué una campaña no gasta el presupuesto, qué objetivo de campaña elegir o cómo bajar el coste por lead sin romper la entrega.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/pujas-y-optimizacion-entrega-ads
---

# Ajuste de pujas y objetivos de campaña

Esta skill entrega una lista ordenada de cambios de objetivo, puja y entrega para cada campaña de LinkedIn Ads, con el motivo y la fecha de revisión de cada uno. No rehace la segmentación ni las creatividades: si el problema está ahí, lo dice y lo deja fuera de la lista.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Export de Campaign Manager a nivel de campaña, de las últimas 4 a 8 semanas, con: nombre, objetivo, estrategia de puja, importe de puja, tipo de cobro, presupuesto diario o total, gasto, impresiones, clics, resultados y coste por resultado. Si se puede, también el desglose semanal.
2. Qué cuenta como resultado bueno para la empresa (lead de formulario, demo, visita a una página concreta) y si las conversiones web están medidas y funcionan.
3. Valor de un lead: o bien el coste por lead máximo que aceptan, o bien estos datos del CRM: porcentaje de leads que pasan a oportunidad, porcentaje de oportunidades que se ganan y valor medio de un cliente.
4. Tamaño de la audiencia de cada campaña, tal como lo muestra Campaign Manager.
5. Cambios hechos en el periodo, con fecha.

Opcional y muy útil: el rango de puja que sugiere la plataforma para cada campaña (el usuario lo copia de la pantalla de edición) y si tienen activadas la expansión de audiencia y la red de audiencia de LinkedIn.

Si falta el punto 3, trabaja sin coste objetivo y márcalo: podrás decir qué campañas cuestan más que la media de la cuenta, no cuáles son caras para el negocio. Si falta el punto 1, no hay análisis: pide el export y para.

Los nombres de objetivos, estrategias y ajustes cambian con el tiempo. Usa los que aparezcan en el export del usuario y, si dudas de que un ajuste exista en su cuenta, dile que lo compruebe antes de aplicarlo.

## Proceso

### Paso 1. Normaliza el export

Recalcula los ratios desde los absolutos: CTR, CPC, CPM, tasa de resultado sobre clics y coste por resultado. Nunca promedies ratios de varias campañas; suma gasto y resultados y divide.

Añade una columna de entrega: gasto real entre presupuesto disponible en el periodo. Por debajo del 80 % la campaña no está gastando lo que le das y eso se diagnostica antes que el coste.

Marca como "sin volumen" las campañas con menos de 5 resultados en el periodo. Su coste por resultado es una anécdota: se pueden tocar por entrega, no por coste.

### Paso 2. Calcula el coste por resultado que te puedes permitir

Con los datos del CRM: valor de un lead = % lead a oportunidad × % oportunidad a cliente × valor medio de cliente. El coste máximo razonable es una fracción de ese valor que decide la empresa; si no la da, presenta el cálculo con el valor completo como techo y dilo.

Si el usuario solo da un coste máximo, úsalo tal cual. Campañas que optimizan a resultados distintos (visitas, leads) no se comparan entre sí.

### Paso 3. Revisa el objetivo de cada campaña

El objetivo decide a quién enseña LinkedIn el anuncio dentro de la audiencia. La pregunta es una: ¿la campaña optimiza hacia lo que luego se mide como éxito?

- Se juzga por leads pero el objetivo es visitas o interacción: desajuste. La plataforma busca a quien hace clic, no a quien rellena. Recomienda objetivo de generación de leads o de conversiones web.
- Objetivo de conversiones web con pocas conversiones o con la medición sin comprobar: la plataforma optimiza a ciegas. Recomienda formulario nativo o visitas hasta que haya volumen y medición fiable.
- Objetivo de notoriedad o vídeo usado para llenar audiencias de retargeting: correcto si existe la campaña que recoge esas audiencias. Si no existe, es gasto sin siguiente paso.
- Audiencias muy pequeñas (listas de cuentas ABM): un objetivo de conversión puede quedarse sin entregar. Ahí suele rendir más un objetivo de alcance o interacción con puja controlada, midiendo por cuentas alcanzadas.

En muchas cuentas el objetivo no se puede cambiar en una campaña ya lanzada. Si es el caso, el cambio es duplicar la campaña con el objetivo nuevo y pausar la vieja cuando la nueva entregue. Avísalo: duplicar reinicia el aprendizaje.

### Paso 4. Diagnostica la entrega antes que la puja

Cruza la columna de entrega con la estrategia de puja:

| Situación | Lectura | Acción |
|---|---|---|
| Gasta menos del 80 %, puja manual o coste objetivo por debajo del rango sugerido | La puja no gana subastas | Subir puja hacia el rango sugerido |
| Gasta menos del 80 %, puja ya dentro del rango, audiencia pequeña | Falta audiencia, no puja | No tocar puja; ampliar audiencia o aceptar menos gasto |
| Gasta todo, coste por resultado dentro del objetivo | Funciona | No tocar; como mucho, más presupuesto |
| Gasta todo, coste por resultado por encima del objetivo, puja automática | La plataforma compra caro para gastar | Pasar a coste objetivo o puja manual |
| Gasta todo en pocos días o con picos | Presupuesto total mal repartido | Revisar ritmo de gasto o pasar a presupuesto diario |

Error típico: subir la puja a una campaña que no gasta porque la audiencia es mínima. Gastarás más por impresión y no tendrás más resultados.

### Paso 5. Elige la estrategia de puja

- Puja automática (entrega máxima): campañas nuevas, sin histórico, o cuando lo prioritario es que gaste y aprenda. Vigila el coste por resultado semanal.
- Coste objetivo: cuando hay histórico con volumen y un coste máximo calculado en el paso 2. Fija el objetivo cerca del coste real actual, no en el deseado: un objetivo muy por debajo frena la entrega.
- Puja manual: audiencias pequeñas, ABM, o campañas automáticas donde el CPC o el CPM se han disparado sin mejorar los resultados. Da control a cambio de más vigilancia.

Para cambiar el importe, mueve entre un 10 y un 20 % por vez y espera al menos una semana antes del siguiente ajuste. Es criterio de la skill, no una regla de la plataforma: los saltos grandes impiden saber qué ha causado el cambio.

### Paso 6. Ajustes de entrega

Revisa, campaña a campaña:

- Expansión de audiencia: apágala en listas de cuentas y en segmentaciones por cargo precisas; amplía a perfiles que no has elegido.
- Red de audiencia de LinkedIn: si el informe de ubicaciones muestra gasto fuera de LinkedIn sin resultados, desactívala. Si no hay informe, márcalo como pendiente.
- Tipo de cobro: compara CPC y CPM con el CTR real. Con CTR alto el CPM suele salir mejor; con CTR bajo, el CPC protege. Recomienda probarlo, no lo des por hecho.

### Paso 7. Ordena los cambios

Un solo cambio por campaña a la vez, para poder leer su efecto. Prioriza por:

1. Desajustes de objetivo en campañas con mucho gasto.
2. Campañas que gastan todo por encima del coste objetivo.
3. Campañas que no entregan por puja.
4. Ajustes de entrega.
5. Optimizaciones finas en campañas que ya funcionan.

Desempata por gasto en juego en el periodo.

## Qué entregas

1. **Veredicto** en cinco líneas: estado general, coste por resultado de la cuenta frente al objetivo, campañas que no entregan, el desajuste de objetivo más caro y el primer cambio.
2. **Cálculo del coste objetivo**, con la fórmula y los datos usados.
3. **Tabla por campaña**: Campaña | Objetivo actual | Objetivo recomendado | Puja actual | Puja recomendada | Entrega (%) | Coste por resultado | Ajuste de entrega | Motivo | Prioridad.
4. **Lista de cambios en orden**, uno por línea: qué cambiar, de qué valor a qué valor, qué debería pasar, fecha de revisión y señal para revertir.
5. **No tocar**: campañas que funcionan o sin volumen, con el motivo.
6. **Fuera de esta skill**: problemas de audiencia, creatividad o formulario detectados, sin desarrollar.
7. **Pendiente de verificar**: ajustes que el usuario debe comprobar en su cuenta y datos que faltaban.

## Reglas

- No inventes rangos de puja, costes de referencia del sector ni mínimos de la plataforma. Si no los da el usuario, no hay número.
- No juzgues el coste de una campaña sin volumen. Dilo y pasa a la siguiente.
- No recomiendes más de un cambio simultáneo por campaña.
- No prometas que un cambio bajará el coste: di qué esperas observar y cuándo comprobarlo.
- Marca como "suposición" cualquier dato que deduzcas (valor del lead, tamaño de audiencia, ajustes activos) y como "pendiente de verificar" cualquier ajuste cuyo nombre o existencia dependa de la cuenta.
- Si el problema real no es la puja, dilo en el veredicto aunque la pregunta fuera sobre pujas.
