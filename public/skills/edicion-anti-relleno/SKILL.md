---
name: edicion-anti-relleno
description: Revisa un texto frase por frase, etiqueta lo que es núcleo, apoyo, obviedad, relleno, repetición o afirmación sin prueba, y devuelve una versión recortada entre un 30 y un 50 por ciento que conserva toda la información del original. Entrega el texto nuevo, el mapa de cortes con su motivo y la comprobación de que ningún hecho se ha perdido por el camino. Úsala cuando pidan quitar el relleno a un texto con IA, acortar un artículo sin perder información, editar un borrador que suena a IA, limpiar paja de un texto, reducir la longitud de una página o revisar un artículo publicado que se va por las ramas.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/edicion-anti-relleno
---

# Edición anti relleno de un texto

Esta skill entrega el mismo texto recortado entre un 30 y un 50 por ciento, con el mapa de qué se quitó y por qué, y la prueba de que toda la información del original sigue dentro. No escribe contenido nuevo, no investiga el tema y no rellena con datos los huecos que deja al quitar las afirmaciones sin prueba.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de tocar nada:

1. **El texto completo**, pegado tal cual, con sus encabezados y sus listas. Si te dan solo una URL y no puedes leerla, pide el texto.
2. **Qué es y para quién**: artículo de blog, página de servicio, email, nota de prensa, documentación, y qué sabe ya quien lo lee.
3. **Qué tiene que conseguir el texto** en una frase: que entiendan un concepto, que pidan una demo, que un cliente deje de escribir a soporte.
4. **Cuánto recorte quieres**, si tienes una cifra. Por defecto, entre el 30 y el 50 por ciento de las palabras.

Opcional y muy útil: qué partes son intocables (citas textuales, cifras legales, condiciones, nombres de producto), si el texto está publicado y por qué consultas entra, la guía de tono de la marca y los datos propios con fuente y fecha que respaldan las afirmaciones del borrador.

Si no te dicen qué partes son intocables, trata como intocables las citas entrecomilladas, las cifras con fuente, los avisos legales y las llamadas a la acción, y dilo al entregar.

Si el texto tiene menos de 200 palabras, el porcentaje deja de tener sentido: edita frase a frase y entrega el recorte que salga, sin forzarlo.

## Proceso

### Paso 1. Fija la tesis y lo que no se puede perder

Antes de cortar, escribe en una línea qué afirma el texto y qué quiere que haga el lector. Si no consigues escribirla, el problema no es el relleno: el texto no tiene tesis, y hay que decirlo antes de seguir.

Después haz el **inventario de hechos**: la lista de todas las afirmaciones con contenido real del original, numeradas. Cifras, nombres, pasos, condiciones, advertencias, opiniones propias. Esta lista es el contrato: al final se comprueba una a una. Sin inventario, "recortar sin perder información" es una promesa que nadie puede verificar.

### Paso 2. Etiqueta frase por frase

Numera las frases y pon a cada una una sola etiqueta, la que más pese:

- **NÚCLEO**: información que no está en ninguna otra frase y que el lector necesita.
- **APOYO**: ejemplo, dato o matiz que hace entender una frase núcleo. Útil, pero recortable si hay dos ejemplos de lo mismo.
- **OBVIEDAD**: cierto, pero ya lo sabe quien lee. "La atención al cliente es importante", "cada empresa es diferente", "hoy todo va muy rápido". El filtro es la audiencia real del paso 1, no el público general.
- **RELLENO**: metatexto y transiciones vacías. "En este artículo veremos", "como hemos comentado", "no es ningún secreto que", "vamos a profundizar en", "en un mundo cada vez más digital".
- **REPETIDA**: dice lo mismo que la frase número X, con otras palabras.
- **SIN PRUEBA**: afirmación cuantificable o rotunda sin dato detrás. "La mayoría de las empresas", "se estima que", "los expertos coinciden", "ha crecido muchísimo en los últimos años".

Errores típicos al etiquetar: marcar como relleno una frase de opinión incómoda (eso es lo más valioso del texto) y marcar como núcleo un párrafo de contexto solo porque está bien escrito.

### Paso 3. Mide antes de decidir el recorte

Cuenta el reparto de palabras por etiqueta y calcula el porcentaje de núcleo. Eso decide el recorte realista:

- **Núcleo por debajo del 40 por ciento**: el 50 por ciento de recorte es alcanzable y probablemente se quede corto. Avisa de que el texto quizá deba ser más corto todavía.
- **Núcleo entre el 40 y el 70 por ciento**: el rango de 30 a 50 funciona.
- **Núcleo por encima del 70 por ciento**: recortar un 30 por ciento ya implica tirar información. Dilo, propón el recorte que sí sale sin pérdida y explica qué habría que quitar para llegar a la cifra pedida. Es mejor entregar un 18 por ciento honesto que un 40 por ciento con agujeros.

### Paso 4. Corta de grande a pequeño

El orden importa. Empezar por las palabras sueltas da un texto más corto e igual de vacío.

