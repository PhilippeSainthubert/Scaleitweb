---
name: analisis-rendimiento-posts-linkedin
description: Convierte el export de analítica de publicaciones de LinkedIn y el texto de los posts en un diagnóstico de qué formatos, temas y ganchos rinden mejor, con conclusiones ordenadas por nivel de confianza y un plan de qué repetir, qué probar y qué dejar de publicar el mes siguiente. Recalcula las métricas para que todos los posts sean comparables, usa medianas en vez de medias para que un viral no decida la estrategia y avisa cuando la muestra es demasiado pequeña para concluir. Úsala cuando pidan analizar las métricas de LinkedIn, revisar el rendimiento de los posts del mes, saber qué tipo de contenido funciona mejor en LinkedIn o preparar el informe de contenido del canal.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/analisis-rendimiento-posts-linkedin
---

# Analizar rendimiento de posts de LinkedIn

Esta skill entrega un diagnóstico de qué está funcionando en tu LinkedIn y un plan para el mes siguiente. No escribe los posts, no accede a tu cuenta y no inventa comparaciones con la media del sector.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **El export de analítica de publicaciones**, en CSV, XLSX o pegado como tabla. Sirve lo que tengas: impresiones, interacciones, reacciones, comentarios, veces compartido, clics. Dime qué columnas trae.
2. **El texto de los posts**, o al menos las dos primeras líneas de cada uno. Sin esto solo se puede analizar el formato, nunca el tema ni el gancho.
3. **El periodo** que cubre el export y si hay publicaciones de los últimos días dentro.
4. **El objetivo del periodo**: alcance, autoridad o demanda. Uno solo.

Opcional y muy útil: el export del periodo anterior para comparar, quién firma cada post si publican varias personas, qué pilares de contenido tenías definidos, si hubo promoción de pago sobre alguna publicación, y qué pasó en el negocio esas semanas (feria, lanzamiento, campaña de outbound).

Si falta el objetivo, elige autoridad como defecto y dilo. Si falta el texto de los posts, sigue adelante pero avisa de que el análisis se queda en formatos y en el calendario, y de que lo que digas sobre temas será un supuesto.

## Proceso

### Paso 1. Normaliza antes de mirar nada

Monta una tabla con una fila por publicación: fecha, autor, impresiones, reacciones, comentarios, compartidos, clics y enlace.

Tres limpiezas obligatorias:

- **Nombres de columna**: las etiquetas cambian según de dónde se exporte y según sea perfil o página. Mapea cada columna a la métrica que de verdad contiene y escribe el mapeo en la entrega. Si una columna no sabes qué mide, no la uses.
- **Posts verdes**: una publicación de hace tres días no es comparable con una de hace cinco semanas. Deja fuera del cálculo las de los últimos siete días y márcalas como "sin madurar".
- **Posts con dinero detrás**: si alguna se promocionó, va en una tabla aparte. Mezclar alcance pagado con orgánico contamina todo el análisis.

Cuenta cuántas publicaciones quedan. Con menos de 10 no hay análisis por dimensiones: dilo ya, haz solo la lectura post a post y propón volver a mirarlo cuando haya un trimestre.

### Paso 2. Etiqueta cada post a mano

Esta es la parte que hace posible todo lo demás, y es la que nadie hace. Para cada publicación, añade estas columnas:

- **Formato**: texto corto, texto largo, carrusel o documento, imagen, vídeo, encuesta, repost con comentario.
- **Tema**: etiquetas de tu negocio, no categorías genéricas. "Errores al implantar", "precios y presupuesto", "opinión del sector", "caso de cliente".
- **Tipo de gancho**, leyendo solo las dos primeras líneas: afirmación polémica, error o fracaso propio, dato o cifra, pregunta, historia personal, lista anunciada, noticia del sector, anuncio de empresa.
- **Enlace**: ninguno, en el post, en comentarios.
- **Llamada a la acción**: ninguna, conversación, lead magnet, reunión.
- **Longitud** en palabras y **día y franja** de publicación.

Si dudas entre dos etiquetas, elige una y anótalo. Lo que no se puede etiquetar con honestidad se queda sin etiqueta antes que forzado.

### Paso 3. Recalcula las métricas para que sean comparables

No uses la columna de tasa de interacción del export si no sabes cómo está construida. Calcula tú, con la misma fórmula para todos:

- **Tasa de interacción** = (reacciones + comentarios + compartidos) / impresiones.
- **Comentarios por mil impresiones**: separa esto de la tasa general. Una reacción cuesta un segundo; un comentario cuesta escribir. Son señales de distinto peso.
- **Tasa de clic**, solo en los posts que llevan enlace o CTA.
- **Reparto de la interacción**: qué porcentaje son reacciones, comentarios y compartidos.

Alcance e interacción se leen por separado. Un post con muchas impresiones y tasa baja llegó a gente a la que no le interesó; uno con pocas impresiones y tasa alta interesó mucho a quien lo vio. La recomendación no es la misma.

### Paso 4. Medianas, no medias

