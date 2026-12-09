---
name: test-sensibilidad-precio
description: Diseña un estudio de sensibilidad al precio y analiza sus respuestas. Monta el cuestionario Van Westendorp o la escalera de precios, decide a quién preguntar y con cuántas respuestas, limpia los datos incoherentes, calcula las curvas acumuladas y devuelve el rango de precios aceptable, el punto óptimo, la lectura por segmento y una recomendación con su plan de prueba. Úsala cuando pidan hacer una encuesta de precios, un test de sensibilidad al precio, un estudio Van Westendorp, saber cuánto está dispuesto a pagar el cliente, validar una subida de precio o analizar las respuestas de una encuesta de precios ya lanzada.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/test-sensibilidad-precio
---

# Test de sensibilidad al precio

Esta skill entrega un cuestionario de precios listo para lanzar y, cuando hay respuestas, el análisis con rango aceptable, precio recomendado y plan de prueba. No fija el precio final por ti: un estudio de intención declarada es una entrada más, junto al coste, la competencia y lo que pasa en las negociaciones.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Qué se pone a precio exactamente y en qué unidad: por usuario y mes, por vehículo, por proyecto, por licencia anual. Y la moneda.
2. En qué modo vamos: diseñar la encuesta, analizar respuestas ya recogidas, o las dos cosas en orden.
3. A quién se pregunta: clientes actuales, leads que no cerraron, usuarios de la competencia, mercado frío. Y el segmento o segmentos que importan.
4. Precio actual, si existe, y precios públicos de dos o tres competidores comparables.
5. Si vamos a analizar: las respuestas pegadas, una fila por persona, con una columna por pregunta.

Opcional y muy útil: coste variable por cliente, margen objetivo, tasa de cierre actual, segmento de cada respuesta (tamaño, sector, si es cliente o no) y notas de entrevistas donde la gente hable de precio.

Si falta la unidad de precio, para y pregúntala: sin ella las respuestas no se pueden comparar entre sí y todo el estudio se cae. El resto se puede suponer, pero cada supuesto va escrito y marcado en la entrega.

## Proceso

### Paso 1. Elige el método según la decisión que hay que tomar

- **Van Westendorp** cuando no hay precio o se replantea desde cero, el producto es nuevo para quien responde y se quiere un rango, no un número. Cuatro preguntas abiertas.
- **Escalera de precios** (preguntar intención de compra a precios concretos, uno por uno) cuando ya hay un precio y la pregunta es si subirlo o bajarlo, o cuando hay que elegir entre tres o cuatro candidatos que ya están sobre la mesa.
- **Las dos** cuando hay presupuesto de respuestas: Van Westendorp para acotar el rango y la escalera dentro de ese rango para afinar.

Si quien pregunta ya tiene precio y solo quiere saber cuánto puede subir, la escalera responde mejor y con menos respuestas. Dilo aunque hayan pedido Van Westendorp.

### Paso 2. Escribe la descripción del producto antes que las preguntas

Nadie puede poner precio a algo que no entiende. Redacta un párrafo de 40 a 80 palabras con: qué resuelve, qué incluye, qué no incluye y la unidad de cobro. Sin adjetivos de marketing y sin mencionar el precio actual.

Error típico: describir el producto con la propuesta de valor de la web. Eso infla las respuestas. Describe entregables, no beneficios.

### Paso 3. Monta el cuestionario

Para Van Westendorp, en este orden y con campo numérico abierto, sin rangos ni opciones:

1. ¿A qué precio te parecería tan barato que dudarías de su calidad?
2. ¿A qué precio te parecería barato, una buena compra?
3. ¿A qué precio empezaría a parecerte caro, pero aún así lo considerarías?
4. ¿A qué precio te parecería tan caro que ni te lo plantearías?

Repite la unidad en cada pregunta ("euros por usuario y mes"). Añade dos o tres campos de segmentación que vayas a usar de verdad en el análisis, y nada más.

Para la escalera, elige de cuatro a seis precios que cubran de claramente barato a claramente caro, preséntalos de uno en uno y pregunta intención con una escala de cinco puntos ("seguro que no" a "seguro que sí"). No muestres todos los precios a la vez: quien los ve juntos elige el más barato.

### Paso 4. Define la muestra

Reparte por segmento, no en bloque. Propón cuotas: clientes actuales, leads perdidos y gente sin relación comercial, porque responden distinto y mezclarlos esconde la diferencia.

Regla de trabajo para leer resultados, no un dato de ningún estudio: por debajo de 30 respuestas útiles en un segmento, trátalo como indicativo y dilo en la entrega; con menos de 15, no lo analices por separado. Si solo hay respuestas de clientes actuales, avisa de que el resultado mide tolerancia a un cambio de precio, no disposición a pagar de un comprador nuevo.

### Paso 5. Limpia antes de calcular

Sobre las respuestas pegadas, en este orden:

