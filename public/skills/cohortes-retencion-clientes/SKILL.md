---
name: cohortes-retencion-clientes
description: Construye una tabla de cohortes de retención de clientes y de ingresos a partir de un export con fecha de alta y actividad o facturación mensual, y después la lee en sus tres direcciones (horizontal, vertical y diagonal) para separar un problema de producto de un evento puntual o de un cambio en la mezcla de clientes que entran. Fija antes las definiciones de activo y de cohorte, marca los periodos incompletos y dice qué conclusiones aguanta el tamaño de la muestra. Úsala cuando pidan un análisis de cohortes, una tabla de retención mensual, saber cuándo se van los clientes, medir la retención neta de ingresos, comprobar si las cohortes nuevas retienen mejor que las antiguas o preparar los datos de retención para un modelo de LTV.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/cohortes-retencion-clientes
---

# Análisis de cohortes de clientes

Esta skill entrega una tabla de cohortes montada desde tus datos y, sobre todo, su lectura: dónde cae la curva, qué cohortes se comportan distinto y qué parte de lo que ves es señal y qué parte es tamaño de muestra. No arregla la retención, no se conecta a ninguna base de datos y no estima el valor de vida del cliente salvo que la curva lo permita.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Export de clientes, en formato largo (una fila por cliente y mes) o ancho (una fila por cliente con una columna por mes). Columnas mínimas: identificador de cliente, fecha de alta y, por cada mes, si estuvo activo o cuánto facturó.
2. Qué cuenta como activo: suscripción viva, factura pagada, compra en el mes o uso del producto. Si hay varias opciones, que elijan una.
3. Periodo que cubre el export y fecha de corte.
4. Modelo de negocio: suscripción mensual, suscripción anual o compras repetidas sin contrato.

Opcional y muy útil: plan o tarifa, canal de adquisición, tamaño o sector del cliente, país, motivos de baja y la lista de cuentas internas o de prueba.

Qué hacer si falta algo:

- Sin fecha de alta por cliente no hay cohortes. Para y pídela, no la deduzcas de la primera factura sin decirlo.
- Sin importes solo se puede hacer retención de clientes. Dilo y sigue con eso.
- Si lo que te pasan es un total de clientes por mes, sin identificadores, no es un análisis de cohortes: es un conteo. Explícalo y ofrece calcular la baja mensual global mientras consiguen el detalle.

## Proceso

### Paso 1. Fija las definiciones antes de tocar un número

Escribe y enseña estas cuatro decisiones. Si se discuten después, la tabla entera se cae:

- **Activo**: el criterio exacto, con su margen. Un cliente que paga con quince días de retraso, ¿cuenta como activo ese mes? Decide y aplícalo igual a todos.
- **Unidad de análisis**: empresa o suscripción. Una empresa con tres suscripciones puede contar como un cliente o como tres, y la retención cambia mucho. En B2B casi siempre interesa la empresa.
- **Reactivaciones**: quien se va y vuelve puede volver a su cohorte original o crear una nueva. Lo habitual es devolverlo a la suya, porque mantiene estable el denominador. Lo importante es declararlo.
- **Granularidad**: cohortes mensuales si cada una tiene volumen. Si varias bajan de 20 o 30 clientes, agrupa por trimestre. Con diez clientes en una fila, uno solo mueve diez puntos porcentuales.

En contratos anuales la cohorte mensual no mide bajas: solo hay decisión de renovar en el mes 12. Mide permanencia en los meses 12, 24 y 36, y en los intermedios mide actividad o ampliación.

### Paso 2. Limpia y deja el descarte a la vista

Antes de agrupar nada, retira cuentas internas y demos, duplicados de la misma empresa con dos identificadores (agrupa por dominio o CIF si los hay) y altas que nunca tuvieron actividad en el mes 0, que suelen ser registros fallidos o pruebas gratuitas impagadas. Estas últimas van a un bloque aparte: mezclarlas hunde el mes 1 de todas las cohortes.

Ojo con las altas falsas por migración de sistema. Si veinte clientes antiguos aparecen dados de alta el mismo día, esa es la fecha de la migración, no la del alta. Pregunta antes de darla por buena.

Normaliza las fechas al primer día de su mes. El mes 0 es el mes de alta. Anota cuántas filas descartas y por qué: sin ese recuento la tabla no se puede auditar.

### Paso 3. Monta la matriz

Filas, cohortes por mes de alta. Columnas, meses de vida 0, 1, 2 y siguientes. Cada celda es el número de clientes activos de esa cohorte en ese mes de vida dividido entre el tamaño original de la cohorte.

Cuatro reglas que no se saltan:

- El denominador es siempre el tamaño original de la cohorte. No lo recalcules sobre los que quedan vivos.
- La tabla es un triángulo. Las cohortes recientes tienen menos columnas observadas: deja esas celdas vacías, no pongas cero ni la media.
- La última diagonal es el mes en curso y casi siempre está incompleta. Márcala o exclúyela. Es el error que hace pensar que la retención se ha desplomado.
- No promedies una columna mezclando cohortes de distinta madurez sin decir cuántas entran. Un "mes 6" con cuatro cohortes no es comparable con un "mes 1" con veinte.

### Paso 4. Añade la versión de ingresos

Si hay importes, monta dos tablas más sobre las mismas cohortes:

- **Retención bruta de ingresos**: ingresos del mes de vida N entre los ingresos del mes 0, sin contar ampliaciones. Nunca supera el 100%.
- **Retención neta**: lo mismo contando subidas de plan y consumo extra. Puede pasar del 100%.

