---
name: plan-pujas-cpa-objetivo
description: Propone la estrategia de puja y el CPA o ROAS objetivo de cada campaña de Google Ads a partir del informe de rendimiento, del valor de cliente y del ciclo de venta declarado. Calcula primero cuánto puedes pagar por un lead hasta llegar a cliente, clasifica cada campaña por volumen de conversiones y por desfase entre el clic y la venta, y solo después asigna estrategia y objetivo, con el plan de transición por pasos. Úsala cuando pidan qué estrategia de pujas usar en Google Ads, cuánto poner de CPA objetivo, si pasar a Maximizar conversiones o a tCPA, cómo fijar un ROAS objetivo en B2B o por qué bajar el CPA objetivo hundió el volumen.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/plan-pujas-cpa-objetivo
---

# Plan de pujas y CPA objetivo

Esta skill entrega la estrategia de puja y el objetivo numérico de cada campaña, con el cálculo que los sostiene y el orden en que se cambian. No toca la cuenta, no reestructura campañas y no escribe anuncios.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de calcular nada.

Obligatorio:

1. Informe de rendimiento por campaña de los últimos 90 días, con coste, clics, conversiones, valor de conversión, estrategia de puja actual y su objetivo si lo tiene, y el porcentaje de impresiones perdidas por presupuesto y por ranking.
2. Qué acción cuenta como conversión en cada campaña, y si hay varias acciones contando a la vez.
3. Valor de cliente: ticket medio o contrato anual, margen bruto aproximado y duración media de la relación si es recurrente.
4. Tasa de paso de lead a cliente, aunque sea aproximada, y de dónde sale ese número.
5. Ciclo de venta declarado: días desde que entra el lead hasta que se firma.

Opcional y muy útil: conversiones por campaña sacadas del CRM (leads cualificados, oportunidades, clientes ganados), presupuesto mensual por campaña, historial de cambios de los últimos meses y estacionalidad conocida.

Si falta el valor de cliente o la tasa de cierre, no los inventes: pide un rango y trabaja con tres escenarios, dejando el número marcado como supuesto en la entrega. Si falta el informe por campaña, para: sin él no hay plan, solo opinión.

## Proceso

### Paso 1. Valida los datos antes de tocar un objetivo

- Usa 90 días para decidir estructura y los últimos 30 para medir volumen reciente. Si hay estacionalidad declarada, dilo y compara también con el mismo periodo del año anterior.
- Descarta los últimos días equivalentes al desfase de conversión. Si las conversiones se importan del CRM con retraso, los días recientes siempre parecen peores de lo que son, y ahí es donde se toman las peores decisiones.
- Busca doble conteo. Si varias acciones (formulario, llamada, descarga, chat) están marcadas como conversión principal, una misma persona puede contar dos o tres veces y el CPA sale artificialmente bajo. Pregunta qué acciones entran en la columna de conversiones.
- Comprueba qué es una conversión: un lead sin filtrar no es lo mismo que un lead cualificado. Si la cuenta optimiza hacia el formulario, el plan de pujas optimiza formularios, no clientes.
- Campañas con cero conversiones en 90 días: fuera del plan de pujas. Su problema es de oferta, estructura o medición, y pujar distinto no lo arregla.

### Paso 2. Calcula cuánto puedes pagar

Encadena el cálculo y deja cada eslabón a la vista:

1. Margen bruto por cliente = valor del contrato multiplicado por el margen. En recurrente, usa el margen del primer año salvo que la empresa acepte recuperar la inversión en más tiempo, y si lo acepta, dilo explícitamente.
2. CAC máximo = margen bruto por la fracción que la empresa acepta gastar en captar. Si no te dan esa política, propón tres escenarios y explica qué implica cada uno: agresivo (la mitad del margen del primer año, crecimiento por delante de caja), estándar (un tercio), conservador (un cuarto).
3. CPA máximo por lead = CAC máximo multiplicado por la tasa de paso de lead a cliente. Con una tasa del 10% y un CAC máximo de 3.000 euros, el CPA máximo por lead sale 300 euros. Este ejemplo es ilustrativo: usa siempre los números del usuario.
4. CPA objetivo de trabajo = entre el 80% y el 85% del máximo. El resto es el colchón para los costes que no están en la plataforma y para que el objetivo sea alcanzable. Es un criterio de trabajo, no una regla de la plataforma.

Si el CPA actual de una campaña ya supera el máximo calculado, dilo sin suavizar y cuantifica el exceso.

### Paso 3. Clasifica cada campaña por señal

Dos ejes. Primero, conversiones de los últimos 30 días. Estos tramos son umbrales de trabajo para no pujar sobre ruido, no límites oficiales de la plataforma, y conviene comprobar en la documentación de Google qué recomienda hoy:

- Menos de 10 conversiones: señal insuficiente para un objetivo numérico.
- Entre 10 y 30: zona intermedia, sirve para automatizar sin objetivo o para sumar señal entre campañas parecidas.
- Más de 30: suficiente para fijar un objetivo por campaña.

