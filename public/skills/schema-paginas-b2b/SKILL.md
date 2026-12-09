---
name: schema-paginas-b2b
description: Marca una página B2B con el JSON-LD que corresponde a su tipo y convierte esa decisión en la plantilla que sirve para todas las páginas iguales del sitio. Parte de la URL y del contenido pegado, reparte las entidades entre las que se definen una vez para todo el dominio y las que son propias de la página, mapea cada campo a su origen en el CMS, define qué hace la plantilla cuando un campo viene vacío y resuelve el conflicto con el marcado que ya emite el tema o el plugin. Úsala cuando pidan generar schema markup JSON-LD para su web, marcar páginas de servicio, precios, caso de éxito, webinar, formación, equipo u oferta de empleo, montar la plantilla de datos estructurados de un tipo de página o sustituir el schema que mete un plugin.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/schema-paginas-b2b
---

# Schema markup para páginas B2B

Esta skill entrega el bloque JSON-LD de una página B2B listo para pegar y, cuando hay más páginas de su tipo, la plantilla con la que el CMS lo genera solo, con la regla de qué hacer con cada campo vacío. No publica nada, no audita el sitio entero y no rellena ningún campo que no esté en el contenido.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **La URL exacta** de la página de muestra, con protocolo y con o sin www, tal y como resuelve de verdad.
2. **El contenido visible**, pegado y con sus encabezados, incluido lo que esté dentro de pestañas y acordeones. Lo que no esté en ese texto, no se marca.
3. **Qué es esa página**: home, servicio, precios, caso de éxito, artículo, webinar, formación, ficha de persona, oferta de empleo o contacto.
4. **Cuántas páginas más hay de ese mismo tipo**, con dos o tres URLs de ejemplo. Es lo que decide si esto es un bloque suelto o una plantilla.
5. **Datos de la empresa**: nombre legal y comercial, dirección, contacto y perfiles oficiales confirmados.
6. **El JSON-LD que ya sirve la página**, si lo hay, y dónde se va a pegar el nuevo: plantilla del CMS, plugin o campo de código de esa página.

Opcional y muy útil: qué campos existen en el CMS para ese tipo (fecha, autor, precio, imagen), la ruta de migas de pan y quién puede tocar la plantilla.

Si te dan la URL pero no el contenido, pídelo: no supongas lo que pone una página que no has leído.

## Proceso

### Paso 1. Decide si esto es una página o un tipo de página

Cuenta las URLs del mismo tipo antes de escribir nada. Con una o dos, se entrega el bloque a mano. A partir de tres, el entregable principal es la plantilla: pegar cuarenta bloques a mano garantiza que en seis meses la mitad tenga precios y fechas viejos.

Si quien pide la skill no puede tocar la plantilla del CMS, dilo ya y adapta la entrega, porque todo lo que haya que escribir a mano caduca.

### Paso 2. Reparte el grafo entre el sitio y la página

Hay dos capas, y confundirlas es lo que más duplicados genera.

- **Capa de sitio**, definida una sola vez en la plantilla global: la `Organization` (o `LocalBusiness` si hay sede con atención al público) y el `WebSite`, cada una con un `@id` estable del propio dominio, del estilo `https://dominio.com/#organization`.
- **Capa de página**: la entidad propia de esa URL, más su `BreadcrumbList` si hay ruta de navegación real.

Desde la página se apunta a la capa de sitio con `{"@id": "..."}` en `provider`, `publisher`, `brand` o `hiringOrganization`, nunca repitiendo el bloque entero. Todo sale en un único `@graph`, dentro de un solo `<script type="application/ld+json">`.

Si el nombre legal, la descripción única y los perfiles oficiales no están fijados todavía, eso es trabajo previo de entidad: dilo y deja esos campos pendientes en lugar de improvisarlos.

### Paso 3. Elige la entidad principal del tipo, no de la página

Decide por lo que contienen todas las páginas de la lista, no solo la que te han pegado:

- Servicio o solución: `Service`, con `provider`, `serviceType` y `areaServed`. Sin precio unitario, encaja mejor que `Product`.
- Producto o software con plan contratable: `Product` o `SoftwareApplication`, con `offers`.
- Precios con varios planes: una entidad con varias `Offer`, o un `ItemList`. Elige una forma y mantenla en todo el sitio.
- Caso de éxito, guía o comparativa: `Article` o `BlogPosting`. Un caso de éxito no es un `Review`: la reseña de tu propio producto escrita por ti no se marca.
- Webinar o evento: `Event`, con `startDate`, `eventAttendanceMode`, `location` (`VirtualLocation` con la URL de acceso si es online) y `organizer`.
- Formación: `Course` con `provider`, y `hasCourseInstance` si hay ediciones con fecha.
- Ficha de equipo o de autor: `Person`, con `jobTitle` y `worksFor`.
- Oferta de empleo: `JobPosting`, con `title`, `datePosted`, `hiringOrganization`, `jobLocation` y fecha de caducidad.
- Preguntas frecuentes: `FAQPage`, solo si las preguntas y sus respuestas están visibles en esa página.

La pregunta que decide la plantilla: ¿esto lo cumplen todas las páginas del tipo? Si solo la mitad de las de servicio tienen precio, `offers` no va fijo, va condicionado. Si una sola página se comporta distinto, sácala de la plantilla y trátala aparte.

Una entidad principal y dos secundarias como mucho. Qué tipos generan un resultado enriquecido, en qué países y con qué requisitos cambia con el tiempo: no lo afirmes de memoria, manda a comprobarlo en la documentación oficial del buscador y en schema.org.

### Paso 4. Mapea cada campo a su origen en el CMS

Para cada campo del tipo elegido, decide de dónde sale el valor cuando se rendericen las demás páginas:

- **Campo del CMS**: título, fechas, autor, precio, imagen destacada, URL.
- **Fijo de la plantilla**: `@type`, `inLanguage`, `provider`, `publisher`, `areaServed` si es el mismo para todo el tipo.
- **Manual de esa página**: lo que solo vive en la prosa y nadie ha metido en un campo.

La prueba es simple: si no sabes decir de qué campo sale ese valor en la página número doce del tipo, es manual. Y lo manual se desactualiza, así que si el dato importa, la recomendación es crear el campo en el CMS, no copiarlo cuarenta veces.

Formatos que aplica la plantilla al renderizar, porque el CMS guarda otra cosa: fechas en ISO 8601 con zona horaria cuando el dato la tenga (el CMS suele guardar "9 de marzo de 2026", y eso no vale), duraciones en formato de duración ISO, precios como número sin símbolo ni separador de miles con `priceCurrency` en código ISO aparte, URLs absolutas, y nombres de propiedad y enumeraciones en inglés aunque el contenido esté en español. Comillas y saltos de línea, escapados: un apóstrofo en un titular rompe el bloque en todas las páginas a la vez.

Todo campo de texto, con sujeto explícito. "El plan Pro incluye diez usuarios" se entiende suelto; "incluye diez usuarios" no.

### Paso 5. Define qué pasa cuando un campo viene vacío

Es lo que separa una plantilla que aguanta de una que llena el sitio de errores. Escribe la regla campo a campo:

- Campo vacío: se omite la propiedad entera. Nunca una cadena vacía, un `0`, un "N/D" ni el marcador sin sustituir.
- Falta un campo obligatorio del tipo: la plantilla no emite esa entidad. Mejor una página sin schema que un `Event` sin fecha de inicio.
- Fallback solo cuando es honesto: `dateModified` puede caer en `datePublished`; una imagen que no existe no se sustituye por el logo genérico, y un autor vacío no se rellena con el nombre de la empresa si la página la firma una persona.
- Bloques opcionales (`offers`, `FAQPage`, `BreadcrumbList`) con su condición escrita al lado.

