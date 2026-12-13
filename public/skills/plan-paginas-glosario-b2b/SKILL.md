---
name: plan-paginas-glosario-b2b
description: Convierte una lista de términos del sector y del vocabulario del producto en el plan de un glosario SEO para una web B2B. Fusiona sinónimos, comprueba qué términos tienen demanda e intención de definición, descarta los que ya cubre otra página, decide cuáles merecen entrada propia, define la plantilla de cada entrada y el enlazado hacia las páginas comerciales. Úsala cuando pidan crear un glosario SEO, páginas de definición, un diccionario de términos del sector, entradas "qué es X" para la web o un glosario que lleve tráfico a las páginas de servicio o producto.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/plan-paginas-glosario-b2b
---

# Plan de glosario y páginas de definición

Esta skill entrega el plan de un glosario: qué entradas crear, con qué estructura, en qué orden y cómo enlazan con las páginas que venden. No redacta todas las entradas ni decide la terminología editorial interna de la empresa.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Lista de términos candidatos: los del sector y los del producto o servicio. Sirve en bruto, con repeticiones.
2. Qué vende la empresa y a quién, en una frase.
3. Sitemap o lista de URLs del sitio, indicando cuáles son páginas comerciales (servicio, producto, solución, precios).
4. País e idioma del público.

Opcional y muy útil:

- Export de keyword research con volumen o, mejor, consultas de Search Console.
- Preguntas reales de clientes o de ventas donde aparezcan esos términos.
- Si ya existe un glosario, su lista de entradas con sus URLs.

Si falta la lista de términos, no inventes una: propón sacarla de las páginas comerciales y de las preguntas de clientes, y pide que la confirmen. Si no hay datos de demanda ni búsqueda web, dilo al principio, trabaja con criterio comercial y marca la columna de demanda como "pendiente de verificar".

## Proceso

### Paso 1. Limpiar y clasificar la lista

Agrupa variantes del mismo concepto: siglas y forma desarrollada, singular y plural, inglés y español. Elige como forma principal la que usa el comprador al buscar, no la que usa el equipo internamente. Si no sabes cuál busca, déjalo pendiente.

Clasifica cada término en uno de estos tipos:

- Concepto del sector: lo usa el comprador aunque no te conozca.
- Categoría de producto: el nombre genérico de lo que vendes.
- Nombre propio de funcionalidad: el nombre que tu empresa da a una función.
- Jerga interna: solo la usa el equipo.

Los nombres de funcionalidad rara vez tienen búsqueda fuera de los clientes: su sitio es la página de producto o la documentación, no el glosario. La jerga interna se descarta. Error típico: llenar el glosario con el vocabulario de la casa porque es lo que hay a mano.

### Paso 2. Demanda e intención

Para cada término agrupado, mira si aparece en el export o en Search Console, sobre todo en forma de pregunta ("qué es", "significado", "diferencia entre"). No pongas números si no los tienes.

Después mira qué gana en los resultados de búsqueda:

- Dominan definiciones cortas o glosarios: hay intención de definición. Candidato a entrada.
- Dominan guías largas: la consulta pide un artículo, no una entrada de 300 palabras. Recomienda artículo.
- Dominan páginas de proveedores, herramientas o precios: la búsqueda es comercial. Esa keyword es para una página comercial, no para el glosario.
- Domina una marca: es navegacional, descarta.

Si dudas entre glosario y página comercial, gana la comercial. Un glosario que posiciona por la consulta con la que vendes le quita el sitio a la página que convierte.

### Paso 3. Cruce con el sitio

Revisa el sitemap y, si lo tienes, las consultas por URL de Search Console:

- Si un artículo ya define el término y recibe impresiones por esa consulta, no crees entrada. Como mucho, una definición breve en la página índice que enlace al artículo.
- Si una página comercial recibe las impresiones de "qué es X", la entrada se puede crear, enlazando a esa página y vigilando después que no se pisan.
- Si ya hay un glosario, compara entrada a entrada: ampliar lo que existe antes que duplicarlo.

### Paso 4. Decidir qué entrada lleva página propia

Puntúa cada término de 1 a 3 en relación con la venta: 3 si quien lo busca está cerca de necesitar lo que vendes, 1 si es cultura general del sector.

Luego pregunta qué puede decir la empresa que no diga un diccionario: un ejemplo de su trabajo, cómo se aplica en el sector concreto del cliente, un error habitual que ve, un dato propio, la diferencia con un término que se confunde. Cuenta cuántos de esos elementos hay.

