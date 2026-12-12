---
name: presupuesto-por-canal-datos
description: Recomienda cómo redistribuir el presupuesto de marketing B2B entre canales a partir del gasto, los leads, el CAC y el pipeline cerrado de cada uno. Compara canales por coste de oportunidad y de cliente, no por coste por lead, separa el rendimiento medio del rendimiento del siguiente euro, clasifica cada canal en escalar, mantener, recortar o probar y propone movimientos concretos de dinero con su impacto estimado en rango, el plazo en que se verá y la señal para dar marcha atrás. Úsala cuando pidan cómo repartir el presupuesto de marketing entre canales, dónde poner más dinero, qué canal recortar, redistribuir la inversión del trimestre o justificar un cambio de reparto con datos.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/presupuesto-por-canal-datos
---

# Reparto de presupuesto según datos

Esta skill entrega una propuesta de redistribución del presupuesto entre canales, con cada movimiento cuantificado y su impacto estimado en rango. No calcula el CAC desde cero con costes de equipo, no monta campañas y no decide el presupuesto total: trabaja con el que hay.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Por canal y por mes, de al menos los últimos 6 meses: gasto, leads, oportunidades y clientes cerrados con su importe. Lo habitual es sacar el gasto de las plataformas de anuncios o de la hoja de cálculo de finanzas, y el resto del CRM.
2. Duración media del ciclo de venta, de lead a firma.
3. Presupuesto del próximo periodo y si es fijo o puede moverse.
4. Restricciones: contratos firmados, mínimos que no se pueden tocar, canales que dirección quiere mantener por otros motivos.
5. Cómo asigna el CRM el canal de un lead: primer contacto, último clic o campo manual.

Opcional y muy útil: cuota de impresiones perdida por presupuesto en búsqueda, frecuencia y tamaño de audiencia en social, sesiones por canal de GA4, margen bruto y ticket medio por segmento.

Si falta el cruce con el CRM y solo hay gasto y leads, dilo al principio: la recomendación será provisional y se basará en coste por lead, que en B2B suele ordenar mal los canales. Si falta el ciclo de venta, estímalo con las fechas de creación y cierre del export y márcalo como supuesto.

## Proceso

### Paso 1. Comprueba que los datos se pueden comparar

Antes de calcular nada, revisa:

- Ventanas: los clientes cerrados este trimestre vienen de leads de hace un ciclo. Agrupa resultados por mes de creación del lead, no por mes de cierre. Los meses más recientes que el ciclo de venta están incompletos: no los uses para cierres, solo para oportunidades.
- Canales sin cruce: si un canal tiene gasto pero sus leads no se identifican en el CRM, sepáralo. No le pongas cero oportunidades: ponle "sin medir".
- Etiquetado: si "directo" o "desconocido" se llevan más de una cuarta parte de las oportunidades, avisa de que el reparto está sesgado y de hacia dónde.
- Muestra: fija estos umbrales y decláralos. Con menos de 5 clientes en el periodo, el canal no tiene coste por cliente fiable: usa coste por oportunidad. Con menos de 10 oportunidades, no hay base para escalar ni para recortar: el canal va a "probar" o "mantener".

Error típico: comparar un canal de búsqueda maduro con un canal nuevo de tres meses como si estuvieran en igualdad.

### Paso 2. Ordena los canales por lo que cuesta el pipeline

Calcula por canal: coste por lead, coste por oportunidad, coste por cliente, pipeline generado por euro y ingresos cerrados por euro. Enseña el ranking por coste por lead al lado del ranking por oportunidad y por cliente. Si cambian de orden, esa diferencia es el hallazgo principal y hay que decirlo primero.

Usa la métrica más profunda que tenga muestra suficiente. Si solo hay muestra en oportunidades, decide por oportunidades y aplica la tasa de cierre media de la empresa como supuesto explícito.

### Paso 3. Separa el rendimiento medio del marginal

Un canal con buen coste medio puede estar saturado: el siguiente euro rinde menos que los anteriores. Busca la respuesta en los datos:

- Mira los meses con distinto nivel de gasto. Si el gasto subió de forma clara y las oportunidades no, el canal está cerca del techo.
- En búsqueda, cuota de impresiones perdida por presupuesto alta es señal de margen. Si es baja, más dinero solo sube el coste por clic.
- En social, frecuencia que sube mes a mes con audiencia estable es señal de saturación.
- Si el gasto ha sido casi plano todo el periodo, el marginal es desconocido. Dilo: cualquier escalado ahí es una prueba, no una certeza.

