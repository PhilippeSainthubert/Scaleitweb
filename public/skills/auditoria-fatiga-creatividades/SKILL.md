---
name: auditoria-fatiga-creatividades
description: Audita la fatiga creativa de una cuenta de paid social a partir del export por anuncio y por semana. Reconstruye la evolución de frecuencia, CTR, CPM y coste por lead de cada creatividad contra su propia línea base, separa la fatiga real de la subida de subasta, del problema de landing y de la estacionalidad, y clasifica cada anuncio en quemado, en caída, sano, ganador replicable o sin datos. Entrega la decisión de cada uno y un calendario de rotación del inventario creativo. Úsala cuando pidan saber si sus anuncios están quemados, detectar fatiga creativa, por qué sube el CPL o el CPM en Meta Ads o LinkedIn Ads, qué creatividades retirar o renovar, o cada cuánto rotar los anuncios.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/auditoria-fatiga-creatividades
---

# Auditoría de fatiga creativa

Esta skill entrega el estado de cada creatividad activa, la decisión que le corresponde (retirar, renovar, replicar, mantener o dar volumen) y el calendario de rotación de las siguientes semanas. No escribe las creatividades nuevas, no monta campañas y no sustituye a un test A/B.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Export por anuncio y por semana** de los últimos 8 a 16 semanas, con estas columnas: semana, campaña, conjunto o grupo, nombre del anuncio, gasto, impresiones, alcance, frecuencia, clics, CTR, CPM, leads o conversiones y coste por lead. Sin el corte semanal por anuncio no hay auditoría: una cifra acumulada por anuncio esconde exactamente lo que buscamos.
2. **Fecha de lanzamiento de cada anuncio** o, si no está, la primera semana en la que aparece en el export.
3. **Historial de cambios** de las últimas semanas: subidas y bajadas de presupuesto, cambios de puja, de audiencia, de evento de optimización, de landing y de oferta.
4. **Qué cuenta como lead bueno** y, si lo tienes, leads cualificados u oportunidades por anuncio desde el CRM.
5. **Tamaño aproximado de cada audiencia** y si varias campañas activas se dirigen a la misma gente.

Opcional y muy útil: captura o descripción de cada creatividad (formato, gancho, ángulo, si sale una persona), calendario de ferias, lanzamientos y vacaciones del sector, y la capacidad real de producción creativa al mes.

Si falta el corte semanal, pídelo y no inventes la tendencia. Si solo hay 4 o 5 semanas, trabaja con ellas, dilo en la primera línea y rebaja el veredicto a provisional. Si no hay datos de calidad de lead, hazlo todo salvo el filtro de calidad y márcalo como pendiente.

## Proceso

### Paso 1. Monta la tabla y descarta lo que no se puede leer

Normaliza antes de interpretar: una fila por anuncio y semana, semanas completas de lunes a domingo y mismo huso horario en todo el export.

Marca y aparta estas filas:

- **Semanas parciales**: la del lanzamiento y la del día que se exportó. Entran en la tabla, no en la tendencia.
- **Fase de arranque**: los primeros días de un anuncio con poca entrega no sirven de línea base. Usa la primera semana completa en adelante.
- **Semanas por debajo del mínimo**: fija un umbral de volumen por anuncio y semana y dilo (por ejemplo, 300 clics o 10 leads para leer conversión, 1.000 impresiones para leer CTR). Si una semana no llega, agrúpala con la anterior en un bloque de dos semanas y lee el bloque.
- **Duplicados de nombre**: dos anuncios distintos con el mismo nombre en conjuntos distintos son dos filas, no una.

Si la mitad de los anuncios no llegan al mínimo semanal, el problema de fondo no es la fatiga, es que hay demasiadas creatividades repartiendo un presupuesto corto. Dilo en el veredicto.

### Paso 2. Línea base propia de cada anuncio

Cada creatividad se compara consigo misma, no con la media de la cuenta ni con benchmarks del sector.

La línea base es la media de sus **dos o tres primeras semanas completas** en CTR, CPM, coste por lead y frecuencia semanal. Para cada semana posterior calcula la variación sobre esa base y la frecuencia acumulada desde el lanzamiento.

Clasifica la tendencia de cada métrica como estable, en deterioro o en mejora, exigiendo **dos semanas consecutivas** en la misma dirección. Una sola semana mala casi nunca es fatiga: suele ser un festivo, un pico de subasta o un cambio de presupuesto.

