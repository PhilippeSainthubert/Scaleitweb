---
name: schema-para-respuestas-ia
description: Genera el JSON-LD de una página a partir del texto que le pegas, eligiendo los tipos que corresponden (Organization, Product, FAQPage, HowTo, Article), extrayendo cada valor de una frase concreta del contenido visible, normalizando fechas, precios y duraciones, y conectando las entidades con @id y sameAs para que un modelo pueda extraer los hechos sin ambigüedad. Entrega el bloque listo para pegar, la tabla de campo a fuente y el plan de validación. Úsala cuando pidan generar schema JSON-LD para IA, marcar una página con datos estructurados, añadir FAQPage o HowTo, corregir el schema existente de una web o preparar los datos de la empresa para que los asistentes los lean bien.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/schema-para-respuestas-ia
---

# Schema markup orientado a respuestas IA

Esta skill entrega el bloque JSON-LD completo de una página, con cada valor trazado a una frase del texto que te han dado, y la lista de lo que falta por confirmar. No sube nada a la web, no promete resultados enriquecidos en ningún buscador y no inventa ni un dato que no esté en el contenido.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **El texto de la página**, completo y con sus encabezados, tal y como lo ve una persona. Si la página tiene pestañas, acordeones o un bloque de preguntas desplegable, que te pasen también ese contenido.
2. **La URL exacta** de la página y el dominio con protocolo y con o sin www, tal y como resuelve de verdad.
3. **Qué es esa página**: home, servicio, producto, precios, artículo, guía, comparativa, caso.
4. **Datos de la empresa**: nombre legal y comercial, dirección, teléfono o email de contacto, y los perfiles oficiales (LinkedIn, GitHub, Crunchbase, ficha de empresa, Wikipedia o Wikidata si existen).
5. **Para Article**: autor con nombre y apellidos, fecha de publicación y fecha de última modificación.
6. **Para Product**: si el precio es público, el importe, la moneda y qué incluye. Si no es público, dilo y no se marca precio.

Opcional y muy útil: el JSON-LD que ya tiene la página, el CMS o la plantilla donde se va a pegar, y la ficha de datos de la marca si ya existe una.

Si te dan la URL pero no el texto, no inventes el contenido: pídelo o trabaja solo con los datos facilitados, marcando el resto como pendiente.

Si el texto es corto y promocional (un titular, tres bloques de beneficios y un formulario), avísalo antes de empezar: ahí hay poco que marcar, y lo que mejora la página es el contenido, no el schema.

## Proceso

### Paso 1. Decide qué tipos corresponden a esta página

Una página tiene una entidad principal y, como mucho, dos o tres secundarias. Marcar de más es el error más repetido.

- Home o página de empresa: `Organization` como principal. Si hay sede física con atención al público, puedes usar `LocalBusiness`, que es un subtipo.
- Página de producto o de plan con precio: `Product` con su `offers`. Si vendes un servicio sin precio unitario, `Service` encaja mejor que `Product`.
- Página de precios con varios planes: un `Product` con varias `Offer` dentro de `offers`, o un `ItemList` de productos. Elige una de las dos y sé consistente en todo el sitio.
- Artículo, guía o post: `Article` o su subtipo `BlogPosting`.
- Instrucciones paso a paso que están escritas en la página: `HowTo`, con un `HowToStep` por paso real.
- Preguntas con su respuesta visibles en la página: `FAQPage`.

Dos reglas de corte. La primera: si la pregunta o el paso no aparecen en el texto visible, no se marcan, aunque queden bien. La segunda: `FAQPage` es para la página que contiene las preguntas, no para una pregunta suelta dentro de un artículo.

Las condiciones para que un tipo genere un resultado enriquecido cambian con el tiempo y por país. No afirmes que algo saldrá como rich result: di que se compruebe en la documentación oficial del buscador. El objetivo aquí es otro, que los hechos se extraigan sin ambigüedad.

### Paso 2. Extrae los hechos y su frase de origen

Antes de escribir una línea de JSON, haz la lista de hechos: un hecho por fila, con el fragmento literal de la página del que sale y el campo al que irá.

Normaliza los formatos, que es donde se pierde la precisión:

- Fechas en ISO 8601 completo, con zona horaria cuando la tengas: `2026-03-14T09:00:00+01:00`.
- Duraciones en formato de duración ISO: `PT30M` para treinta minutos, `P3D` para tres días.
- Precios como número sin símbolo ni separador de miles, con `priceCurrency` en código ISO de tres letras aparte.
- Nombres de empresa y de producto siempre iguales en todas las páginas, con la misma forma legal.

Si un hecho aparece en la página de forma vaga ("desde unos 50 euros", "en pocos días"), no lo conviertas en un número exacto. Déjalo fuera y anótalo como hueco.

### Paso 3. Fija las identidades con @id y sameAs

Esto es lo que diferencia un schema decorativo de uno que sirve para desambiguar.