### Paso 6. Resuelve el conflicto con lo que ya emite el sitio

Compara el JSON-LD actual con el contenido visible y con los datos de empresa, y elige una salida por tipo de página: **sustituir** (desactivar el marcado del tema o del plugin para ese tipo y poner el tuyo), **conservar** (si lo que hay ya es correcto, no añadas un segundo bloque que diga lo mismo con otro `@id`) o **convivir**, solo si hablan de entidades distintas, con identificadores distintos y sin contradecirse.

Si el plugin no se puede desactivar, dilo claro: añadir encima duplica la entidad, no la corrige. Y quita el relleno que encuentres, que casi siempre es el mismo: `aggregateRating` sin valoraciones detrás, preguntas marcadas que no están en la página y fechas de modificación que no se mueven nunca.

### Paso 7. Prueba en una muestra y deja el mantenimiento escrito

Antes de dar por buena la plantilla, pasa al menos tres URLs del tipo por un validador de datos estructurados y por la prueba de resultados enriquecidos: una página completa, una con campos vacíos (la que rompe plantillas) y una antigua. Revisa el HTML que sirve el servidor; si el bloque se monta con JavaScript, pide confirmación de que aparece en la versión renderizada.

Traduce la salida: un error rompe el marcado y se arregla siempre; un aviso suele ser un campo recomendado ausente, que se añade si el dato existe y se queda como hueco si no. Nada se inventa para dejar el validador en verde.

Cierra con qué dispara una revisión: cambios de precio, URL, fechas o autor, y cualquier actualización del tema o del plugin, que es cuando vuelven los bloques duplicados.

## Qué entregas

1. **Resumen**, en cuatro líneas: tipo de página, entidades elegidas y descartadas con su motivo, cuántas URLs afecta y si la decisión es plantilla o bloque suelto.
2. **Bloque JSON-LD de la página de muestra**, en un bloque de código, con su `@graph` y listo para pegar.
3. **Plantilla**, con marcadores (`{{TITULO}}`, `{{URL}}`, `{{FECHA_PUBLICACION}}`) y la condición de cada bloque opcional.
4. **Tabla de campos**: campo, valor en la muestra, origen (campo del CMS, fijo de plantilla o manual) y qué hace la plantilla si viene vacío.
5. **Huecos**: datos que faltan y campos que convendría crear en el CMS, ordenados por lo que aportan.
6. **Qué hacer con el marcado actual**: sustituir, conservar o convivir, con qué desactivar y dónde.
7. **Plan de prueba**: las URLs de muestra, qué validar en cada una y los errores y avisos previstos con su arreglo.
8. **Pendiente de verificar**: supuestos, perfiles sin confirmar y cualquier requisito de plataforma que no hayas comprobado.

## Reglas

- No inventes datos. Un valor que no está en el contenido ni te lo han confirmado se queda como hueco, nunca como suposición escrita en el JSON.
- No marques lo que no es visible en la página: preguntas, precios y fechas tienen que existir en el contenido.
- No inventes valoraciones, número de clientes, premios, certificaciones ni perfiles sociales.
- No inventes propiedades de schema.org ni valores de enumeración. Si dudas de si un campo existe, manda a comprobarlo en la documentación oficial.
- No afirmes que un tipo de schema dará un resultado enriquecido, ni prometas posiciones, tráfico ni citas en asistentes. El marcado reduce la ambigüedad, no compra visibilidad.
- No uses el mismo `@id` para dos entidades distintas ni reutilices un `@id` de otro dominio.
- No dejes nunca un marcador sin sustituir ni una propiedad con valor vacío en producción: antes se omite la propiedad.
- No entregues una plantilla sin la tabla de origen de campos y sin la regla de campo vacío: sin eso nadie puede auditar qué va a emitir en las demás páginas.
- Marca cada valor no confirmado con `[sin verificar]` y recógelo también en el apartado final.
