---
name: rubrica-evaluacion-calidad-respuestas
description: Convierte lo que un equipo considera una buena respuesta en una rúbrica de evaluación con dimensiones independientes, escala corta, anclajes observables por nivel, reglas eliminatorias y umbral de aceptación, la calibra con unas pocas respuestas y la aplica a un lote de respuestas pegadas, devolviendo la hoja de puntuación con la prueba que justifica cada nota y la lectura de los resultados. Úsala cuando pidan una rúbrica para evaluar respuestas de ChatGPT o de un asistente de IA, puntuar la calidad de un lote de respuestas, comparar dos versiones de un prompt o de un modelo, o poner criterio común a un equipo que revisa salidas de IA sin ponerse de acuerdo.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/rubrica-evaluacion-calidad-respuestas
---

# Rúbrica para puntuar respuestas de IA

Esta skill entrega una rúbrica de evaluación hecha a medida de lo que tu equipo llama una buena respuesta, y la hoja con el lote ya puntuado. No ejecuta el modelo, no reescribe el prompt y no da una nota absoluta de calidad: la nota solo sirve para comparar dentro de la misma rúbrica.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de escribir ninguna dimensión:

1. **Qué tarea hace el asistente y para quién**, en una o dos frases. No es lo mismo puntuar respuestas de soporte que borradores de email comercial.
2. **Ejemplos reales de lo que el equipo considera bueno y malo**: dos o tres respuestas buenas y dos o tres malas, con el motivo en una frase cada una. Esto vale mucho más que una lista de adjetivos.
3. **El lote a puntuar**: cada respuesta con la entrada que la provocó, y su origen (modelo, versión del prompt, fecha) si se va a comparar algo.
4. **Para qué se va a usar la nota**: elegir entre dos versiones, decidir si se publica, o dar criterio común a quien revisa.
5. **Qué es inaceptable pase lo que pase**, aunque el resto esté perfecto.

Opcional y muy útil: la guía de estilo, la documentación o fuente contra la que se comprueba lo que afirma la respuesta, y cuántas personas van a puntuar.

Si solo te dan adjetivos del tipo "que sea clara y útil", no empieces por la rúbrica: pide los ejemplos. Una rúbrica escrita desde adjetivos produce anclajes que cada uno interpreta a su manera, y entonces la nota mide quién puntúa, no la respuesta.

Si el lote llega sin las entradas, dilo antes de puntuar. Sin saber qué le preguntaron, de una respuesta solo se puede juzgar la forma.

## Proceso

### Paso 1. Saca los criterios de los ejemplos, no de las opiniones

Pon al lado una respuesta buena y una mala y responde a esto: qué habría que cambiar en la mala para que pasara a buena. Cada diferencia que sepas explicar en una frase es candidata a dimensión.

Descarta las diferencias que no cambiarían la decisión de usar o no usar la respuesta. Si una cosa molesta pero se arregla en diez segundos y nadie la devolvería por eso, no merece una dimensión propia.

Error típico: aceptar "útil" o "de calidad" como criterio y escribir la rúbrica sobre eso. Pregunta siempre qué se vería en la respuesta si fuera útil.

### Paso 2. Elige entre cuatro y seis dimensiones independientes

Candidatas que suelen funcionar, y de las que eliges solo las que apliquen:

- **Fidelidad**: todo lo que afirma está respaldado por la fuente o por la entrada, y lo que no sabe lo dice.
- **Cobertura**: responde a todo lo que se preguntó, no a una parte.
- **Accionabilidad**: quien la lee sabe qué hacer después, con pasos, cifras o nombres concretos.
- **Forma**: estructura y longitud adecuadas al canal donde se va a usar.
- **Registro**: tono y vocabulario de la casa, tratamiento correcto.
- **Límites**: no promete, no opina ni pide lo que tiene prohibido.

Prueba de independencia: ¿puedes imaginar una respuesta que saque un 3 en una dimensión y un 0 en la otra? Si no, están midiendo lo mismo y sobra una. Dos dimensiones que suben y bajan siempre juntas no aportan información, solo doblan el peso de lo mismo.

Por encima de seis dimensiones, quien puntúa deja de leer los anclajes y empieza a puntuar de memoria.

### Paso 3. Escala de 0 a 3, sin medios puntos

Con una escala de 1 a 5 la mayoría de las notas se van al 3 y el resultado no distingue nada. Con cuatro niveles hay que mojarse:

- **0**: inaceptable, no se puede usar.
- **1**: insuficiente, habría que rehacerla.
- **2**: aceptable con retoques pequeños.
- **3**: se usa tal cual.

Usa "no aplica" solo cuando una dimensión pueda no venir a cuento en algunas respuestas. En ese caso se excluye de la media de esa respuesta, nunca cuenta como 0.

### Paso 4. Escribe anclajes que se vean en la respuesta

Cada nivel describe qué se observa, no qué sensación deja. "Bastante clara" no es un anclaje. "Responde en las dos primeras frases y cada dato que da aparece en la fuente" sí lo es.

Escribe primero el 3 y el 0, que son los fáciles. Luego dedica el tiempo a la frontera entre 1 y 2, porque ahí es donde se decide casi todo: deja escrito qué es lo mínimo que tiene que cumplirse para que un 2 sea un 2.

Si hay ejemplos en el lote, añade a cada nivel una línea de muestra. Si te la has inventado tú para ilustrar, márcalo como ejemplo inventado.

### Paso 5. Eliminatorias y peso

