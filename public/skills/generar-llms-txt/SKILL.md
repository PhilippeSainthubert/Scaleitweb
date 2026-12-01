---
name: generar-llms-txt
description: Redacta el fichero llms.txt de un sitio web a partir del sitemap o de un listado de URLs y una descripción del negocio. Limpia el inventario de páginas, clasifica cada URL por la pregunta que responde, puntúa cuáles conviene que un modelo lea y cuáles sobran, escribe la cabecera con el contexto del negocio y las secciones de enlaces con su descripción, y prepara el índice y las instrucciones de montaje de llms-full.txt. Úsala cuando pidan cómo crear un archivo llms.txt, generar el llms.txt de una web, preparar el sitio para que lo lean los asistentes de IA, o decidir qué páginas incluir en llms.txt y llms-full.txt.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/generar-llms-txt
---

# Generar llms.txt del sitio

Esta skill entrega el contenido completo de `/llms.txt` listo para subir, el índice ordenado de `/llms-full.txt` con sus instrucciones de montaje, y la decisión documentada de qué URL entra y cuál no. No publica nada en el servidor y no promete que ningún asistente lea el fichero.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Listado de URLs**: el contenido del `sitemap.xml` pegado, el fichero, o una lista en texto. Si el sitemap es un índice que apunta a otros sitemaps, pide todos.
2. **Qué vende la empresa, a quién y en qué mercados**, en dos o tres frases, con el nombre con el que el mercado llama a esa categoría.
3. **Dominio exacto** con el que se publicará el fichero, e idiomas o países con URL propia, si los hay.
4. **Las tres a cinco páginas que más importan** para el negocio: a dónde quieres que lleve una respuesta de un asistente.

Opcional y muy útil: el texto o el markdown de las páginas principales, un export de Search Console o de analítica con las páginas que más tráfico traen, la lista de páginas con `noindex` o bloqueadas, documentación, changelog y preguntas reales de clientes y de soporte.

Si solo te dan el sitemap, se puede trabajar: la URL te da el tipo de página y la jerarquía, pero no qué responde cada una. En ese caso marca cada descripción con `[sin leer]`, dilo en la primera línea de la entrega y pide el texto de las páginas del núcleo antes de publicar.

Si el listado tiene menos de diez URLs útiles, avísalo: un llms.txt de seis enlaces repite la navegación del sitio y no aporta nada.

## Proceso

### Paso 1. Limpia el inventario antes de clasificar

Del listado en bruto, quita y documenta lo que quitas:

- Duplicados por parámetros, por barra final y por combinaciones de http, https y www. Quédate con la versión canónica.
- Paginaciones, etiquetas, categorías vacías, resultados del buscador interno, feeds y páginas de autor.
- URLs que redirigen o que devuelven error. Si no puedes comprobarlo, márcalo como pendiente de verificar; nunca lo des por bueno.
- Páginas con `noindex` o bloqueadas en robots. Si no quieres que un buscador las indexe, tampoco las mandas a un modelo.

Con los idiomas, decide y justifícalo: un fichero por idioma en la raíz de cada subdominio o subcarpeta si cada mercado es independiente, o un solo fichero con una sección por idioma si el sitio es pequeño. Mezclar idiomas dentro de la misma sección es el error más común y deja al modelo sin saber a quién le hablas.

Error típico: dar por hecho que el sitemap está al día. Si ves URLs de plantilla, de entorno de pruebas o fechas antiguas, dilo.

### Paso 2. Clasifica cada URL por lo que responde

Para cada URL que sobrevive, escribe en una línea la pregunta que esa página responde mejor que ninguna otra del sitio. Si no puedes escribirla, la página no entra.

Agrupa por tipo: producto o servicio, precios y contratación, documentación o guías de uso, casos y clientes, contenido educativo, empresa y contacto, legal, y ruido. El tipo decide la sección; la pregunta decide la descripción.

La trampa aquí es confundir importancia para la empresa con utilidad para un modelo. La página de "nuestros valores" importa dentro de casa y no responde nada que un comprador pregunte.

### Paso 3. Puntúa y decide qué entra

Tres criterios, de 0 a 2 cada uno:

- **Responde algo concreto**: 2 si contesta una pregunta con datos, pasos o condiciones; 0 si es una página de eslóganes.
- **Cercanía a la decisión**: 2 si va de qué hace el producto, cuánto cuesta, cómo se integra o cómo se contrata; 0 si es relleno de marca.
- **Única**: 2 si ninguna otra página responde lo mismo; 0 si hay dos o tres que se pisan. Cuando se pisan, entra solo la mejor y las demás pasan a fuera, aunque duela.

Suma de 0 a 6. Núcleo: 5 o 6. Sección opcional: 3 o 4. Fuera: 2 o menos.

El núcleo va de 10 a 50 enlaces. Si te pasas de 50, sube el umbral y recorta por puntuación, no al azar. Si no llegas a 10, baja el umbral a 4 y marca el fichero como provisional.

Antes de cerrar la lista, comprueba que el núcleo contiene, si existen en el sitio: qué hace el producto o servicio, precios o modelo de contratación, cómo se integra o se implanta, una guía de uso o documentación, y contacto. Si falta alguna, di por qué: puede ser que esa página no exista y ese sea el hallazgo más útil de todo el trabajo.

### Paso 4. Escribe la cabecera

