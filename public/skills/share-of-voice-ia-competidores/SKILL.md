---
name: share-of-voice-ia-competidores
description: Compara la visibilidad de una marca B2B con la de sus competidores en las respuestas de ChatGPT, Perplexity, Gemini u otros asistentes, a partir de las respuestas ya capturadas a un panel fijo de consultas. Normaliza los nombres de las marcas, construye un libro de códigos de atributos y calcula por competidor la cuota de mención, la cobertura de preguntas, la posición media en las listas y los atributos que la IA asocia a cada uno. Devuelve la tabla comparativa, la lectura de qué hueco le asigna la IA a cada marca y los siguientes pasos. Úsala cuando pidan comparar su visibilidad en IA con la competencia, calcular el share of voice en IA frente a competidores, saber qué competidor recomienda más ChatGPT, ver cómo describe la IA a cada competidor o montar un benchmark competitivo de GEO.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/share-of-voice-ia-competidores
---

# Share of voice en IA frente a competidores

Esta skill entrega una tabla comparativa de tu marca frente a tus competidores en las respuestas de los asistentes de IA, con cuota de mención, posición media y atributos asociados a cada uno, más su lectura y los siguientes pasos. No consulta los asistentes por su cuenta, no diseña el panel de preguntas y no audita las fuentes en detalle: trabaja con respuestas ya capturadas.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Tu marca**, qué vende y a quién, en una frase, y cómo quieres que la perciban (dos o tres atributos que te gustaría que la IA te asociara).
2. **Competidores**: entre tres y ocho, con las variantes de nombre que conozcas (nombre comercial, nombre del producto, siglas).
3. **El panel de consultas**: la lista de preguntas, cada una con su bloque (categoría, problema, comparativa, marca).
4. **Las respuestas capturadas**, enteras, cada una con motor, modelo o modo si lo saben, pregunta, número de repetición y fecha. Vale un documento, una hoja de cálculo o texto pegado.

Opcional: una medición anterior con el mismo panel, para comparar.

Si faltan las respuestas, no hay análisis: dilo y explica cómo capturarlas (chat nuevo, mismo modelo y modo, idioma y país del comprador, varias repeticiones por pregunta, todo en uno o dos días). Si las respuestas no indican de qué pregunta salen, no calcules nada por pregunta y avísalo en la primera línea. Si el panel tiene menos de 10 preguntas o una sola repetición, sigue, pero todo el informe es orientativo y así se dice en el resumen.

## Proceso

### Paso 1. Revisa que el material sea comparable

Antes de contar, comprueba tres cosas:

- **Mismo panel en todos los motores.** Si un motor tiene la mitad de preguntas, compara solo las preguntas comunes o separa sus cifras.
- **Mismo modo dentro de cada motor.** Una respuesta con búsqueda web y otra sin ella no se mezclan. Si vienen mezcladas y está anotado, sepáralas; si no está anotado, dilo como límite.
- **Fechas cercanas.** Capturas separadas por semanas no se suman como si fueran una foto.

Excluye del cálculo competitivo las preguntas que nombran a una marca concreta ("alternativas a X", "qué es X"): esa marca aparece por obligación y le inflaría la cuota. Analízalas aparte, en el paso 5.

### Paso 2. Normaliza las entidades

Junta todas las variantes de cada marca en un solo nombre: producto y empresa, con y sin sufijo, mal escrita. Decide caso por caso si una línea de producto cuenta como la marca madre y deja la decisión escrita.

Añade a la tabla los competidores que aparecen sin estar en la lista del usuario. Si una marca no listada sale en más respuestas que alguno de los competidores declarados, señálala en el resumen: es competencia real a ojos de la IA, aunque el equipo no la considere.

Error típico: contar marcas genéricas o tipos de herramienta ("un CRM", "una hoja de cálculo") como competidores. Van aparte, como alternativa no comercial, solo si se repiten.

### Paso 3. Codifica cada respuesta

Una fila por respuesta y marca que aparece. Para cada una:

- **Formato de la respuesta**: lista ordenada, lista sin orden claro o prosa.
- **Posición**: solo si es lista ordenada. En prosa o en listas sin jerarquía se deja vacía; inventar un orden a partir de qué marca se nombra antes es el error que más contamina la posición media.
- **Tipo de mención**: recomendada (presentada como opción principal o la mejor para el caso), en lista, de pasada, o con reserva (aparece con una pega).
- **Atributos**: las frases con las que la IA describe a esa marca en esa respuesta, copiadas casi literales.

Una mención por respuesta y marca, aunque el nombre se repita varias veces.

### Paso 4. Construye el libro de códigos de atributos

No inventes las categorías antes de leer. Lee las primeras 20 o 30 respuestas, agrupa los atributos literales en entre 8 y 15 códigos y aplícalos al resto. En B2B suelen salir cuatro familias: segmento (pymes, grandes empresas, un sector), precio (barato, caro, plan gratuito), fortaleza (facilidad de uso, integraciones, soporte, local) y pega (curva de aprendizaje, limitaciones).

