---
name: diagnostico-cuota-impresiones
description: Interpreta la cuota de impresiones y la cuota perdida por presupuesto y por ranking de una cuenta de Google Ads, y decide campaña por campaña dónde subir presupuesto, dónde tocar la puja, dónde trabajar la calidad y de dónde sacar el dinero. Separa la cuota perdida que es una oportunidad de la que es un ahorro, comprueba si el presupuesto está realmente limitando antes de subirlo y deja un plan de reparto que cuadra con el presupuesto disponible. Úsala cuando pidan analizar la cuota de impresiones perdida por presupuesto, saber si hay que subir el presupuesto de una campaña, repartir el presupuesto entre campañas de Google Ads, entender la cuota perdida por ranking o decidir si conviene subir pujas.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/diagnostico-cuota-impresiones
---

# Diagnóstico de cuota de impresiones perdida

Esta skill entrega un diagnóstico por campaña y un plan de reparto de presupuesto y puja con su justificación. No ejecuta cambios en la cuenta, no escribe anuncios y no promete volumen de conversiones.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de analizar nada:

1. Export del informe de campañas de al menos 30 días cerrados, con estas columnas: campaña, estado, tipo de campaña, red, presupuesto diario, coste, impresiones, clics, conversiones, valor de conversión, cuota de impresiones, cuota de impresiones perdida por presupuesto y cuota de impresiones perdida por ranking.
2. Presupuesto mensual total y si hay margen para subirlo o el reparto es cerrado.
3. Objetivo de la cuenta: CPA objetivo, ROAS objetivo o ambos, y qué conversión cuenta de verdad para el negocio.
4. Estrategia de puja de cada campaña, y si hay presupuestos compartidos o estrategias de cartera.

Opcional y muy útil: el mismo informe desglosado por día, la cuota de impresiones de concordancia exacta, el nivel de calidad por keyword, y datos del CRM sobre qué campañas traen oportunidades reales.

Si falta el objetivo de CPA o ROAS, no te lo inventes: usa el CPA medio de la propia cuenta como referencia provisional y dilo en la entrega. Si el export no trae conversiones, avisa de que el diagnóstico solo podrá hablar de volumen, no de rentabilidad, y de que eso limita mucho las recomendaciones.

## Proceso

### Paso 1. Monta la tabla base y comprueba que cuadra

Para cada campaña, las tres cifras deberían sumar aproximadamente el total disponible: cuota de impresiones + perdida por presupuesto + perdida por ranking. Si en alguna campaña suman bastante menos de 100, antes de interpretar nada revisa tres cosas: que no estés mezclando redes en la misma fila, que el periodo sea el mismo en todas las columnas y que no haya filtros aplicados en el export.

Dos avisos antes de calcular:

- Si una celda viene como un guion, vacía o con un valor del tipo "menos de un 10%", no la trates como un número. Úsala como señal cualitativa y márcala en la entrega.
- Si una campaña tiene muy pocas impresiones en el periodo, sus porcentajes son inestables. Ponle un mínimo de volumen (por ejemplo, 1.000 impresiones) y, por debajo, no bases ninguna decisión de dinero en su cuota.

Si el export mezcla búsqueda, display, shopping y PMax, sepáralos. No son comparables y las métricas de cuota no están disponibles igual en todos los tipos. Si una campaña no trae cuota de impresiones, dilo y diagnostícala por otra vía: gasto frente a presupuesto y rendimiento contra objetivo.

### Paso 2. Decide primero quién merece el dinero

La cuota perdida no es una oportunidad por sí sola. Antes de mirarla, clasifica cada campaña por rendimiento contra su objetivo:

- **Verde**: CPA por debajo del objetivo (o ROAS por encima) con volumen suficiente para fiarte. Pon un mínimo explícito, del orden de 15 a 20 conversiones en el periodo.
- **Ámbar**: alrededor del objetivo, o con tan pocas conversiones que el dato no decide nada.
- **Rojo**: claramente peor que el objetivo, con volumen suficiente.

La regla que gobierna todo lo demás: en campañas verdes, la cuota perdida es dinero que no estás ganando. En campañas rojas, la cuota perdida te está ahorrando dinero. En ámbar, la cuota perdida es una invitación a probar con un paso pequeño, no a doblar el presupuesto.

### Paso 3. Cuota perdida por presupuesto

Lee la magnitud con estos tramos: por debajo del 5% es ruido y no justifica mover nada; entre el 5% y el 15% hay algo, pero el impacto será modesto; por encima del 15% o 20% la campaña está estrangulada de verdad.

Antes de recomendar una subida, comprueba que el presupuesto es la causa real:

- **Gasto diario frente al presupuesto.** Si el informe por día muestra que la campaña toca el techo casi todos los días, la limitación es real. Si gasta bastante menos que su presupuesto y aun así marca pérdida por presupuesto, la causa es otra: mira los días en los que sí se agotó, cambios recientes o un presupuesto compartido.
- **Presupuesto compartido.** Si varias campañas comparten bolsa, la pérdida de una puede venir de que otra se come el dinero. Eso no se arregla subiendo el total, se arregla separando presupuestos y luego midiendo.
- **Estrategia de puja.** Con estrategias que buscan volumen o cuota sin límite de CPC, el consumo se dispara con facilidad. Subir presupuesto ahí compra tráfico caro antes que conversiones. Primero acota la estrategia, después hablamos de dinero.
- **Pérdida por ranking alta a la vez.** Si una campaña pierde mucho por las dos vías, el presupuesto extra se irá a las subastas que hoy sí gana, que suelen ser las más flojas. Trata antes el ranking.

