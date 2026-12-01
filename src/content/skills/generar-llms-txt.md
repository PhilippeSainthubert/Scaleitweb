---
title: "Cómo crear un archivo llms.txt: la skill que lo genera"
description: "Cómo crear un archivo llms.txt: una skill que convierte tu sitemap y tu descripción de negocio en el fichero listo para subir y el índice de llms-full.txt."
nombre: "Generar llms.txt del sitio"
tema: geo
pubDate: 2026-12-02
necesita:
  - "El sitemap.xml o un listado de URLs del sitio"
  - "Qué vende la empresa, a quién y en qué mercados"
  - "Dominio e idiomas con URL propia"
  - "Las páginas que más importan para el negocio"
  - "Opcional: el texto de las páginas principales"
entrega: "El contenido completo de llms.txt listo para copiar y subir, la tabla con la decisión y el motivo de cada URL, el índice e instrucciones de montaje de llms-full.txt, y los huecos de contenido que el sitio no cubre."
herramientas: ["sitemap.xml", "Listado de URLs", "Search Console", "Editor de texto"]
preguntas:
  - p: "¿Qué es un archivo llms.txt?"
    r: "Un fichero de texto en la raíz del dominio que resume qué hace la empresa y enlaza, con una descripción por enlace, las páginas que conviene leer para entenderla. Es una propuesta de la comunidad, no un estándar oficial de ningún buscador."
  - p: "¿Dónde se pone el llms.txt?"
    r: "En la raíz del dominio, como /llms.txt, servido en texto plano y con todos los enlaces absolutos. La versión larga, llms-full.txt, va al lado."
  - p: "¿Qué diferencia hay entre llms.txt y llms-full.txt?"
    r: "llms.txt es el índice: contexto del negocio y una lista de enlaces con su descripción. llms-full.txt es el volcado del contenido de esas páginas en markdown, en un solo fichero."
  - p: "¿Garantiza que ChatGPT o Perplexity me citen?"
    r: "No. Es una propuesta que adopta quien quiere, y cada asistente decide si la usa o la ignora. La skill lo trata como lo que es: barato de hacer y útil si alguien lo lee, no una palanca de visibilidad."
---

Esta skill crea el archivo llms.txt de tu web a partir del sitemap o de un listado de URLs y una descripción del negocio. Devuelve el fichero completo listo para copiar y subir, más la tabla que justifica, URL por URL, por qué entra en el núcleo, por qué pasa a la sección opcional o por qué se queda fuera.

Compensa cuando ya tienes el sitio hecho y quieres dejar preparado el resumen que leería un modelo, sin dedicarle una tarde a decidir a mano qué páginas merecen estar.

## Para qué sirve

Crear un llms.txt parece trivial: un fichero de texto con unos cuantos enlaces. El trabajo de verdad no es el formato, es la selección. Un sitio B2B normal tiene cientos de URLs entre blog, etiquetas, paginaciones, casos, legal y landings antiguas, y la mayoría no responde ninguna pregunta que se haga un comprador.

Hecho a mano, acaba casi siempre igual: alguien vuelca el menú de navegación, mete las ocho páginas principales y lo da por hecho. El fichero resultante repite lo que ya está en la home y no añade nada que un modelo no pudiera sacar solo. La otra versión del mismo error es volcar el sitemap entero, con 300 enlaces sin descripción, que es pedirle a quien lo lea que haga él la criba.

Con un prompt suelto el problema se mueve de sitio. Sale un fichero con buen formato y descripciones escritas como copy de anuncio, del tipo "nuestra solución integral para empresas que quieren crecer", que no dicen qué responde la página. Y suele inventarse URLs que no existen, porque rellenar una estructura es más fácil que comprobar un inventario. Si quieres saber qué se puede esperar de verdad de este fichero, está en [llms.txt: ¿sirve de algo en 2026?](/blog/llms-txt-sirve-de-algo).

## Cómo trabaja

El orden va de limpiar a escribir, porque escribir primero es lo que lleva a inventar.

Primero limpia el inventario: duplicados por parámetros y por www, paginaciones, etiquetas, feeds, URLs que redirigen o dan error y páginas con noindex. Si no quieres que un buscador indexe algo, tampoco lo mandas a un modelo. Ahí se decide también si los idiomas van en ficheros separados o en secciones.

Después clasifica. Para cada URL hay que escribir en una línea la pregunta que esa página responde mejor que ninguna otra del sitio. Si no se puede escribir, no entra. Es el filtro que separa importancia para la empresa de utilidad para quien lee.

Luego puntúa cada página de 0 a 2 en tres criterios: si responde algo concreto, si está cerca de la decisión de compra y si es la única que responde eso. La suma decide núcleo, opcional o fuera, con un límite de 10 a 50 enlaces en el núcleo. Cuando dos páginas se pisan, entra una sola.

Al final, la redacción: la cabecera con qué hace la empresa, para quién, en qué mercados y, sobre todo, qué no hace, porque delimitar evita que te recomienden para algo que no vendes. Y una descripción por enlace de 10 a 20 palabras que diga qué se responde ahí, sin adjetivos. Las mismas reglas que sirven para [escribir contenido que la IA pueda citar](/blog/escribir-para-que-la-ia-te-cite).

## Un ejemplo

```text
Usa la skill para generar el llms.txt del sitio.

Te pego el sitemap.xml de dominio.com (unas 180 URLs).
Vendemos software de gestión de almacenes a empresas de
distribución de 50 a 500 empleados en España y Portugal.
Tenemos la web en español y en portugués, en subcarpetas.

Lo que más nos importa: la página de precios, la de
integraciones con ERP y la documentación de la API.
```

Lo que devuelve es el fichero llms.txt completo en un bloque de código, la tabla con las 180 URLs y la decisión de cada una con su motivo, el índice ordenado de llms-full.txt con las instrucciones de extracción, la lista de preguntas de comprador que ninguna página del sitio responde, y las comprobaciones que hay que hacer después de subirlo.

## Cuándo no usarla

No sirve como plan de visibilidad en IA. Publicar el fichero no hace que te mencionen: eso depende de que existan páginas que respondan bien y de que alguien te cite, y ese trabajo está en otro lado, por ejemplo en [cómo conseguir que ChatGPT recomiende tu empresa B2B](/blog/aparecer-en-chatgpt-b2b).

Tampoco tiene mucho sentido en un sitio de diez páginas, donde el fichero acaba siendo el menú de navegación escrito de otra forma. Y si el problema es que el contenido no existe o está desordenado, llms.txt no lo arregla: solo hará más evidente el hueco, que a veces es justo lo que hace falta ver.
