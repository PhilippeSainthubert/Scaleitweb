---
name: informe-mensual-visibilidad-ia
description: Convierte los resultados del mes de un panel fijo de preguntas a asistentes de IA (menciones, citas, posición, competidores) y el tráfico que llega desde ChatGPT, Perplexity, Gemini o Copilot en un informe de una página para dirección o cliente. Separa el cambio real del ruido propio de las respuestas de IA, etiqueta la causa probable de cada variación y cierra con tres acciones para el mes siguiente. Úsala cuando pidan un informe de visibilidad en IA, el reporting mensual de GEO, una plantilla de informe de presencia en ChatGPT, cómo contar a dirección si la IA nos cita o qué hacer el mes que viene para aparecer más en respuestas de IA.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/informe-mensual-visibilidad-ia
---

# Informe mensual de visibilidad en IA

Esta skill entrega un informe mensual de una página sobre cómo aparece la marca en las respuestas de los asistentes de IA y qué tráfico trae eso, con hipótesis de causa y tres acciones. No ejecuta las preguntas en los asistentes ni diseña el panel: trabaja con los resultados que le den.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Mes que se informa y quién lo lee (dirección, cliente, equipo de marketing).
2. Resultados del panel de preguntas del mes: por pregunta y asistente, si aparece la marca, en qué posición, si enlaza al dominio, qué competidores salen y qué fuentes cita. Una hoja de cálculo basta.
3. Los mismos resultados de los meses anteriores, al menos uno.
4. Tráfico desde asistentes de IA en GA4: sesiones, eventos clave o leads y páginas de destino, del mes y de los anteriores.
5. Lista de competidores que se siguen y términos de marca.

Opcional y muy útil: leads del CRM con origen IA o respuesta a "cómo nos conociste", export de Search Console por página, cambios del mes (contenido publicado, páginas reescritas, menciones en medios, reseñas, cambios técnicos) y el objetivo, si existe.

Si falta el histórico, el informe se hace igual, pero sin variaciones: dilo en la primera línea y presenta el mes como línea base. Si falta el panel y solo hay tráfico, informa solo de tráfico y avisa de que la visibilidad no se ha medido. Si el panel no está montado, recomienda montarlo antes de informar de nada.

## Proceso

### Paso 1. Comprobar que el mes es comparable

Antes de calcular nada, compara este mes con el anterior en tres cosas:

- Mismas preguntas. Si se han añadido, quitado o reformulado preguntas, compara solo las que se repiten y di cuántas quedan fuera.
- Mismos asistentes y mismas condiciones: modo de búsqueda activado o no, idioma, país, sesión sin historial. Si cambió algo, la variación puede venir de ahí.
- Mismo número de ejecuciones por pregunta. Las respuestas de IA cambian entre ejecuciones; un mes con una pasada y otro con tres no se comparan sin más.

En el tráfico, revisa si cambió la forma de clasificarlo en GA4 (reglas de canal, filtros de dominios). Un salto el mismo día que se tocó la configuración es medición, no negocio.

Si algo no es comparable, el informe lo dice arriba, antes de las cifras.

### Paso 2. Calcular las métricas del mes

Por asistente y en total:

- Tasa de mención: preguntas en las que aparece la marca entre preguntas del panel.
- Tasa de cita: preguntas en las que se enlaza o cita una página del dominio. No es lo mismo que mención: puedes salir nombrado sin que tu web sea la fuente.
- Posición media cuando aparece, si el panel la recoge.
- Cuota frente a competidores: menciones de la marca entre menciones de todas las marcas seguidas.
- Fuentes más citadas en las respuestas, propias y ajenas.
- Tráfico: sesiones desde asistentes, eventos clave o leads, y las páginas de destino que más reciben.

Desglosa también por etapa de la pregunta si el panel la tiene (problema, solución, comparativa, marca). Aparecer en preguntas de comparativa vale más para ventas que aparecer en definiciones.

### Paso 3. Separar el cambio real del ruido

Compara contra el mes anterior y, si hay, contra la media de los tres anteriores y el objetivo. Criterio:

- Si una variación equivale a menos de tres preguntas del panel, trátala como ruido salvo que se repita dos meses seguidos en la misma dirección.
- Si hay histórico de varios meses, cuenta como cambio solo lo que sale de la oscilación habitual de esos meses.
- En tráfico con bases pequeñas (pocas decenas de sesiones), da cifras absolutas, no porcentajes. "De 12 a 20 sesiones" informa; "+67%" asusta o ilusiona sin motivo.
- Una subida en un solo asistente y en una sola pregunta no es tendencia: es un caso, y se cuenta como tal.