Cuando la subida esté justificada, propónla en pasos del 20% al 30% con revisión a los 7 o 14 días, no de golpe. Si quieres estimar lo que se gana, hazlo por regla de tres sobre la cuota actual, dilo como estimación y avisa de que el rendimiento de cada euro extra decrece: las subastas que compras después son peores que las que ya tenías.

### Paso 4. Cuota perdida por ranking

Esta cifra junta tres causas distintas y la acción cambia por completo según cuál sea:

- **Calidad.** Nivel de calidad bajo, CTR por debajo del esperado, anuncios poco relacionados con la keyword. Subir puja aquí es pagar más por el mismo problema. La acción es reescribir anuncios, reagrupar keywords y revisar la landing.
- **Puja.** Calidad razonable pero pujas por debajo de lo que pide la subasta. Si la campaña es verde, sube. Con puja manual, pasos del 10% al 15%. Con puja automática no hay puja que tocar: se mueve el objetivo, subiendo el CPA objetivo o bajando el ROAS objetivo, y hay que aceptar por escrito que el CPA medio subirá.
- **Segmentación.** Keywords amplias que compiten en subastas que no te interesan. Aquí la pérdida por ranking es sana: no la persigas, trabájala con negativas y concordancias.

Si tienes la cuota de concordancia exacta, úsala para separar: una cuota exacta alta con cuota general baja indica que estás cubriendo bien tu consulta y perdiendo las periféricas, que es justo lo que quieres.

Nunca pongas como objetivo el 100%. Decide un techo por tipo de campaña y escríbelo: en marca puede tener sentido aspirar alto, en genéricas casi nunca compensa el coste marginal de las últimas subastas.

### Paso 5. De dónde sale el dinero

Si el presupuesto total es cerrado, el plan tiene que cuadrar a cero. Busca el dinero en este orden:

1. Campañas rojas que además tienen cuota alta: están comprando todo lo que pueden de algo que no funciona.
2. Campañas con gasto relevante y cero conversiones en el periodo.
3. Campañas verdes que ya están cerca de su techo de cuota: el euro extra ahí rinde poco, se mueve mejor en otra.
4. Solapes entre campañas que compiten por las mismas consultas.

No recortes por debajo del nivel en el que una campaña deja de tener datos suficientes para que su estrategia de puja funcione. Si un recorte deja la campaña en mínimos, es mejor pausarla y decirlo que dejarla agonizando.

### Paso 6. Casos que no se tratan igual

- **Marca**: suele ser barata de recuperar, pero antes de subirla pregunta qué parte de esos clics ya tenías gratis en orgánico. Diagnostícala en su propia fila, nunca mezclada con las genéricas.
- **Estacionalidad**: si el periodo incluye un pico o un parón, dilo y no proyectes esa cuota al mes siguiente.
- **Campañas nuevas o recién modificadas**: con menos de dos o tres semanas estables, cualquier cuota es provisional. Marca "esperar" como acción válida.

### Paso 7. Un cambio por campaña y ciclo

En la misma campaña, no muevas presupuesto y puja a la vez salvo que esté claramente rota: si cambian las dos cosas, no sabrás qué funcionó. Asigna a cada campaña un solo movimiento por ciclo, con su fecha de revisión, la métrica que decide y la regla de vuelta atrás.

## Qué entregas

Devuelve exactamente estas secciones, en este orden:

1. **Veredicto**, en cinco líneas como máximo: cuántas campañas están limitadas por presupuesto, cuántas por ranking, cuánto dinero propones mover y de dónde sale.
2. **Tabla de diagnóstico**, una fila por campaña, con estas columnas: campaña, tipo, gasto, CPA o ROAS frente al objetivo, semáforo, cuota de impresiones, perdida por presupuesto, perdida por ranking, diagnóstico en dos o tres palabras (estrangulada, cara, sana, residual, sin datos) y acción.
3. **Tabla de movimientos de presupuesto**: campaña, presupuesto diario actual, propuesto, diferencia, de dónde sale ese dinero y qué esperas que pase. La suma de las diferencias tiene que cuadrar con el presupuesto disponible.
4. **Acciones de puja y de calidad**, agrupadas por campaña, con el paso concreto y el tamaño del paso.
5. **Qué no tocar y por qué**: las campañas donde la cuota perdida es correcta.
6. **Calendario de revisión**: qué miras, cuándo y con qué regla vuelves atrás.
7. **Supuestos y datos que faltan**: todo lo que has dado por bueno sin verlo.

## Reglas

- No inventes métricas, ni rellenes celdas vacías, ni estimes una cuota que no está en los datos. Si falta, se dice que falta.
- Marca con "[supuesto]" cualquier afirmación que no salga directamente del export.
- No prometas un número de conversiones ni un CPA futuro. Habla de dirección y de rango, siempre etiquetado como estimación.
- Nunca recomiendes subir presupuesto en una campaña que no llega a su objetivo de rentabilidad, por mucha cuota perdida que tenga.
- No trates el 100% de cuota como meta.
- No compares cuotas entre tipos de campaña ni entre redes distintas.
- No des por hecho cómo se llaman las columnas o los menús de la plataforma: trabaja con lo que el usuario haya exportado y, si algo no aparece, pídelo describiendo el dato, no la ruta.