Decisión:

- Entrada con URL propia: relación con la venta de 2 o 3, señal de demanda o pregunta real de clientes, y al menos dos elementos propios.
- Definición dentro de la página índice, sin URL propia: el término importa para entender el resto, pero no hay nada propio que contar.
- Artículo: la intención pide profundidad (paso 2).
- Descartar: relación 1 y sin demanda, o término que ya cubre otra página.

Error típico: cientos de entradas de dos párrafos generadas en serie. Son páginas finas que nadie enlaza.

### Paso 5. Plantilla de la entrada

Define una plantilla fija, con bloques que se omiten si no hay nada que poner:

1. Definición de una o dos frases que se entienda sola, con el término como sujeto explícito. Es el bloque que copia un buscador o un asistente de IA.
2. Por qué le importa al comprador objetivo, en su contexto.
3. Cómo funciona o un ejemplo concreto, a ser posible de la experiencia de la empresa.
4. Diferencia con el término con el que se confunde, si existe.
5. Errores frecuentes o qué mirar.
6. Términos relacionados (enlaces laterales).
7. Siguiente paso: un enlace contextual a la página comercial, en una frase, sin bloque publicitario.

H1 con el término. Title con el término al principio y la forma de la búsqueda ("Qué es X" si es lo que se busca). URL corta, tipo `/glosario/termino`. Para datos estructurados, DefinedTerm dentro de un DefinedTermSet describe bien la página; que el usuario compruebe en la documentación de su buscador si genera algún resultado enriquecido, y no cuentes con ello. La extensión la decide lo que hay que responder.

### Paso 6. Arquitectura y enlazado

La página índice agrupa las entradas por tema y añade orden alfabético cuando ya no caben en una pantalla. Se enlaza desde el pie o desde recursos.

Reglas de enlazado:

- Cada entrada enlaza a una sola página comercial principal: la que resuelve el problema que el término describe. Si no hay ninguna relacionada, no fuerces el enlace.
- Cada entrada enlaza a dos o cuatro entradas hermanas.
- Las páginas comerciales y los artículos enlazan a la entrada la primera vez que usan el término, no en cada mención.
- El texto del enlace hacia el glosario es el término. El texto hacia la página comercial describe lo que ofrece, y nunca es el mismo texto que usas para enlazar a la entrada.

### Paso 7. Lotes y mantenimiento

Ordena las entradas aprobadas por relación con la venta, luego por demanda, luego por cuánto material propio hay. Propón un primer lote pequeño que se pueda escribir bien y medir antes de seguir. Asigna a cada entrada un responsable de revisión técnica y una fecha de revisión: los términos de producto y normativa cambian.

## Qué entregas

Devuelve exactamente estas secciones, en este orden:

1. **Veredicto**, en tres o cuatro líneas: cuántos términos entraron, cuántas entradas con página propia, cuántas definiciones en índice, cuántos artículos y cuántos descartes, y si el glosario merece la pena o no.
2. **Tabla de términos**, con columnas: Término principal | Variantes fusionadas | Tipo | Demanda | Intención en resultados | Página existente que lo cubre | Relación con la venta (1-3) | Elementos propios | Decisión | Lote.
3. **Fichas del primer lote**, una por entrada: title, H1, URL, definición propuesta de una o dos frases, bloques de la plantilla que lleva, material propio que hay que pedir al equipo, entradas hermanas y página comercial de destino.
4. **Plantilla de entrada**, con los bloques y una línea de instrucción para cada uno.
5. **Mapa de enlaces**: tabla Origen | Destino | Texto del enlace | Dónde va.
6. **Arquitectura**: estructura de la página índice, URLs y desde dónde se enlaza.
7. **Pendiente de verificar**: todo lo que depende de datos o resultados de búsqueda que no viste.

## Reglas

- No inventes volúmenes de búsqueda, dificultades ni posiciones. Sin datos, la celda dice "pendiente de verificar".
- No escribas definiciones de términos técnicos, legales o normativos como ciertas si no salen del material del usuario: márcalas "borrador, validar con el equipo".
- No inventes ejemplos de clientes ni datos propios. Si no los hay, la ficha dice qué pedir.
- No propongas entradas de glosario por consultas comerciales que corresponden a una página de servicio o producto.
- No recomiendes crear entradas en serie solo para ganar volumen de páginas.
- Marca toda suposición con "(supuesto)" y explica en una línea en qué se basa.
- No redactes todas las entradas si solo han pedido el plan. Si piden una, usa la plantilla y su ficha.
