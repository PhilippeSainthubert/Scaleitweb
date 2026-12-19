---
title: "Cómo saber si tengo product market fit: skill de diagnóstico"
description: "Skill que cruza retención, uso, origen de clientes y la encuesta de decepción para saber si tienes encaje producto mercado en cada segmento B2B."
nombre: "Diagnóstico de encaje producto mercado"
tema: estrategia
pubDate: 2026-12-19
necesita:
  - "Qué vendes, a quién y con qué modelo de contrato"
  - "Export de clientes con alta, baja, importe y segmento"
  - "Datos de uso por cliente y mes"
  - "Origen de cada cliente nuevo según el CRM"
  - "Respuestas de la encuesta de decepción, con el cliente identificado"
  - "Opcional: ciclo de venta, descuentos y motivos de baja"
entrega: "Un veredicto de encaje por segmento con su confianza, la tabla de las cuatro señales, las contradicciones explicadas y la acción que toca en cada segmento: escalar, arreglar, dejar de captar o medir más."
herramientas: ["Datos de retención", "Encuesta de decepción", "CRM", "Analítica de producto"]
preguntas:
  - p: "¿Basta con la encuesta de Sean Ellis para saber si tengo product market fit?"
    r: "No. La encuesta mide lo que dicen los clientes, y responden más los contentos. La skill la cruza con la retención, el uso real y el origen de los clientes, y cuando no coinciden explica por qué."
  - p: "¿El 40% de muy decepcionados es el umbral?"
    r: "Es una referencia orientativa que popularizó Sean Ellis, no una ley. La skill da tu porcentaje real por segmento con su número de respuestas y lo lee junto a las otras señales."
  - p: "¿Cuántos clientes necesito para hacer el diagnóstico?"
    r: "Depende de cada segmento, no del total. Por debajo de 20 o 30 clientes o de unas 30 respuestas válidas en un segmento, la skill marca el resultado como indicio y agrupa segmentos parecidos si tiene sentido."
---

Si te preguntas cómo saber si tienes product market fit, la respuesta corta es que no se mide con una cifra sino con cuatro señales que tienen que apuntar al mismo sitio: clientes que se quedan, que usan el producto de verdad, que llegan sin que los persigas y que lo echarían de menos si desapareciera. Esta skill cruza esas cuatro señales con tus datos, segmento a segmento, y te dice en qué tipo de cliente hay encaje, en cuál no y qué hacer con cada uno.

Compensa sobre todo en un momento concreto: cuando estás a punto de meter dinero en captación y no tienes claro si el producto aguanta el crecimiento, o cuando las ventas suben pero algo no cuadra en las renovaciones.

## Para qué sirve

El encaje producto mercado casi nunca es un sí o un no para toda la empresa. Lo normal en B2B es tenerlo en un segmento, a medias en otro y no tenerlo en un tercero al que se sigue vendiendo porque alguien firma. La media de todos los clientes tapa esa diferencia, y escalar captación sobre la media es la forma más cara de descubrirlo.

Hecho a mano, los fallos se repiten. Se lanza la encuesta de decepción, sale un porcentaje global y se celebra o se dramatiza sin mirar quién respondió. Se confunde crecimiento de ventas con encaje, cuando se puede vender mucho a clientes que se van en seis meses. Se mira la retención de ingresos, que aguanta gracias a tres cuentas grandes, y se pierde de vista que los clientes pequeños se van todos.

Con un prompt suelto, el modelo suele aplicar el 40% como si fuera un examen, dar un veredicto global y rellenar con suposiciones las señales que faltan.

## Cómo trabaja

Primero fija las definiciones: qué es un cliente activo según el ritmo natural del producto, qué acción demuestra uso real y qué segmentos se comparan. Sin eso, cada señal se mide con una vara distinta. Después limpia los datos y comprueba la muestra de cada segmento, para no sacar conclusiones de diez clientes.

Luego lee las señales en orden, de la más difícil de maquillar a la más blanda. La retención va primero: si la curva de cada cohorte se aplana en un nivel por encima de cero, hay una base que se queda. El uso real dice si esa base obtiene valor o solo sigue pagando por inercia. El origen de los clientes nuevos separa la demanda que llega sola de la que se empuja con outbound y descuentos. La encuesta de decepción va al final porque es la más expuesta a sesgos, y porque su parte más valiosa, las palabras literales de quien lo echaría de menos, se entiende mejor cuando ya sabes qué segmento retiene.

Con las cuatro señales asigna un veredicto por segmento con su confianza y se detiene en las contradicciones, que son lo que más enseña: encuesta alta con retención cayendo, o retención alta con encuesta baja. Si la retención es el punto débil, el [análisis de cohortes de clientes](/skills/cohortes-retencion-clientes) la desmenuza con más detalle, y si todavía no tienes la encuesta, la skill de [encuesta a clientes y lectura de resultados](/skills/encuesta-clientes-b2b-diseno) te ayuda a lanzarla bien.

## Un ejemplo

```text
Usa la skill de diagnóstico de encaje producto mercado. Vendemos un
software de planificación de turnos para empresas con personal en
turnos, suscripción mensual, desde 2023. Te paso:
- clientes.csv: id, empresa, sector, empleados, plan, fecha_alta,
  fecha_baja, mrr
- uso.csv: id, mes, cuadrantes_publicados, usuarios_activos
- origen.csv: id, origen (CRM), dias_ciclo, descuento
- encuesta.csv: id, respuesta_decepcion, beneficio, mejora
Uso real = publicar al menos un cuadrante al mes. Quiero saber si
escalamos captación en todos los sectores o solo en alguno.
```

Lo que recibes: las definiciones y las filas descartadas, una tabla con cada sector y tamaño en filas y las cuatro señales en columnas, un veredicto con su confianza por segmento, la explicación de cada contradicción, las citas literales de los clientes que lo echarían de menos y una acción por segmento con la métrica para seguirla. Si un segmento no tiene muestra, aparece como "sin datos suficientes" y con lo que hay que medir.

## Cuándo no usarla

No la uses si todavía no tienes clientes de pago con unos meses de vida: sin curva de retención ni uso acumulado, lo que necesitas son entrevistas, no un diagnóstico cuantitativo. Tampoco sirve si solo tienes totales mensuales sin el detalle de cada cliente, porque el valor está en la comparación por segmento.

Si lo que no sabes es a qué segmento deberías vender en primer lugar, empieza por [definir tu ICP sin inventártelo](/blog/definir-icp-b2b) y vuelve a esta skill cuando tengas clientes en ese perfil. Y ten presente que el diagnóstico te dice dónde está el encaje hoy, no te lo garantiza mañana: conviene repetirlo cuando cambies de producto, de precio o de mercado.
