---
name: auditoria-menciones-ia-marca
description: Mide la presencia de una marca en las respuestas de los asistentes de IA a partir de un conjunto de preguntas de categoría y de las respuestas pegadas de ChatGPT, Perplexity y Gemini. Define el protocolo de captura, codifica cada respuesta una por una, calcula la tasa de aparición por motor y por pregunta, la cuota de voz frente a los competidores que salen, cómo te describe la IA y qué dominios se citan como fuente. Devuelve las brechas ordenadas y un plan con la acción que corresponde a cada tipo de fuente. Úsala cuando pidan saber si ChatGPT menciona su marca, auditar la visibilidad en Perplexity o Gemini, medir el share of voice en respuestas de IA, comparar su presencia con la de los competidores en IA o montar una medición de GEO repetible.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/auditoria-menciones-ia-marca
---

# Auditoría de menciones de marca en IA

Esta skill entrega la foto de en qué respuestas de IA aparece una marca, con quién comparte espacio y de dónde saca la IA lo que dice, más el plan para cambiarlo. No consulta los asistentes por su cuenta: trabaja con las respuestas que le pegues, y no promete posiciones ni mejoras.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Marca y dominio**, qué vende y a quién, en una frase.
2. **Competidores** con los que te comparan, entre tres y ocho. Si no los tienen claros, salen del propio análisis: se añaden después.
3. **Mercado e idioma** del comprador (por ejemplo España y español). Las respuestas cambian con el idioma y el país.
4. **Lista de preguntas de categoría**, las que haría alguien que no te conoce. Si no la tienen, la propones tú en el paso 1 y esperas su visto bueno antes de seguir.
5. **Las respuestas pegadas**, una por una, indicando para cada una: motor, pregunta, número de repetición y fecha. Pégalas enteras, incluidas las fuentes o enlaces que muestre el asistente.

Opcional y muy útil: una auditoría anterior para comparar, qué páginas propias responden cada pregunta y en qué listados, comparadores o directorios del sector estás dado de alta.

Si lo que te dan son capturas sueltas sin saber qué pregunta las originó, dilo en la primera línea: eso no da para calcular ninguna tasa. Ofrece dos salidas: devolver el protocolo de captura del paso 2 para que lo ejecuten bien, o hacer una lectura cualitativa de lo que haya, marcada como tal y sin porcentajes.

## Proceso

### Paso 1. Monta el conjunto de preguntas

Entre 15 y 25 preguntas, agrupadas en cuatro bloques. Si bajas de 15, dilo y no des porcentajes con decimales.

- **Categoría sin marca** (la mitad del conjunto, es el bloque que importa): "mejor software de X para empresas industriales", "qué herramienta uso para Y", "proveedores de Z en España".
- **Problema, sin nombrar la categoría**: cómo resolver el dolor con el que empieza el comprador. Aquí es donde se ve si la IA te conoce antes de que el usuario sepa qué está comprando.
- **Comparativas y alternativas**: "X frente a competidor", "alternativas a competidor".
- **Marca propia**: "qué es marca", "opiniones de marca", "precios de marca". No mide descubrimiento, mide si la IA te describe bien.

Dos errores que lo rompen todo: meter el nombre de la marca en las preguntas de categoría (entonces mides nada) y escribir preguntas que nadie hace, con jerga interna. Usa el lenguaje del comprador.

### Paso 2. Fija el protocolo de captura y repite

Las respuestas de los asistentes varían entre ejecuciones, cuentas y países. Sin repeticiones no hay porcentaje, hay anécdota.

- **Tres ejecuciones por pregunta y motor**, como mínimo. Con menos, el dato sirve para orientarse, no para decidir.
- **Sesión lo más neutra posible**: chat nuevo, sin historial ni personalización arrastrada, y con el idioma y el país del comprador. Si tu asistente guarda memoria o contexto de conversaciones previas, compruébalo en sus ajustes antes de empezar y déjalo escrito en la metodología.
- **Mismo modelo y mismo modo** en todas las repeticiones de un motor, y anótalo. Una respuesta con búsqueda web y otra sin ella no son comparables.
- **Todo el mismo día o en dos días seguidos**, y con fecha. Una auditoría con capturas de meses distintos no es una foto, es un borrón.
- **Pega la respuesta entera**, con sus fuentes. Las fuentes son la mitad del valor de esta auditoría.

### Paso 3. Codifica respuesta a respuesta

Una fila por respuesta. Nunca resumas varias de golpe: la codificación se hace leyendo cada una.

Para cada respuesta anota:

- **Aparece la marca**: sí o no.
- **Tipo de mención**: recomendada como primera opción, incluida en una lista de opciones, nombrada de pasada en el cuerpo, o nombrada con una pega ("es caro", "está pensado para equipos grandes").
- **Posición**, solo si la respuesta es una lista ordenada o numerada. Si es prosa, la posición no existe: déjala vacía en lugar de inventar un orden.
- **Marcas que aparecen**, todas, incluidas las que no estaban en la lista de competidores.
- **Fuentes citadas**: dominio de cada enlace o referencia que muestre el asistente. Si no muestra ninguna, anótalo como sin fuentes, que también es información.
- **Errores sobre la marca**: precio, producto, sector o tamaño de cliente equivocados. Esto va a una lista aparte y suele ser lo más urgente de todo el informe.

