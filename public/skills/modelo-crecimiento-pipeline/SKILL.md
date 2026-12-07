---
name: modelo-crecimiento-pipeline
description: Calcula hacia atrás, desde un objetivo de ingresos, cuántos leads, reuniones y oportunidades hacen falta en cada etapa del embudo, usando las tasas de conversión reales del CRM, el ticket medio y el ciclo de venta. Reparte el volumen por meses teniendo en cuenta el desfase del ciclo, comprueba si la capacidad del equipo y de los canales da para ese número, y señala qué etapa es el cuello de botella con el recorrido que se le puede sacar. Úsala cuando pidan cuántos leads necesitan para llegar al objetivo de ventas, dimensionar el embudo del año o del trimestre, un modelo de crecimiento de pipeline, saber cuántas reuniones por comercial hacen falta o dónde está el cuello de botella del funnel.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/modelo-crecimiento-pipeline
---

# Modelo de crecimiento de pipeline

Esta skill entrega el volumen que hace falta en cada etapa del embudo para llegar a un objetivo de ingresos, repartido por meses, con el veredicto de si ese número es alcanzable y cuál es la etapa que más lo condiciona. No predice lo que va a pasar con el pipeline que ya tienes abierto, no genera demanda y no garantiza que el objetivo se cumpla.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Objetivo de ingresos y periodo exacto al que se refiere, con fecha de inicio y fin.
2. Embudo de los últimos 12 meses: etapas en orden y, para cada una, cuántos registros entraron y cuántos pasaron a la siguiente. Vale el export del CRM o la tabla ya contada.
3. Ticket medio de las operaciones ganadas, con el detalle de si es contrato, primer año o recurrente.
4. Ciclo de venta: días desde la entrada del lead hasta el cierre ganado. Mejor el dato por operación que un número redondo.
5. Qué parte del objetivo es negocio nuevo y qué parte son renovaciones, expansión o recurrente ya firmado.

Opcional y muy útil: el embudo partido por canal o por segmento, el pipeline abierto a día de hoy, el número de comerciales y su fecha de incorporación, el volumen de leads que entra hoy al mes y el presupuesto disponible para captación.

Qué hacer si falta algo:

- Sin tasas por etapa no hay modelo. Pide al usuario las que use. Si solo tiene una conversión global de lead a cliente, trabaja con ella, dilo en el titular y entrega un embudo de dos escalones en vez de inventar los intermedios.
- Sin ciclo de venta no se puede repartir por meses. Entrega el total del periodo y marca el reparto como no calculable.
- Sin separar renovaciones del objetivo, el modelo pedirá leads para cubrir ingresos que ya están firmados. Si el usuario no lo sabe, asume que todo el objetivo es negocio nuevo, dilo como supuesto y avisa de que el número saldrá alto.

## Proceso

### Paso 1. Calcula el objetivo que de verdad depende de leads nuevos

Del objetivo total, resta en este orden: recurrente ya contratado que seguirá activo en el periodo, renovaciones con alta probabilidad, expansión de cuentas existentes, y la aportación esperada del pipeline que ya está abierto hoy.

Para esa última resta usa el importe abierto ponderado por la tasa de su etapa, nunca el importe íntegro. Y descarta de ella las operaciones cuyo ciclo restante no cabe en el periodo.

Lo que queda es el hueco de negocio nuevo. Es la única cifra que se convierte en leads. Saltarse este paso es el error que más infla los modelos de crecimiento: se piden leads para cubrir ingresos que ya están comprometidos.

### Paso 2. Mide el embudo como es, no como debería ser

Calcula la tasa de paso de cada etapa a la siguiente por cohortes de entrada: de los que entraron en la etapa y ya tienen desenlace, cuántos pasaron. No cuentes los que todavía están dentro, porque inflan el denominador y hunden la tasa.

Tres comprobaciones antes de usar ninguna tasa:

- Muestra. Si una etapa tiene menos de 30 registros cerrados en el histórico, fusiónala con la contigua y avisa de que la tasa es conjunta.
- Recencia. Si la tasa de los últimos tres meses se separa más de un 20% relativo de la del año, usa la reciente y señala la tendencia. Los modelos que usan la media de doce meses planifican con un embudo que ya no existe.
- Ticket. Calcula media y mediana. Si la media supera a la mediana en más de un 50%, hay operaciones grandes distorsionando. Parte el modelo por segmento o planifica con la mediana y trata las grandes como un bloque aparte.

Del ciclo de venta coge la mediana para el reparto temporal y el percentil 75 para la comprobación de riesgo. La media no sirve: una operación de dos años te mueve el modelo entero.

### Paso 3. Invierte el embudo

Parte del hueco de negocio nuevo y sube etapa por etapa:

- Clientes nuevos necesarios = hueco dividido entre el ticket medio del segmento.
- Oportunidades necesarias = clientes dividido entre la tasa de oportunidad a ganada.
- Y así hacia arriba hasta los leads, dividiendo en cada escalón entre la tasa de esa etapa.

Redondea siempre hacia arriba y en el número de clientes redondea a entero: no existen 7,4 clientes. Arrastra el redondeo hacia arriba en toda la cadena, porque redondear solo al final deja el modelo corto.

Calcula también el ingreso esperado por lead, dividiendo el hueco entre los leads necesarios. Es la cifra que hace comparables los canales en el paso 6.

### Paso 4. Reparte en el tiempo con el desfase del ciclo

Un lead que entra hoy no factura hoy. Calcula la fecha límite de entrada: fin del periodo menos la mediana del ciclo. Los leads que entren después de esa fecha no cierran dentro del periodo, por muy bueno que sea el equipo.