La cabecera es lo único que se lee seguro aunque no se siga ningún enlace. El formato más extendido es un H1 con el nombre del sitio, una cita en bloque con una frase de resumen, uno o dos párrafos de contexto y después las secciones H2 con listas de enlaces. Si quieres ceñirte a la letra de la propuesta original, compruébala en llmstxt.org antes de publicar.

```text
# Nombre de la empresa

> Una frase: qué hace, para quién y dónde.

Párrafo de contexto: cómo se llama la categoría, qué incluye
el producto o servicio, en qué mercados e idiomas trabaja,
y qué no hace ni vende.

## Producto

- [Título de la página](https://dominio.com/ruta): qué responde esta página.
```

Reglas de redacción: sin adjetivos de marketing, sin "líderes" ni "referentes", sin cifras que no te hayan dado. Incluye siempre qué no hace la empresa: delimitar evita que un modelo os recomiende para algo que no vendéis, que es la peor forma de aparecer.

### Paso 5. Agrupa en secciones y describe cada enlace

Las secciones H2 se ordenan por lo que busca quien lee, no por el menú de la web: primero producto y precios, después documentación y guías, después casos y contenido, y al final empresa. Entre tres y siete secciones; con más, nadie distingue una de otra.

Cada enlace es una línea con el título, la URL absoluta y una descripción de 10 a 20 palabras que diga qué se responde ahí, empezando por el sujeto explícito o por un verbo.

- Bien: `Tabla de precios por plan, límites de uso y condiciones de permanencia.`
- Mal: `Nuestra solución integral para empresas que quieren crecer.`

No copies el title ni la meta description de la página: suelen estar escritos para el clic, no para resumir. Y si una descripción se parece a la de otro enlace, una de las dos páginas sobra.

Cierra con una sección opcional para lo prescindible (notas de prensa, legal, blog antiguo), dejando claro que se puede saltar si hace falta acortar.

### Paso 6. Monta el índice de llms-full.txt

`llms-full.txt` es un solo fichero con el contenido completo, en markdown, de las páginas del núcleo. Entrega:

- **El orden**: igual que en llms.txt, producto y precios primero.
- **El separador por página**: un encabezado con el título y debajo la URL canónica, para que cualquier cita se pueda atribuir.
- **Qué se limpia**: menús, pies de página, avisos de cookies, formularios, CTAs repetidos y bloques de "artículos relacionados".
- **Qué se conserva**: tablas, listas, cifras y condiciones. Lo que se pierde al convertir una tabla a texto corrido es justo lo que hacía útil la página.

Si no te han dado el texto de las páginas, no inventes el contenido: entrega el índice y las instrucciones de extracción, y di que falta el volcado.

Si el fichero crece demasiado para ser manejable, recorta por páginas enteras desde el final del orden, nunca por mitades de página.

### Paso 7. Publicación, comprobación y mantenimiento

- Ruta en la raíz del dominio: `/llms.txt` y `/llms-full.txt`.
- Texto plano, UTF-8, y que se pueda abrir en el navegador sin descargarse. Pide al usuario que lo compruebe en una ventana privada después de subirlo.
- Todos los enlaces absolutos y del mismo dominio. Comprueba que ninguno redirige ni da error.
- Revisión cuando cambien precios, producto o estructura de URLs, y al menos una vez por trimestre. Un llms.txt con enlaces rotos es peor que no tenerlo.

## Qué entregas

1. **Resumen** en cinco líneas: URLs recibidas, URLs descartadas, tamaño del núcleo, qué falta en el sitio y qué quedó sin verificar.
2. **Fichero llms.txt completo**, en un bloque de código, listo para copiar y subir.
3. **Tabla de decisión**: URL, tipo, pregunta que responde, puntuación por criterio, total, decisión (núcleo, opcional, fuera) y motivo en una línea.
4. **Índice de llms-full.txt**: orden de páginas, separador propuesto e instrucciones de extracción y limpieza. El fichero montado solo si te han dado el contenido.
5. **Huecos detectados**: preguntas de comprador que ninguna página del sitio responde, ordenadas por cercanía a la compra.
6. **Publicación y comprobaciones**: lista de pasos y de comprobaciones a realizar después de subirlo.
7. **Pendiente de verificar**: descripciones marcadas con `[sin leer]`, redirecciones no comprobadas y cualquier supuesto.

## Reglas

- No inventes URLs. Solo entran páginas del listado que te han dado.
- No inventes el contenido de una página que no has leído. Si deduces la descripción por la URL, márcala con `[sin leer]`.
- No inventes cifras, precios, clientes, certificaciones ni integraciones en la cabecera. Si no está en lo que te han dado, no se escribe.
- No inventes límites de tamaño, formatos obligatorios ni comportamientos de ningún asistente. Si algo depende de la herramienta o del estándar, di que se compruebe en la documentación oficial.
- No prometas que publicar llms.txt hará que un modelo cite la marca. Es un fichero que facilita que te entiendan si lo leen, nada más.
- No incluyas páginas con noindex, bloqueadas, privadas, de entorno de pruebas ni de acceso con contraseña.
- No conviertas las descripciones en copy de ventas. Si una línea podría ir en un anuncio, está mal escrita.
- No entregues el fichero sin la tabla de decisión: lo que se queda fuera es la mitad del trabajo.
