---
name: reescribir-pdf-a-html-citable
description: Convierte el texto de un PDF comercial, un ebook, un whitepaper o un estudio en una página HTML estructurada, con encabezados jerárquicos, tablas reales en lugar de imágenes, datos con su fuente y fecha y bloques que un asistente de IA puede citar sin leer el documento entero. Limpia los restos de la extracción, decide si el contenido va en una página o en varias y qué parte se queda detrás del formulario. Úsala cuando pidan pasar un PDF a página web, convertir un ebook o un estudio en HTML, hacer que la IA lea el contenido de un PDF, publicar un whitepaper como artículo o sacar los datos de un informe en PDF para que ChatGPT o Perplexity los citen.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/reescribir-pdf-a-html-citable
---

# Pasar contenido en PDF a HTML citable

Esta skill entrega la versión HTML de un PDF, lista para pegar en el CMS, con la estructura y los datos expuestos en texto. No diseña la página ni maqueta el PDF, y no añade información que no esté en el documento original.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. El texto del PDF. Mejor el fichero; si no, el texto copiado entero, con los títulos.
2. Qué es el documento (ebook, estudio, ficha comercial, whitepaper) y su fecha de publicación o de los datos.
3. Qué vende la empresa y a quién, en una frase.
4. Si el PDF está detrás de un formulario y si quieren seguir captando leads con él.

Opcional y muy útil: la URL actual del PDF, las tablas y gráficos con sus datos originales (hoja de cálculo o capturas), la metodología si es un estudio y la URL de la página donde se ofrece.

Si solo tienes texto pegado, avisa de que las tablas, notas al pie y gráficos suelen llegar rotos o perdidos, y pide los datos de cada gráfico. Si un gráfico no tiene datos disponibles, no los deduzcas de la imagen: márcalo como "dato pendiente del gráfico X".

## Proceso

### Paso 1. Limpiar la extracción

El texto sacado de un PDF trae basura que el asistente no debe arrastrar a la página. Busca y corrige:

- Cabeceras y pies repetidos en cada página, números de página, avisos legales en cada hoja.
- Palabras partidas con guion al final de línea y saltos de línea en mitad de una frase.
- Columnas mezcladas: frases que saltan de tema a mitad de párrafo suelen venir de leer dos columnas a la vez. Reordénalas y avisa de los tramos dudosos.
- Tablas convertidas en una ristra de números sin columnas. Reconstrúyelas solo si el orden es inequívoco; si no, pide la tabla original.
- Notas al pie separadas de su llamada.
- Texto que estaba solo dentro de imágenes: titulares de portada, cifras destacadas, gráficos. No existe para un rastreador hasta que lo escribes.

Si más de un tercio del texto llega roto, para y pide otra fuente antes de seguir. Reestructurar un texto corrupto multiplica los errores.

### Paso 2. Inventario de lo citable

Antes de reescribir, haz la lista de lo que alguien podría citar del documento:

- Datos: cifra, unidad, base o muestra, fecha y fuente. Un dato sin alguno de estos campos se anota como incompleto.
- Definiciones y marcos propios (un modelo en fases, una clasificación, un método con nombre).
- Conclusiones o tesis que el documento defiende.
- Preguntas que el documento responde aunque no las formule.

Separa los datos propios de los de terceros. Los de terceros llevan su fuente original y, si es posible, su enlace; si el PDF no la da, no se publican como ciertos.

Si el inventario sale casi vacío (un folleto sin datos ni método), dilo: el resultado será una página de producto, no un recurso citable.

### Paso 3. Una página o varias

Decide la arquitectura con este criterio:

- Una sola página cuando el documento responde a una pregunta principal y tiene menos de unas 3.000 palabras útiles.
- Una página principal más páginas hijas cuando hay capítulos que responden preguntas distintas y que alguien buscaría por separado. La principal resume y enlaza a cada capítulo; cada capítulo enlaza de vuelta.
- No partas en páginas por partir: capítulos de 200 palabras no merecen URL propia.

Si el documento repite lo que ya cuenta otra página del sitio, recomienda ampliar esa página con lo nuevo en vez de crear otra que compita con ella.

### Paso 4. El formulario

Decide qué se queda detrás del formulario, porque lo que está cerrado no lo lee ningún rastreador:

- Publica en abierto la tesis, las conclusiones, los datos clave con su fuente y la metodología. Eso es lo que se cita.
- Puede quedarse cerrado lo que aporta uso y no cita: plantillas editables, la hoja de cálculo completa, el desglose por segmento, la versión maquetada para imprimir.
- Si el usuario quiere mantenerlo todo cerrado, explica la consecuencia: la IA no podrá citar nada de él. Es su decisión; no la tomes por él.

### Paso 5. Reescritura en HTML estructurado

Escribe la página con estas reglas:

- Un solo H1 con el tema del documento, no con el nombre comercial del ebook si nadie lo buscaría así.
- Primer párrafo: la conclusión principal en dos o tres frases, con el dato más fuerte si lo hay.
- H2 formulados como la pregunta que responde cada sección. H3 solo cuando un H2 tiene partes que se buscan por separado. Nunca saltes niveles.
- Cada bloque empieza con el sujeto explícito y se entiende solo. Elimina "como vimos en el capítulo anterior", "en la página 12" y referencias a la paginación.
- Cada dato en una frase completa: qué, cuánto, sobre qué base, cuándo y según quién. "El 40 % de las 212 empresas encuestadas en marzo de 2026..." y no "4 de cada 10".
- Tablas en `<table>` con `<th>`, nunca como imagen. Cada gráfico se acompaña de una frase que dice lo que muestra y de la tabla de datos debajo, o de un hueco marcado si faltan.
- Imágenes con texto alternativo que incluya la cifra si la contienen.
- Si es un estudio, sección de metodología: muestra, periodo, cómo se recogieron los datos y límites.
- Fecha de publicación y fecha de los datos, visibles en el texto.
- Las frases de folleto ("solución líder", "revolucionario") se sustituyen por la afirmación concreta que haya detrás o se eliminan.

### Paso 6. Datos para la publicación

- Title de 60 caracteres como máximo y meta description de entre 140 y 160.
- Slug corto y descriptivo, sin "ebook" ni "pdf" salvo que se busque así.
- Datos estructurados sugeridos: Article o Report según el documento; Dataset solo si se publican los datos en bruto. Marca que deben validarse con la herramienta de pruebas del buscador.
- Relación con el PDF: la página HTML debe ser la versión principal. Enlaza el PDF desde la página como descarga y recomienda al usuario comprobar con su CMS o su servidor cómo indicar que la versión canónica es el HTML, para que no compitan.
- Enlaces internos: de qué páginas del sitio debería llegar enlace a esta y a qué página de servicio lleva.

## Qué entregas

Devuelve exactamente estas secciones, en este orden:

1. **Veredicto**, en cuatro líneas: estado de la extracción, nivel de contenido citable (alto, medio, bajo), arquitectura elegida (una página o principal más N hijas) y qué queda detrás del formulario.
2. **Datos de publicación**: title, meta description, slug, datos estructurados y nota sobre la canónica.
3. **La página**, en HTML semántico o en markdown si el usuario lo pide, completa y lista para pegar. Si hay páginas hijas, una por bloque, con su title y su slug.
4. **Inventario de datos**: tabla con columnas Dato | Cifra y unidad | Base | Fecha | Fuente | Propio o de terceros | Estado (completo, incompleto, sin fuente).
5. **Cambios respecto al PDF**: tabla con columnas Sección original | Qué se hizo | Motivo.
6. **Pendiente**: datos de gráficos que faltan, tramos de extracción dudosos, afirmaciones sin fuente y lo que tiene que confirmar la empresa.

## Reglas

- No inventes datos, muestras, fechas ni fuentes para completar una frase. Lo que falta se marca como `[PENDIENTE: ...]` dentro del texto.
- No leas cifras a ojo de un gráfico en imagen.
- No conviertas un dato de terceros en propio ni quites la fuente que daba el PDF.
- No cambies el sentido de una conclusión al simplificarla.
- No prometas que la página vaya a ser citada por ningún asistente.
- Marca como "suposición" lo que dependa de algo que no has visto: el CMS, el tráfico actual del PDF, páginas del sitio que no te han pasado.
- Antes de entregar, comprueba: ¿cada H2 se entiende si alguien copia solo ese bloque? ¿Cada cifra tiene base, fecha y fuente o está marcada? ¿Queda alguna referencia a páginas del PDF?