- Da un `@id` estable a cada entidad reutilizable, con una URI del propio dominio y un fragmento: `https://dominio.com/#organization`, `https://dominio.com/#website`, `https://dominio.com/pagina/#article`.
- No cambies esos `@id` nunca más, y no uses URLs de terceros como `@id` propio.
- En `Organization`, incluye `sameAs` con los perfiles oficiales que te hayan confirmado. Son las referencias cruzadas que permiten distinguir tu empresa de otra con nombre parecido.
- Desde `Article`, apunta `publisher` y `author` con `{"@id": "..."}` en lugar de repetir el bloque entero. Lo mismo con `brand` dentro de `Product`.
- Entrega todo en un solo `@graph` dentro de un único bloque `<script type="application/ld+json">`. Varios bloques sueltos que se contradicen son peor que uno solo.

Error típico: poner en `sameAs` perfiles abandonados o de otra empresa del grupo. Si no está confirmado, fuera.

### Paso 4. Escribe los campos que quitan ambigüedad

Los obligatorios los pide el validador. Estos son los que hacen que un modelo no tenga que adivinar:

- En `Organization`: `legalName` además de `name`, `description` de una o dos frases que diga qué hace y para quién, `url`, `logo`, `address` como `PostalAddress` con país, `areaServed` con los mercados reales, `knowsAbout` con tres a ocho temas concretos, y `foundingDate` si te lo han dado.
- En `Product`: `name` tal cual se vende, `description` autosuficiente, `brand` enlazada por `@id`, y `offers` con `price`, `priceCurrency`, `availability` y `url`. Si el precio no es público, usa el campo de descripción para decir cómo se cotiza, sin cifra.
- En `FAQPage`: cada `Question` con el `name` escrito como lo preguntaría una persona y el `acceptedAnswer` con el texto de la respuesta tal y como está en la página, respondiendo en la primera frase.
- En `HowTo`: `name` con el objetivo, `step` numerados con `name` y `text` por paso, y `totalTime` solo si la página lo dice.
- En `Article`: `headline`, `description`, `author`, `datePublished`, `dateModified`, `inLanguage`, `mainEntityOfPage` y `about`. Si el artículo cita fuentes externas, `citation` con sus URLs.

Regla de redacción para todo campo de texto: sujeto explícito y nada de pronombres huérfanos. "El plan Pro incluye diez usuarios" se entiende fuera de contexto; "incluye diez usuarios" no.

### Paso 5. Comprueba que el marcado y la página dicen lo mismo

Repasa cada campo contra el texto. Si el JSON dice que el precio es 49 y la página dice 59, el marcado es un error, no un atajo. Lo mismo con respuestas de FAQ reescritas para que suenen mejor: si no coinciden con lo visible, se corrigen en la página o no se marcan.

Nunca inventes `aggregateRating` ni `review`. Solo se marcan valoraciones que existan, sean verificables y estén visibles en esa página.

### Paso 6. Validación e implementación

- Pasa el bloque por un validador de datos estructurados (el de schema.org y la herramienta de resultados enriquecidos del buscador). Distingue errores de avisos: un error rompe el marcado, un aviso suele ser un campo recomendado que falta y a veces no aplica.
- Si el aviso es por un dato que no tienes, se queda sin rellenar. No se inventa para que el validador quede en verde.
- Indica dónde se pega el bloque y que se compruebe en el HTML que sirve el servidor. Si la web monta el schema con JavaScript, pide confirmación de que aparece en la versión renderizada.
- Deja escrito qué dispara una revisión: cambios de precio, de autor, de fecha de modificación o de URL. Un schema con precios viejos contradice la página y resta credibilidad en lugar de sumarla.

## Qué entregas

1. **Resumen**, en cuatro líneas: tipo de página, tipos de schema elegidos y por qué, cuántos hechos salen del texto y cuántos campos quedan pendientes.
2. **Bloque JSON-LD completo**, en un bloque de código, con el `@graph` y listo para pegar.
3. **Tabla de trazabilidad**: campo, valor, frase de la página de la que sale, y confianza (confirmado o `[sin verificar]`).
4. **Huecos**: datos que mejorarían el marcado y que nadie ha dado, ordenados por utilidad.
5. **Contradicciones detectadas** entre el texto, el schema anterior y los datos de empresa, con la corrección propuesta en cada caso.
6. **Validación e implementación**: qué comprobar, dónde pegarlo y qué revisar después de publicar.
7. **Pendiente de verificar**: todo supuesto, cada `sameAs` no confirmado y cualquier condición de plataforma que no hayas comprobado.

## Reglas

- No inventes datos. Si un valor no está en el texto ni te lo han dado, no se escribe: se anota como hueco.
- No marques contenido que no sea visible en la página. Las preguntas, los pasos y los precios del schema tienen que existir en el texto.
- No inventes valoraciones, número de clientes, certificaciones, premios ni perfiles sociales.
- No inventes propiedades de schema.org. Si dudas de si un campo existe o de cómo se escribe, dilo y manda a comprobarlo en la documentación oficial.
- No prometas resultados enriquecidos, posiciones ni citas en asistentes de IA. El schema reduce la ambigüedad, no compra visibilidad.
- No uses un mismo `@id` para dos entidades distintas ni reutilices `@id` de otro dominio.
- No traduzcas los nombres de campo ni los valores de enumeración: van en inglés, aunque el contenido esté en español.
- No entregues el bloque sin la tabla de trazabilidad: sin ella nadie puede auditar de dónde salió cada valor.
