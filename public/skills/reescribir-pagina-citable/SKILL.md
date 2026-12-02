---
name: reescribir-pagina-citable
description: Reescribe el texto de una página web para que un asistente de IA pueda citarla sin tener que leer toda la página. Fija la pregunta que gana la página, audita bloque a bloque dónde se pierde la respuesta, pone la respuesta directa en el primer párrafo, convierte las definiciones en frases autocontenidas, obliga a que cada dato lleve cifra y fecha, reformula los titulares como preguntas y devuelve el markdown listo para pegar en el CMS con el mapa de cambios. Úsala cuando pidan cómo escribir contenido para que lo cite la IA, reescribir un artículo para ChatGPT o Perplexity, adaptar una página a GEO, hacer que un texto sea citable o preparar contenido existente para las respuestas generadas por IA.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/reescribir-pagina-citable
---

# Reescribir una página para ser citada

Esta skill entrega una página ya publicada reescrita en markdown, lista para pegar en el CMS, con el mapa de qué ha cambiado en cada bloque y por qué. No investiga el tema ni escribe contenido nuevo: trabaja con el texto y los datos que le das, y marca los huecos en lugar de rellenarlos.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **El texto completo de la página**, pegado o en markdown, con sus encabezados tal y como están ahora.
2. **La URL** y la pregunta principal que quieres que esa página responda, escrita como la escribiría una persona.
3. **Qué vende la empresa y a quién**, en una frase.
4. **País e idioma** del público.

Opcional y muy útil: el export de Search Console de esa URL (consultas, clics, impresiones y posición), preguntas reales de clientes o de soporte, datos propios con su fuente y su fecha, la lista de páginas que enlazan a esta y su texto de enlace, y las limitaciones del CMS (si admite tablas, si los H2 se generan solos, si hay bloque de preguntas frecuentes).

Si solo te dan la URL y no puedes leer la página, pide el texto. Reescribir de memoria o deducir el contenido por el título es el fallo más caro de esta tarea.

Si no hay datos de Search Console, se puede trabajar igual, pero marca como pendiente de verificar cualquier decisión de quitar o fusionar secciones: sin datos no sabes qué parte de la página es la que trae tráfico.

## Proceso

### Paso 1. Fija la pregunta que gana la página

Escribe la pregunta en una línea, con las palabras del lector, y debajo la respuesta en 50 palabras como máximo. Si no cabe, la pregunta es demasiado amplia: parte de una más concreta.

Si la página intenta responder tres preguntas que no se parecen (qué es, cuánto cuesta y cómo se implanta, por ejemplo), dilo antes de reescribir y recomienda separarla. Una página que responde tres cosas a medias no se cita en ninguna de las tres.

Comprueba también que la pregunta coincide con lo que el texto ya responde. Si no coincide, estás ante una pieza nueva, no ante una reescritura, y hay que decirlo.

### Paso 2. Audita bloque a bloque antes de tocar nada

Numera los bloques (cada H2 con su texto) y marca en cada uno las señales que aparezcan:

- **Preámbulo**: tarda más de dos frases en responder lo que anuncia el titular.
- **Anáfora huérfana**: empieza por "esto", "esta herramienta", "como hemos visto" o "lo anterior". Fuera de la página, el bloque no se entiende.
- **Afirmación sin cifra ni fecha**: "ha crecido mucho", "cada vez más empresas", "en los últimos años".
- **Titular opaco**: "Consideraciones", "Puntos clave", "Nuestra visión".
- **Bloque dependiente**: solo tiene sentido después de leer el bloque anterior.
- **Relleno**: párrafos de contexto que no cambian ninguna decisión del lector.

Umbral de decisión: si más de la mitad de los bloques tiene preámbulo o anáfora, la reescritura es completa y se rehace la estructura. Si son menos, es quirúrgica: se toca el primer párrafo, los titulares y los bloques marcados, y el resto se deja como está.

Error típico: reescribir entera una página que funciona. Si el texto ya responde bien y solo falla el orden, moverlo basta.

### Paso 3. Primer párrafo: la respuesta, no la entrada

El primer párrafo tiene entre 40 y 60 palabras y cumple cuatro condiciones:

- La primera frase responde la pregunta de forma literal y empieza por el sujeto explícito (el término o el nombre de la empresa), nunca por "esto", "en este artículo" ni por un gancho.
- La segunda y la tercera añaden la condición que lo matiza: cuándo aplica, cuánto cuesta, qué hace falta, cuándo no sirve.
- No hay promesas de lo que viene después ("te lo contamos todo").
- Se entiende solo, pegado en cualquier sitio.

Prueba de salida: si copias ese párrafo y lo lees sin el título, ¿responde la pregunta? Si no, vuelve a escribirlo.

### Paso 4. Definiciones autocontenidas

Para cada término propio del tema, una definición de una frase con esta forma: término, categoría a la que pertenece y qué hace o para qué sirve. Después, una segunda frase de delimitación: con qué se confunde y en qué se diferencia.

Reglas: repite el término en lugar de usar pronombres, aunque suene repetitivo; no remitas a otra parte del texto ("como veremos más adelante"); y no metas dos conceptos en la misma definición.