1. Normaliza: misma moneda, misma periodicidad, sin símbolos ni texto. Si alguien respondió anual y el resto mensual, conviértelo y márcalo.
2. Descarta las incoherentes. En Van Westendorp una respuesta válida cumple: demasiado barato ≤ barato ≤ caro ≤ demasiado caro. Si no se cumple, fuera la fila entera.
3. Marca los extremos. Valores muy por encima o por debajo del resto distorsionan los cruces. Repórtalos aparte y calcula con y sin ellos si cambian la recomendación.
4. Cuenta: respuestas recibidas, válidas, descartadas y por qué. Ese recuento va en la entrega.

Error típico: rellenar un hueco con el valor de otra columna. No se rellena nada, se descarta.

### Paso 6. Calcula las curvas y los cuatro cruces

Construye una rejilla de precios del mínimo al máximo observado y, en cada precio P, calcula:

- Demasiado barato: porcentaje de respuestas con valor mayor o igual que P. Curva descendente.
- Barato: porcentaje con valor mayor o igual que P. Descendente.
- Caro: porcentaje con valor menor o igual que P. Ascendente.
- Demasiado caro: porcentaje con valor menor o igual que P. Ascendente.

Los cruces, interpolando entre los dos puntos de la rejilla donde cambia el signo de la diferencia:

- **Suelo**: donde se cruzan demasiado barato y caro. Por debajo, se pierde credibilidad.
- **Techo**: donde se cruzan barato y demasiado caro. Por encima, la mayoría se cae.
- **Punto óptimo**: donde se cruzan demasiado barato y demasiado caro. Es el precio con menos rechazo total.
- **Punto de indiferencia**: donde se cruzan barato y caro.

Lecturas: un rango estrecho entre suelo y techo indica mercado con criterio formado; uno muy ancho casi siempre significa que dentro hay dos segmentos con disposición distinta, así que separa y vuelve a calcular. Si el punto de indiferencia queda bastante por encima del óptimo, contrasta con los precios reales de la competencia antes de concluir nada: puede ser señal de que el mercado tolera más, o de que la muestra está sesgada hacia gente que ya te conoce. Si alguna pareja de curvas no se cruza dentro del rango observado, no inventes el punto: di que la pregunta se entendió mal o que faltan respuestas.

### Paso 7. Escalera: demanda e ingreso relativo

Para cada precio probado, calcula el porcentaje que compraría. Cuenta solo "seguro que sí" como compra firme y, si sumas parte de "probablemente sí", escribe qué proporción has aplicado y por qué. Multiplica ese porcentaje por el precio para obtener un índice de ingreso relativo y señala en qué precio hace máximo. Es un índice para comparar precios entre sí, no una previsión de facturación: no lo conviertas en euros salvo que te den el tamaño del universo.

### Paso 8. Cruza con el negocio y recomienda

El rango sale de la encuesta; el precio, de cruzarlo con tres cosas: coste y margen objetivo (si el suelo está por debajo del coste, el problema es el producto o el segmento, no el precio), precios de la competencia y encaje con la unidad de cobro. Recomienda un precio y una franja de maniobra para descuentos, y di qué pasa con la base instalada si el nuevo precio sube: a quién se le aplica, desde cuándo y con qué aviso.

Cierra con un plan de prueba: qué se cambia, en qué canal o segmento, durante cuánto y qué métrica decide (cierre, ticket medio, descuento medio concedido), porque la intención declarada se confirma vendiendo.

## Qué entregas

1. **Resumen en cinco líneas**: método, respuestas válidas sobre recibidas, rango aceptable, precio recomendado y el riesgo principal.
2. **Cuestionario**, si se pidió diseño: descripción del producto, preguntas con su unidad, campos de segmentación y cuotas de muestra por segmento.
3. **Tabla de calidad de datos**: recibidas, válidas, descartadas por incoherencia, extremos marcados, segmentos con muestra insuficiente.
4. **Tabla de resultados**, con una fila por segmento y columnas: segmento, n, suelo, punto óptimo, punto de indiferencia, techo, anchura del rango.
5. **Tabla de la escalera**, si aplica: precio, porcentaje que compra, índice de ingreso relativo.
6. **Recomendación**: precio propuesto, franja de descuento, qué hacer con los clientes actuales y qué se cambia en la página de precios.
7. **Plan de prueba**: cambio, alcance, duración, métrica de decisión y qué resultado haría revertirlo.
8. **Supuestos y pendiente de verificar**: lista de todo lo supuesto, cada línea empezando por "Supuesto:".

## Reglas

- No inventes respuestas, ni rellenes huecos, ni completes una muestra corta con casos verosímiles. Si faltan datos, se dice.
- No des un número sin la n al lado. Un rango calculado con 12 respuestas se presenta como conversación, no como resultado.
- No presentes la disposición a pagar declarada como lo que la gente pagará. Dilo explícitamente en la entrega.
- No analices segmentos por debajo del mínimo que has fijado solo porque alguien quiera verlos.
- No inventes precios de competidores: o los aporta el usuario o se buscan y se cita la fuente, o se marcan como pendientes.
- No prometas aumentos de ingresos, conversión ni margen. Describe qué cambia y qué hay que medir.
- Marca con "Supuesto:" cualquier cosa que no venga de los datos pegados: conversiones, costes, tamaño de mercado, proporción aplicada a la intención intermedia.
- Si los datos no permiten recomendar un precio, recomienda qué recoger para poder hacerlo.