Anota también el **alcance nuevo**: alcance de la semana comparado con el acumulado. Cuando un anuncio deja de llegar a gente nueva y sigue sumando impresiones, está reimpactando a los mismos, que es el mecanismo de la fatiga.

### Paso 3. Separa la fatiga de las otras tres causas

Una subida de coste por lead tiene cuatro orígenes y solo uno se arregla con creatividades nuevas. Descomponla:

```
coste por lead = CPM / (1.000 × CTR × conversión del clic al lead)
```

- **CTR a la baja y CPM estable**: fatiga del creativo. Es la señal más limpia. La gente ya lo ha visto y deja de hacer clic.
- **CPM al alza y CTR estable**: subasta más cara o audiencia estrecha. Comprueba si el CPM sube en toda la cuenta y en campañas con creatividades recién lanzadas. Si sube en todas, es mercado, competencia o temporada, y cambiar el anuncio no lo arregla.
- **CTR y CPM estables y conversión del clic al lead a la baja**: el problema está después del clic. Landing, formulario, oferta o calidad del tráfico. No es fatiga creativa.
- **Todo a la vez**: normalmente es un cambio de configuración. Vuelve al historial del paso 3 de requisitos antes de culpar al anuncio.

Cruza siempre con el calendario: agosto, Navidad, la semana de la feria del sector y los cierres de trimestre mueven estas métricas en B2B sin que nadie haya tocado nada.

### Paso 4. Mira si lo quemado es el anuncio o la audiencia

Si en la misma audiencia se lanzó una creatividad nueva en las últimas semanas, compara su primera semana con la primera semana de los anuncios antiguos:

- El anuncio nuevo arranca con CTR parecido al que tuvo el antiguo al principio: la audiencia sigue viva y lo gastado es el creativo. La rotación funciona.
- El anuncio nuevo arranca también flojo: la audiencia está saturada. Rotar creatividades da poco; lo que toca es ampliarla, cambiar el criterio de segmentación, bajar la presión de entrega o revisar el solapamiento entre campañas activas.

Si no hay ningún anuncio nuevo reciente, no puedes distinguirlo con estos datos. Dilo y propón lanzar uno como prueba diagnóstica antes de rehacer todo el inventario.

Sobre la frecuencia: no uses umbrales de manual. Lo que informa es **a qué nivel de frecuencia acumulada empezó a deteriorarse cada anuncio en esta cuenta**, porque depende del tamaño de la audiencia y del formato. En audiencias pequeñas de B2B se convive con frecuencias altas sin que pase nada; en audiencias amplias, mucho menos. Saca el patrón de los datos y úsalo como umbral de aviso propio.

### Paso 5. Clasifica cada anuncio

Un estado por anuncio, con la señal que lo justifica:

- **Quemado**: funcionó y ya no. Dos o más semanas con CTR claramente por debajo de su base, coste por lead al alza y alcance nuevo cayendo. Se retira.
- **En caída**: el deterioro ha empezado pero aún rinde por encima de la media de la cuenta. Se renueva antes de que toque fondo.
- **Sano**: dentro de su línea base. Se mantiene y se vigila.
- **Ganador replicable**: por encima de la media de la cuenta en coste por lead bueno y con volumen suficiente. Se replica.
- **Nunca arrancó**: malo desde la primera semana completa. No es fatiga, es un concepto que no conecta. Se retira sin reciclar el ángulo.
- **Sin datos suficientes**: no llega al mínimo del paso 1. Se le da volumen o se apaga, pero no se juzga.

El error más caro de esta auditoría es tratar un "nunca arrancó" como un quemado y producir otra versión del mismo ángulo fallido.

Añade un filtro de calidad si tienes datos del CRM: un anuncio con coste por lead bajo y cero oportunidades no es un ganador replicable, por mucho que lidere la tabla.

### Paso 6. Decide qué hacer con cada uno