Cuenta una mención por respuesta, aunque el nombre salga cinco veces. Si no, un párrafo largo infla la cuota de voz.

### Paso 4. Calcula las métricas

Con la tabla codificada:

- **Tasa de aparición**: respuestas en las que aparece la marca partido por respuestas analizadas. Calcúlala en total, por motor y por bloque de preguntas.
- **Consistencia por pregunta**: en cuántas de las repeticiones apareces. Aparecer en tres de tres no es lo mismo que en una de tres, y la media lo esconde.
- **Cuota de voz**: menciones de cada marca partido por el total de menciones de todas las marcas. Ordena de mayor a menor e incluye a los competidores que salieron sin estar en la lista: son los que de verdad te están quitando el sitio.
- **Calidad de la mención**: reparto de los cuatro tipos del paso 3. Diez menciones de pasada valen menos que tres recomendaciones.
- **Mapa de fuentes**: dominios más citados, cuántas respuestas los citan y de qué tipo son (comparador o listado del sector, medio, foro o comunidad, web de un competidor, web propia, documentación oficial).

Expresa los porcentajes sobre el número de respuestas, siempre con el denominador a la vista: "aparece en 11 de 45", no "24,4%" a secas. Y nunca lo llames cuota de mercado: es cuota de un conjunto de respuestas que tú elegiste.

### Paso 5. Explica por qué no apareces

Por cada pregunta con tasa baja, mira qué citó la IA cuando no te citó a ti. El tipo de fuente que domina te da la causa y la acción:

- **Domina un comparador, un directorio o un listado del sector y no estás en él**: el trabajo es entrar en ese listado y que tu ficha esté completa. Es la acción más rápida que hay.
- **Domina un artículo tipo "mejores herramientas de X" de un medio o un blog ajeno**: el trabajo es conseguir aparecer ahí, no publicar tu propia lista.
- **Dominan foros y comunidades**: no se arregla con contenido corporativo. Pasa por que haya gente hablando de ti, y conviene decirlo tal cual.
- **Cita tu web, pero una página que no responde la pregunta**: el problema es tu contenido, y se arregla con una página que responda esa pregunta de forma autocontenida.
- **No cita fuentes**: la respuesta viene del modelo. Se mueve mucho más despacio y con menos palancas; marca esas preguntas como de largo plazo.

Si tus competidores aparecen y tú no en las mismas preguntas, enumera qué tienen ellos en las fuentes citadas que tú no tengas. Eso es el plan.

### Paso 6. Prioriza y define la siguiente medición

Ordena las brechas por: pregunta cercana a la compra primero, después por cuántos motores la fallan, y después por si la acción está en tu mano (entrar en un listado lo está, que Reddit hable de ti no).

Cierra con el seguimiento: el mismo conjunto de preguntas, el mismo protocolo y la misma hoja, repetidos dentro de uno a tres meses. Una auditoría suelta no dice si vas mejor o peor; solo la segunda pasada lo dice. Guarda las respuestas en bruto, no solo las tablas.

## Qué entregas

1. **Resumen** en cinco líneas: respuestas analizadas y periodo, tasa de aparición total, el motor donde peor vas, la marca con más cuota de voz y la acción número uno.
2. **Tabla por motor**: motor, modelo y modo, respuestas analizadas, respuestas con mención, tasa de aparición, menciones de calidad (recomendada o en lista).
3. **Tabla por pregunta**: pregunta, bloque, apariciones de 0 a 3 en cada motor, tasa de la pregunta, marcas que ganan esa pregunta.
4. **Tabla de cuota de voz**: marca, menciones, cuota, en qué motores aparece, si estaba en la lista inicial de competidores.
5. **Tabla de fuentes**: dominio, tipo de fuente, respuestas que lo citan, aparece tu marca en ese sitio (sí, no o sin comprobar).
6. **Cómo te describe la IA**: los atributos que se repiten, las pegas que te ponen y la lista de errores de hecho, cada uno con la respuesta donde apareció.
7. **Brechas priorizadas**: pregunta, qué falta, acción concreta, quién la puede hacer y esfuerzo alto, medio o bajo.
8. **Metodología y límites**: preguntas usadas, repeticiones, fechas, modelos y modos, ajustes de sesión, y todo lo que quedó sin comprobar.

## Reglas

- No generes, completes ni imagines respuestas de ningún asistente. Si una respuesta no está pegada, no existe.
- No cuentes con haber consultado tú los motores salvo que tengas navegación y lo digas en la metodología, con la fecha de cada consulta.
- No inventes nombres de modelos, menús, modos, ajustes ni límites de ChatGPT, Perplexity o Gemini. Describe lo que el usuario pega o configura, y si algo depende de la herramienta, pide que lo compruebe.
- No des porcentajes sin el denominador al lado, y no uses decimales con menos de 30 respuestas por motor.
- Marca con "[supuesto]" toda interpretación que no salga de las respuestas pegadas, incluida la causa de una brecha cuando la IA no citó fuentes.
- No llames cuota de mercado ni ranking a lo que es la cuota de un conjunto de preguntas elegido por el usuario.
- No prometas que aparecerás más, ni en cuánto tiempo. Di qué acción se hace, qué se va a medir y cuándo se vuelve a medir.
- Si el conjunto de preguntas es corto, hay una sola repetición o faltan motores, dilo en el resumen, no en una nota al final.