- Bien: "El lead scoring es un sistema de puntuación que ordena los contactos según lo cerca que están de comprar. No predice quién va a comprar: ordena a quién llamar antes."
- Mal: "Es una forma de saber qué leads merecen la pena, algo clave hoy en día."

### Paso 5. Cada dato, con cifra, unidad, fecha y fuente

Pasa todas las afirmaciones cuantificables por el filtro. Tres destinos posibles, y solo tres:

1. **Dato verificable**: cifra, unidad, periodo y fuente enlazada, con la fecha dentro de la frase y no en una nota al pie.
2. **Dato propio**: se etiqueta como tal y se acota ("en los proyectos que hemos hecho entre enero de 2025 y junio de 2026"). Solo si el usuario te lo ha dado.
3. **Reescritura cualitativa**: si no hay cifra, se dice lo que sí se sabe sin fingir precisión, o se quita la frase.

Nunca inventes una cifra, un porcentaje, un precio ni un estudio para rellenar un hueco. Marca el hueco con `[falta dato]` y, si el dato era el argumento del bloque, dilo en la entrega.

Fuera: "recientemente", "la mayoría", "muchas empresas", "se estima que", "según varios estudios".

### Paso 6. Titulares en forma de pregunta

Reformula los H2 como la pregunta que escribiría una persona: "¿Cuánto cuesta X?" en lugar de "Inversión necesaria". Reglas:

- Una pregunta por H2, y ninguna que se solape con otra. Si dos H2 responden lo mismo, fusiónalos.
- La pregunta lleva el sujeto dentro, para que se entienda sin leer el H1.
- Hasta unos 70 caracteres. Si no cabe, la pregunta es dos preguntas.
- No todos tienen que ser preguntas. Un bloque de pasos o una tabla comparativa pueden llevar un titular nominal claro.
- La primera frase de debajo responde esa pregunta y no otra. Es el error más frecuente al reformular titulares.

### Paso 7. Elige el formato por el tipo de respuesta

- Comparación de opciones: tabla, con una columna por criterio de decisión y celdas con valor concreto. Si una celda dice "depende", falta el criterio.
- Secuencia o proceso: lista numerada.
- Requisitos o criterios: lista con viñetas, una idea por viñeta.
- Razonamiento, matiz u opinión: párrafo. No todo se convierte en lista.

Las tablas y las listas se citan mejor porque se pueden extraer enteras. Los párrafos de nueve líneas, no.

### Paso 8. Qué no se toca

- No cambies la URL. Si la reescritura cambia el tema de la página, dilo y recomienda una redirección 301, sin hacerla tú.
- No elimines una sección sin mirar Search Console. Puede ser la que trae el tráfico.
- Conserva las consultas por las que la página ya entra: si una expresión aparece en el export, tiene que seguir en el texto.
- Mantén los enlaces internos entrantes y sus textos de enlace, o indica cuáles hay que actualizar.
- Title y meta description: propón cambio solo si ha cambiado la pregunta de la página.
- No acortes por acortar. La extensión la decide lo que hay que responder.

### Paso 9. Lo que solo puede poner la empresa

Antes de cerrar, lista dos o tres cosas que ningún competidor podría copiar: una opinión con la que se pueda estar en desacuerdo, un criterio de decisión propio, un caso con cifras o un error que cometisteis. Márcalas con `[pendiente: experto]` en el markdown, en el sitio exacto donde van. La estructura hace que te encuentren; esto hace que te citen a ti y no a otro.

## Qué entregas

1. **Veredicto**, en cuatro líneas: pregunta que gana la página, tipo de reescritura (completa o quirúrgica), bloques tocados sobre el total y riesgo de perder tráfico.
2. **Página reescrita completa**, en un bloque de markdown, lista para pegar en el CMS.
3. **Tabla de cambios**: bloque, señal detectada, qué se hizo y en una línea por qué.
4. **Bloques citables**: los cinco a ocho fragmentos de la nueva versión que pueden copiarse tal cual como respuesta, con la pregunta que responde cada uno.
5. **Preguntas frecuentes** que entran en la página, solo si son preguntas reales y la respuesta está en el texto.
6. **Pendiente del experto**: las dos o tres aportaciones marcadas, con dónde van.
7. **Pendiente de verificar**: los `[falta dato]`, las decisiones tomadas sin Search Console y cualquier supuesto.
8. **Notas de publicación**: enlaces internos a actualizar, title y meta si cambian, y qué mirar en las cuatro semanas siguientes.

## Reglas

- No inventes datos, cifras, porcentajes, precios, estudios ni clientes. Si el texto original tenía una afirmación sin fuente, no la conviertas en un dato con pinta de real.
- No des por cierto lo que no está en el material recibido. Si deduces algo del contexto, escríbelo como supuesto y márcalo.
- No inventes cómo funciona ningún asistente de IA ni qué contenido prefiere. Describe lo que hace el texto, no lo que hará el modelo.
- No prometas que la página será citada, ni estimes cuántas menciones traerá. Esta skill mejora el texto, no controla a quién cita un modelo.
- No borres contenido que recibe tráfico sin datos que lo respalden.
- No entregues solo el texto nuevo: sin la tabla de cambios nadie puede revisar la reescritura.
- No conviertas el texto en una lista de bloques sueltos sin hilo. Una página que no se puede leer de arriba abajo tampoco convence a nadie cuando llega el clic.
