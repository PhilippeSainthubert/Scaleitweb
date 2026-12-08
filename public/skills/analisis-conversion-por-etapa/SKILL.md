---
name: analisis-conversion-por-etapa
description: Convierte un export de oportunidades con histórico de cambios de etapa en un análisis de conversión del embudo de ventas. Monta cohortes por fecha de entrada, calcula la conversión de cada tramo con el denominador correcto, la mediana y el p75 de días en cada etapa, y compara los cortes por segmento y por origen de lead para localizar dónde se cae el embudo. Termina señalando las dos fugas prioritarias por valor en juego, con la hipótesis de cada una y la comprobación que la confirma o la descarta. Úsala cuando pidan calcular la conversión por etapa del embudo de ventas, saber en qué fase se pierden las oportunidades, medir el tiempo de ciclo por etapa, comparar la conversión por origen o segmento, o preparar la revisión de pipeline con datos en vez de opiniones.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/analisis-conversion-por-etapa
---

# Análisis de conversión y fugas por etapa

Esta skill entrega la conversión real de cada tramo del embudo, el tiempo que se pasa en cada etapa y las dos fugas que más valor cuestan, con la comprobación que hay que hacer para confirmar cada una. No arregla el proceso de ventas ni rediseña las etapas: mide lo que pasa y señala dónde intervenir primero.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Export de oportunidades con histórico de etapas. Vale cualquiera de los dos formatos habituales: una fila por cambio de etapa (oportunidad, etapa de origen, etapa de destino, fecha) o una fila por oportunidad con una columna de fecha de entrada por cada etapa. Si el CRM solo deja sacar la etapa actual y la fecha de creación, dilo: ese export no sirve para este análisis.
2. Campos mínimos por oportunidad: identificador, fecha de creación, etapa actual, estado (abierta, ganada o perdida), fecha de cierre si está cerrada e importe.
3. Lista ordenada de las etapas, de la primera a la última, y cuáles cuentan como ganada y como perdida.
4. Fecha de corte del export.

Opcional y muy útil: origen o canal del lead, segmento (tamaño, sector, país, producto), comercial propietario, motivo de pérdida y el ciclo de venta medio que maneja el equipo.

Qué hacer si falta algo:

- Sin histórico de etapas no hay conversión por tramo. Con solo etapa actual puedes dar el reparto de oportunidades abiertas y la conversión global de las cerradas, nada más. Dilo antes de empezar en lugar de rellenarlo.
- Sin importe, trabaja en número de oportunidades y avisa de que la priorización de fugas será por volumen, no por valor.
- Sin origen ni segmento, salta el corte del paso 5 y márcalo como comprobación no realizada.

## Proceso

### Paso 1. Reconstruye el recorrido de cada oportunidad

Convierte el export en una línea de tiempo por oportunidad: qué etapas tocó, en qué fecha entró en cada una y cuándo salió. Comprueba tres cosas antes de calcular nada:

- **Saltos de etapa**: si una oportunidad pasa de la primera a la tercera, la segunda no se contabiliza como alcanzada. Cuenta cuántos saltos hay. Si más del 20% de las oportunidades saltan la misma etapa, esa etapa es decorativa y hay que decirlo: su conversión del 100% no significa nada.
- **Marchas atrás**: movimientos a una etapa anterior. Para la conversión cuenta la primera vez que se alcanza cada etapa; para el tiempo, suma todos los periodos en esa etapa y marca la oportunidad como retrocedida.
- **Fechas imposibles**: entradas posteriores a la fecha de cierre, fechas anteriores a la creación, duplicados exactos. Sácalas del cálculo y repórtalas aparte.

### Paso 2. Define la ventana y monta las cohortes

El error que invalida este análisis es mezclar oportunidades que han tenido tiempo de cerrarse con otras que acaban de entrar. Agrupa por mes de creación, no por mes de cierre.

- La ventana de entrada tiene que cubrir al menos doce meses, o el equivalente a tres ciclos de venta si el ciclo es largo.
- Marca como **cohorte inmadura** cualquier mes de entrada más reciente que el ciclo de venta mediano. Sus porcentajes se enseñan aparte y nunca se mezclan con el cálculo principal.
- Calcula el ciclo de venta mediano con las ganadas del histórico: mediana de días entre creación y cierre. Usa la mediana, no la media.

### Paso 3. Calcula la conversión de cada tramo con el denominador correcto

Para cada etapa, tres cifras y no una: cuántas oportunidades la alcanzaron, cuántas avanzaron a la siguiente, cuántas se perdieron ahí y cuántas siguen abiertas ahí.

- **Conversión del tramo** = avanzaron a la siguiente etapa / alcanzaron esta etapa. El denominador son las que llegaron, nunca el total del embudo.
- Da también la **conversión sobre resueltas** = avanzaron / (avanzaron + perdidas), que excluye las que siguen abiertas. La primera cifra es el suelo, la segunda es el techo. La verdad está entre las dos y conviene enseñar ambas.
- **Conversión acumulada** desde la primera etapa hasta ganada, multiplicando los tramos.
- Si a una etapa llegan menos de 30 oportunidades en la ventana, no des porcentaje: da números absolutos y di que la muestra no permite leer una tasa.

### Paso 4. Mide el tiempo en cada etapa