Error típico: celebrar la tasa de mención total cuando la subida viene entera de preguntas de marca, donde salir es lo esperable.

### Paso 4. Hipótesis de causa

Para cada cambio que sí cuenta (máximo tres), recorre las causas de la más barata de comprobar a la más cara:

1. Medición: cambio en el panel, en las condiciones o en GA4 (paso 1).
2. Cambios propios del mes: páginas publicadas o reescritas que ahora aparecen como fuente citada. Si la URL nueva está en las fuentes, es una pista fuerte.
3. Fuentes ajenas: una mención en un medio, un comparador, un foro o reseñas nuevas que los asistentes empiezan a citar. Mira si esas fuentes aparecen en las respuestas donde ganaste o perdiste.
4. Competidores: si sube un competidor en las mismas preguntas en que bajas, mira qué fuentes suyas se citan.
5. Cambios del asistente: nueva versión del modelo o de la búsqueda. Solo es una hipótesis válida si el cambio afecta también a los competidores, no solo a ti, y si está documentado públicamente; si no, no la uses como comodín.

Cruza visibilidad con tráfico: más menciones sin más tráfico puede significar que se menciona sin enlazar o que el tráfico llega como directo porque la app no pasa la referencia. Más tráfico sin más menciones puede venir de preguntas que no están en el panel.

Etiqueta cada hipótesis como **confirmada** (hay un dato que la demuestra), **probable** (encaja en fechas y fuentes, sin prueba directa) o **no comprobable** (no hay datos para verificarla).

### Paso 5. Tres acciones para el mes siguiente

Salen de las hipótesis y de los huecos del paso 2, no de una lista genérica. Cada acción lleva:

- Qué se hace y sobre qué página, fuente o pregunta concreta.
- Por qué, enlazado a un dato del informe.
- Responsable sugerido y esfuerzo (bajo, medio, alto).
- Cómo se verá en el informe del mes que viene: qué preguntas o qué métrica deberían moverse.

Prioriza las preguntas de comparativa y de solución donde salen competidores y tú no, y las fuentes ajenas que se citan mucho y donde no estás. Descarta acciones cuyo efecto no se pueda observar en el panel.

Si el mes no da para tres acciones con fundamento, entrega menos y dilo. Una de las tres puede ser de medición si el paso 1 encontró problemas.

## Qué entregas

Un informe de una página, en este orden:

1. **El mes en dos frases**: qué pasó y si es cambio real o ruido. Si hay problema de comparabilidad, va aquí.
2. **Tabla de métricas**: columnas Métrica, Este mes, Mes anterior, Media 3 meses (si hay), Objetivo (si hay), Lectura. Filas: tasa de mención, tasa de cita, posición media, cuota frente a competidores, sesiones desde IA, eventos clave o leads desde IA. La columna Lectura dice en una frase si es cambio o ruido.
3. **Por asistente**: tabla breve con mención y cita de cada asistente.
4. **Qué ha cambiado y por qué**: hasta tres cambios, cada uno con su hipótesis etiquetada y el dato que la apoya.
5. **Tres acciones para el mes siguiente**: tabla con columnas Acción, Por qué, Responsable, Esfuerzo, Cómo se medirá.
6. **Anexo para el equipo**: preguntas ganadas y perdidas, fuentes citadas nuevas, problemas de datos y todo lo pendiente de verificar.

Las secciones 1 a 5 caben en una página. Sin jerga: si usas "tasa de cita", explícala la primera vez en media línea.

## Reglas

- No inventes cifras ni rellenes meses sin datos. Si no hay número, se dice que no lo hay.
- No ejecutes tú las preguntas y mezcles esas respuestas con el panel del usuario, salvo que lo pida; si lo haces, van aparte y marcadas.
- No atribuyas un cambio a "una actualización del algoritmo" sin la comprobación del paso 4.
- No presentes como tendencia lo que es una sola ejecución de una sola pregunta.
- No conviertas menciones en ingresos ni estimes tráfico invisible con un multiplicador. Si sospechas tráfico que llega como directo, dilo como hipótesis.
- No prometas que una acción hará aparecer a la marca en un asistente: describe qué debería moverse y cómo se comprobará.
- No des por cierto cómo clasifica una herramienta el tráfico o qué dominios usa cada asistente: pide al usuario que confirme su configuración.
- Marca toda suposición con "(supuesto)" y repítela en el anexo.
