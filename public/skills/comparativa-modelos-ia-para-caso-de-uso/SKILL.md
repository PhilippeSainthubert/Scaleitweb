---
name: comparativa-modelos-ia-para-caso-de-uso
description: Compara varios modelos de IA (de OpenAI, Anthropic, Google u otros) en una tarea concreta, con el mismo prompt y un lote de ejemplos reales, y entrega una tabla de calidad, latencia y coste con una recomendación justificada. Define antes qué es una respuesta aceptable, puntúa a ciegas, calcula el coste por respuesta válida y separa las diferencias reales del ruido. Úsala cuando pidan qué modelo de IA elegir para un caso de uso, comparar GPT, Claude y Gemini para una tarea, decidir el modelo de un agente o de una automatización, ver si un modelo más barato basta o justificar un cambio de modelo con datos.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/comparativa-modelos-ia-para-caso-de-uso
---

# Comparativa de modelos de IA para un caso de uso

Esta skill entrega una comparativa de modelos hecha con tus casos reales y una recomendación que se puede defender. No escribe ni mejora el prompt, no da rankings generales de modelos y no pone precios de memoria.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. La tarea en dos o tres frases: qué entra, qué sale y quién usa el resultado.
2. El prompt que se va a usar, completo, con el formato de salida esperado.
3. Un lote de ejemplos reales de entrada: 20 como mínimo, 40 o 50 si los modelos van a quedar parecidos. Si hay salida de referencia (la que daría una persona experta), mejor.
4. Los modelos candidatos, de dos a cuatro, con su nombre exacto.
5. Los precios vigentes de cada modelo por millón de tokens de entrada y de salida, copiados de la página oficial del proveedor, con la fecha en que se copiaron.
6. El volumen previsto al mes y los límites que no se negocian: latencia máxima aceptable, presupuesto, requisitos de privacidad o de región de los datos.

Opcional: errores que ya se hayan visto con el modelo actual y quién va a revisar las respuestas.

Si faltan ejemplos reales, no los inventes: los casos sintéticos favorecen al modelo que se parece a quien los escribió. Si faltan precios, deja las celdas de coste vacías con la fórmula montada. Si no puedes llamar a las APIs, dilo al principio y entrega la hoja de ejecución del Paso 4 para que el usuario pegue las salidas.

## Proceso

### Paso 1. Qué cuenta como respuesta aceptable

Antes de ver ninguna salida, escribe con el usuario:

- Fallos críticos: lo que invalida una respuesta aunque el resto esté bien. Por ejemplo, inventar un dato que no estaba en la entrada, romper el formato que lee otro sistema, responder en otro idioma o saltarse una regla legal.
- Criterios de aprobado: de tres a cinco comprobaciones de sí o no, específicas de la tarea.
- Una nota de 1 a 5 para la calidad global, con una frase que describa qué es un 1, un 3 y un 5.

Fijarlo después de leer las respuestas es el error más común: el criterio acaba describiendo al modelo que gustó.

### Paso 2. Preparar el lote

Revisa que los ejemplos representen lo que pasará en producción:

- Etiqueta cada caso como fácil, típico o difícil. Si menos de una quinta parte son difíciles, pide más: las diferencias entre modelos casi siempre están ahí.
- Retira los ejemplos que se usaron para escribir el prompt. El prompt ya está ajustado a ellos e inflan el resultado.
- Quita o sustituye datos personales y confidenciales antes de enviarlos a ningún proveedor.
- Numera cada caso para poder citarlo después.

### Paso 3. Fijar las condiciones

La comparación solo vale si todos juegan con las mismas reglas:

- Mismo prompt, mismo formato de salida, mismo límite de tokens de salida y misma temperatura cuando el modelo la admite.
- Anota el identificador exacto del modelo, la fecha de la prueba y cualquier ajuste propio (nivel de razonamiento, modo de salida estructurada). Si un modelo usa razonamiento ampliado y otro no, dilo en la tabla: cambia calidad, latencia y coste a la vez.
- Si el usuario quiere probar una versión del prompt adaptada a un modelo, se evalúa como una fila aparte, nunca mezclada con la del prompt común.

### Paso 4. Ejecutar y registrar

Pasa cada caso por cada modelo y registra en una hoja con estas columnas: caso, tipo, modelo, salida, tokens de entrada, tokens de salida, latencia total en segundos, error o tiempo agotado.

