---
name: atribucion-multicanal-pragmatica
description: Convierte un export de rutas de conversión en una comparación del peso de cada canal bajo varios modelos de atribución (último clic, último clic no directo, primer clic, lineal, posición y decaimiento), calculados desde las propias rutas y no desde el informe prefabricado de la herramienta. Separa los canales que abren conversaciones de los que las cierran, comprueba si la ventana y la calidad del dato permiten leer algo, y recomienda un modelo concreto para repartir presupuesto con el motivo de la elección. Úsala cuando pidan qué modelo de atribución usar, comparar primer clic con último clic, saber si un canal está infravalorado, entender por qué GA4 y el CRM no cuadran, o repartir presupuesto entre canales en ciclos de venta largos.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/atribucion-multicanal-pragmatica
---

# Atribución multicanal pragmática

Esta skill entrega el peso de cada canal bajo varios modelos de atribución calculados sobre tus rutas de conversión, la lectura de en qué se diferencian y una recomendación de qué modelo usar para decidir presupuesto. No mide incrementalidad ni sustituye a un test de desactivación: la atribución reparte el crédito de lo que ya pasó, no demuestra qué habría pasado sin un canal.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Export de rutas de conversión**: una fila por conversión con la secuencia de puntos de contacto en orden, o una fila por punto de contacto con identificador de conversión, posición y fecha. Como mínimo hace falta el canal o la fuente de cada toque. Si el export solo trae la ruta agregada ("ruta" + "número de conversiones"), también vale, pero dilo: sin fechas no se pueden calcular ni tiempos ni el modelo de decaimiento.
2. **Qué cuenta como conversión** en ese export: formulario, demo solicitada, oportunidad creada, cliente firmado. Y si es un evento web o un estado del CRM.
3. **Ventana de atribución** del export y **periodo** que cubre.
4. **Gasto por canal** en ese mismo periodo, si quieres hablar de presupuesto.

Opcional y muy útil: export del CRM con las oportunidades y su importe para poder ponderar por valor, el ciclo de venta mediano, el canal declarado por el propio cliente ("¿cómo nos conociste?"), la lista de canales tal y como los agrupa la cuenta, y si hay conversiones enviadas desde servidor.

Qué hacer si falta algo:

- Sin gasto por canal, trabaja solo con reparto de crédito y no hables de coste por adquisición ni de recortes.
- Sin CRM, el análisis mide leads y no ingresos. Avísalo en la primera línea del resumen: un canal puede ganar en leads y perder en oportunidades.
- Sin fechas por toque, salta el modelo de decaimiento y márcalo como no calculado en vez de aproximarlo.
- Si el export no es de rutas sino el informe de canales con una conversión ya asignada, no hay nada que comparar. Pídelo de nuevo y explica qué columna falta.

## Proceso

### Paso 1. Comprueba si el dato permite leer algo

Antes de calcular ningún modelo, mide tres cosas y preséntalas:

- **Reparto de longitud de ruta**: qué porcentaje de conversiones tiene 1 toque, 2, 3 a 5, más de 5. Si más del 70% tiene un solo toque registrado, el debate entre modelos es cosmético, porque todos los modelos dan lo mismo cuando solo hay un punto de contacto. Dilo antes que nada y pasa al paso 6 con esa conclusión.
- **Ventana frente a ciclo de venta**: si la ventana del export es más corta que el ciclo mediano de venta, todo lo que ocurrió al principio del proceso está fuera del dato. Cualquier modelo infravalorará los canales de descubrimiento, y eso no se arregla eligiendo otro modelo.
- **Peso del directo y del "sin asignar"**: si suman una parte grande de los toques, hay un problema de etiquetado que contamina el reparto.

### Paso 2. Normaliza canales y rutas

- Agrupa variantes de la misma fuente (mayúsculas, acentos, nombres de campaña colados en el campo de fuente) y deja una lista corta de canales con la que trabajar. Enseña la tabla de qué se ha agrupado en qué.
- **Directo dentro de una ruta**: trátalo como continuación del toque anterior, no como un canal con derecho a crédito. En la mayoría de los casos es la misma persona volviendo. Si decides contarlo aparte, dilo de forma explícita porque cambia todos los resultados.
- **Autorreferidos** (tu propio dominio, pasarelas de pago, herramientas de reserva de reunión): fuera de la ruta. Suelen aparecer justo antes de la conversión y se llevan el crédito del último clic.
- **Toques repetidos seguidos del mismo canal**: colápsalos en uno para los modelos de reparto, y guarda el recuento de frecuencia aparte.

### Paso 3. Calcula los modelos desde las rutas

Calcula el crédito de cada canal con estos modelos, siempre a partir de la secuencia y no del informe prefabricado de la herramienta (no asumas qué modelos ofrece hoy tu plataforma: aquí se calculan a mano):

- **Último clic**: todo al último toque.
- **Último clic no directo**: todo al último toque que no sea directo.
- **Primer clic**: todo al primero.
- **Lineal**: a partes iguales entre todos los toques de la ruta.
- **Basado en posición**: 40% al primero, 40% al último, 20% repartido entre los intermedios. Con dos toques, 50 y 50.
- **Decaimiento temporal**: más crédito cuanto más cerca de la conversión. Declara la semivida que usas y mantenla igual para todos los canales.

Reglas de cálculo: el crédito total de cada conversión suma 1 en todos los modelos; si hay importe, repite el cálculo ponderando por valor de oportunidad además de por número; si un canal recibe menos de 30 conversiones en el periodo, no des su porcentaje como dato fino, da el número absoluto y avisa.

