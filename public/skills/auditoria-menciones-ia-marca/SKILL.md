---
name: auditoria-menciones-ia-marca
description: Mide si los asistentes de IA mencionan una marca cuando alguien pregunta por su categoría. A partir de una lista de preguntas sin marca y de las respuestas pegadas de ChatGPT, Perplexity y Gemini, clasifica cada respuesta por nivel de mención, calcula la tasa de aparición, la cuota de recomendación frente a los competidores y la tasa de cita del dominio propio, monta la tabla de fuentes que los asistentes citan una y otra vez y diagnostica si el hueco está en las fuentes, en el contenido o en la categoría. Devuelve la línea base para repetir la medición y las acciones ordenadas. Úsala cuando pidan saber si ChatGPT menciona su marca, medir la visibilidad en respuestas de IA, una auditoría GEO, una línea base de menciones en ChatGPT, Perplexity o Gemini, o comparar su presencia en IA con la de sus competidores.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/auditoria-menciones-ia-marca
---

# Auditoría de menciones de marca en IA

Esta skill entrega la medición de cuántas veces y cómo aparece una marca en las respuestas de los asistentes de IA para las preguntas de su categoría, con quién comparte espacio y qué páginas de terceros deciden ese resultado. No genera contenido, no ejecuta las consultas por ti y no promete subir la visibilidad.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Marca y dominio**, con sus variantes de escritura: nombre legal, nombre comercial, con y sin acrónimo, con y sin S.L. Si el nombre coincide con una palabra común o con otra empresa de otro sector, dilo ahora.
2. **Qué vende la empresa y a quién**, en una frase, y cómo llamaría el comprador a esa categoría. Esto es lo que define las preguntas.
3. **Las respuestas pegadas**, cada una con tres datos: la pregunta exacta, el asistente y la fecha. Si el asistente mostraba fuentes o enlaces, que los pegue también.
4. **País e idioma** del público al que se quiere medir.

Opcional y muy útil: la lista de competidores con los que se comparan, las preguntas reales que hacen sus clientes, una medición anterior con el mismo set de preguntas y las páginas de terceros donde ya aparecen (directorios, comparativas, reseñas).

Si todavía no tienen las respuestas, no improvises: entrega primero el set de preguntas del paso 1 y las instrucciones de captura del paso 2, y espera a que vuelvan con los pegados.

Si lo que te dan son respuestas sin la pregunta exacta, sin asistente o sin fecha, pídelo. Una respuesta sin su pregunta no se puede contar, porque no sabes si aparece la marca porque el asistente la recomienda o porque la pregunta ya la nombraba.

## Proceso

### Paso 1. Monta el set de preguntas

Las preguntas no llevan el nombre de la marca. Si lo llevan, el asistente va a hablar de ella y la medición no vale para nada. Eso se mide aparte, en el paso 7.

Reparte entre 15 y 25 preguntas en cuatro grupos:

- **Categoría**: "mejores herramientas de X", "proveedores de X en España".
- **Problema**: cómo lo diría alguien que aún no sabe que existe una categoría para esto.
- **Comparativa y decisión**: "X frente a Y", "alternativas a [el líder del mercado]", "qué tener en cuenta al elegir X".
- **Perfil concreto**: la misma pregunta con el filtro del cliente ideal (tamaño de empresa, sector, país).

Con menos de diez preguntas no hay medición, hay anécdotas. Dilo y sigue, pero déjalo escrito en los límites.

Error típico: preguntas que nadie haría, escritas en lenguaje de marketing. Usa las palabras del comprador.

### Paso 2. Define la captura y pide que se repita

Las respuestas de los asistentes cambian entre ejecuciones. Una sola captura por pregunta no distingue "no aparece" de "esta vez no ha aparecido". Instrucciones que das al usuario:

- **Sesión limpia**: chat nuevo, sin instrucciones personalizadas y sin memoria del usuario, o en modo temporal si el asistente lo ofrece. Que compruebe en su cuenta cómo se desactiva.
- **Una pregunta por chat**. Si encadena preguntas, el asistente arrastra el contexto anterior y contamina la siguiente.
- **Tres repeticiones** de cada pregunta en cada asistente. Si solo da para una, el resultado se marca como indicativo.
- **Mismo idioma y mismo país** en las tres herramientas.
- Que pegue la respuesta completa, no un resumen, y las fuentes si se ven.

### Paso 3. Clasifica cada respuesta

Una fila por respuesta capturada: pregunta, asistente, repetición, fecha. Para cada una asigna un **nivel de mención**:

- **0, no aparece**: la marca no está en el texto.
- **1, de paso**: se nombra sin recomendarla, en una frase lateral o dentro de una lista de ejemplos sin criterio.
- **2, en la lista**: aparece entre las opciones recomendadas, sin destacar.
- **3, destacada**: aparece entre las primeras de la lista o con un motivo explícito por el que encaja.

Dos columnas más, y son las que dan el trabajo real:

- **Cita el dominio**: sí, no o sin fuentes visibles. Que te mencionen y que te citen son dos cosas distintas, y se arreglan de formas distintas.
- **Exactitud**: correcta, imprecisa o errónea. Si el asistente te mete en otra categoría, te atribuye un producto que no tienes o repite algo desactualizado, eso es un hallazgo, no un acierto.

Antes de contar, limpia los falsos positivos: homónimos de otro sector, el nombre como palabra común, y las menciones que vienen de que la pregunta ya nombraba la marca.

### Paso 4. Calcula las tres tasas

Con la tabla cerrada:

- **Tasa de aparición**: respuestas con nivel 1 o más, dividido por respuestas totales. Calcúlala también por asistente y por grupo de preguntas, porque el reparto suele ser muy desigual y el promedio lo esconde.
- **Tasa de recomendación**: respuestas con nivel 2 o 3 sobre el total. Es la que importa de verdad.
- **Tasa de cita**: respuestas que citan el dominio, sobre las respuestas con fuentes visibles. Nunca sobre el total.

Añade la **estabilidad**: en cuántas de las tres repeticiones aparece cada pregunta. Si apareces en una de tres, la posición es frágil y hay que decirlo.

Con menos de 30 respuestas no uses decimales y escribe también el crudo, "6 de 21". Un 28,6% sobre 21 respuestas aparenta una precisión que no existe.

### Paso 5. Monta la tabla de competidores

Lista todas las marcas de la categoría nombradas en las respuestas, con cuántas veces aparecen y en cuántas preguntas distintas. Ordena por apariciones y marca dónde cae la marca propia.

Luego mira tres cosas:

- **Quién aparece casi siempre**: las marcas presentes en más de la mitad de las respuestas son el estándar que el asistente da por bueno para esa categoría.
- **Con quién compartes lista**: si te mencionan junto a competidores de otro tamaño o de otro segmento, el asistente te está encajando en una categoría que no es la tuya.
- **Quién aparece y no esperabas**: directorios, agregadores o marcas pequeñas que han trabajado las fuentes.

### Paso 6. Tabla de fuentes y quién hace de portero

Solo con las respuestas que traen fuentes. Cuenta los dominios citados y clasifícalos: sitio propio, competidores, comparativas y listicles, directorios y marketplaces, plataformas de reseñas, medios, foros y comunidades, documentación.

Las páginas citadas en tres o más respuestas distintas son las porteras de esa categoría. Para cada una anota si la marca aparece en ella, y cómo.

De ahí sale el **tipo de hueco**, y es la conclusión más útil de toda la auditoría:

- **No estás en las fuentes**: las páginas porteras no te nombran. El trabajo está fuera de tu web.
- **Estás en las fuentes pero no te mencionan**: apareces en páginas que se citan, pero no en la parte que el asistente usa. Suele ser una mención sin contexto, en una tabla sin datos o en una lista larga.
- **Te citan pero no te recomiendan**: citan tu dominio y aun así no sales entre las opciones. Normalmente el contenido explica el tema y no dice para quién es tu producto.
- **Te mencionan mal**: hay presencia, pero con la información equivocada.

No mezcles los cuatro en una sola recomendación: cada uno se ataca por un sitio distinto.

### Paso 7. La prueba con marca

Aparte de la medición, lanza tres preguntas con el nombre de la marca: qué es, para quién es y cómo se compara con su competidor principal. Esto no cuenta en las tasas. Sirve para ver qué sabe el asistente cuando pregunta alguien que ya te conoce, y de dónde lo saca. Anota los errores de hecho con la fuente que los está alimentando, si se ve.

### Paso 8. Línea base y acciones

Cierra con la línea base: fecha, set de preguntas íntegro, asistentes, repeticiones y las tres tasas. Sin el set de preguntas guardado, la siguiente medición no es comparable.

Las acciones van ordenadas por el tipo de hueco, de la más barata a la más lenta, y cada una lleva la fila de la auditoría que la justifica. Recomienda repetir la medición con el mismo set cada trimestre, y avisa de que una diferencia pequeña entre dos mediciones puede ser solo variación del modelo.

## Qué entregas

1. **Resumen** en cinco líneas: respuestas analizadas, tasa de aparición, tasa de recomendación, tasa de cita, tipo de hueco dominante y la acción número uno.
2. **Tabla por asistente**: asistente, respuestas, tasa de aparición, tasa de recomendación, tasa de cita, nivel medio de mención.
3. **Tabla de respuestas**: pregunta, grupo, asistente, repetición, nivel de mención, cita el dominio, exactitud, marcas de la competencia nombradas.
4. **Tabla de competidores**: marca, apariciones, preguntas distintas en las que sale, nivel medio, comentario.
5. **Tabla de fuentes**: dominio, página, veces citada, tipo, apareces en ella (sí, no o sin comprobar).
6. **Diagnóstico**: el tipo de hueco por grupo de preguntas, con las filas que lo sostienen.
7. **Acciones**, de 5 a 8, cada una con la fuente o pregunta que la motiva y qué se espera ver en la próxima medición.
8. **Prueba con marca**: qué dice cada asistente de la marca y los errores de hecho detectados.
9. **Límites**: número de respuestas, repeticiones, lo marcado como supuesto y lo que no se pudo comprobar.

## Reglas

- No inventes respuestas de asistentes ni completes las que están a medias. Si una respuesta no está pegada, no existe.
- No inventes nombres de menús, ajustes, planes ni límites de ChatGPT, Perplexity o Gemini. Describe lo que el usuario pega y lo que tiene que comprobar en su cuenta.
- No des porcentajes como si fueran estables. Escribe siempre el crudo al lado y el número de repeticiones.
- No cuentes una mención que venga de una pregunta que ya nombraba la marca.
- Marca con "[supuesto]" toda conclusión sobre fuentes cuando las respuestas no traían enlaces, y toda clasificación de categoría que salga de tu criterio y no del texto.
- No conviertas la ausencia de fuentes en ausencia de citas. Son cosas distintas y se anotan distinto.
- No compares dos mediciones con sets de preguntas o idiomas diferentes.
- No prometas aparecer en las respuestas, ni en cuánto tiempo, ni que una acción concreta vaya a cambiar la tasa. Di qué se mide y cuándo se vuelve a medir.
- Si la muestra es pequeña, hubo una sola repetición o las sesiones no estaban limpias, dilo en el resumen, no en una nota al final.
