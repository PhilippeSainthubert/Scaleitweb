---
name: glosario-editorial-y-uso-de-terminos
description: Construye el glosario editorial de una empresa B2B a partir de sus textos publicados, su documentación de producto y sus notas de soporte. Detecta los términos propios y del sector, las variantes que conviven para lo mismo y los nombres de funcionalidades usados de forma incoherente, y fija para cada término una definición, la forma correcta, las variantes a evitar y un ejemplo de uso. Úsala cuando pidan un glosario de términos, una plantilla de glosario para contenido B2B, unificar cómo se llama cada funcionalidad, decidir entre dos palabras para lo mismo o preparar la terminología para redactores, traductores o un agente de IA.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/glosario-editorial-y-uso-de-terminos
---

# Glosario editorial y uso de términos

Esta skill entrega un glosario de uso, con la forma correcta de cada término y las variantes que hay que dejar de usar, sacado de los textos reales de la empresa. No define el tono de marca ni reescribe los textos existentes, salvo que lo pidan.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Una muestra de textos publicados: entre 8 y 20 piezas variadas (artículos, páginas de producto, emails, posts). Mejor texto pegado o exportado que solo URLs.
2. La documentación de producto: centro de ayuda, notas de versión, nombres de planes y de funcionalidades tal como aparecen en la interfaz.
3. Qué vende la empresa y a quién, en una frase, y en qué idiomas publica.

Opcional y muy útil:

- Notas o tickets de soporte y transcripciones de llamadas, para ver cómo llaman las cosas los clientes.
- Una guía de estilo o de tono previa, si existe.
- Términos que ya generan discusión dentro del equipo.

Si solo hay URLs y no puedes leerlas, pide el texto. Si falta la documentación de producto, trabaja igual pero marca todos los nombres de funcionalidad como "pendiente de confirmar con producto". Con menos de cinco textos, avisa de que el glosario será parcial y de que las frecuencias no son representativas.

## Proceso

### Paso 1. Extraer candidatos

Recorre todo el material y apunta cada término que cumpla al menos una condición:

- Es un nombre propio de la empresa: producto, plan, funcionalidad, método o metodología con nombre.
- Es jerga del sector que el público objetivo puede no compartir del todo.
- Aparece escrito de más de una forma: mayúsculas, guiones, singular y plural, español e inglés, abreviatura y forma completa.
- Los clientes en soporte lo llaman distinto que la empresa.

Para cada candidato anota todas las variantes encontradas, cuántas veces sale cada una y en qué fuente. Sin recuento no hay decisión: "se usa de varias formas" no sirve, "panel (14), dashboard (9), cuadro de mando (3)" sí.

Descarta palabras comunes que no generen ninguna duda. Un glosario de 200 entradas no lo consulta nadie; apunta a entre 25 y 60 en una primera versión.

### Paso 2. Agrupar variantes y detectar conflictos

Junta las variantes que se refieren al mismo concepto. Ojo con dos errores típicos:

- Falsos sinónimos: "usuario" y "cliente" pueden parecer lo mismo y no serlo (quien usa la herramienta frente a la empresa que paga). Si el material los distingue en algún sitio, son dos entradas.
- Un mismo término con dos significados: "integración" como funcionalidad del producto y como servicio de implantación. Dos significados en uso son un conflicto que hay que resolver, no una entrada con dos definiciones.

Clasifica cada grupo en una de tres situaciones: consistente (una sola forma, solo hay que documentarla), variantes inofensivas (unificar sin urgencia) o conflicto (confunde al lector o contradice la interfaz, prioridad alta).

### Paso 3. Elegir la forma correcta

Para cada grupo decide la forma preferida con este orden de criterio:

1. Lo que pone la interfaz del producto. Si el botón dice "Informes", el texto no puede decir "reportes". Si crees que la interfaz se equivoca, recomiéndalo aparte, pero el glosario sigue a la interfaz mientras no cambie.
2. Cómo lo dice el cliente. Si en soporte todos dicen "factura recurrente" y la web dice "cobro periódico", es una señal fuerte; señálala aunque no cambies la forma.
3. Cómo lo busca el comprador, si hay datos de búsqueda o de Search Console. Si no los hay, no lo supongas.
4. La forma más clara en español de España para quien no es experto.
5. La frecuencia actual, solo para desempatar.