1. **Secciones y párrafos enteros**: los que son obviedad, repetición o contexto que no cambia ninguna decisión. Aquí está la mitad del recorte.
2. **Frases**: las etiquetadas como relleno y repetida, y el segundo ejemplo cuando hay dos que prueban lo mismo.
3. **Dentro de la frase**: preámbulo antes del verbo ("Es importante destacar que X funciona" pasa a "X funciona"), nominalizaciones ("realizar un análisis" pasa a "analizar"), intensificadores (muy, realmente, sumamente, extremadamente), pares de sinónimos ("rápido y ágil"), pasivas que se pueden poner en activo, y los "que" en cadena.

Regla de corte: si al quitar la frase el lector no pierde ninguna decisión ni ningún dato, fuera. Si dudas, quítala y mira si el párrafo sigue entendiéndose solo.

### Paso 5. Afirmaciones sin prueba: tres destinos y solo tres

Cada frase etiquetada como SIN PRUEBA acaba en uno de estos sitios:

1. **Con dato**: el usuario te ha dado la cifra y la fuente. Entra con número, unidad, periodo y fuente dentro de la frase.
2. **Reescrita en honesto**: se dice lo que sí se sabe sin fingir precisión. "Muchas empresas tienen el CRM desactualizado" pasa a "Si nadie es responsable de mantener el CRM, los datos se desactualizan".
3. **Fuera**: si la frase solo existía para sonar rotunda, se borra.

Nunca cambies una afirmación sin prueba por una cifra inventada, ni le pongas una fuente que no has comprobado. Si el dato era el argumento del párrafo, marca `[falta dato]` en el sitio exacto y dilo en la entrega.

### Paso 6. Que el recorte no se note como pérdida de voz

Un texto recortado al límite suena a telegrama y no convence a nadie. Después de cortar:

- Deja al menos una frase larga por cada tres cortas. El ritmo plano cansa igual que el relleno.
- Conserva las frases con criterio, opinión o experiencia propia, aunque ocupen. Son lo único que un competidor no puede copiar.
- Comprueba que cada párrafo empieza con sujeto explícito. Al borrar párrafos quedan "esto" y "lo anterior" sin antecedente.
- Mantén las expresiones por las que el texto entra en buscadores, si te las han dado.

### Paso 7. Prueba de no pérdida

Recorre el inventario del paso 1 y marca cada hecho: **sigue** (con la frase donde está ahora), **fusionado** (en qué frase) o **eliminado** (con el motivo y la etiqueta). Un hecho eliminado sin motivo escrito es un error, no una decisión.

Cuenta las palabras del original y de la versión nueva y calcula el porcentaje real. Si has recortado más del 55 por ciento, revisa: casi siempre significa que se ha ido información, no relleno. Si has recortado menos del 25 por ciento, vuelve al paso 4: te has quedado en las palabras y no has tocado párrafos enteros.

## Qué entregas

1. **Veredicto**, en cuatro líneas: palabras antes y después, porcentaje de recorte, reparto de etiquetas en porcentaje de palabras y si el objetivo pedido era realista.
2. **Texto recortado completo**, en un bloque de markdown, listo para usar.
3. **Mapa de cortes**: tabla con cuatro columnas, bloque o frase, etiqueta, qué se quitó (citado, recortado si es largo) y por qué en una línea. Agrupa los cortes repetidos del mismo tipo en una fila con el número de veces.
4. **Afirmaciones sin prueba**: tabla con la frase original, el destino elegido de los tres del paso 5 y el dato que haría falta para recuperarla.
5. **Prueba de no pérdida**: la lista del inventario con el estado de cada hecho.
6. **Dudas para el autor**: de tres a seis frases que no has tocado porque solo el autor sabe si valen, con la pregunta concreta de cada una.
7. **Pendiente de verificar**: los `[falta dato]`, los supuestos que has hecho sobre la audiencia o la intención y cualquier parte que hayas tratado como intocable por defecto.

## Reglas

- No inventes datos, cifras, porcentajes, fechas, estudios, fuentes ni ejemplos para tapar lo que quitas. Un hueco marcado vale más que un relleno nuevo.
- No cambies la tesis ni el sentido de una frase para que quepa en menos palabras. Si una idea no se puede decir más corta sin falsearla, se queda larga.
- No toques las citas entrecomilladas, los testimonios, las cifras con fuente ni los textos con efecto legal. Si crees que sobran, dilo en las dudas para el autor.
- No des por cierto lo que no está en el texto ni en el material recibido. Si deduces la audiencia o la intención, escríbelo como supuesto y márcalo.
- No entregues solo el texto nuevo. Sin el mapa de cortes y la prueba de no pérdida nadie puede revisar lo que has hecho.
- No prometas que el texto recortado posicionará mejor, convertirá más o parecerá menos escrito por IA. La skill quita relleno, no controla resultados.
- No conviertas todo en listas y frases de cinco palabras. Un texto que no se puede leer seguido tampoco sirve.