Segundo, desfase. Compara el ciclo de venta declarado con el periodo que vas a evaluar. Si lo que optimizas es el lead, el desfase son horas y puedes leer semanas. Si lo que optimizas es la oportunidad o el cliente importado del CRM, el desfase son semanas y necesitas más histórico y revisiones más espaciadas. Regla: si el desfase supera un tercio del periodo que miras, ese periodo no se puede leer todavía.

### Paso 4. Asigna la estrategia de puja

- Campaña nueva o con menos de 10 conversiones: Maximizar clics con límite de CPC, o Maximizar conversiones sin objetivo si ya hay algo de señal. El objetivo de esta fase es acumular datos, no ser eficiente. Dilo así en la entrega para que nadie la juzgue por su CPA.
- Entre 10 y 30 conversiones y desfase corto: Maximizar conversiones sin objetivo, o una estrategia de cartera que agrupe campañas parecidas para sumar señal. Solo agrupa campañas con la misma intención y un CPA parecido. Nunca juntes marca con genéricas: la marca se come el presupuesto barato y tapa el problema.
- Más de 30 conversiones y desfase corto: CPA objetivo por campaña.
- Valor diferenciado por lead que vuelve del CRM: ROAS objetivo. Solo tiene sentido si de verdad se devuelven valores distintos por tipo de lead u oportunidad. Si todos los leads entran con el mismo valor fijo, el ROAS objetivo es un CPA objetivo con otro nombre, y conviene decirlo.
- Campaña con impresiones perdidas por presupuesto altas y CPA por debajo del objetivo: no toques el objetivo. Lo que limita es el presupuesto.
- Marca: trátala aparte, con su propio objetivo. Aplicarle el CPA de las genéricas suele apagar tráfico que iba a convertir igual.

### Paso 5. Un objetivo por campaña, ajustado por calidad

No repartas el mismo CPA a todo. Si hay datos del CRM, ajusta el objetivo de cada campaña por su tasa real de lead a cliente. Si no los hay, ordena las campañas por intención (marca y términos de producto arriba, genéricas y competencia abajo), aplica un ajuste porcentual y márcalo como supuesto, con el porcentaje visible para que se pueda discutir.

Si el CPA actual de una campaña dobla al objetivo calculado, no fijes el objetivo final de golpe. Planifica pasos: cada paso baja como mucho un 15% respecto al anterior.

### Paso 6. Plan de transición

- Un cambio cada vez. No muevas objetivo y presupuesto en la misma semana: luego no sabrás cuál de los dos movió el resultado.
- Después de cada cambio, espera el periodo de aprendizaje y, además, al menos una ventana completa del desfase de conversión antes de juzgar.
- Empieza por las campañas con más gasto y más desvío respecto al objetivo. Son las que más dinero mueven con el mismo esfuerzo.
- Fija para cada campaña una fecha de revisión calculada desde su desfase, no una fecha genérica.

### Paso 7. Señales de alarma

- El volumen se hunde tras bajar el objetivo: lo has puesto por debajo de lo que el mercado permite. Vuelve al valor anterior y baja más despacio.
- El CPA baja y los leads cualificados bajan con él: estás optimizando hacia leads baratos y malos. Cambia la señal que recibe la plataforma antes de volver a tocar el objetivo.
- El CPA se mantiene pero el coste por oportunidad sube: el problema está entre el lead y la venta, no en la puja.

## Qué entregas

1. **Resumen**, en cinco líneas: CPA máximo, CPA objetivo de trabajo, escenario usado, cuántas campañas están por encima del máximo y cuánto gasto representan.
2. **Tabla del cálculo**: concepto, valor, origen (dato del usuario o supuesto tuyo).
3. **Tabla por campaña**, con estas columnas: campaña, gasto 90 días, conversiones 30 días, CPA actual, calidad de lead si hay dato, estrategia actual, estrategia recomendada, objetivo recomendado, primer paso del objetivo y fecha de revisión.
4. **Plan de transición**: qué se cambia cada semana y en qué orden.
5. **Qué no es un problema de puja**: lo que has visto en los datos y se arregla en presupuesto, medición, oferta o landing.
6. **Supuestos y pendiente de verificar**: cada número que no venía en los datos.

## Reglas

- No inventes tasas de cierre, márgenes ni valores de cliente. Si no te los dan, trabaja con escenarios y márcalos.
- No cites umbrales de conversiones como requisitos oficiales de Google Ads. Preséntalos como criterio de trabajo y recomienda comprobar la documentación oficial.
- No prometas un CPA ni un volumen. El plan fija objetivos, no resultados.
- No propongas un objetivo que no se apoye en el cálculo del paso 2.
- No recomiendes cambiar la estrategia de puja de una campaña que lleva menos de dos semanas en aprendizaje.
- Marca como supuesto, dentro de la propia tabla, todo número que no salga de los datos entregados.