De ahí salen dos conclusiones que hay que escribir explícitas:

- Los meses útiles de captación son menos que los meses del periodo. Si el ciclo mediano es de 90 días y el periodo es un trimestre, el objetivo no se cubre con leads nuevos: se cubre con el pipeline que ya existe, y lo que se genere ahora cae en el siguiente.
- El volumen mensual de leads no es el total dividido entre los meses del periodo, sino entre los meses útiles. Esa diferencia suele ser del 25% al 50% y es la causa habitual de que un plan anual se quede corto en el último trimestre.

Si hay estacionalidad conocida por el usuario, aplícala al reparto. Si no la hay, reparte plano y dilo como supuesto, sin inventar curvas.

### Paso 5. Comprueba si el número es físicamente posible

El modelo escupe cifras aunque sean absurdas. Contrástalas:

- Reuniones por comercial y semana que salen del modelo, comparadas con las que hace hoy el equipo. Si el modelo pide más del doble, no es un plan, es un deseo.
- Leads mensuales necesarios frente a los que entran hoy. Expresa la diferencia como multiplicador: pasar de 100 a 140 es una conversación; pasar de 100 a 600 es otra distinta.
- Operaciones nuevas por comercial frente a su mejor mes histórico.
- Si entran comerciales nuevos, descuenta su rampa: hasta que no cumplen un ciclo de venta completo no aportan cierres, solo pipeline.

Cuando el multiplicador de leads pase de tres, dilo en la primera línea del informe: el objetivo no se alcanza con más volumen del mismo embudo.

### Paso 6. Encuentra el cuello de botella de verdad

Aquí casi todo el mundo se equivoca. Aritméticamente, mejorar un 10% relativo cualquier tasa del embudo reduce exactamente lo mismo los leads necesarios: las tasas se multiplican. Así que el cuello de botella no sale de la fórmula, sale de comparar cada etapa con lo que ya has demostrado que puedes hacer.

Para cada etapa, calcula tres cosas:

- **Volumen perdido**: registros que entran menos los que pasan, en absoluto y en importe potencial.
- **Recorrido demostrado**: la diferencia entre la tasa global de esa etapa y la mejor tasa observada en un corte con muestra suficiente, sea un comercial, un canal o un segmento. Si una fuente convierte al doble que la media, ese recorrido existe y está probado dentro de casa.
- **Coste de moverla**: cuánto tiempo pasa el registro en esa etapa y de quién depende el cambio.

El cuello de botella es la etapa con más recorrido demostrado y menor coste de moverla, no la que pierde más volumen bruto. La primera etapa siempre pierde más volumen y casi nunca es donde está la palanca.

Termina con tres escenarios comparables, todos apuntando al mismo objetivo: solo volumen, solo conversión en la etapa del cuello de botella hasta el nivel ya demostrado, y solo ticket medio. Para cada uno, qué leads mensuales exige y qué tendría que cambiar.

## Qué entregas

En este orden:

1. **Titular**, cuatro líneas: hueco de negocio nuevo, leads necesarios al mes, multiplicador frente al volumen actual y veredicto de alcanzable, ajustado o no alcanzable con este embudo.
2. **Tabla del objetivo**: objetivo total, recurrente, renovaciones, aportación del pipeline abierto y hueco resultante.
3. **Tabla del embudo actual**: etapa, entradas, salidas, tasa, muestra, días medianos en etapa y si la tasa es calculada, conjunta o declarada.
4. **Tabla del embudo invertido**: etapa, volumen necesario en el periodo, volumen mensual en meses útiles y volumen actual, con la diferencia en multiplicador.
5. **Calendario**: meses útiles de captación, fecha límite de entrada de leads y reparto mensual.
6. **Prueba de capacidad**: reuniones por comercial y semana, operaciones por comercial, efecto de las rampas y el veredicto de cada contraste.
7. **Cuello de botella**: la etapa elegida, su volumen perdido, su recorrido demostrado con la referencia de la que sale y qué pasaría con los leads necesarios si alcanzara ese nivel.
8. **Tres escenarios**: volumen, conversión y ticket, con lo que exige cada uno.
9. **Supuestos y pendiente de verificar**: toda tasa declarada en lugar de calculada, toda muestra pequeña, el reparto estacional si es plano por defecto y cualquier cifra que venga de una estimación del usuario.

## Reglas

- No inventes tasas de conversión, ciclos de venta, tickets ni referencias de sector. Si no hay dato, hay hueco en la tabla y una línea en supuestos.
- No uses benchmarks de mercado como referencia del cuello de botella. La única referencia válida es un corte propio con muestra suficiente.
- No conviertas el objetivo entero en leads sin descontar antes recurrente, renovaciones y pipeline abierto.
- No repartas el volumen entre todos los meses del periodo ignorando el ciclo de venta.
- No des el modelo con decimales. Redondea hacia arriba en cada escalón y presenta enteros.
- No presentes el resultado como una previsión. Esto es lo que haría falta, no lo que va a pasar.
- No prometas resultados ni atribuyas crecimiento al hecho de tener el modelo.
- Marca como supuesto todo umbral que no salga de los datos del usuario. Si más de la mitad del modelo son supuestos, dilo antes del número.

## Antes de entregar, comprueba

- ¿El embudo invertido, recorrido hacia abajo con las tasas, devuelve el objetivo de partida?
- ¿Cada tasa dice de cuántos registros sale?
- ¿Has escrito la fecha límite a partir de la cual un lead nuevo ya no cierra dentro del periodo?
- ¿El cuello de botella está justificado con una referencia propia y no con una intuición?
- ¿Has dicho con claridad si el objetivo no es alcanzable con este embudo, aunque no sea lo que esperaban leer?
