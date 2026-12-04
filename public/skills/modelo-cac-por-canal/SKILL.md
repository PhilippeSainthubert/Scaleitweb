---
name: modelo-cac-por-canal
description: Calcula el coste de adquisición de cliente (CAC) total y por canal a partir de tres tablas que pega el usuario: gasto en medios, costes de equipo y herramientas, y clientes nuevos con su canal de origen. Fija el perímetro de qué entra y qué no entra en el cálculo, reparte los costes compartidos con una regla declarada, alinea el periodo de coste con el desfase del ciclo de venta y marca los canales con muestra insuficiente en vez de dar una cifra falsa. Úsala cuando pidan cómo calcular el CAC de una empresa, el coste de adquisición por canal, un modelo de CAC en hoja de cálculo, saber cuánto cuesta conseguir un cliente o comparar la rentabilidad de Google, LinkedIn y outbound.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/modelo-cac-por-canal
---

# Cálculo de CAC por canal

Esta skill entrega el coste de adquisición de cliente total y por canal, con el perímetro de costes escrito, los supuestos marcados uno a uno y el rango de incertidumbre de cada cifra. No calcula el valor de vida del cliente, no se conecta a ninguna cuenta y no rellena con medias del sector lo que falte en los datos.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de calcular nada:

1. **Periodo a calcular**: trimestre, semestre o año cerrado. Un mes suelto casi nunca sirve y conviene decirlo ya.
2. **Duración típica del ciclo de venta**, en semanas o meses, desde el primer contacto hasta la firma. Aunque sea aproximada.
3. **Gasto en medios** por canal y periodo: plataformas de anuncios, patrocinios, eventos, creadores, directorios de pago.
4. **Costes de equipo**: personas de marketing y de ventas, con coste bruto para la empresa (salario más cargas) y qué parte de su tiempo dedica a captar clientes nuevos. Si no lo saben, que den una estimación y la marcas como supuesto.
5. **Otros costes**: agencias y freelances, herramientas de marketing y ventas, producción de contenido, comisiones de venta, viajes comerciales.
6. **Clientes nuevos del periodo**, uno por fila: fecha de firma, canal de origen según el CRM, importe del contrato y si es cliente nuevo o ampliación de uno existente.
7. **Cómo se registra el canal de origen** en el CRM: primer contacto, último clic, lo que dice el comercial o lo que declara el cliente en un campo del formulario.

Opcional y muy útil: margen bruto, cuota media mensual o anual, gasto de los periodos anteriores, y la lista de clientes nuevos de los dos periodos previos con su canal.

Si no hay clientes nuevos asociados a un canal en el CRM, dilo en la primera línea: podrás dar CAC total, pero el desglose por canal será imposible y lo más honesto es parar ahí. Si no hay costes de equipo, calcula solo el CAC de medios y rotúlalo así en cada tabla.

## Proceso

### Paso 1. Alinea el periodo de coste con el desfase del ciclo

El error más caro de este cálculo es dividir el gasto de un periodo entre los clientes firmados en ese mismo periodo. En B2B, quien firma en marzo entró por un anuncio de noviembre.

Regla: desplaza la ventana de costes hacia atrás tanto como dure el ciclo medio. Si el ciclo son cuatro meses y calculas los clientes firmados entre enero y junio, el gasto que los generó va de septiembre a febrero. Escribe las dos ventanas en el informe.

Usa periodos de al menos tres veces la duración del ciclo. Con ciclos de cuatro meses, un trimestre es demasiado corto y el resultado será ruido.

Si el gasto ha sido estable entre las dos ventanas, el desplazamiento cambia poco y puedes decirlo. Si el gasto se dobló a mitad de periodo, sin desplazar la ventana el CAC sale artificialmente alto.

### Paso 2. Fija el perímetro antes de sumar

Escribe la lista de qué entra y qué no, y enséñala. Criterio: entra lo que existe para conseguir clientes nuevos.

Entra: medios pagados, agencias, creadores, eventos, herramientas de marketing y ventas, producción de contenido, la parte de los salarios de marketing y ventas dedicada a captación, comisiones por venta nueva y viajes comerciales.

No entra: soporte y éxito de cliente, producto, overhead general de la empresa, descuentos sobre el precio (eso afecta al margen, no al coste) y todo el esfuerzo dedicado a renovar o ampliar clientes actuales.

Zona gris que debes resolver preguntando o declarando el supuesto: un responsable que hace captación y fidelización a la vez, el contenido que sirve para las dos cosas, un evento con clientes y prospectos mezclados. La regla práctica es repartir por porcentaje de tiempo o de aforo, nunca al cien por cien de un lado.

### Paso 3. Monta la tabla de costes en tres bloques

Separa siempre: **medios directos** (asignables a un canal concreto), **personas** y **herramientas y otros**. Esta separación es la que permite dar después dos cifras distintas de CAC.

Para personas, el coste que entra es el coste bruto para la empresa, no el salario neto ni el bruto del contrato. Si no te dan el coste empresa, usa el bruto y marca el supuesto: infravalora el CAC.

