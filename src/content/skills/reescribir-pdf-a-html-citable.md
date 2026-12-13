---
title: "Skill para pasar un PDF a página web que la IA pueda leer"
description: "Skill que convierte un ebook, un estudio o un PDF comercial en una página HTML con encabezados, tablas y datos con fuente que la IA puede leer y citar."
nombre: "Pasar contenido en PDF a HTML citable"
tema: geo
pubDate: 2026-12-13
necesita:
  - "El PDF o su texto completo"
  - "Tipo de documento y fecha de los datos"
  - "Qué vende la empresa y a quién"
  - "Si el PDF está detrás de un formulario"
  - "Datos de los gráficos y metodología, si los tienes"
entrega: "La página HTML completa lista para pegar en el CMS, con title, meta y datos estructurados, más el inventario de datos con su fuente, la tabla de cambios respecto al PDF y la lista de pendientes."
herramientas: ["PDFs propios", "CMS", "Estructura de encabezados"]
preguntas:
  - p: "¿La IA no puede leer directamente un PDF?"
    r: "Algunos rastreadores leen PDFs, pero el texto llega sin jerarquía clara, con tablas rotas y gráficos que son solo imagen. Y si el PDF está detrás de un formulario, no lo lee nadie. Una página HTML bien estructurada elimina esas dudas."
  - p: "¿Pierdo los leads si publico el contenido en abierto?"
    r: "No tiene por qué. La skill propone abrir lo que se cita (tesis, datos clave, metodología) y dejar detrás del formulario lo que aporta uso, como plantillas, la hoja de cálculo completa o el desglose por segmento. La decisión final es tuya."
  - p: "¿Qué pasa con los datos que solo están en gráficos?"
    r: "La skill no los lee a ojo de la imagen. Te pide los datos originales y, si no los tienes, deja el hueco marcado en el texto para que nadie publique una cifra aproximada como si fuera exacta."
---

Esta skill toma un PDF comercial, un ebook, un whitepaper o un estudio y lo convierte en una página web que la IA puede leer y citar: encabezados con jerarquía, tablas en HTML, cada dato con su base, su fecha y su fuente, y bloques que se entienden solos. Compensa cuando tienes contenido con datos o método propio encerrado en un PDF, muchas veces detrás de un formulario, y nunca aparece en las respuestas de ChatGPT, Perplexity o los buscadores con IA.

No maqueta el documento ni añade información nueva. Trabaja con lo que ya dice el PDF y marca lo que falta.

## Para qué sirve

Muchas empresas B2B ponen su mejor contenido en PDFs: el estudio anual del sector, la guía larga, el informe con encuestas propias. Es justo el tipo de material que un asistente de IA querría citar, y justo el formato que peor lo pone fácil. El texto de los gráficos es una imagen, las tablas pierden sus columnas al extraerse, las conclusiones dependen de "como vimos en la página 8" y, si hay que dejar el email para descargarlo, ningún rastreador llega a verlo.

Hecho a mano, el paso a web suele fallar de tres formas. La primera es pegar el texto tal cual sale del PDF, con guiones partidos, cabeceras repetidas y columnas mezcladas. La segunda es publicarlo todo en una sola página enorme cuando había capítulos que respondían preguntas distintas. La tercera es dejar las cifras clave dentro de imágenes porque "ya estaban en el diseño".

Con un prompt suelto aparece un problema peor: el asistente rellena. Lee un gráfico y se inventa los valores, quita la fuente de un dato de terceros o redondea una muestra. El resultado se lee mejor y es menos fiable que el original.

## Cómo trabaja

El orden va de lo que no se ve a lo que se publica.

Primero limpia la extracción: cabeceras, números de página, palabras partidas, columnas mezcladas, notas al pie sueltas y texto que solo existía en imágenes. Si más de un tercio llega roto, para y pide otra fuente, porque reestructurar un texto corrupto multiplica los errores.

Después hace el inventario de lo citable: datos con cifra, base, fecha y fuente, definiciones y marcos propios, conclusiones. Ese inventario decide si el documento da para un recurso citable o es, en el fondo, una ficha de producto.

Con eso decide la arquitectura (una página o una principal con páginas hijas) y qué parte queda en abierto y cuál detrás del formulario. Solo entonces reescribe: H2 como preguntas, sujeto explícito en cada bloque, tablas reales, metodología visible y ninguna referencia a la paginación. Al final prepara title, meta, datos estructurados sugeridos y la relación con el PDF, para que las dos versiones no compitan. El razonamiento detrás de esas reglas de escritura está en [cómo escribir contenido que la IA pueda citar](/blog/escribir-para-que-la-ia-te-cite).

## Un ejemplo

```text
Usa la skill de pasar contenido en PDF a HTML citable.

Te adjunto nuestro estudio anual sobre compras de software en
empresas industriales, publicado en octubre de 2026. Vendemos un
ERP para fabricantes medianos en España. Ahora está detrás de un
formulario y queremos seguir captando leads con él.

También te paso la hoja de cálculo con los datos de los gráficos
y el apartado de metodología de la encuesta.
```

Devuelve un veredicto de cuatro líneas sobre el estado del texto, el nivel de contenido citable, la arquitectura y el reparto entre abierto y cerrado. Después, los datos de publicación, la página completa en HTML lista para pegar, una tabla con cada dato y su fuente marcado como completo, incompleto o sin fuente, la tabla de cambios respecto al PDF y la lista de pendientes: gráficos sin datos, tramos dudosos de la extracción y afirmaciones que la empresa tiene que confirmar.

## Cuándo no usarla

Si la página ya existe en la web y lo que quieres es mejorarla, la skill adecuada es [reescribir una página para ser citada](/skills/reescribir-pagina-citable). Si el PDF es un folleto comercial sin datos ni método, la skill te lo dirá, pero el trabajo real será una página de producto, no un recurso citable. Si tu web carga el contenido con JavaScript y los rastreadores no lo ven, el problema es técnico y conviene revisarlo antes con la [comprobación de contenido visible sin JavaScript](/skills/render-visible-para-modelos). Y si lo que necesitas es construir el estudio desde cero con tus datos internos, esta skill no lo hace: parte de un documento que ya existe.
