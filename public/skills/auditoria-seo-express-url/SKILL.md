---
name: auditoria-seo-express-url
description: Hace una auditoría SEO on-page rápida de una sola URL a partir de su HTML (o de su texto completo) y su keyword objetivo. Revisa title, meta description, indexabilidad, encabezados, cobertura de entidades y términos del tema, enlaces internos y externos, imágenes y datos estructurados, y devuelve una lista priorizada de cambios concretos con el texto nuevo listo para pegar. Trabaja solo con lo que hay en el código, sin inventar métricas. Úsala cuando pidan una auditoría SEO de una página, revisar el SEO on-page de una URL, por qué no posiciona esta página, un checklist SEO de una landing o un artículo, o qué cambiar en una página para una keyword.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/auditoria-seo-express-url
---

# Auditoría SEO express de una página

Esta skill entrega una lista corta y priorizada de cambios on-page para una URL y una keyword, con los textos nuevos escritos. No audita el sitio entero, no mide autoridad ni enlaces externos entrantes y no promete posiciones.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje:

1. **El HTML de la página.** Lo ideal es el código fuente que sirve el servidor (en el navegador, "ver código fuente", no el inspector) y, si es posible, también el HTML renderizado. Si el usuario solo puede pegar el texto, se acepta, pero avisa de qué no podrás revisar.
2. **La keyword objetivo** y, si la hay, una o dos variantes secundarias.
3. **Qué es la página**: servicio, producto, artículo, categoría o landing de campaña, y qué vende la empresa en una frase.
4. **País e idioma** del público.

Opcional y útil: la URL pública, las URLs de dos o tres páginas que ya posicionan para esa keyword (o su texto), y las consultas por las que la página ya recibe impresiones en Search Console.

Si falta la keyword, no empieces: sin ella no hay contra qué auditar. Si solo hay texto y no HTML, haz la auditoría de contenido y encabezados y deja title, meta, enlaces, imágenes y datos estructurados en "no revisable con lo recibido".

## Proceso

### Paso 1. Comprueba que la página puede posicionar

Antes de mirar textos, revisa en el `<head>`:

- `meta name="robots"` o `googlebot` con `noindex` o `nofollow`.
- `link rel="canonical"`: si apunta a otra URL, esta página le está cediendo el sitio a esa otra. Pregunta si es intencionado.
- `hreflang`, si existe: que la versión de este idioma se referencie a sí misma.
- Contenido visible en el código fuente. Si el cuerpo del HTML servido está casi vacío y el texto solo aparece en el renderizado, el contenido depende de JavaScript. Márcalo como riesgo alto: lo que no está en el HTML inicial puede no leerse bien, y muchos rastreadores de IA no ejecutan JavaScript.

Si encuentras un `noindex` o un canonical a otra URL, ponlo el primero de la lista y di que el resto de cambios no sirve hasta resolverlo.

### Paso 2. Intención y encaje de la página

Decide si el tipo de página encaja con la keyword. Una consulta comercial ("software de... precio") rara vez la gana un artículo, y una informacional ("qué es...") rara vez la gana una página de servicio. Si tienes las páginas que ya posicionan, mira qué tipo son; si no, da tu lectura como suposición. Si no encaja, dilo en el veredicto: ningún title arregla una página del tipo equivocado.

### Paso 3. Title y meta description

- **Title**: cuenta los caracteres. Como referencia de trabajo, entre 30 y 60. La keyword o su variante más natural, cerca del principio. Que diga qué es la página, no solo la marca. Una sola etiqueta `<title>`.
- **Meta description**: como referencia, entre 120 y 155 caracteres. Resume lo que la página ofrece de verdad, con algo concreto (para quién, qué incluye). Si está vacía o duplica el title, es un cambio.
- Nada de amontonar keywords ni de prometer cosas que la página no contiene.

Escribe el title y la meta nuevos solo si los actuales fallan en algo concreto. Si funcionan, déjalos y dilo.

### Paso 4. Encabezados

Extrae todos los H1 a H4 en orden y revisa:

- Un H1, que contenga la keyword o una variante natural y coincida con la promesa del title.
- H2 que respondan a las preguntas de quien busca, no títulos genéricos tipo "Nuestros servicios" o "Más información".
- Jerarquía sin saltos (un H4 colgando de un H2) y encabezados que no se usan solo para dar tamaño a un texto.
- Un error frecuente: el logo o el nombre de la empresa como H1 en todas las páginas. Si lo ves, señálalo.

### Paso 5. Cobertura de entidades y términos

No cuentes densidad de keyword: repetirla más no ayuda y un porcentaje objetivo no tiene base. Mira cobertura:

1. Haz una lista de 8 a 15 entidades y términos que una página completa sobre esa keyword debería tratar: conceptos, procesos, herramientas, normas, tipos de cliente, preguntas habituales. Si tienes el texto de las páginas que posicionan, sácala de ahí (lo que aparece en dos o más). Si no, márcala como "lista propuesta, sin contrastar con resultados".
2. Marca cada término como cubierto, mencionado de pasada o ausente.
3. Revisa también la keyword en sí: si aparece en el primer párrafo y si el texto usa sinónimos o la fuerza siempre igual. Si la keyword exacta aparece de forma forzada muchas veces seguidas, recomienda quitar repeticiones.

Los ausentes que cambian una decisión del comprador son cambios de prioridad alta. Los que solo completan, media o baja.

### Paso 6. Enlaces

Lista los enlaces del contenido principal (ignora menú y pie salvo que el usuario pida lo contrario):

- **Internos**: cuántos salen del cuerpo, con qué texto de anclaje. Anclas como "aquí" o "leer más" son un cambio. Si la página es comercial y no enlaza a nada relacionado, o es un artículo y no lleva a ninguna página de servicio, propón dos o tres enlaces con su ancla, siempre a URLs que aparezcan en el HTML o que dé el usuario. Nunca inventes rutas.
- **Externos**: que respalden lo que dice el texto. Mira `rel` solo si hay motivo, como enlaces patrocinados sin marcar.
- Señala `href` vacíos, `#`, rutas de entorno de pruebas o `http://` desde una página `https://`. Si dan error o no, márcalo como "comprobar".

### Paso 7. Imágenes

Para cada `<img>` del contenido:

- `alt`: vacío está bien en imágenes decorativas, mal en las que informan (diagramas, capturas, gráficos). Escribe el alt nuevo describiendo lo que muestra, no repitiendo la keyword.
- Nombres como `IMG_2034.jpg`, `width` y `height` ausentes o `loading="lazy"` en la imagen principal: prioridad baja, y lo de rendimiento se verifica con una herramienta de velocidad.
- Si un texto importante está dentro de una imagen, recomienda pasarlo a HTML.

### Paso 8. Datos estructurados

Busca bloques `application/ld+json` y microdatos:

- Comprueba que el JSON sea válido y que el `@type` corresponda a la página: Article o BlogPosting en un artículo, Service o Product donde toque, BreadcrumbList si hay migas.
- Cada dato del schema tiene que estar visible en la página. FAQPage solo si las preguntas y respuestas están en el texto. Reseñas o valoraciones solo si existen y se muestran.
- Si falta, propón el bloque mínimo con datos sacados de la propia página, y deja como `"PENDIENTE"` lo que no esté (fecha, autor, logo).
- Recomienda pasar el resultado por la herramienta de validación de resultados enriquecidos de Google o por el validador de schema.org antes de publicar.

### Paso 9. Prioriza

Ordena todo con este criterio:

- **Alta**: bloquea o desvía (noindex, canonical, contenido solo en JavaScript, página del tipo equivocado), o falta algo central para la intención (H1 ausente, title sin relación con la keyword, entidades clave ausentes).
- **Media**: mejora clara de relevancia o de clic (meta, H2, enlaces internos, schema incorrecto).
- **Baja**: pulido (nombres de archivo, alt de imágenes secundarias).

Quédate en 15 cambios como máximo. Si hay más, agrupa los repetidos ("12 imágenes sin alt" es un cambio, no doce).

## Qué entregas

1. **Veredicto** en tres líneas: si la página puede posicionar tal como está, si el tipo de página encaja con la intención y cuál es el cambio más importante.
2. **Tabla de cambios**, ordenada por prioridad:

| # | Elemento | Qué hay ahora (cita literal del HTML) | Qué cambiar | Prioridad | Esfuerzo (bajo, medio, alto) |
|---|---|---|---|---|---|

3. **Textos listos para pegar**: title y meta nuevos con caracteres contados, H1 y H2 propuestos, alts nuevos y bloque JSON-LD si aplica.
4. **Cobertura de entidades**: tabla de término, estado (cubierto, de pasada, ausente) y dónde añadirlo.
5. **Lo que se queda como está**, en una o dos líneas, para que nadie lo toque sin motivo.
6. **No revisable o pendiente de verificar**: todo lo que necesita la web en vivo, datos de Search Console o resultados de búsqueda.

Extensión total: lo que quepa en una pantalla y media o dos. Es una auditoría express.

## Reglas

- Cada hallazgo cita el fragmento real del HTML o del texto. Si no lo puedes citar, no es un hallazgo.
- No inventes volúmenes de búsqueda, dificultades, puntuaciones de "SEO score" ni porcentajes de densidad objetivo.
- No des por hecho cómo trata un buscador una etiqueta concreta más allá de lo comprobable. Si dudas, recomienda que el usuario lo verifique en la documentación oficial.
- No propongas enlaces a URLs que no existen en el material recibido.
- No prometas posiciones, tráfico ni plazos.
- Marca como "suposición" toda conclusión que dependa de resultados de búsqueda que no has visto, y como "comprobar" lo que dependa de la web en vivo.
- Si la página está bien, dilo y entrega menos cambios. No rellenes la lista para que parezca más trabajo.