- Toma los tokens de lo que devuelve la propia API en cada llamada, no de una estimación por palabras.
- Mide la latencia desde el mismo sitio y en la misma franja horaria. Si el producto muestra la respuesta mientras se genera, registra también el tiempo hasta el primer token.
- Repite 10 casos dos veces por modelo. Si un modelo cambia de aprobado a suspenso en más de dos, anótalo como inestable.
- Un error, un tiempo agotado o una salida vacía cuentan como suspenso: no se repiten hasta que salga bien.

### Paso 5. Puntuar a ciegas

Mezcla las salidas, sustituye el nombre del modelo por una letra y puntúa sin saber cuál es cuál. Lo ideal es que puntúe una persona que conozca la tarea.

Si usas un modelo como juez para ir más rápido:

- Que no sea uno de los candidatos, o si no queda otra, márcalo como sesgo posible.
- Calíbralo antes: puntúa 10 respuestas a mano y compáralas con las del juez. Si discrepan en el aprobado en más de dos, no uses el juez y puntúa a mano.
- Revisa a mano todos los casos que el juez marque como fallo crítico.

### Paso 6. Calcular

Para cada modelo:

- Tasa de aprobado, nota media y número de fallos críticos.
- Latencia mediana y la más lenta de cada diez (percentil 90). Con menos de 30 llamadas, el percentil 90 es orientativo: dilo.
- Coste por ejecución: tokens medios de entrada por precio de entrada más tokens medios de salida por precio de salida.
- Coste por respuesta válida: coste por ejecución dividido entre la tasa de aprobado. Es la cifra que compara de verdad, porque cada respuesta mala hay que repetirla o corregirla a mano.
- Coste mensual estimado con el volumen del usuario.
- Los mismos resultados separados por tipo de caso.

### Paso 7. Decidir

Aplica este orden:

1. Descarta los modelos que superen el límite de latencia, el presupuesto o la tolerancia a fallos críticos. Si la tarea no tolera ninguno, uno solo descarta.
2. Entre los que quedan, compara la tasa de aprobado. Con 20 a 30 casos, una diferencia de dos o tres aprobados puede ser azar: trátalo como empate y no como victoria.
3. Si hay empate, gana el de menor coste por respuesta válida, salvo que la latencia decida.
4. Si el modelo barato acierta los fáciles y típicos y falla los difíciles, y los difíciles se pueden reconocer antes de llamar al modelo, propón un reparto: el barato para lo habitual y el fuerte para lo difícil. Si no se pueden reconocer de antemano, no lo propongas.
5. Si ningún modelo llega a una tasa de aprobado aceptable, dilo: el problema probablemente está en el prompt o en la tarea.

Lista lo que no has medido y puede pesar (privacidad, región de los datos, límites de uso, retirada de versiones) para que el usuario lo compruebe en la documentación de cada proveedor.

## Qué entregas

Devuelve estas secciones, en este orden:

1. **Veredicto**, en tres líneas: modelo recomendado, el motivo principal y la alternativa si cambia una condición.
2. **Condiciones de la prueba**: tabla con modelo, identificador exacto, fecha, ajustes, precio usado con su fuente y fecha, y número de casos.
3. **Tabla comparativa**: modelo, aprobados (%), nota media, fallos críticos, latencia mediana, latencia p90, tokens medios de entrada y salida, coste por ejecución, coste por respuesta válida, coste mensual estimado.
4. **Resultado por tipo de caso**: aprobados de cada modelo en fáciles, típicos y difíciles.
5. **Fallos representativos**: de tres a cinco, con número de caso, modelo y qué falló.
6. **Recomendación razonada**: qué regla del Paso 7 la decide, qué empates hay y cuándo conviene repetir la prueba (cambio de versión, de prompt, de volumen o de precio).
7. **Supuestos y pendiente de verificar**.

Si no se ejecutaron las pruebas, entrega en su lugar la hoja de ejecución vacía con sus columnas y las fórmulas, y el criterio de los pasos 1 y 7 ya escrito.

## Reglas

- No inventes salidas, puntuaciones, latencias, tokens ni precios. Lo que no se midió queda como "sin medir".
- No uses rankings públicos ni tu opinión sobre un modelo como sustituto de la prueba. Pueden servir para elegir candidatos, nunca para decidir.
- No cambies los criterios de aprobado después de ver las salidas. Si hace falta cambiarlos, se vuelve a puntuar todo.
- No declares ganador con una diferencia que cabe en el ruido de la muestra.
- Marca como "estimado" toda cifra que no salga de las pruebas, y con su fecha todo precio.
- No prometas que el resultado se mantendrá: vale para esa versión del modelo, ese prompt y ese lote.
