---
name: analisis-ciclo-venta-por-segmento
description: Calcula cuánto tarda en cerrarse una venta B2B por segmento, tamaño de empresa, canal de origen y producto a partir de un export de oportunidades ganadas y perdidas. Separa el ciclo de las ganadas del de las perdidas, localiza en qué etapas y esperas se acumulan los días muertos, mide a partir de qué edad una oportunidad deja de cerrarse y propone cambios de proceso concretos para acortar el ciclo. Úsala cuando pidan calcular el ciclo de venta por segmento, saber cuánto tarda en cerrar cada tipo de cliente, por qué se alargan las ventas, dónde se paran las oportunidades o cómo acortar el ciclo comercial.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/analisis-ciclo-venta-por-segmento
---

# Análisis del ciclo de venta por segmento

Esta skill entrega la duración real del ciclo de venta por segmento, tamaño, canal y producto, el mapa de dónde se pierden los días y una lista corta de cambios de proceso con la evidencia que los respalda. No analiza el pipeline abierto ni hace previsiones de ventas, y no explica por qué se pierden las oportunidades, solo cuánto tardan.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Export de oportunidades cerradas, ganadas y perdidas, de al menos los últimos 12 meses, con: identificador, fecha de creación, fecha de cierre, resultado, importe, segmento o sector, tamaño de empresa, canal u origen y producto.
2. Qué significa "creada" en su CRM: cuándo nace una oportunidad (primer contacto, reunión hecha, cualificación).
3. Las etapas del pipeline en orden.

Opcional y muy útil:

- Historial de cambios de etapa con fecha (permite medir el tiempo por etapa).
- Fechas de actividad registrada por oportunidad: reuniones, llamadas, emails.
- Si hubo cambios de proceso, de equipo o limpiezas masivas del CRM en el periodo.

Si no hay historial de etapas, trabaja solo con el ciclo total y dilo al principio: sin ese dato no se pueden señalar etapas concretas, solo segmentos lentos. Si faltan tamaño, canal o producto, analiza las dimensiones que haya y lista las que faltan.

## Proceso

### Paso 1. Limpia antes de medir

Calcula el ciclo de cada oportunidad como días naturales entre creación y cierre. Antes de cualquier media, aparta y cuenta:

- Ciclo de 0 o 1 día: suelen ser oportunidades creadas al firmar, importaciones o registros administrativos. No son ventas rápidas.
- Fecha de cierre anterior a la de creación: error de datos.
- Renovaciones y ampliaciones de clientes existentes: tienen otro ciclo. Analízalas aparte si el usuario las quiere.
- Cierres masivos: si muchas perdidas comparten la misma fecha de cierre, es una limpieza del CRM. Su ciclo mide cuándo alguien hizo limpieza, no cuánto duró la venta. Exclúyelas del ciclo de perdidas y dilo.
- Duplicados de la misma cuenta y producto en fechas cercanas.

Si lo apartado supera un 20% del total, avisa de que el resultado depende mucho de cómo se registran los datos y pide confirmación antes de seguir.

### Paso 2. Ciclo base, ganadas y perdidas por separado

Para el total, calcula de las ganadas y de las perdidas por separado: número, mediana, percentil 25 y percentil 75. Usa la mediana, no la media: dos o tres operaciones de un año arrastran la media y esconden el ciclo típico.

Nunca mezcles ganadas y perdidas en una sola cifra. Lee la relación:

- Perdidas mucho más largas que ganadas: el equipo tarda en descartar. Ese tiempo es capacidad comercial perdida y suele ser el ahorro más fácil.
- Perdidas mucho más cortas: se descarta pronto, o se registran oportunidades que nunca debieron crearse.
- Ciclos parecidos: el resultado se decide tarde, a menudo en la negociación o en compras del cliente.

### Paso 3. Ciclo por dimensión

Repite el cálculo para cada valor de segmento, tamaño, canal y producto. Añade tasa de cierre (ganadas entre cerradas) e importe mediano de las ganadas.

Reglas de lectura:

- Con menos de 10 ganadas en un grupo, la cifra es orientativa; con menos de 5, no des mediana, solo el rango observado. Agrupa valores pequeños en "otros" si tiene sentido.
- Antes de atribuir una diferencia a una dimensión, cruza con el importe. Si las empresas grandes tardan más y además compran tickets el triple de altos, lo que alarga el ciclo puede ser el importe, no el tamaño. Haz la tabla cruzada de las dos dimensiones que más difieran y explica qué se mantiene al controlar la otra.
- Compara también por trimestre de creación. Si el ciclo se alarga en todos los grupos a la vez, la causa es un cambio general (equipo, precio, mercado), no un segmento.

### Paso 4. Dónde se acumulan los días muertos

