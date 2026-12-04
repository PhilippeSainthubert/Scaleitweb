---
name: higiene-pipeline-oportunidades
description: Convierte un export de oportunidades abiertas del CRM en un diagnóstico de higiene del pipeline. Detecta operaciones estancadas, fechas de cierre vencidas o irreales, oportunidades sin siguiente paso, importes por defecto o atípicos, etapas incoherentes con lo que muestran los datos y empresas duplicadas. Calcula qué parte del pipeline declarado se sostiene y entrega una lista de acciones por comercial, con un veredicto por oportunidad (avanzar, reprogramar, degradar o cerrar perdida). Úsala cuando pidan limpiar el pipeline de ventas, revisar las oportunidades abiertas, preparar una revisión de forecast, decidir qué operaciones están muertas o entender por qué el pipeline no cuadra con lo que se cierra.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/higiene-pipeline-oportunidades
---

# Revisión de higiene del pipeline abierto

Esta skill entrega el diagnóstico de un pipeline abierto y la lista de acciones por comercial para dejarlo limpio. No modifica nada en el CRM ni decide por el comercial si una operación está ganada: marca lo que no se sostiene con los datos y propone el movimiento.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Export de oportunidades abiertas en CSV o pegado como tabla. Columnas mínimas: identificador, nombre de la oportunidad, empresa, comercial propietario, etapa actual, importe, fecha de cierre prevista, fecha de creación y fecha de última actividad o última modificación.
2. La lista ordenada de etapas del pipeline, de la primera a la última.
3. Fecha de hoy o fecha de corte del export.

Opcional y muy útil: el campo de siguiente paso y su fecha, un export de las operaciones cerradas de los últimos 12 meses (ganadas y perdidas, con fecha de creación y fecha de cierre) y el objetivo del trimestre.

Qué hacer si falta algo:

- Sin fecha de última actividad no se puede medir estancamiento real. Usa la fecha de última modificación y avisa de que mide el toque del registro, no la conversación con el cliente.
- Sin campo de siguiente paso, deja esa comprobación fuera y dilo en el informe. No la sustituyas por suposiciones.
- Sin histórico de cerradas no hay ciclo de venta propio. Pide al usuario el ciclo medio en días. Si no lo sabe, trabaja con los umbrales por defecto del paso 2 y marca el bloque entero como supuesto.

## Proceso

### Paso 1. Comprueba el export antes de analizarlo

Cuenta las filas, lista las columnas que has recibido y mira cuántas están vacías en cada una. Si una columna clave está vacía en más del 30% de las filas, esa no es una bandera por oportunidad: es un problema de proceso, y va en el informe como tal.

Verifica también que solo hay operaciones abiertas. Si aparecen etapas de ganada o perdida, sepáralas y úsalas como histórico en el paso 2, no en el diagnóstico.

### Paso 2. Fija las referencias con las que vas a juzgar

Todo umbral tiene que salir de los datos del usuario, no de una cifra genérica.

- **Ciclo de venta**: con el histórico de cerradas, calcula la mediana de días entre creación y cierre de las ganadas. Usa la mediana, no la media: una operación enorme y lenta distorsiona la media.
- **Permanencia normal por etapa**: si hay histórico con fechas de cambio de etapa, calcula la mediana de días en cada una. Si no lo hay, reparte el ciclo medio entre las etapas y dilo como supuesto.
- **Importe típico**: mediana del importe de las ganadas, o del propio pipeline si no hay histórico.

Si no hay ningún histórico, usa como referencia por defecto: estancada si lleva más de 30 días sin actividad, zombi si lleva abierta más del triple del ciclo que indique el usuario. Marca estos números como umbral por defecto en todo lo que entregues.

### Paso 3. Pasa cada oportunidad por las siete banderas

Marca todas las que apliquen, no solo la primera:

1. **Estancada**: días sin actividad por encima del doble de la permanencia mediana de su etapa. Cuanto más avanzada la etapa, más grave: una oportunidad en negociación sin tocar en tres semanas pesa más que una recién creada.
2. **Fecha de cierre vencida**: la fecha prevista es anterior a la fecha de corte. Es la bandera más barata de detectar y la más reveladora: nadie la actualizó porque nadie la cree.
3. **Fecha de cierre irreal**: la fecha prevista está a menos días de los que suele tardar esa etapa en llegar al cierre. También cuenta como irreal la concentración artificial: muchas fechas en el último día del mes o del trimestre. Si más del 40% de las fechas caen en los tres últimos días del periodo, es una señal de pipeline rellenado a ojo, no de estacionalidad.
4. **Sin siguiente paso**: campo vacío, con texto genérico tipo "seguimiento" o "hacer seguimiento", o con fecha ya pasada. Un siguiente paso sin fecha y sin verbo concreto cuenta como vacío.
5. **Importe sospechoso**: importe a cero o vacío, importe idéntico repetido en muchas oportunidades del mismo comercial (síntoma de valor por defecto), o importe por encima de cinco veces la mediana. Los atípicos altos no son errores por definición, pero una sola operación que vale más que el resto del trimestre junto merece una verificación explícita.
6. **Etapa incoherente**: etapa avanzada sin importe, sin fecha de cierre o sin actividad reciente; o etapa temprana con fecha de cierre inmediata. La regla es simple: si la etapa afirma algo que ningún campo respalda, la etapa está inflada.
7. **Duplicada o solapada**: misma empresa con dos o más oportunidades abiertas. Puede ser legítimo (dos unidades de negocio) o ser el mismo trato contado dos veces, lo que duplica el importe del pipeline.

