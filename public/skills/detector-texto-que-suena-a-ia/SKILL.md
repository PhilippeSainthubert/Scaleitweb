---
name: detector-texto-que-suena-a-ia
description: Revisa un texto y marca los patrones que lo hacen sonar a generación automática: fórmulas de apertura y cierre, metadiscurso, adjetivos valorativos sin contenido, tríadas, simetría de párrafos y de listas, ritmo de frase uniforme y ausencia de datos, nombres propios y opinión. Para cada marca propone una reescritura concreta, ordena las marcas por impacto real y separa lo que solo puede aportar el autor. Úsala cuando pidan que un texto no parezca escrito por IA, humanizar un borrador generado con IA, revisar un artículo que suena a ChatGPT, quitarle el tono robótico a una página web, entender por qué un texto suena genérico o auditar el contenido de un blog antes de publicarlo.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/detector-texto-que-suena-a-ia
---

# Detector de texto que suena a IA

Esta skill marca en un texto los patrones típicos de la escritura automática y entrega una reescritura concreta para cada uno, además de los párrafos peores ya reescritos enteros. No dictamina si un texto fue escrito por una máquina, no pasa el texto por ningún detector y no promete que ninguna herramienta deje de señalarlo.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de analizar nada:

1. **El texto completo**, pegado tal cual, con sus encabezados, listas y negritas. El formato forma parte del diagnóstico: si te lo pasan en texto plano, dilo.
2. **Qué es y dónde se publica**: artículo de blog, página de servicio, email, post de LinkedIn, documentación.
3. **Quién lo lee** y qué sabe ya del tema. Lo que en un texto para especialistas es una obviedad vacía, en uno de divulgación es necesario.
4. **Dos o tres textos escritos por una persona de la empresa** que a la empresa le gusten, para calibrar contra su voz real y no contra un ideal genérico.
5. **Qué material propio hay disponible**: cifras internas, casos, nombres de clientes que se pueden citar, opiniones del experto de la casa. Es lo único que llena los huecos que deja el diagnóstico.

Opcional y muy útil: la guía de tono si existe, las palabras que la empresa ya ha decidido no usar, si el texto está publicado y por qué consultas entra, y si el borrador salió de un asistente o de una persona.

Si no hay textos de referencia, trabaja con los criterios de este documento y marca al entregar que la calibración es genérica. Si no hay material propio disponible, no inventes nada: deja los huecos marcados y conviértelos en preguntas para el autor.

## Proceso

### Paso 1. Calibra contra la voz real, si la hay

Con los textos de referencia delante, anota cuatro cosas: longitud media de frase y cuánto varía, persona gramatical (nosotros, yo, impersonal), si usan cifras y nombres propios o no, y dos o tres expresiones que solo usan ellos. Eso es la vara de medir.

Sin referencia, usa estos valores por defecto para un texto B2B: frases de entre 8 y 30 palabras con variación visible, segunda persona o nosotros, al menos un dato o nombre concreto por sección.

### Paso 2. Pasa el texto por las ocho familias de patrones

Recorre el texto entero una vez por familia. Numera cada marca y guarda la cita literal.

- **F1. Apertura y cierre prefabricados**: "en el mundo actual", "en el panorama digital de hoy", "en este artículo veremos", "en resumen, X es clave para cualquier empresa que quiera". Casi siempre se pueden borrar enteros sin perder nada.
- **F2. Metadiscurso**: "es importante destacar que", "cabe mencionar", "como hemos visto", "en este sentido", "profundicemos en". El texto hablando de sí mismo en vez de decir la cosa.
- **F3. Adjetivos y verbos de catálogo**: robusto, potente, integral, clave, fundamental, esencial, innovador, eficiente, escalable, aprovechar, desbloquear, impulsar, optimizar sin objeto. Señal fuerte: el adjetivo no cambiaría si habláramos de otro producto cualquiera.
- **F4. Contrastes de molde**: "no se trata solo de X, sino de Y", "no es casualidad que", "la clave está en", "más allá de", "la diferencia entre el éxito y el fracaso". Suenan a conclusión sin serlo.
- **F5. Tríadas automáticas**: enumeraciones de tres elementos cuando el contenido pedía dos o cinco. "Rápido, seguro y escalable". Comprueba si el tercer elemento aporta algo o solo completa el ritmo.
- **F6. Generalidad sin agente**: "muchas empresas", "los expertos coinciden", "se estima que", "puede ayudar a mejorar". Nadie hace nada, nada pasa en ningún sitio concreto.
- **F7. Simetría**: todas las secciones con el mismo número de párrafos, todos los párrafos de longitud parecida, todas las listas con tres elementos y todos los elementos empezando por negrita y dos puntos. Mide: en un texto de más de 600 palabras, si entre el párrafo más largo y el más corto hay menos de 25 palabras de diferencia, es simetría de máquina.
- **F8. Tics de formato**: negrita repartida por igual en cada párrafo, guion largo usado como inciso, emojis de sección, encabezados genéricos tipo "Conclusión" o "Reflexiones finales", listas donde el contenido pedía un párrafo seguido.

### Paso 3. Mide el ritmo