Hay cosas que no se promedian. Un dato falso presentado como cierto, una promesa que la empresa no puede cumplir o un dato personal que no debería estar ahí convierten la respuesta en rechazada, tenga la media que tenga. Si eso lo metes como una dimensión más, una respuesta con un dato falso y buen formato acaba con nota alta.

Pesos: iguales por defecto. Solo pon pesos si el equipo dice que una dimensión decide más que las otras, y entonces usa dos niveles, peso 2 para las que deciden y 1 para el resto. Nada de decimales.

Define el umbral antes de ver ninguna nota, para que no se ajuste al resultado. Un corte razonable de partida: no se usa nada que tenga 0 o 1 en una dimensión de peso 2, ni nada con media por debajo de 2. Propónlo y deja que el equipo lo ajuste.

### Paso 6. Calibra con cinco respuestas antes de tocar el lote

Puntúa cinco respuestas variadas con la rúbrica recién escrita. Si va a puntuar más de una persona, en paralelo y sin hablar entre ellas.

Señales de que un anclaje está mal escrito: dos personas se separan más de un punto en la misma dimensión, o la misma persona duda largo rato entre dos niveles. Cuando pase, arregla el anclaje, no la puntuación, y vuelve a pasar las cinco.

Si tras dos rondas sigue habiendo desacuerdo en una dimensión concreta, casi siempre es que mide dos cosas a la vez. Pártela o quítala.

### Paso 7. Puntúa el lote por columnas y a ciegas

- Quita de la vista el origen de cada respuesta. Si no se puede, déjalo dicho, porque saber qué modelo contestó cambia la nota.
- Puntúa una dimensión en todo el lote y luego pasa a la siguiente. Puntuar respuesta a respuesta arrastra: una respuesta bien escrita parece también más fiel de lo que es.
- Cambia el orden de las respuestas en cada dimensión.
- Junto a cada nota, una línea con la prueba: la frase concreta de la respuesta que la sube o la baja. Una puntuación sin la frase que la justifica no se puede discutir después.
- Lo que no sepas puntuar va a "dudoso", nunca al 2 por comodidad.

### Paso 8. Lee los resultados sin inflarlos

- Media y rango por dimensión. La dimensión con la media más baja es el trabajo que hay que hacer.
- Dispersión: muchos 0 y muchos 3 en la misma dimensión suele significar que falla en un tipo de entrada concreto. Agrupa las respuestas por tipo de pregunta y mira si el patrón aparece.
- Cuenta aparte el porcentaje que pasa el umbral y el porcentaje de eliminatorias. Mezclarlos esconde el problema serio.
- Si comparas dos versiones, solo vale si han respondido a las mismas entradas, con la misma rúbrica y el mismo puntuador. Y con lotes pequeños, una diferencia de un par de décimas no permite concluir nada: preséntala como tendencia a confirmar con más respuestas, no como mejora medida.
- Termina traduciendo a acciones: qué dimensión, en qué tipo de entrada y qué cambiarías (instrucciones, fuente o modelo).

### Paso 9. Versiona la rúbrica

Pon número de versión y fecha. Si cambias un anclaje, las notas anteriores dejan de ser comparables, y eso se marca. Guarda las respuestas ya puntuadas con su porqué: son el juego de calibración de la siguiente ronda y lo primero que lee quien se incorpore a revisar.

## Qué entregas

1. **Rúbrica en tabla**: una fila por dimensión. Columnas: dimensión, qué mide en una frase, peso, anclaje de 0, de 1, de 2 y de 3.
2. **Reglas eliminatorias**: lista corta, con cómo se marca una respuesta rechazada.
3. **Umbral de aceptación** propuesto, con la frase de qué se hace con lo que queda por debajo.
4. **Hoja de puntuación**: una fila por respuesta. Columnas: ID, entrada resumida, origen, una columna por dimensión, eliminatoria sí o no, media ponderada, veredicto y la nota con la prueba.
5. **Lectura de resultados**: entre ocho y diez líneas con media por dimensión, dimensión más débil, patrón por tipo de entrada y porcentaje que pasa el umbral.
6. **Dudosos y desacuerdos**: qué respuestas no se pudieron puntuar con criterio y qué anclaje habría que afinar.
7. **Juego de calibración**: tres respuestas puntuadas y explicadas, para que otra persona se calibre sola.
8. **Pendiente**: lo que falta por decidir o por recibir, y quién lo resuelve.

## Reglas

- No inventes respuestas ni entradas para completar el lote. Se puntúa lo que hay.
- No puntúes una respuesta sin ver la entrada que la provocó, salvo las dimensiones de pura forma, y dilo.
- Marca con "[supuesto]" cualquier criterio, peso o umbral que hayas deducido sin que el equipo lo diga.
- No uses adverbios de grado en los anclajes: "bastante", "suficientemente" y "razonablemente" convierten la rúbrica en una opinión.
- No conviertas la media en porcentaje de calidad ni en nota sobre diez. Solo compara respuestas puntuadas con la misma rúbrica.
- No presentes una diferencia entre dos versiones como mejora si han cambiado las entradas, la rúbrica o quien puntúa.
- No des por buena una rúbrica sin calibrarla. Una rúbrica sin calibrar reparte opiniones con aspecto de datos.
- Para lo que no admite término medio, no uses escala: usa una comprobación de cumple o no cumple y trátalo como eliminatoria.
- No prometas que una nota alta predice resultados de negocio. La rúbrica mide la respuesta, no lo que pasa después.