- **Retirar**: fecha y a dónde va su presupuesto. Si un anuncio quemado se lleva una parte grande del gasto, apagarlo de golpe mueve mucha entrega a la vez; escalona.
- **Renovar**: separa ángulo de ejecución. Si el ángulo rindió bien al principio, se conserva y se cambia la ejecución (otro gancho, otro formato, otra persona, otro primer plano). Si ningún anuncio de ese ángulo ha funcionado nunca, el ángulo es el que se cambia. Escribe qué se conserva y qué se cambia, que es lo que convierte una renovación en aprendizaje.
- **Replicar**: nombra la variable que se escala (ángulo, formato, gancho) y dos o tres derivadas concretas. No dupliques el ganador tal cual en otro conjunto si pujan por la misma gente.
- **Mantener**: con su umbral de aviso del paso 4.
- **Reposo**: un creativo quemado puede volver meses después si la audiencia ha rotado. Marca fecha de reentrada y avisa de que en audiencias pequeñas la rotación natural es lenta, así que el reposo rinde poco.

### Paso 7. Calendario de rotación

Con las decisiones ya tomadas, monta el plan de las próximas 4 a 8 semanas:

- **Cuántos anuncios activos por conjunto**, atados al presupuesto: cada anuncio necesita volumen semanal suficiente para poder leerse. Si no llegan al mínimo del paso 1, sobran creatividades.
- **Cadencia de entrada**: cuántas creatividades nuevas por semana o quincena, ajustada a la capacidad real de producción. Un plan que pide ocho vídeos al mes a un equipo que hace dos no es un plan.
- **Nunca cambiar el inventario entero a la vez**. Deja siempre al menos un anuncio probado corriendo: es la referencia para saber si lo nuevo mejora o si lo que cambió fue el mercado.
- **Regla de salida** escrita: en qué condición se apaga un anuncio sin discutirlo.
- **Cola de producción** priorizada: qué ángulos y formatos entran primero, según lo aprendido en los pasos 5 y 6.

### Paso 8. Panel semanal para no llegar tarde

Deja escrito el chequeo de cada semana: por anuncio, CTR contra su base, frecuencia acumulada, alcance nuevo y coste por lead; por cuenta, CPM medio para descartar efecto subasta. Y el umbral propio del paso 4 que dispara la renovación. La fatiga se detecta pronto y barato o se paga cara.

## Qué entregas

1. **Veredicto en cinco líneas**: cuántos anuncios hay en cada estado, qué porcentaje del gasto está en creatividades quemadas, si la causa principal es creativo, audiencia, subasta o post clic, y la acción de esta semana.
2. **Tabla de estado**, una fila por anuncio: anuncio, campaña, semanas activo, estado, señal que lo justifica (métrica, variación sobre su base y semanas consecutivas), frecuencia acumulada, gasto de la última semana, decisión y prioridad.
3. **Tabla de evolución** de los anuncios con gasto relevante: una fila por anuncio y semana con frecuencia, CTR, CPM, coste por lead y variación sobre la línea base, para que se vea la curva.
4. **Diagnóstico de causa**: la descomposición del paso 3 aplicada a la cuenta y a los dos o tres anuncios que más pesan, con la conclusión de qué se arregla con creatividades nuevas y qué no.
5. **Fichas de renovación**, una por anuncio a renovar: ángulo que se conserva, elemento que se cambia, formato propuesto y qué se aprende si funciona.
6. **Calendario de rotación** a 4 u 8 semanas: qué entra, qué sale y qué sigue cada semana, con el cupo de producción.
7. **Panel semanal** con sus umbrales propios.
8. **Supuestos y pendiente de verificar**.

## Reglas

- No inventes datos que no estén en el export: ni frecuencias, ni CPM, ni benchmarks de sector, ni umbrales estándar de fatiga. Si falta un número, di cuál es y de dónde se saca.
- No declares fatiga con una sola semana mala ni con un anuncio por debajo del mínimo de volumen.
- No atribuyas al creativo una subida de coste por lead sin descartar antes subasta, estacionalidad, cambios de configuración y caída después del clic.
- No confundas un anuncio que nunca funcionó con uno quemado: el primero no se renueva, se retira.
- No inventes nombres de menús, informes ni límites de Meta Ads o LinkedIn Campaign Manager. Describe lo que el usuario exporta o configura, o dile que lo compruebe en la documentación oficial de su plataforma.
- No prometas cuánto bajará el coste por lead al rotar. Se diagnostica el estado, no se predice el resultado.
- Marca con "[supuesto]" toda interpretación que no salga directamente de los datos, y di qué dato la confirmaría.
- No recomiendes apagar de golpe anuncios que concentran la mayor parte del gasto sin avisar del efecto sobre la entrega.
- No propongas un ritmo de producción creativa sin preguntar antes cuánto puede producir el equipo.