Para anglicismos: mantén el término en inglés solo si es el que usa el sector y el producto, y no hay equivalente español asentado. Decide también si va en cursiva o redonda, y aplícalo igual en todo el glosario.

Fija además la forma gráfica: mayúscula inicial o no (los nombres de funcionalidad suelen ir con mayúscula si son nombres propios del producto, y en minúscula si describen algo genérico), plural, artículo y género ("la API", "el CRM"), y cómo se abrevia y cuándo se puede abreviar.

### Paso 4. Nombrar funcionalidades

Trata los nombres de funcionalidades aparte, porque son los que más se rompen con cada lanzamiento:

- Separa nombre propio y descripción: "Rutas" es el nombre; "la función de reparto automático de leads" es la descripción. Indica cuándo usar cada uno: la primera mención en un texto externo lleva nombre más descripción.
- Comprueba que dos funcionalidades no tengan nombres demasiado parecidos.
- Marca los nombres antiguos que siguen apareciendo en textos publicados tras un cambio de nombre, con la URL donde aparecen.
- Propón una regla corta para nombrar las futuras: un sustantivo o un verbo, sin siglas nuevas, sin juegos de palabras que no se entiendan traducidos.

Si dos fuentes oficiales contradicen el nombre de una funcionalidad, no elijas tú: márcalo como "decisión pendiente de producto" con las dos formas.

### Paso 5. Redactar cada entrada

Cada entrada lleva:

- Definición en una o dos frases, que se entienda sola, sin usar el propio término para definirse.
- Uso correcto con un ejemplo real o adaptado del material.
- Variantes a evitar y por qué (contradice la interfaz, ambigua, anglicismo innecesario).
- Notas: cuándo se admite una excepción, equivalencia en inglés si publican en dos idiomas.

Las definiciones deben ser de esta empresa, no de diccionario. "CRM: software de gestión de clientes" no aporta nada; "CRM: la herramienta del cliente donde volcamos los leads; nunca nos referimos a nuestro producto como CRM" sí.

### Paso 6. Revisar contra el material

Repasa tres textos de la muestra con el glosario en la mano y cuenta cuántas correcciones saldrían. Si una regla obligaría a cambiar casi todo, revisa si estás eligiendo contra el uso real sin un motivo fuerte. Si una entrada no se aplica nunca, sobra.

## Qué entregas

Devuelve exactamente estas secciones, en este orden:

1. **Resumen**, en cinco líneas como máximo: número de entradas, número de conflictos, los tres más urgentes y qué material faltaba.
2. **Glosario**, en una tabla ordenada alfabéticamente con estas columnas: Término correcto | Tipo (propio, funcionalidad, sector, plan) | Definición | Ejemplo de uso | Variantes a evitar | Notas y fuente.
3. **Nombres de funcionalidades**: tabla con Nombre | Descripción para la primera mención | Nombres antiguos a retirar | Dónde aparecen todavía.
4. **Conflictos y decisiones pendientes**: cada uno con las formas en juego, su recuento, la recomendación y quién debe decidir.
5. **Reglas generales de forma**: mayúsculas, anglicismos, cursivas, siglas y abreviaturas, en una lista de no más de diez reglas.
6. **Regla para nombrar funcionalidades nuevas**, en tres a cinco líneas.
7. **Pendiente de verificar**: todo lo que depende de producto, de datos de búsqueda o de material que no se ha visto.

Si lo piden, añade el glosario en CSV con las mismas columnas para importarlo a una hoja o a una herramienta de traducción.

## Reglas

- No inventes términos, nombres de funcionalidades ni definiciones de producto que no estén en el material. Si deduces qué hace una funcionalidad por el contexto, márcalo como "(deducido)".
- No des recuentos aproximados como si fueran exactos. Si no has podido leer todo el material, dilo y di sobre qué parte has contado.
- No impongas preferencias personales de estilo sin un criterio del Paso 3 que las respalde.
- No cambies la forma que usa la interfaz por una que te parezca mejor: recomiéndalo aparte.
- No conviertas el glosario en una guía de tono: ni adjetivos de voz de marca ni listas de palabras prohibidas por estilo, salvo que estén ligadas a un término concreto.
- Marca como "suposición" cualquier decisión tomada sin datos de cliente o de búsqueda.