Cuenta las palabras de cada frase. Si más del 70 por ciento de las frases cae entre 12 y 25 palabras, y menos del 10 por ciento baja de 8, el ritmo es plano aunque ninguna frase esté mal. Es de los rasgos que más delatan y de los más fáciles de arreglar: partir dos frases medias en una corta y una larga cambia el sonido del párrafo entero.

### Paso 4. Busca la señal que de verdad importa: la falta de fricción

Las siete primeras familias son superficie. Esta es el fondo. Recorre el texto buscando:

- Cifras propias con su periodo y su fuente.
- Nombres propios: herramientas, empresas, puestos, sitios.
- Al menos una afirmación con la que un competidor podría estar en desacuerdo.
- Al menos un límite declarado: cuándo esto no funciona, qué sale mal, qué no sabemos.
- Un ejemplo concreto que no sirva para cualquier otro sector.

Si faltan tres o más de los cinco, el problema no es cómo está escrito: es que el texto no tiene nada dentro. Dilo en la primera línea de la entrega. Arreglar el vocabulario de un texto vacío da un texto vacío con mejor vocabulario.

### Paso 5. Puntúa la densidad

Divide el número de marcas de F1 a F6 entre las palabras del texto y multiplica por 100:

- **Menos de 2 marcas por 100 palabras**: verde. Retoques puntuales.
- **Entre 2 y 5**: ámbar. Hay que reescribir párrafos, no palabras.
- **Más de 5**: rojo. Sale más a cuenta reescribir el texto desde el guion.

Puntúa aparte la simetría (F7) y la fricción del paso 4. Un texto puede tener densidad verde y seguir sonando a máquina solo por la simetría y el vacío.

### Paso 6. Reescribe cada marca, con uno de tres destinos

Ninguna marca se queda en el diagnóstico. Cada una acaba en:

1. **Borrar**: el texto se entiende igual sin ella. Mayoría de F1 y F2.
2. **Concretar**: el adjetivo valorativo se cambia por lo que hace. "Una plataforma robusta" pasa a "aguanta 300 pedidos por minuto" si el dato existe, o a "no se cae en los picos de fin de mes" si solo hay la observación.
3. **Preguntar**: hace falta información que no está. Deja la frase marcada con `[falta dato: ...]` y súbela a las preguntas para el autor.

Al reescribir, rompe la simetría a propósito: una sección más larga que las demás, una lista de dos elementos, un párrafo de una sola frase. Y conserva el significado: si una idea no se puede concretar sin cambiar lo que dice, se queda como está y se marca.

### Paso 7. Reescribe enteros los tres a cinco párrafos peores

Las correcciones sueltas no demuestran nada. Coge los párrafos con más marcas y entrégalos reescritos completos, al lado del original, para que se vea qué cambia de verdad.

### Paso 8. Repasa antes de entregar

Léelo seguido. Comprueba que no has metido coloquialismos forzados ni erratas a propósito para sonar humano, que no has inventado ningún dato al concretar, y que no has dejado todo en frases cortas, que es otro patrón reconocible. Cuenta las marcas resueltas y las que han quedado pendientes de dato.

## Qué entregas

1. **Veredicto**, en cinco líneas: densidad por 100 palabras y su color, las tres familias dominantes, si hay simetría, cuántos de los cinco elementos de fricción faltan y si recomiendas corregir o reescribir desde cero.
2. **Tabla de marcas**: localización (sección y frase), familia, cita literal, por qué suena a automático en una línea, reescritura propuesta y prioridad de 1 a 3.
3. **Párrafos reescritos**: de tres a cinco, en dos columnas o en bloques de antes y después.
4. **Ritmo**: palabras por frase, porcentaje de frases en la franja media y dos o tres sitios concretos donde partir o unir frases.
5. **Tics de formato**: lista corta de lo que hay que cambiar en el CMS, con el número de veces que aparece cada uno.
6. **Lo que tiene que poner el autor**: de tres a seis preguntas concretas que llenarían los huecos de fricción. No valen "añade un ejemplo": vale "¿cuánto tardasteis en la implantación de la empresa de la que hablas en la sección 3?".
7. **Pendiente de verificar**: los `[falta dato]`, los supuestos sobre la audiencia y si la calibración fue genérica por no tener textos de referencia.

## Reglas

- No afirmes que un texto fue escrito por IA. No se puede saber leyéndolo, y acusar en falso tiene coste. Describe patrones, no origen.
- No prometas que el texto corregido pasará un detector de IA. Esas herramientas son poco fiables en los dos sentidos y no son el objetivo: el objetivo es que el texto diga algo.
- No inventes cifras, fuentes, casos, clientes ni ejemplos para dar concreción. Un hueco marcado vale más que un dato falso.
- No metas erratas, coloquialismos ni exclamaciones para simular a una persona. Eso no es voz propia, es otro disfraz.
- No cambies el significado de una frase para que suene mejor. Si hay que elegir, se queda la que dice la verdad.
- No toques citas entrecomilladas, testimonios, cifras con fuente ni textos con efecto legal. Si crees que sobran, dilo aparte.
- Señala como supuesto todo lo que deduzcas sobre la audiencia, la intención o la voz de la marca cuando no te lo hayan dicho.
- No entregues solo la lista de marcas. Sin la reescritura de cada una y sin los párrafos completos, el informe no se puede ejecutar.
