---
name: oportunidades-posicion-4-20
description: Convierte un export de Google Search Console en una lista priorizada de oportunidades rápidas: consultas con impresiones reales y posición media entre 4 y 20, agrupadas por URL, con el diagnóstico de por qué no se llevan el clic y la acción concreta para cada página. Calcula la curva de CTR del propio sitio en vez de usar benchmarks genéricos, estima los clics en juego, separa los problemas de snippet de los de contenido, intención o autoridad, y define qué medir después. Úsala cuando pidan mejorar keywords de la segunda página de Google, sacar quick wins de Search Console, priorizar consultas con potencial, subir del puesto 11 al 5 o ganar clics sin publicar contenido nuevo.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/oportunidades-posicion-4-20
---

# Oportunidades en posiciones 4 a 20

Esta skill entrega la lista de consultas en las que el sitio ya está cerca y qué hacer en cada URL para ganar clics con el contenido que ya existe. No escribe los artículos ni publica cambios, y no decide qué contenido nuevo crear.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Export de Search Console con consulta y página en la misma fila**, con clics, impresiones, CTR y posición media. Las dos dimensiones juntas salen de la API, del conector de Looker Studio o de cualquier herramienta que las lea a la vez. Si solo hay el informe de consultas, se puede priorizar, pero no asignar acciones por URL.
2. **Periodo**: tres meses como mínimo. Con menos de un mes, la posición media de las consultas de cola es demasiado inestable para decidir.
3. **Dominio, país e idioma** del sitio.
4. **Qué vende la empresa y a quién**, en una frase, y qué URLs son comerciales (servicio, precios, demo) y cuáles son de blog.

Opcional y muy útil: el export del periodo anterior de la misma duración, el title y la meta description actuales de las URLs que salgan, la lista de enlaces internos con su texto y qué páginas se tocaron en los últimos meses.

Si falta el export, no inventes consultas ni cifras: pide el fichero y explica en una línea qué columnas necesitas. Si no puedes ver los resultados de búsqueda, dilo al principio y marca como "[supuesto]" todo lo que dependa de cómo es la SERP.

## Proceso

### Paso 1. Limpia la tabla

Una fila por par consulta más página. Antes de filtrar nada:

- **Normaliza las URLs**: fuera parámetros de seguimiento, barra final y protocolo unificados. Suma las filas que sean la misma página.
- **Aparta las consultas de marca**, incluidas las variantes mal escritas del nombre. Ahí no hay nada que ganar, y además inflan la curva de CTR del paso 3.
- **Separa idiomas y países** si el sitio tiene varios. Una consulta en posición 6 en España y 18 en México son dos casos distintos.
- **Aparta las consultas sin negocio posible**: búsquedas de empleo, de descargas gratuitas o de otro sector que coinciden por accidente. Van a descartados con el motivo.

### Paso 2. Filtra el rango de oportunidad

Quédate con las filas que cumplan las tres condiciones:

- **Posición media entre 4 y 20.** Por debajo de 4 el margen de mejora suele estar en el snippet, no en la posición. Por encima de 20 no estás cerca: ahí hace falta contenido nuevo o autoridad, no un ajuste.
- **Impresiones suficientes** para que el porcentaje signifique algo: 100 impresiones en el periodo como suelo. En un sitio pequeño baja a 30, pero déjalo escrito en la entrega.
- **CTR por debajo de lo que le toca a esa posición en este sitio**, según el paso 3.

Error típico: ordenar por impresiones y quedarse con las diez primeras. Las consultas más amplias son casi siempre las más difíciles de mover. Buscas cercanía más volumen, no volumen solo.

Aviso sobre la posición media: es una media, no un puesto. Una consulta en posición 9 puede ser una página estable en la 9 o una que alterna entre la 3 y la 25. Si tienes el periodo anterior, compara; si no, dilo.

### Paso 3. Monta la curva de CTR del propio sitio

No uses curvas de CTR de estudios de terceros: dependen del tipo de consulta, del sector y de cómo sea la SERP. Calcula la tuya con el mismo export.

Agrupa todas las filas por posición redondeada (1, 2, 3 y así hasta 20) y saca la **mediana de CTR de cada posición**, usando solo las consultas sin marca y con al menos 100 impresiones. La mediana, no la media: cuatro consultas raras con CTR del 60% te desfiguran el tramo entero.

Con esa tabla delante, para cada fila calcula el **hueco de CTR**: CTR real menos la mediana de su posición. Un hueco muy negativo en posiciones 4 a 8 es casi siempre un problema de resultado, no de posición.

Si el sitio tiene pocos datos y algún tramo se queda con menos de cinco consultas, no inventes el valor: marca ese tramo como "sin referencia" y prioriza esas filas solo por impresiones y cercanía.

### Paso 4. Estima los clics en juego

Para cada fila, estima la ganancia como **impresiones del periodo por la mediana de CTR de la posición objetivo, menos los clics actuales**. Posición objetivo razonable: subir de 11 a 20 hasta el entorno de 8, y de 4 a 10 hasta el 3.

Esto es una estimación con dos supuestos grandes: que las impresiones se mantienen y que la SERP no cambia. Preséntala siempre como rango y etiquetada como estimación, nunca como previsión. Sirve para ordenar la lista, no para prometer tráfico.

### Paso 5. Agrupa por URL