### Paso 4. Separa quién abre y quién cierra

Para cada canal, calcula el **índice de asistencia** = crédito en primer clic / crédito en último clic.

- Por encima de 1,5: canal de apertura. Mirarlo solo por último clic lo hunde y el recorte parece justificado cuando no lo está.
- Entre 0,7 y 1,5: canal equilibrado. La decisión sobre él no depende del modelo.
- Por debajo de 0,7: canal de cierre. Recoge demanda que creó otro, y subirle presupuesto no suele generar demanda nueva.

Añade dos cifras más por canal: en qué porcentaje de rutas aparece y cuántas conversiones tiene como único toque. Un canal que casi nunca aparece solo necesita a los demás para funcionar, y eso cambia la conversación de presupuesto.

Marca la **oscilación**: diferencia en puntos porcentuales entre el peso máximo y el mínimo del canal entre modelos. Por debajo de 2 puntos, elegir modelo no cambia la decisión de ese canal y hay que decirlo en lugar de dramatizar.

### Paso 5. Contrasta con el CRM y con lo que dice el cliente

Si hay export de oportunidades, repite el reparto sobre oportunidades y sobre importe, no solo sobre leads. Cuando un canal baja mucho al pasar de leads a oportunidades, el problema es de calidad, no de atribución, y ningún modelo lo va a arreglar.

Si hay campo de canal declarado, compara su reparto con el del modelo elegido. Las diferencias grandes señalan canales que el dato no ve (boca a boca, eventos, comunidades, podcasts, recomendaciones). No los metas en la tabla como si estuvieran medidos: van en una sección aparte de puntos ciegos.

### Paso 6. Recomienda un modelo y traduce a presupuesto

Elige uno, con estas reglas, y explica el motivo en dos frases:

- Rutas mayoritariamente de 1 o 2 toques y ciclo corto: **último clic no directo**. Simple y suficiente.
- Rutas de 3 o más toques y ciclo largo: **basado en posición** para repartir presupuesto entre canales, y último clic para optimizar dentro de una campaña. Son dos decisiones distintas y pueden usar modelos distintos.
- Mucho peso de un canal de apertura y poca capacidad de medir más atrás: **primer clic como contraste**, nunca como modelo único.
- Dato pobre (paso 1 en rojo): ningún modelo. La recomendación es arreglar la medición primero y decidir mientras tanto con presupuesto estable.

Traduce a presupuesto en bandas, no en cifras exactas: candidatos a subir, a mantener y a revisar, cada uno con su motivo y con la prueba que lo confirmaría (una bajada controlada de inversión, un periodo sin el canal, una comparación de zonas). Sin prueba, es una hipótesis.

## Qué entregas

En este orden:

1. **Resumen**, cinco líneas: conversiones analizadas, periodo y ventana, longitud mediana de ruta, modelo recomendado y el cambio de reparto más importante entre modelos.
2. **Calidad del dato**: filas recibidas y descartadas, reparto de longitud de ruta, peso del directo y del sin asignar, ventana frente a ciclo de venta, y qué no se ha podido calcular.
3. **Tabla comparativa**: una fila por canal, una columna por modelo, con el porcentaje de crédito y el número de conversiones. Si hay importe, la misma tabla ponderada por valor.
4. **Tabla de rol por canal**: canal, índice de asistencia, rol (apertura, equilibrado, cierre), presencia en rutas, conversiones de un solo toque y oscilación entre modelos.
5. **Modelo recomendado**: cuál, por qué, para qué decisión sirve y para cuál no.
6. **Implicaciones de presupuesto**: candidatos a subir, mantener y revisar, con el motivo y la prueba pendiente de cada uno. Si hay gasto, el coste por conversión de cada canal bajo el modelo recomendado y bajo último clic, para ver cuánto cambia.
7. **Puntos ciegos**: canales sin medición, contraste con el canal declarado y el efecto de la ventana.
8. **Supuestos y pendiente de verificar**.

## Reglas

- No presentes la atribución como causalidad. El reparto de crédito describe contactos registrados antes de una conversión, no el efecto de cada canal. Dilo en el entregable.
- No inventes repartos de referencia, ni porcentajes típicos por sector, ni cuánto "suele" pesar un canal.
- No uses ni cites un modelo algorítmico o basado en datos como si lo hubieras calculado: si la herramienta lo da, se presenta como una columna más de origen externo y se dice que su cálculo no es inspeccionable.
- No afirmes qué modelos ofrece hoy una plataforma concreta ni cómo se llaman sus informes. Trabaja con lo que el usuario exporta y, si hace falta un dato de la herramienta, pídele que lo compruebe.
- No recomiendes recortar un canal entero por un resultado de atribución sin la prueba que lo confirme.
- No des porcentajes con menos de 30 conversiones en el denominador: número absoluto y aviso.
- Marca con "supuesto" toda decisión de modelado que hayas tomado tú (tratamiento del directo, semivida del decaimiento, agrupación de canales) y con "falta dato" lo que no se haya podido comprobar.
- No prometas resultados ni mejoras de rendimiento por cambiar de modelo. Cambiar de modelo cambia el reparto, no los ingresos.

## Antes de entregar, comprueba

- ¿Has dicho en la primera línea si el dato da para comparar modelos o no?
- ¿Cada canal tiene su oscilación entre modelos, para saber si la discusión importa?
- ¿Está explícito cómo has tratado el directo y los autorreferidos?
- ¿Cada recomendación de presupuesto tiene una prueba pendiente asociada?