Con historial de etapas, calcula para ganadas y perdidas la mediana de días en cada etapa y su peso sobre el ciclo total. Señala como punto de acumulación la etapa que cumpla al menos una de estas condiciones:

- Concentra más de un tercio del ciclo de las ganadas.
- Su percentil 75 duplica o más su mediana: hay mucha dispersión, es decir, a veces se resuelve rápido y a veces se queda parada.
- Las perdidas pasan allí bastante más tiempo que las ganadas: es donde mueren.

Con fechas de actividad, mide además los huecos: tramos de más de 14 días seguidos sin actividad registrada dentro de una oportunidad abierta. Suma esos días por etapa. Son los días muertos: tiempo en que nadie movió la venta.

Esperas que conviene comprobar: de la primera reunión a la segunda, de la demo a la propuesta, de la propuesta a la respuesta, legal o compras y firma. Señálalas solo si aparecen en los datos.

Sin historial de etapas ni actividad, di que no se puede localizar la espera y propón qué campo registrar a partir de ahora.

### Paso 5. A partir de qué edad deja de cerrarse

Agrupa las oportunidades cerradas por edad al cierre (por ejemplo, tramos de 30 días) y calcula la tasa de cierre de cada tramo, por segmento si hay volumen. Busca el punto en que la tasa cae con claridad respecto a los tramos anteriores. Ese punto es un umbral de revisión: una oportunidad abierta que lo supera necesita una decisión, no otro seguimiento.

Si los datos no muestran una caída clara, dilo y no fuerces un umbral.

### Paso 6. Cambios de proceso

Para cada punto de acumulación propón como mucho dos cambios, cada uno con la etapa en la que actúa y la evidencia que lo justifica. Tipos de cambio que encajan:

- Espera entre reuniones: cerrar la siguiente reunión con fecha antes de terminar cada llamada.
- Espera de propuesta: plazo interno para enviarla y fecha de revisión acordada con el cliente al entregarla.
- Legal y compras: enviar contrato tipo y documentación de seguridad o proveedor al pasar a propuesta, no al final.
- Firma que se retrasa: plan de cierre conjunto con hitos y responsables de ambos lados.
- Perdidas que duran demasiado: criterio de descarte por edad (el umbral del paso 5) y revisión obligatoria.
- Segmento lento con baja tasa de cierre: endurecer la cualificación de entrada de ese segmento antes de crear la oportunidad.

Para estimar el efecto, usa solo los datos: la diferencia entre la mediana de esa etapa y su percentil 25 en las ganadas es el margen observado. Preséntalo como hipótesis, nunca como ahorro garantizado. Prioriza por días en juego multiplicados por número de oportunidades afectadas, y descarta los cambios que el equipo no pueda medir.

## Qué entregas

1. **Resumen**, en cinco líneas como máximo: ciclo mediano de ganadas y perdidas, la dimensión que más explica las diferencias, el principal punto de días muertos y el cambio prioritario.
2. **Calidad de datos**: oportunidades analizadas, apartadas por motivo y dimensiones que faltan.
3. **Tabla de ciclo por dimensión**, con columnas: Dimensión | Grupo | Ganadas | Perdidas | Mediana ganadas (días) | P25 a P75 ganadas | Mediana perdidas (días) | Tasa de cierre | Importe mediano | Fiabilidad (alta, orientativa, insuficiente).
4. **Lectura cruzada**: qué diferencias se mantienen al controlar importe u otra dimensión y cuáles desaparecen.
5. **Tiempo por etapa**, si hay historial: Etapa | Mediana ganadas | Mediana perdidas | P75 ganadas | Peso sobre el ciclo | Días muertos | Punto de acumulación (sí o no).
6. **Tasa de cierre por edad**: tramo de edad, cerradas, tasa de cierre y el umbral de revisión propuesto, o la explicación de por qué no hay uno.
7. **Cambios de proceso**: Cambio | Dónde actúa | Evidencia | Margen observado (hipótesis) | Cómo medirlo | Prioridad.
8. **Supuestos y pendiente de verificar**.

## Reglas

- No inventes duraciones, tasas ni referencias del sector. Si no está en el export, no hay cifra.
- No compares el ciclo con "lo normal en B2B": compáralo consigo mismo, entre grupos y entre periodos.
- No atribuyas causa a una diferencia sin haber controlado el importe, y dilo cuando no se pueda.
- No prometas días ahorrados ni más ventas. El margen observado es una hipótesis que se valida midiendo después del cambio.
- Marca como "Supuesto:" toda interpretación que no salga directamente de los datos, como la causa de una espera o el motivo de un cierre masivo.
- No culpes a comerciales con nombre propio: si un comercial explica la diferencia, dilo como patrón de proceso y sugiere revisarlo con el responsable del equipo.