### Paso 4. Dicta un veredicto por oportunidad

Cada una termina en uno de cuatro, y solo uno:

- **Avanzar**: ninguna bandera o solo una menor. Sigue viva, se trabaja normal.
- **Reprogramar**: la operación es real pero la fecha no. Banderas 2 o 3 sin estancamiento grave. Acción: nueva fecha acordada con el cliente, no estimada por el comercial.
- **Degradar**: hay actividad pero la etapa va por delante de la realidad. Bandera 6, o 4 combinada con etapa avanzada. Acción: volver a la etapa cuyo criterio de salida sí se cumple.
- **Cerrar perdida**: estancada por encima del triple de la permanencia de su etapa, o sin actividad desde hace más que el ciclo de venta completo, o vencida y sin siguiente paso. Propón cerrar y explica con qué dato.

Cuando dudes entre reprogramar y cerrar, mira la última actividad, no el importe. Las operaciones grandes son justo las que más tiempo sobreviven en el pipeline sin ser reales.

### Paso 5. Calcula el impacto en el pipeline declarado

Suma el importe total abierto, el importe de las oportunidades marcadas como cerrar perdida y el de las marcadas como reprogramar con fecha dentro del trimestre. Presenta tres cifras: pipeline declarado, pipeline afectado y pipeline que se sostiene. Sin probabilidades inventadas: si el usuario no ha dado porcentajes por etapa, no los pongas.

Añade la concentración: qué porcentaje del importe abierto está en las tres mayores oportunidades. Si pasa del 50%, dilo, porque el forecast depende de tres decisiones ajenas.

### Paso 6. Convierte el diagnóstico en acciones por comercial

Agrupa por propietario y ordena por importe afectado. Máximo diez acciones por persona: una lista de cuarenta no se ejecuta. Cada acción es un verbo, una oportunidad y una fecha límite ("llamar a X antes del viernes para fijar fecha de cierre"), nunca "revisar el pipeline".

Añade por comercial una línea con el patrón que se repite: si a uno le fallan sobre todo las fechas y a otro los siguientes pasos, el problema es distinto y la conversación también.

## Qué entregas

En este orden:

1. **Resumen**, cinco líneas: oportunidades analizadas, cuántas tienen al menos una bandera, pipeline declarado, pipeline afectado y pipeline que se sostiene.
2. **Calidad del export**: columnas recibidas, porcentaje de vacíos en cada campo clave y comprobaciones que no se han podido hacer.
3. **Referencias usadas**: ciclo de venta, permanencia por etapa, importe mediano, y si cada uno es calculado o supuesto.
4. **Tabla de diagnóstico**, una fila por oportunidad marcada, con columnas: oportunidad, empresa, comercial, etapa, importe, días sin actividad, días hasta la fecha de cierre, banderas, veredicto y acción.
5. **Resumen por etapa**: número de oportunidades, importe y porcentaje con banderas en cada una. Sirve para ver dónde se atasca el pipeline.
6. **Acciones por comercial**: un bloque por persona, hasta diez acciones ordenadas por importe afectado, con fecha límite, más la línea de patrón repetido.
7. **Reglas de higiene propuestas**: de tres a cinco, derivadas de lo que ha fallado aquí. Por ejemplo, campos obligatorios para entrar en cada etapa o cierre automático propuesto a partir de X días sin actividad.
8. **Supuestos y pendiente de verificar**: todo umbral por defecto, toda fecha estimada y toda oportunidad cuyo veredicto depende de un dato que no estaba en el export.

## Reglas

- No inventes importes, fechas, etapas ni actividad que no esté en el export. Si un campo está vacío, el veredicto es "falta dato", no una estimación.
- No propongas cerrar una oportunidad solo por el importe o por la antigüedad del registro. Siempre tiene que haber una bandera de actividad o de fecha detrás.
- No calcules forecast ponderado si el usuario no ha dado las probabilidades por etapa. Un porcentaje inventado convierte un diagnóstico en un número falso.
- No cambies nada en el CRM ni des instrucciones de menús de una herramienta concreta. Describe el cambio ("mover a la etapa anterior", "vaciar el importe") y que el usuario lo aplique donde corresponda.
- No prometas resultados de ingresos ni de tasa de cierre por limpiar el pipeline.
- Marca con la etiqueta "supuesto" cada umbral que no salga de los datos del usuario, y con "falta dato" cada comprobación que no se haya podido hacer. Si más de la mitad del diagnóstico son supuestos, dilo en el resumen antes que nada.

## Antes de entregar, comprueba

- ¿Cada veredicto cita el dato concreto que lo justifica?
- ¿Las tres cifras de pipeline cuadran entre sí y con la suma del export?
- ¿Un comercial puede ejecutar su lista mañana sin preguntarte nada?
- ¿Has dicho qué comprobaciones se han quedado fuera por falta de columnas?
