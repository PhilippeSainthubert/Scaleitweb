---
name: modelo-ltv-suscripcion
description: Estima el valor de vida del cliente (LTV) por segmento a partir del ticket medio, el margen bruto, el churn y la expansión que aporta el usuario, y lo cruza con el CAC de cada canal para devolver el ratio LTV/CAC con una lectura de salud. Calcula la retención sobre cohortes reales, limita el horizonte cuando la empresa es demasiado joven para sostener la cifra, separa el churn de clientes del churn de ingreso y marca los segmentos sin muestra suficiente. Úsala cuando pidan cómo calcular el LTV de un cliente, el valor de vida en una suscripción, el ratio LTV CAC, si un canal de captación es rentable o cuánto vale un cliente por plan o por tamaño de empresa.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/modelo-ltv-suscripcion
---

# Modelo de LTV y ratio LTV CAC

Esta skill entrega el valor de vida del cliente por segmento, el ratio LTV/CAC por canal y la lectura de qué hacer con cada uno, con los supuestos a la vista. No calcula el CAC desde cero (lo pide ya calculado o lo estima solo con el gasto de medios y lo rotula como tal), no se conecta a ninguna herramienta y no rellena con medias del sector lo que falte.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de calcular nada:

1. **Modelo de cobro**: suscripción mensual, anual, contratos con permanencia o compras recurrentes sin contrato. Y la unidad que cuenta como cliente: cuenta, empresa o usuario.
2. **Ticket medio por periodo** (MRR o cuota anual) de cada segmento, o el export de ingresos por cliente y mes.
3. **Margen bruto en porcentaje**: ingresos menos coste de servir (infraestructura, soporte, licencias de terceros, implantación). Si no lo tienen, que den una estimación.
4. **Churn**: lo mejor es el listado de clientes con fecha de alta, fecha de baja si la hay e ingreso por periodo. Si no existe, el número de clientes al inicio y al final de varios periodos y las bajas de cada uno.
5. **Expansión y contracción**: subidas de plan, usuarios añadidos, bajadas y descuentos aplicados a clientes existentes, por periodo.
6. **Antigüedad del cliente más veterano** y desde cuándo vende la empresa este producto.
7. **CAC por canal**, si lo tienen calculado. Si no, el gasto de captación por canal y los clientes nuevos de cada uno.
8. **Segmentos** por los que quieren el desglose: plan, tamaño de empresa, sector, país o canal de entrada.

Opcional y muy útil: coste de implantación o alta, duración de la permanencia, tasa de renovación anual, y la lista de los clientes perdidos con su motivo.

Si no hay fechas de baja ni histórico de ingresos por cliente, dilo en la primera línea: se podrá dar una estimación de LTV con churn declarado por el usuario, pero no una curva de retención, y el resultado será un supuesto con forma de número. Si no hay margen, calcula sobre ingreso y rotúlalo en cada tabla: es la cifra optimista.

## Proceso

### Paso 1. Fija la unidad, el periodo y la base de margen

Elige un periodo y mantenlo en todo el cálculo: mes para suscripciones mensuales, año para contratos anuales. Mezclar churn mensual con ticket anual es el error que más veces multiplica el LTV por doce.

El LTV se calcula siempre sobre margen bruto, nunca sobre facturación. Un cliente de 1.000 euros al mes con un 60 por ciento de margen vale 600 al mes para la empresa. Si el usuario insiste en la cifra sobre ingreso, da las dos y etiqueta cuál es cuál.

Deja fuera del ticket los ingresos de una sola vez (alta, implantación, formación) o inclúyelos como un sumando aparte en el primer periodo. No los promedies dentro de la cuota recurrente.

### Paso 2. Calcula la retención sobre cohortes, no sobre el total

Agrupa los clientes por mes o trimestre de alta y mira qué porcentaje sigue activo a los 3, 6, 12, 18 y 24 periodos. Esa tabla vale más que cualquier fórmula.

Dos churns distintos, y los dos hacen falta:

- **Churn de clientes**: bajas del periodo entre clientes activos al inicio.
- **Churn de ingreso**: MRR perdido por bajas y bajadas entre MRR al inicio.

Si el churn de ingreso es bastante menor que el de clientes, se van los pequeños y el LTV medio ponderado es mayor de lo que parece. Si es al revés, se están yendo los grandes: dilo con claridad, es la señal más importante de todo el ejercicio.

Errores típicos: contar como bajas impagos que luego se recuperan, meter en la cohorte a los clientes de prueba gratuita y anualizar el churn de un mes con dos bajas.

### Paso 3. Elige la fórmula según los datos que hay

Por orden de preferencia:

1. **Con curva de cohortes**: suma, periodo a periodo del horizonte elegido, el ingreso retenido por el margen. Es el método bueno y el único que respeta que el churn del primer año no es el del tercero.
2. **Fórmula simple**: ticket por periodo × margen ÷ churn del periodo. Úsala solo si la curva no se puede construir, y advierte de que asume un churn constante para siempre, cosa que nunca pasa.

Limita el horizonte siempre. Esta skill usa dos topes y declara los dos: un máximo de 36 periodos mensuales (o 3 años) y nunca más del doble de la antigüedad del cliente más veterano. Una empresa que lleva 18 meses vendiendo no puede sostener un LTV de 5 años: eso es una proyección, no un dato, y así hay que escribirlo.

