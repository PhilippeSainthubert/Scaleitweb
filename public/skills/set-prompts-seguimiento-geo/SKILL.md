---
name: set-prompts-seguimiento-geo
description: Construye el panel fijo de preguntas con el que una empresa B2B mide cada mes su visibilidad en los asistentes de IA. Parte del mapa de keywords, de las notas de ventas y del ICP para generar entre 40 y 80 preguntas repartidas por etapa del embudo (problema, categoría, comparación, alternativas, precio, integraciones y marca propia), cada una con su ID estable, su segmento, su fuente de origen y su criterio de aparición. Define el núcleo congelado, el bloque rotatorio, la cadencia y la hoja de cálculo donde se registran las ejecuciones. Úsala cuando pidan qué preguntas usar para medir visibilidad en IA, montar un set de prompts de seguimiento GEO, una batería fija de consultas para ChatGPT o Perplexity, o preparar la medición mensual de menciones de marca en asistentes.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/set-prompts-seguimiento-geo
---

# Set de prompts para medir visibilidad IA

Esta skill entrega el instrumento de medida: un catálogo versionado de 40 a 80 preguntas, su reparto por embudo y segmento, y el plan de ejecución y registro. No consulta a ningún asistente, no codifica respuestas y no calcula tasas de aparición: eso es la pasada de medición posterior.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Qué vende la empresa y a quién**, en una frase, y con qué nombre llama el mercado a esa categoría. Si el nombre de la categoría solo lo usáis vosotros, dilo: es el fallo que hunde un panel entero.
2. **Segmentos del ICP** que quieres medir por separado: sector, tamaño de empresa y rol que decide. Entre uno y tres. Más de tres multiplica el panel y nadie lo ejecuta.
3. **Mercados e idiomas**. Las respuestas cambian con el país y el idioma, así que cada combinación es un panel distinto.
4. **Competidores** con los que os comparan, entre tres y ocho, con el nombre exacto con el que los escribe un comprador.
5. **Mapa de keywords o export de Search Console**: consultas con las que ya os encuentran, aunque sea en bruto.
6. **Notas de ventas**: preguntas reales de llamadas, objeciones que se repiten, motivos de pérdida y preguntas de soporte o de onboarding.

Opcional y muy útil: una medición anterior con su lista de preguntas, las integraciones que más se preguntan, si los precios son públicos y qué comparadores del sector os mencionan.

Si no hay notas de ventas ni keywords, se puede trabajar, pero dilo en la primera línea: el panel saldrá del lenguaje que tú supongas, no del real. En ese caso marca cada pregunta como `[supuesto]` y haz el paso 6 sí o sí antes de congelar nada.

## Proceso

### Paso 1. Saca el vocabulario del comprador

Antes de escribir preguntas, extrae de las fuentes cómo habla la gente. Tres listas:

- **Cómo nombra la categoría**: todas las variantes, incluidas las imprecisas. Si en ventas dicen "programa de rutas" y vosotros vendéis "software de optimización logística", la primera va al panel.
- **Cómo nombra el problema**, sin saber que existe una categoría. Sale de las notas de ventas, no de las keywords.
- **Calificadores del ICP**: "para pymes", "para industria", "integrado con el ERP", "en España". Convierten una pregunta genérica en la pregunta de tu comprador.

Anota el origen de cada término (keyword, llamada, soporte, supuesto). Lo necesitarás para defender el panel.

### Paso 2. Fija el tamaño y el reparto

El panel va de 40 a 80 preguntas por mercado. Elige el tamaño con la restricción real, que no es el catálogo sino las ejecuciones: preguntas por motores por repeticiones. Con 50 preguntas, 3 motores y 3 repeticiones salen 450 capturas. Haz esa multiplicación delante del usuario antes de decidir, y si el número no es asumible, baja el panel a 40 y no las repeticiones.

Reparto por bloques, sobre el total:

- **Problema sin categoría**: 15%. Dónde aparecer antes de que sepan qué compran.
- **Categoría y selección**: 30%. El bloque que de verdad mide descubrimiento.
- **Comparación entre marcas**: 15%. Competidor contra competidor y competidor contra vosotros.
- **Alternativas**: 10%. "Alternativas a X", incluidas las alternativas a vosotros.
- **Precio y contratación**: 10%. Coste, modelo de licencia, permanencia, prueba.
- **Integraciones y requisitos**: 10%. Conectores, cumplimiento, despliegue, idioma, soporte.
- **Marca propia**: 10%. Qué es, opiniones, para quién es. No mide descubrimiento, mide si la IA os describe bien.

Ajusta el reparto a la realidad del negocio y justifica el cambio en una línea. Si vendéis algo que siempre se integra con otro sistema, integraciones sube y marca propia baja.

### Paso 3. Escribe las preguntas

Una pregunta por fila, redactada tal y como la escribiría una persona en un chat. Reglas duras:

- **Sin vuestra marca** en los bloques de problema, categoría, alternativas, precio e integraciones. Si metes el nombre, ya no mides si te recomiendan, mides si te conocen.
- **Una sola intención por pregunta**. "Cuánto cuesta y qué integra" son dos.
- **Con calificador de segmento** en al menos la mitad del bloque de categoría: sector, tamaño o país.
- **Sin jerga interna** ni nombres de vuestras funcionalidades, y nada de preguntas de sí o no: devuelven respuestas sin marcas.
- **Neutras y estables**: no induzcas la respuesta ("por qué X es el mejor" no vale) y evita años o versiones dentro de la pregunta, que rompen la comparación.