Si un atributo literal no encaja en ningún código, no lo fuerces: crea uno nuevo o déjalo en "otros" y enséñalo. Cada código cuenta como porcentaje de las menciones de esa marca, no del total de respuestas, para que una marca pequeña no parezca no tener atributos solo por salir poco.

Marca como **atributo distintivo** el que aparece en más de la mitad de las menciones de una marca y en pocas de las demás. Es el hueco que la IA le ha asignado.

### Paso 5. Calcula las métricas por competidor

- **Cuota de mención**: menciones de la marca entre el total de menciones de todas las marcas, en las preguntas competitivas.
- **Cobertura**: en cuántas preguntas distintas aparece al menos una vez, sobre el total de preguntas.
- **Tasa de recomendación**: respuestas donde es la recomendada, entre las respuestas donde aparece.
- **Posición media**: media de posiciones en listas ordenadas, siempre con el número de listas detrás ("2,1 en 14 listas"). Con menos de 5 listas para una marca, no la des: escribe "muestra insuficiente".
- **Consistencia**: en preguntas con varias repeticiones, qué parte de las repeticiones la incluye. Una marca que sale en 1 de 3 depende del azar.

Calcula todo en total y por motor. Si quieres un índice único, usa una visibilidad ponderada (recomendada 3, en lista 2, de pasada o con reserva 1), declara que es una convención y enséñala siempre junto a la cuota sin ponderar.

Antes de afirmar que una marca supera a otra, comprueba que la diferencia se mantiene en la mayoría de motores y de repeticiones. Si solo se da en un motor, o depende de una o dos respuestas, es un empate y se escribe así.

Las preguntas con marca del paso 1 se analizan aparte: qué competidores propone la IA como alternativa a cada marca. Ese cruce dice quién compite con quién en la cabeza del modelo.

### Paso 6. Lee el resultado

Responde por escrito estas preguntas, cada una con el dato que la sostiene:

- ¿Quién domina y en qué bloque? Dominar categoría no es lo mismo que dominar problema.
- ¿Qué hueco le asigna la IA a cada marca, según sus atributos distintivos? ¿Coincide el tuyo con el que quieres?
- ¿En qué motor estás peor respecto a tu media?
- ¿Qué preguntas gana un competidor de forma consistente y tú no sales?
- ¿Qué reservas se repiten sobre ti y cuáles sobre los demás?

Cuando el atributo que te asigna la IA no es el que quieres, eso es un problema de posicionamiento público, no de visibilidad: dilo.

### Paso 7. Propón los siguientes pasos

Entre tres y seis, cada uno ligado a un hallazgo concreto: revisar las fuentes citadas en las preguntas que gana un competidor, reforzar con pruebas públicas el atributo que falta, comprobar si una reserva repetida es cierta, o ampliar la muestra antes de decidir nada. Cierra con la fecha recomendada para repetir la medición con el mismo panel y el mismo protocolo, entre uno y tres meses.

## Qué entregas

1. **Resumen** en cinco líneas: respuestas y preguntas analizadas, fechas y motores; quién lidera; tu posición; el hallazgo principal; el primer paso.
2. **Tabla comparativa**: marca, cuota de mención, cobertura (preguntas con mención entre total), tasa de recomendación, posición media con número de listas, consistencia, atributos distintivos, reserva más repetida, estaba en la lista inicial (sí o no).
3. **Tabla por motor**: la cuota de mención de cada marca en cada motor, con el número de respuestas de cada motor en la cabecera.
4. **Matriz de atributos**: marcas en filas, códigos en columnas, porcentaje de menciones con ese código.
5. **Alternativas propuestas**: para cada pregunta con marca, qué competidores ofrece la IA.
6. **Lectura**: las respuestas del paso 6, una por párrafo corto.
7. **Siguientes pasos**: hallazgo, acción, responsable sugerido, esfuerzo alto, medio o bajo.
8. **Metodología y límites**: libro de códigos, decisiones de normalización, preguntas excluidas, modos y fechas, y todo lo pendiente de verificar.

Además, ofrece la tabla codificada del paso 3 como CSV para que el usuario la guarde y repita la medición.

## Reglas

- No generes ni completes respuestas de ningún asistente. Lo que no está pegado no existe.
- No des un porcentaje sin su denominador al lado, ni decimales con menos de 30 respuestas por motor.
- No llames cuota de mercado ni ranking a lo que es la cuota de un panel de preguntas elegido por el usuario, en unas fechas concretas.
- No afirmes que un atributo es cierto o falso sobre un competidor: registras lo que dice la IA, no lo que hace la marca.
- No inventes nombres de modelos, modos ni ajustes de los asistentes. Si algo depende de la herramienta, pide al usuario que lo compruebe.
- Marca con "[supuesto]" toda interpretación que no salga directamente de las respuestas, incluida la causa de que un competidor gane una pregunta.
- No prometas que la cuota subirá ni en cuánto tiempo. Di qué se hace, qué se mide y cuándo.