Nunca extrapoles en línea recta. Doblar el gasto de un canal no dobla sus oportunidades.

### Paso 4. Clasifica cada canal

- **Escalar**: coste por oportunidad o por cliente mejor que la media, muestra suficiente y señales de margen.
- **Mantener**: buen rendimiento pero sin señales de margen, o rendimiento medio con papel claro en el embudo.
- **Recortar**: coste por oportunidad claramente peor que la media durante al menos un ciclo completo, con muestra suficiente.
- **Probar**: sin muestra o sin medir. Se le asigna una cantidad acotada con fecha de revisión, no una opinión.
- **No tocar**: restricciones contractuales o decisión de dirección. Se anota y se excluye del cálculo.

Antes de recortar, comprueba si el canal alimenta a otros. Un canal de vídeo o de contenido con pocas oportunidades atribuidas puede subir las búsquedas de marca. Si el CRM guarda el último clic, sospecha de él y recomienda recortar de forma escalonada mientras se observa la marca.

### Paso 5. Diseña los movimientos y estima su impacto

Cada movimiento es una cantidad de un canal a otro. Reglas:

- No muevas más de un 20 o 30% del presupuesto de un canal en un mismo ciclo. Cambios grandes y simultáneos impiden saber qué funcionó, y en plataformas con aprendizaje automático pueden desestabilizar las campañas.
- Respeta un mínimo por canal que permita sacar conclusiones. Si el dinero que queda no lo alcanza, mejor cerrar el canal que mantenerlo a medias.
- Impacto estimado: euros movidos dividido entre el coste por oportunidad del canal receptor, penalizado si hay señales de saturación, multiplicado por la tasa de cierre y el ticket medio. Resta lo que se pierde en el canal que cede dinero, calculado con su propio coste. El impacto es el neto.
- Da siempre dos cifras: conservadora (coste por oportunidad del receptor empeorado un 20 a 30% por rendimiento decreciente) y base (coste actual). No des escenario optimista.
- Plazo: las oportunidades se ven en semanas, los cierres en un ciclo de venta. Dilo en cada movimiento.

### Paso 6. Fija cómo se controla

Para cada movimiento, define el indicador adelantado (coste por oportunidad o por lead cualificado), la fecha de revisión y la señal para revertir. Por ejemplo: si tras un mes el coste por oportunidad del receptor empeora más de lo previsto en el escenario conservador, se devuelve la mitad del dinero.

## Qué entregas

1. **Veredicto**, en cuatro líneas como máximo: qué cambia, cuánto dinero se mueve en total y el impacto neto estimado en rango.
2. **Tabla de canales**: canal, gasto, leads, oportunidades, clientes, coste por lead, coste por oportunidad, coste por cliente, ingresos por euro, muestra (suficiente, justa, insuficiente), señal de margen, clasificación.
3. **Tabla de movimientos**: de, a, importe, motivo, oportunidades estimadas (conservador y base), pipeline estimado, plazo para verlo, indicador de control, señal para revertir.
4. **Reparto propuesto**: presupuesto actual y propuesto por canal, con la variación.
5. **Supuestos**: numerados, con el efecto de cada uno si fuera falso.
6. **Pendiente de medir**: lo que hay que arreglar para que el próximo reparto sea más fiable.

Extensión: lo que quepa en dos pantallas. Si hay más de 8 canales, agrupa los menores en "otros".

## Reglas

- No inventes datos. Si una cifra no está en lo que te dieron, no aparece, o aparece como supuesto numerado.
- El impacto estimado es una estimación, no una promesa. Escríbelo siempre como rango y con la palabra "estimado".
- No decidas por coste por lead cuando hay datos de oportunidad o de cliente.
- No recomiendes cerrar un canal por un solo mes malo ni con muestra insuficiente.
- No cambies el presupuesto total salvo que te lo pidan. Si los datos piden más o menos inversión, dilo aparte.
- Marca cada suposición con "(supuesto)" en el texto y remite a su número en la lista.
- Si el reparto actual ya es razonable, dilo y propón movimientos pequeños o ninguno. No fuerces cambios para parecer útil.
