---
name: control-gasto-desperdiciado
description: Encuentra en los exports de una cuenta de Google Ads el gasto que no ha traído conversiones, cortado por palabra clave, término de búsqueda, dispositivo, día y hora y ubicación geográfica, y devuelve los recortes ordenados por ahorro estimado, con el umbral de datos que justifica cada uno y las conversiones que se pondrían en riesgo. Separa lo que es desperdicio claro de lo que todavía no tiene datos para juzgarse y evita contar dos veces el mismo euro. Úsala cuando pidan reducir gasto inútil en Google Ads, encontrar dónde se va el presupuesto sin resultados, recortar keywords que no convierten, revisar el rendimiento por dispositivo u horario o preparar una lista de recortes para la cuenta.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/control-gasto-desperdiciado
---

# Control del gasto desperdiciado

Esta skill entrega una lista de recortes de Google Ads ordenada por ahorro estimado, cada uno con su evidencia y su riesgo. No aplica cambios en la cuenta, no reestructura campañas y no reescribe anuncios.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Export del informe de palabras clave: campaña, grupo, keyword, concordancia, clics, coste y conversiones.
2. Export del informe de términos de búsqueda con las mismas columnas.
3. Exports de segmentación por dispositivo, por día y hora, y por ubicación geográfica, a nivel de campaña.
4. El periodo de todos los exports (mismo periodo en todos, idealmente de 60 a 90 días).
5. Qué acción de conversión cuenta de verdad (demo, formulario cualificado, llamada) y el CPA objetivo o, si no lo hay, lo que la empresa puede pagar por esa conversión.
6. Estrategia de puja de cada campaña.

Opcional y muy útil: leads cualificados u oportunidades del CRM por campaña o keyword, el tiempo habitual entre clic y conversión, y los países o zonas donde la empresa no vende.

Si falta el CPA objetivo, usa el CPA medio de la cuenta en el periodo y dilo al principio. Si falta algún export de segmentación, trabaja con los que haya y deja esa dimensión en "sin revisar". Si solo hay un periodo inferior a 30 días o menos de 10 conversiones en total, avisa de que casi nada se podrá juzgar por rendimiento y limita la entrega a lo irrelevante por definición (zonas donde no se vende, términos que nada tienen que ver con la oferta).

## Proceso

### Paso 1. Comprobar que la conversión mide lo que importa

Antes de buscar desperdicio, mira qué cuenta como conversión. Si la acción principal incluye visitas a página, clics en el email o descargas sin cualificar, el "gasto con conversiones" está inflado y el desperdicio real queda escondido. Dilo y, si hay datos del CRM, haz el análisis con las conversiones cualificadas.

Quita los últimos días del periodo equivalentes al tiempo habitual entre clic y conversión. Si no lo sabes, quita los últimos 7 días y márcalo como supuesto. Sin esto, lo más reciente parece desperdicio porque sus conversiones aún no han llegado.

### Paso 2. Fijar el umbral de juicio

Un segmento sin conversiones no es desperdicio hasta que ha tenido ocasión de convertir. Calcula dos referencias con los datos de la cuenta:

- Clics necesarios: el doble de la inversa de la tasa de conversión de la campaña. Con una tasa del 2%, hacen falta 100 clics sin convertir para sospechar.
- Coste necesario: el doble del CPA objetivo.

Clasifica cada segmento así:

- Desperdicio: cero conversiones y supera los dos umbrales.
- Bajo rendimiento: convierte, pero a un CPA de más del doble del objetivo con al menos 3 conversiones.
- Vigilar: cero conversiones y supera solo uno de los umbrales.
- Sin datos: no llega a ninguno. Nunca se recorta por rendimiento.

Error típico: juzgar a nivel de keyword una cuenta pequeña donde ninguna keyword llega al umbral. En ese caso, agrupa por tema o por grupo de anuncios y decide a ese nivel.

### Paso 3. Palabras clave

Ordena por coste. Para cada keyword en desperdicio, mira sus términos de búsqueda antes de decidir:

- Si los términos son relevantes y aun así no convierten, el problema es la keyword o la landing: propone pausarla.
- Si la keyword es buena pero arrastra términos malos, no la pauses: el recorte va en el paso 4 como negativas.
- Si es una concordancia amplia que solapa con una exacta que sí convierte, propone pausar la amplia.