Multiplica cada coste de persona por su porcentaje de dedicación a captación. Un comercial que dedica el 70 por ciento a cerrar nuevos y el 30 a cuentas existentes entra al 70 por ciento.

### Paso 4. Asigna costes a canales, y deja lo que no se puede asignar

Tres categorías:

- **Directo**: el gasto de la plataforma, el fee del creador, el coste del evento. Va entero a su canal.
- **Atribuible por uso**: el tiempo de una persona que trabaja solo un canal, o una herramienta de un solo canal.
- **Compartido**: dirección, marca, web, CRM, el comercial que cierra leads de todos los canales.

No repartas lo compartido en silencio. Da primero el CAC por canal solo con lo directo y lo atribuible, y después el CAC cargado, que reparte lo compartido con una regla declarada. Reglas aceptables, por orden de preferencia: proporcional a clientes nuevos de cada canal, proporcional a oportunidades generadas, proporcional al gasto directo. Di cuál usas y qué pasaría con otra: si el ranking de canales cambia al cambiar la regla, el ranking no es una conclusión.

### Paso 5. Define el denominador

Cuenta clientes nuevos firmados, no leads, no oportunidades, no renovaciones ni ampliaciones. Las ampliaciones de clientes existentes salen de la cuenta y se reportan aparte.

Los clientes que llegan por recomendación de un cliente actual van a su propio canal, nunca repartidos entre los de pago. Lo mismo con el tráfico directo de marca.

Si el canal de origen del CRM es "último clic", avísalo: ese criterio infla los canales de cierre (marca, directo, orgánico) y abarata a los que abren la relación. Si existe tanto primer contacto como último clic, calcula el CAC con los dos y enseña la diferencia.

### Paso 6. Comprueba la muestra antes de publicar un número

Por canal, mira cuántos clientes nuevos lo sostienen:

- Menos de 5 clientes: no des una cifra de CAC. Escribe el gasto, el número de clientes y "muestra insuficiente".
- Entre 5 y 15: da la cifra con un rango, calculado con un cliente más y un cliente menos. Es la forma más clara de enseñar lo frágil que es.
- Más de 15: da la cifra, y aun así añade el número de clientes al lado.

Haz siempre tres cuadres: que la suma de clientes por canal sea igual al total, que la suma de costes por canal más lo compartido sea igual al coste total, y que el CAC total no sea la media de los CAC por canal (es el coste total dividido entre los clientes totales).

### Paso 7. Pon el CAC contra el valor, si hay datos

Solo si te han dado cuota y margen: divide el CAC entre el margen bruto mensual de un cliente medio para obtener los meses de recuperación. Si no hay margen, usa el ingreso y rotúlalo como recuperación sobre ingreso, que es una cifra optimista.

Sin estos datos, no digas que un canal es caro o barato. Un canal con CAC alto y contratos grandes puede ser el mejor de todos.

## Qué entregas

1. **Resumen**: CAC total del periodo, número de clientes nuevos, coste total incluido, ventana de costes y ventana de clientes, en seis líneas.
2. **Perímetro**: dos listas, qué entra y qué no, con las decisiones de zona gris y quién las decidió.
3. **Tabla de costes**: una fila por partida, con bloque (medios, personas, herramientas y otros), importe, canal asignado o "compartido" y porcentaje de dedicación aplicado.
4. **Tabla de CAC por canal**: canal, gasto directo, coste atribuible, coste compartido asignado, clientes nuevos, CAC directo, CAC cargado y marca de muestra.
5. **Sensibilidad**: cómo cambia el CAC de cada canal con la otra regla de reparto y con el otro criterio de atribución, y si eso cambia el orden.
6. **Recuperación**, si hay datos de margen: meses hasta recuperar el CAC por canal.
7. **Supuestos**: lista numerada de cada estimación usada, con su efecto (sube o baja el CAC) y qué dato la cerraría.
8. **Qué no se pudo calcular** y por qué.

## Reglas

- No inventes costes, salarios, márgenes ni referencias del sector. Lo que no esté en los datos aparece como "no disponible".
- Marca con "[supuesto]" toda cifra estimada, y di siempre en qué dirección mueve el resultado.
- No des CAC por canal si el CRM no asocia clientes a canales. Da el CAC total y explica qué haría falta.
- No cuentes leads ni oportunidades como clientes, ni mezcles ampliaciones y renovaciones con adquisición.
- No calcules un CAC con gasto y clientes del mismo periodo cuando el ciclo de venta es más largo que ese periodo.
- No repartas costes compartidos sin declarar la regla, y no presentes un ranking de canales que cambie al cambiar esa regla.
- No publiques una cifra de CAC apoyada en menos de cinco clientes.
- No llames caro a un canal sin mirar el tamaño de contrato que trae.
- No prometas que bajar el CAC es posible ni estimes cuánto bajaría. Eso no sale de este cálculo.