Mezcla formatos dentro de cada bloque: pregunta directa, petición de lista y petición de recomendación con contexto ("soy responsable de operaciones en una empresa de 200 personas, necesito..."). Los asistentes responden distinto a cada formato.

### Paso 4. Asigna ID, segmento y criterio de aparición

Cada pregunta lleva:

- **ID estable** con prefijo de bloque y número: CAT-01, COMP-04, PRE-02. El ID no se reutiliza nunca, ni aunque la pregunta se retire.
- **Bloque, segmento, mercado e idioma**.
- **Fuente**: de dónde salió (keyword concreta, nota de llamada, soporte, supuesto).
- **Qué cuenta como aparición**: casi siempre basta con que se nombre la marca, pero en comparación y precio conviene afinar. En "alternativas a competidor" el objetivo es salir en la lista; en "cuánto cuesta un software de X", que os citen como referencia de precio. Escríbelo, o cada mes lo contará distinto una persona distinta.
- **Prioridad**: alta si es cercana a la compra y de tu segmento principal, media, baja.

### Paso 5. Depura duplicados y preguntas muertas

Pasa el borrador por tres filtros y documenta lo que cae:

- **Duplicado semántico**: dos preguntas que un asistente responde igual. Quédate con la que use el lenguaje más común y manda la otra a reserva.
- **No cambia ninguna decisión**: curiosidad del sector que no acerca a comprar. Fuera.
- **Imposible de atribuir**: tan amplia que responde con categorías enteras y ninguna marca. Fuera o acótala con un calificador.

### Paso 6. Piloto antes de congelar

Antes de dar el panel por bueno, propón ejecutar una vez entre 8 y 12 preguntas repartidas por bloques, en un motor, y revisar con tres criterios:

- **¿Devuelve marcas?** Si no nombra ninguna empresa, no sirve para medir visibilidad.
- **¿Responde a otra cosa?** Si el asistente reinterpreta la pregunta, reescríbela.
- **¿Es demasiado fácil?** Si os nombra siempre y a nadie más, no tiene recorrido: déjala como control, no como métrica.

Pide los resultados antes de cerrar el catálogo. Si el usuario no va a ejecutarlo, entrega el panel igual, marcado como "sin pilotar".

### Paso 7. Congela, deja rotación y define la cadencia

- **Núcleo congelado**: el 70% del panel no se toca durante doce meses. Es lo único que permite comparar mes a mes.
- **Bloque rotatorio**: el 30% restante cambia cada pasada para explorar lanzamientos, competidores o segmentos nuevos. Sus números se leen aparte, nunca mezclados con la serie del núcleo.
- **Regla de cambio**: añadir, siempre con ID nuevo; reescribir una del núcleo significa retirarla y crear otra con ID nuevo, porque la serie anterior deja de valer.
- **Cadencia**: mensual si hay alguien que lo ejecute, trimestral si no. Mejor trimestral y completo que mensual y a medias.
- **Hoja de registro**: una fila por ejecución, con ID de pregunta, motor, modelo y modo, repetición, fecha, aparición sí o no, tipo de mención, marcas citadas y fuentes.

## Qué entregas

1. **Resumen** en cinco líneas: tamaño del panel, mercados y segmentos, capturas por pasada, cadencia propuesta y qué quedó sin respaldo de datos.
2. **Catálogo de preguntas**, la tabla principal: ID, pregunta, bloque, segmento, mercado e idioma, fuente de origen, qué cuenta como aparición, prioridad, núcleo o rotatorio.
3. **Tabla de reparto**: bloque, número de preguntas, porcentaje real, porcentaje objetivo y desviación.
4. **Plan de ejecución**: motores, repeticiones, orden de captura, capturas totales y tiempo estimado.
5. **Esquema de la hoja de registro**: columnas exactas y un ejemplo de fila rellena.
6. **Lista de descartadas**: pregunta, motivo y si pasa a reserva.
7. **Control de versiones**: versión del panel, fecha, qué contiene el núcleo y la regla para añadir o retirar.
8. **Pendiente de verificar**: lo que salió de supuestos y no de datos, y el piloto si no se hizo.

## Reglas

- No inventes volúmenes de búsqueda, posiciones, cuotas ni resultados de ninguna medición. Esta skill no mide: construye el instrumento.
- No inventes competidores, integraciones, sectores ni precios. Si una pregunta necesita un dato que no te han dado, escríbela sin él o pídelo.
- No inventes nombres de modelos, modos, menús ni límites de ningún asistente. Describe lo que el usuario ejecuta y registra, y si algo depende de la herramienta, pide que lo compruebe.
- Marca con `[supuesto]` toda pregunta que no provenga de una keyword real o de una nota de ventas, y no la metas en el núcleo congelado sin avisar.
- No metas el nombre de la marca en los bloques de descubrimiento, por mucho que lo pidan: explica qué deja de medirse si se hace.
- No entregues un panel cuyas capturas nadie vaya a poder ejecutar. Si no cabe, recorta preguntas antes que repeticiones y dilo.
- No prometas que el panel hará aparecer más la marca. Es un termómetro, no un tratamiento.
- No cambies preguntas del núcleo entre pasadas sin marcar la ruptura de la serie en el control de versiones.