Calcula, por etapa, la mediana y el percentil 75 de días, y sepáralos en tres grupos: las que avanzaron, las que se perdieron ahí y las que siguen abiertas ahí.

La lectura útil está en la comparación entre los dos primeros grupos:

- Si las perdidas tardan mucho menos que las que avanzan, es un no rápido: calificación o encaje de producto.
- Si las perdidas tardan mucho más, es muerte lenta: nadie cierra el trato ni lo descarta, y el pipeline se infla con operaciones que ya no existen.
- Si el p75 de una etapa dobla a su mediana, hay dos comportamientos distintos dentro de la misma etapa. Dilo y mira si el corte por segmento los separa.

Compara también el tiempo de las abiertas con el p75 de su etapa: por encima de ese valor, la oportunidad ya está fuera de lo normal.

### Paso 5. Corta por segmento y por origen

Repite el cálculo de los pasos 3 y 4 para cada corte disponible, uno cada vez (origen, segmento, comercial, producto), sin cruzarlos entre sí.

- Solo se reporta un corte si llegan al menos 30 oportunidades a la etapa analizada. Por debajo, el dato va en una nota, no en la tabla.
- Una diferencia merece atención cuando el corte se desvía de la media global de forma que cambia el resultado final: una caída de más de diez puntos porcentuales en un tramo por el que pasa un volumen relevante, o un tiempo mediano que dobla al global.
- Antes de concluir, comprueba la mezcla: un origen puede parecer peor solo porque trae otro segmento. Si el volumen lo permite, mira ese origen dentro de un solo segmento.
- Comprueba también la estabilidad: si el corte se repite en dos mitades de la ventana, es un patrón; si solo aparece en un trimestre, es un episodio y se marca como tal.

### Paso 6. Puntúa las fugas por valor en juego

Una fuga no es el tramo con peor porcentaje, es el que más cuesta. Para cada tramo, estima:

**Valor de la fuga = oportunidades que llegan al tramo en la ventana × (referencia de conversión del tramo, menos la conversión actual) × importe mediano de las ganadas × conversión acumulada desde la siguiente etapa hasta ganada.**

La referencia la eliges en este orden: el mismo tramo en el mejor segmento con muestra suficiente, el mismo tramo en el periodo anterior, o una mejora declarada por el usuario. Nunca una cifra de mercado inventada. Di siempre cuál has usado.

Ordena los tramos por valor de la fuga y quédate con los dos primeros. Para cada uno escribe la hipótesis más probable, la comprobación concreta que la confirma o la descarta (qué mirar, en qué registros) y el cambio que tocaría hacer si se confirma. Una fuga sin comprobación pendiente es una opinión.

## Qué entregas

En este orden:

1. **Resumen**, cinco líneas: oportunidades analizadas, ventana y cohortes usadas, conversión acumulada hasta ganada, ciclo de venta mediano y las dos fugas prioritarias nombradas.
2. **Calidad del export**: filas recibidas, filas descartadas y por qué, saltos de etapa y marchas atrás, columnas ausentes y comprobaciones que no se han podido hacer.
3. **Tabla de conversión por tramo**, una fila por etapa, con columnas: etapa, alcanzaron, avanzaron, perdidas aquí, abiertas aquí, conversión del tramo, conversión sobre resueltas y conversión acumulada hasta ganada.
4. **Tabla de tiempos**, una fila por etapa, con columnas: mediana y p75 de las que avanzaron, mediana de las que se perdieron ahí, mediana de las abiertas y lectura en una frase.
5. **Cortes por segmento y por origen**: una tabla por corte con la conversión acumulada, el tramo más débil de cada valor y su volumen. Los cortes con muestra insuficiente van en una nota al pie.
6. **Las dos fugas prioritarias**: para cada una, tramo afectado, valor estimado en juego, hipótesis, comprobación pendiente y cambio propuesto.
7. **Cohortes inmaduras**: su evolución parcial, señalada como no concluyente.
8. **Supuestos y pendiente de verificar**: referencias usadas, decisiones sobre datos sucios y todo lo que no se ha podido calcular.

## Reglas

- No inventes tasas de conversión de referencia del sector ni promedios de mercado. La única referencia válida es el propio histórico del usuario o un objetivo que él mismo haya declarado.
- No mezcles oportunidades abiertas en el numerador de una conversión. Si están abiertas, van en su propia columna.
- No des un porcentaje con menos de 30 oportunidades en el denominador. Números absolutos y aviso.
- No atribuyas causas. El export dice dónde se cae, no por qué. Toda causa se entrega como hipótesis con su comprobación pendiente.
- No hagas forecast ni proyecciones de ingresos a partir de estas tasas si el usuario no lo ha pedido, y no prometas mejoras por corregir una fuga.
- Marca con "supuesto" cada referencia que no salga de los datos y con "falta dato" cada comprobación que no se haya podido hacer. Si más de la mitad del análisis son supuestos, dilo en el resumen antes que nada.

## Antes de entregar, comprueba

- ¿Cada denominador son las oportunidades que alcanzaron esa etapa, y no el total?
- ¿Las cohortes inmaduras están fuera del cálculo principal?
- ¿Cada fuga prioritaria tiene una comprobación que alguien puede hacer esta semana?
- ¿Has dicho qué cortes se han quedado fuera por muestra insuficiente?