Entrega las dos. La neta sola esconde la fuga: dos ampliaciones grandes tapan que se ha ido la mitad de los clientes. Si la neta va por encima del 100% y la de clientes cae, escríbelo tal cual, porque es la señal de que el negocio depende de unas pocas cuentas.

Calcula también el ingreso medio por cliente en el mes 0 de cada cohorte. Si baja cohorte a cohorte, estás captando clientes más pequeños, y eso explica caídas de retención sin que el producto haya cambiado.

### Paso 5. Lee la tabla en tres direcciones

Cada dirección responde una pregunta distinta, y conviene hacerlo en este orden:

- **Horizontal, dentro de una cohorte**: la forma de la curva. Busca el escalón, el mes donde se concentra la caída, y el punto en el que se aplana. Una curva que se aplana significa que hay base recurrente. Una que sigue bajando mes a mes significa que no la hay, por mucho que crezcan las altas.
- **Vertical, por columna**: compara el mismo mes de vida entre cohortes. Es la única comparación justa para saber si el producto, el onboarding o el filtro de entrada han mejorado.
- **Diagonal, por mes natural**: si todas las cohortes caen a la vez en el mismo mes del calendario, la causa es un evento (subida de precios, caída del servicio, migración, agosto) y no la calidad de ninguna cohorte.

Para no confundir ruido con señal, usa este listón y dilo: una diferencia entre cohortes solo cuenta si supera lo que mueven dos o tres clientes en la más pequeña de las dos. Con cohortes de 25 clientes, un cliente vale cuatro puntos, así que por debajo de doce puntos de diferencia no afirmes nada.

### Paso 6. Segmenta solo si cambia una decisión

Repite la tabla por canal de adquisición, plan, tamaño de cliente o país, pero solo cuando cada segmento conserve el volumen del paso 1. Tres segmentos con muestra valen más que diez sin ella.

Antes de culpar al producto de una caída, comprueba la mezcla: si las últimas cohortes traen mucho más peso de un canal que siempre retuvo peor, la retención global empeora sin que nada haya empeorado dentro de cada canal. Enseña el reparto por canal de cada cohorte al lado de la tabla.

### Paso 7. Traduce a decisiones

- Si la curva se aplana, calcula la vida media implícita con su supuesto escrito. Si no se aplana, di que todavía no es estimable y no lo fuerces.
- Sitúa el escalón en el calendario del cliente: caída en el mes 1, problema de activación; en el mes 12, de renovación; repartida, de valor percibido.
- Cruza la retención por canal con lo que cuesta cada canal. Un canal barato que retiene mal sale más caro que uno caro que retiene bien.
- Cierra con dos o tres acciones, cada una con la cohorte que la motiva y qué número tendría que moverse para saber si funcionó.

## Qué entregas

En este orden:

1. **Definiciones**: activo, unidad de análisis, política de reactivaciones, granularidad, periodo y fecha de corte.
2. **Saneado**: filas de entrada, descartadas por cada motivo y filas finales.
3. **Tabla de retención de clientes**: una fila por cohorte, tamaño de la cohorte en la primera columna y los meses de vida en el resto, con las celdas sin observación vacías y la diagonal incompleta marcada.
4. **Tablas de ingresos**, bruta y neta, con el mismo formato, más el ingreso medio por cliente del mes 0 de cada cohorte.
5. **Lectura en tres direcciones**: un párrafo corto por cada una, con los números que la sostienen.
6. **Segmentos**, si los hay, con el aviso de muestra en los que no lleguen al umbral.
7. **Hallazgos priorizados**: de tres a cinco, cada uno con su evidencia, qué decide y la acción propuesta.
8. **Supuestos y pendiente de verificar**: toda definición que hayas elegido tú, toda cohorte con muestra corta y todo lo que el export no permite calcular.

## Reglas

- No inventes datos ni rellenes celdas sin observación. Una celda vacía es información.
- No cuentes como caída lo que es un mes incompleto. Revisa la última diagonal antes de interpretar.
- No afirmes que una cohorte retiene mejor que otra si la diferencia cabe dentro de lo que mueven dos clientes.
- No presentes solo la retención neta de ingresos. Si la enseñas, enseña al lado la de clientes.
- No extrapoles el valor de vida del cliente desde una curva que no se ha aplanado, ni prolongues la curva más allá de los meses observados.
- No atribuyas una mejora a una acción concreta solo porque coincidan en el tiempo. Escríbelo como hipótesis y di qué haría falta para confirmarla.
- No prometas que la retención va a mejorar ni des por hecho el impacto económico de las acciones.
- Marca como supuesto cualquier definición que hayas elegido tú por falta de respuesta, y ponla en la primera sección, no al final.

## Antes de entregar, comprueba

- ¿La suma de los tamaños de las cohortes cuadra con el total de altas del periodo?
- ¿Alguna celda de retención de clientes supera el 100%? Si es así, hay duplicados o reactivaciones sin declarar.
- ¿Alguna fila sube de un mes al siguiente? Solo puede pasar con reactivaciones contadas, y tiene que estar escrito.
- ¿Coincide a grandes rasgos la última columna completa con la baja mensual que ya maneja el usuario? Si no, explica la diferencia antes de seguir.
- ¿Podría alguien reconstruir tu tabla con el mismo export y llegar al mismo número?