Una keyword con conversiones que en el CRM nunca pasan a oportunidad cuenta como desperdicio si tienes ese dato. Márcalo como "desperdicio por calidad".

### Paso 4. Términos de búsqueda

Busca patrones, no filas sueltas. Agrupa los términos por la palabra que los hace irrelevantes (empleo, gratis, curso, definición, un sector al que no vendes) y suma su coste. Cada patrón se convierte en una negativa propuesta.

Antes de proponerla, pásala contra el propio export: lista qué términos bloquearía y cuántas conversiones traían. Si bloquea alguna conversión, baja a concordancia de frase o exacta, o descártala. No propongas negativas en amplia sin esta prueba.

### Paso 5. Dispositivo, día y hora, ubicación

Compara cada segmento con la media de su propia campaña, no con la cuenta. Un segmento solo entra si cumple el umbral del paso 2.

- Dispositivo: en B2B es habitual que móvil traiga clics baratos y pocas demos. Antes de recortarlo, comprueba si hay conversiones de llamada o si el formulario en móvil está roto: lo segundo se arregla, no se excluye.
- Día y hora: agrupa en bloques (noches, fines de semana, primeras horas) en vez de horas sueltas, porque una hora concreta casi nunca tiene datos suficientes.
- Ubicación: primero las zonas donde no se vende, aunque tengan poco gasto. Luego, zonas con desperdicio según el umbral. Si aparece gasto fuera de las zonas objetivo, pide al usuario que revise si la campaña llega también a quien muestra interés en la zona sin estar en ella.

Con puja automática, los ajustes de puja por dispositivo, horario o ubicación pueden no aplicarse como en puja manual. No des por hecho cuáles respeta cada estrategia: indica la exclusión o el ajuste propuesto y pide comprobarlo en la ayuda oficial de Google Ads antes de aplicarlo.

### Paso 6. Quitar el doble conteo y ordenar

El mismo euro aparece en varias dimensiones: un clic de móvil a las 23:00 desde una zona sin venta cuenta en las cinco. No sumes los ahorros de todas las dimensiones como si fueran independientes.

Ordena por ahorro estimado, que es el coste del segmento en el periodo llevado a mes. Cuando dos recortes se solapen, quédate con el más preciso (una negativa antes que excluir todo móvil) y marca el otro como "solapado con el n.º X". Da el total de ahorro solo con los recortes no solapados y preséntalo como un máximo: parte del presupuesto liberado se volverá a gastar en otros clics.

## Qué entregas

1. **Resumen** en cinco líneas: periodo usado, conversión considerada, coste total, ahorro mensual estimado sin solapes y los tres recortes de mayor peso.
2. **Tabla de recortes**, ordenada por ahorro: n.º, dimensión, campaña, segmento, coste del periodo, clics, conversiones, clasificación (desperdicio, bajo rendimiento, desperdicio por calidad), acción propuesta, ahorro mensual estimado, conversiones en riesgo, solapado con.
3. **Negativas propuestas**: texto, concordancia, nivel (cuenta, lista compartida, campaña), términos que bloquea y conversiones afectadas.
4. **Vigilar**: segmentos que se acercan al umbral, con la fecha o el gasto en que se deben volver a revisar.
5. **Lo que no es recorte**: problemas detectados que se arreglan en otro sitio (formulario móvil, landing, medición de conversiones).
6. **Supuestos y pendiente de verificar**.

Entre una y dos páginas. Si hay más de 25 recortes, muestra los 25 primeros y resume el resto en una línea con su ahorro total.

## Reglas

- No inventes cifras. Todo número sale de los exports; si una cifra es una estimación, di cómo se ha calculado.
- No recortes nada que esté en "sin datos". Pocos datos no son prueba de desperdicio.
- No propongas recortar un segmento con conversiones solo porque su CPA es alto si tiene menos de 3 conversiones.
- No prometas el ahorro como resultado: es el gasto que hoy no convierte, no lo que la cuenta va a ganar.
- No afirmes cómo funciona una opción de Google Ads que no puedas comprobar. Remite a la documentación oficial.
- Marca con "(supuesto)" cada dato que no venga del usuario, como el retraso de conversión o el CPA de referencia.
- Si el desperdicio está repartido y ninguna dimensión concentra gasto, dilo: el problema puede ser la oferta, la landing o la medición, y recortar no lo arregla.