Una consulta no es una tarea. Agrupa las filas por página y suma impresiones y clics estimados en juego. Una URL con doce consultas en el rango 4 a 20 es una sola tarea con mucho más valor que doce tareas sueltas.

Al agrupar, mira también si las consultas de una URL apuntan todas al mismo tema o a dos temas distintos. Lo segundo suele significar que falta una página, no que sobre contenido.

### Paso 6. Diagnostica la causa y elige la acción

Para cada URL agrupada, elige un diagnóstico principal entre estos cinco:

- **Snippet.** Posición entre 4 y 8 con hueco de CTR negativo claro. La página ya aparece arriba y no se la clica. Acción: reescribir title y meta description para esa consulta, revisar que la URL y las migas de pan se lean bien y comprobar la fecha visible si el tema es sensible al año.
- **Cobertura.** La consulta pregunta algo que la página menciona de pasada. Acción: añadir la sección que responde eso con un H2 formulado como la pregunta y la respuesta en las dos primeras frases.
- **Intención.** El tipo de página no coincide con lo que responden los resultados que están arriba. Un artículo peleando una consulta de compra, o una página de servicio en una consulta informacional. Acción: la página correcta es otra, y eso es contenido nuevo o un reenfoque, no un ajuste rápido. Sácalo de la lista de quick wins y dilo.
- **Autoridad.** Posición entre 11 y 20, la página responde bien y está completa. Acción: enlaces internos desde las páginas del sitio que más tráfico tienen, con el texto de la consulta, y candidatos a enlaces externos. Es la acción más lenta de todas.
- **Competencia por la URL.** Dos páginas del sitio aparecen para la misma consulta. No lo resuelvas aquí: márcalo y deriva al análisis de canibalización.

Si dudas entre snippet y cobertura, abre la página: si la respuesta a la consulta está en el texto y se entiende sola, es snippet; si hay que deducirla, es cobertura.

### Paso 7. Prioriza y define el seguimiento

Ordena por esfuerzo y cercanía, no solo por clics estimados: primero snippet (horas), después cobertura (un rato de redacción), después enlazado interno, y al final autoridad e intención. Dentro de cada bloque, ordena por clics estimados, y sube las consultas comerciales por encima de las informacionales aunque tengan menos volumen.

Para cada URL, define qué se mide y cuándo:

- En cambios de snippet: CTR y clics de esas consultas, de dos a cuatro semanas después, comparando contra el mismo número de días previos.
- En cobertura y enlazado interno: posición media e impresiones, de cuatro a ocho semanas.
- Un tipo de cambio por URL y por vez. Si reescribes el title y amplías el contenido la misma semana, no vas a saber qué movió qué.

Deja escrita la fecha del cambio por URL. Sin eso, la siguiente revisión no tiene contra qué comparar.

## Qué entregas

1. **Resumen** en cinco líneas: periodo, filas analizadas, oportunidades que pasan el filtro, clics estimados en juego en total y la acción número uno.
2. **Curva de CTR del sitio**: tabla de posición (1 a 20), mediana de CTR y número de consultas que la sostienen. Marca los tramos sin referencia.
3. **Tabla de oportunidades por consulta**: consulta, URL, impresiones, clics, CTR, posición media, mediana de CTR de esa posición, hueco de CTR y clics estimados en juego.
4. **Tabla de acciones por URL**: URL, consultas que agrupa, impresiones sumadas, diagnóstico (snippet, cobertura, intención, autoridad o competencia por la URL), acción concreta, esfuerzo (horas, día, semanas) y prioridad de 1 a 3.
5. **Fichas de snippet** para las URLs con diagnóstico de snippet: title propuesto de hasta 60 caracteres, meta description de 140 a 160 y qué consulta persigue cada uno.
6. **Fichas de cobertura**: el H2 nuevo con la pregunta y qué tiene que responder en sus dos primeras frases.
7. **Enlaces internos propuestos**: página de origen, texto del enlace y URL de destino.
8. **Fuera de la lista rápida**: lo que es intención, autoridad o canibalización, con el motivo y a dónde va.
9. **Descartados y por qué**: marca, sin negocio, poco volumen o fuera de rango.
10. **Límites**: umbrales usados, tramos sin referencia y todo lo marcado como supuesto.

## Reglas

- No inventes impresiones, clics, posiciones ni volúmenes de búsqueda. Si no está en el export, no existe.
- No uses curvas de CTR de estudios de terceros ni cites porcentajes de clic por posición como si fueran un hecho. La referencia es la mediana del propio sitio.
- No inventes nombres de menús, informes ni límites de Search Console. Describe lo que el usuario exporta o pega, y si algo depende de la herramienta, pide que lo compruebe.
- Marca con "[supuesto]" toda conclusión que venga de mirar la página o la SERP y no del export, y toda estimación de clics.
- No prometas posiciones ni tráfico. Da rangos estimados y di explícitamente qué los puede tumbar: cambios en la SERP, estacionalidad o movimientos de la competencia.
- No metas en la lista de oportunidades rápidas lo que exige contenido nuevo, un cambio de tipo de página o enlaces externos. Eso va a su sección aparte.
- No propongas más de dos o tres acciones por URL en la primera tanda. Una lista de cuarenta tareas no se ejecuta.
- Si el periodo es corto, el volumen es bajo o el export no trae consulta y página juntas, dilo en el resumen, no en una nota al final.