Si descuentas el dinero futuro, declara el tipo como supuesto. Si no, di que las cifras van sin descontar y que eso las hace algo optimistas.

### Paso 4. Mete la expansión sin que el número explote

Calcula la retención neta de ingreso por cohorte: MRR al final del periodo entre MRR al inicio de esa misma cohorte, contando bajas, bajadas y subidas, sin clientes nuevos.

Si sale por encima del 100 por cien, la fórmula simple se va a infinito. No la uses: con retención neta igual o superior a 100 hay que ir sí o sí al método de horizonte limitado, y conviene dar el LTV sin expansión al lado, como suelo mínimo.

No extrapoles una expansión vista en una cohorte pequeña o en un solo trimestre bueno. Si viene de una subida de precios puntual, sepárala: eso no se repite cada año.

### Paso 5. Segmenta y comprueba la muestra

Calcula el LTV por segmento, no solo el global. El LTV medio de una empresa con planes de 50 y de 5.000 euros no describe a ningún cliente real.

Umbrales de muestra por segmento, aplicados al número de clientes con historia suficiente:

- Menos de 20 clientes o menos de 5 bajas observadas: no des cifra de LTV. Da ticket, margen y lo que se sabe de retención.
- Entre 20 y 50: da la cifra como rango, recalculando con una baja más y una menos.
- Más de 50: da la cifra, con el número de clientes y de bajas al lado.

Y mira la antigüedad: si la mayoría del segmento lleva menos de un año, lo que tienes es el churn del primer año, que suele ser el peor. Dilo.

### Paso 6. Cruza con el CAC canal a canal

El ratio solo vale si las dos mitades hablan del mismo cliente. Antes de dividir, comprueba qué segmento trae cada canal: un canal puede tener CAC alto y traer solo clientes del plan grande.

Para cada canal: LTV del mix de segmentos que ese canal trae, dividido entre el CAC de ese canal. Si no puedes atribuir el LTV por canal, usa el LTV global y márcalo, porque entonces el ratio compara canales con un numerador idéntico y solo mide CAC.

Calcula también la recuperación del CAC en periodos: CAC ÷ margen bruto por periodo. Es la cifra que afecta a la caja y suele decidir más que el ratio.

### Paso 7. Lectura de salud, y qué cambia si te equivocas

Aplica estas bandas, declarando que son una convención de uso común en suscripción y no una ley:

- **Por debajo de 1**: el canal destruye margen con cada cliente. Parar o rediseñar la oferta.
- **Entre 1 y 3**: funciona en contabilidad pero deja poco para estructura y crecimiento. Mirar primero el churn del segmento que trae ese canal.
- **Alrededor de 3**: zona sana. La decisión se mueve a la recuperación del CAC.
- **Por encima de 5**: suele haber margen para invertir más en ese canal, salvo que el volumen esté topado. Comprueba antes que el CAC no esté infravalorado por dejar fuera sueldos.

Cierra con sensibilidad: recalcula el LTV con el churn un 20 por ciento peor y sin expansión. Si con ese escenario algún canal cruza por debajo de 1, esa es la conclusión que hay que subrayar.

## Qué entregas

1. **Resumen**, en seis líneas: LTV global sobre margen, horizonte usado, churn de clientes y de ingreso, retención neta y ratio LTV/CAC global.
2. **Tabla de retención por cohorte**: cohorte, clientes iniciales, porcentaje activo a 3, 6, 12, 18 y 24 periodos, e ingreso retenido.
3. **Tabla de LTV por segmento**: segmento, ticket por periodo, margen, churn, retención neta, método usado, horizonte, LTV y marca de muestra.
4. **Tabla de ratio por canal**: canal, CAC, segmento predominante, LTV aplicado, ratio, periodos de recuperación y lectura en una frase.
5. **Sensibilidad**: LTV y ratio con churn un 20 por ciento peor y sin expansión, y qué canales cambian de banda.
6. **Supuestos**: lista numerada, cada uno con su efecto (sube o baja el LTV) y qué dato lo cerraría.
7. **Qué no se pudo calcular** y qué habría que registrar para la próxima vez.

## Reglas

- No inventes churn, margen, tickets ni referencias del sector. Lo que no esté en los datos se escribe como "no disponible".
- Marca con "[supuesto]" toda cifra estimada e indica en qué dirección mueve el resultado.
- No calcules LTV sobre ingreso sin rotularlo. El número bueno es sobre margen bruto.
- No uses un horizonte mayor del doble de la antigüedad real de la base de clientes.
- No apliques la fórmula simple cuando la retención neta llega al 100 por cien: da infinito y no significa nada.
- No publiques LTV de un segmento con menos de 20 clientes o menos de 5 bajas observadas.
- No mezcles periodos: churn mensual con ticket mensual, churn anual con ticket anual.
- No compares un LTV global contra un CAC por canal sin decir que el numerador es el mismo para todos.
- No prometas que el LTV va a subir ni estimes cuánto subiría al bajar el churn. Eso es otro ejercicio y depende de decisiones que este cálculo no ve.