Calcula la mediana de impresiones y de tasa de interacción de todo el periodo. Esa es tu línea base, y contra ella se compara todo.

Usa mediana siempre que agrupes. Un post que se disparó arrastra la media y te hace recomendar un formato que solo funcionó una vez.

Aparta los extremos y trátalos como casos: los dos o tres mejores y los dos peores, con una hipótesis escrita de por qué. Un viral se estudia, no se promedia.

### Paso 5. Agrupa, pero con umbral de muestra

Agrupa por formato, por tema, por tipo de gancho y por autor. Para cada grupo: número de posts, mediana de impresiones, mediana de tasa de interacción y comentarios por mil.

Reglas duras:

- Con menos de **3 publicaciones** en un grupo no se concluye nada. Se escribe "muestra insuficiente" y se propone probarlo.
- Con 3 a 5 publicaciones, la conclusión es provisional y así se etiqueta.
- Una diferencia solo cuenta si la mediana del grupo supera a la línea base en más de un **30%**. Por debajo de eso es ruido.

Y el error típico: **variables cruzadas**. Si los cuatro carruseles eran de casos de cliente, no sabes si funcionó el carrusel o el caso. Antes de afirmar, comprueba si la dimensión aparece con temas distintos. Si no, dilo y conviértelo en el test del mes siguiente.

### Paso 6. Contrasta contra el objetivo, no contra el gusto

Vuelve al objetivo del paso 1 y juzga con su métrica:

- **Alcance**: impresiones y compartidos. Los compartidos son lo que de verdad saca el contenido de tu círculo.
- **Autoridad**: comentarios por mil impresiones, y sobre todo quién comenta. Si solo comentan compañeros y gente que vende lo mismo que tú, la señal no vale.
- **Demanda**: clics, visitas al perfil, mensajes y conversaciones. Si el usuario no tiene estos datos, dilo claro: con el export de publicaciones solo no se puede medir demanda.

Y una línea que no se cruza: lo que publicaste en LinkedIn no explica por sí solo los leads del mes. Si hubo feria, campaña de pago o outbound a la vez, se nombra como factor y la conclusión baja de confianza.

### Paso 7. Conclusiones con nivel de confianza

Escribe entre 4 y 7 hallazgos. Cada uno con esta forma: qué se observa, con qué números, cuántos posts lo sostienen, qué explicación es la más probable y qué se hace con ello.

Marca cada hallazgo como confianza **alta** (6 o más posts y diferencia clara), **media** (3 a 5 posts) o **baja** (indicio con muestra corta). Un hallazgo de confianza baja no entra en el plan como decisión, entra como test.

### Paso 8. El plan del mes siguiente

Convierte los hallazgos en algo ejecutable: cuántos posts, de qué formatos y temas, y qué deja de publicarse. Incluye siempre:

- **Repetir**: lo que ya tiene prueba suficiente, con el número de posts previsto.
- **Probar**: un test, uno solo, con una sola variable cambiada y el número mínimo de posts para poder leerlo.
- **Dejar de hacer**: lo que lleva varios intentos sin mover nada, con el coste de producción que libera.
- **Qué medir** el mes que viene y qué dato falta hoy para poder decidir mejor.

## Qué entregas

En este orden:

1. **Ficha del periodo**: fechas, publicaciones analizadas, descartadas y por qué, objetivo declarado y mapeo de columnas.
2. **Línea base**: mediana de impresiones, mediana de tasa de interacción y comentarios por mil.
3. **Tabla de publicaciones**, ordenada por tasa de interacción:

| Fecha | Gancho (2 primeras líneas) | Formato | Tema | Tipo de gancho | Impresiones | Tasa de interacción | Comentarios por mil | vs. base |
|---|---|---|---|---|---|---|---|---|

4. **Tablas por dimensión** (formato, tema, gancho, autor): grupo, nº de posts, mediana de impresiones, mediana de tasa, lectura en una línea.
5. **Casos extremos**: los mejores y los peores, con hipótesis.
6. **Hallazgos**, de 4 a 7, cada uno con su nivel de confianza.
7. **Plan del mes siguiente**: repetir, probar, dejar de hacer, qué medir.
8. **Supuestos y datos que faltan**.

Máximo dos páginas sin contar las tablas.

## Reglas

- No inventes benchmarks: no existe "la tasa media de LinkedIn en B2B" que puedas citar de memoria. La única comparación válida es contra tu propio histórico.
- No expliques nada por el algoritmo. No sabes cómo funciona hoy y el usuario tampoco. Describe lo que muestran los datos.
- No concluyas con muestras pequeñas. "Los vídeos funcionan mejor" con dos vídeos no es una conclusión, es una casualidad con formato de frase.
- No confundas correlación con causa. Publicar el martes y rendir mejor el martes no significa que el día sea la razón.
- No uses medias donde un solo post pueda moverlas.
- No des por cierto nada que no esté en los datos. Lo que deduzcas va marcado como `[supuesto]`.
- No prometas resultados ni proyectes impresiones futuras.
- No recomiendes borrar publicaciones por rendir poco, ni cambiar la estrategia entera por un mes de datos.
