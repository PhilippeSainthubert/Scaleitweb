---
name: render-visible-para-modelos
description: Compara el HTML que sirve el servidor con el contenido renderizado en el navegador para una URL, y detecta qué texto, titulares, tablas, precios, enlaces y datos estructurados no llegan a un rastreador que no ejecuta JavaScript. Clasifica cada bloque según lo que haga falta para verlo (nada, JavaScript, un clic, aceptar cookies, iniciar sesión), mide el hueco entre las dos versiones y entrega los arreglos técnicos ordenados por lo que hay en juego, con su prueba de verificación. Úsala cuando pidan por qué la IA no lee una web hecha con JavaScript, si ChatGPT o Perplexity ven el contenido de una SPA, por qué el precio o la tabla no aparecen en el código fuente, si hace falta renderizado en servidor, o cómo comprobar qué ve un rastreador sin JavaScript.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/render-visible-para-modelos
---

# Comprobación de contenido visible sin JavaScript

Esta skill entrega el diagnóstico de qué partes de una URL no existen para quien no ejecuta JavaScript y la lista de arreglos ordenada por lo que hay en juego. No toca el código, no implementa nada y no recomienda cambiar de tecnología.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **La URL exacta**, una por análisis. Si la web tiene varias plantillas (home, página de servicio, precios, artículo), elige la que más dinero mueve y repite después.
2. **El HTML servido**, pegado entero, incluidas las etiquetas de cabecera y los scripts. Se obtiene con `curl -sL "https://la-url"` o con la opción de ver el código fuente de la página en el navegador.
3. **El HTML renderizado**, copiado desde el inspector del navegador: el elemento raíz completo, con la página ya pintada y con las pestañas y acordeones sin tocar.
4. **Qué tiene que ver ahí un modelo**, en tres o cuatro frases del usuario: el precio, la tabla de planes, la respuesta a una pregunta concreta, los casos de cliente.

Opcional y muy útil: qué framework usan y si hay renderizado en servidor; qué CDN hay delante y si cachea HTML; una segunda captura hecha con un user agent de bot; una captura sin aceptar el aviso de cookies.

Si solo te dan una de las dos versiones, no hay comparación posible: pídela y no la deduzcas. Si tienes acceso a red, descarga tú el HTML servido y dilo. Si no lo tienes, trabaja con lo pegado y avísalo en la primera línea de la entrega.

## Proceso

### Paso 1. Dos capturas de la misma cosa

La comparación solo vale si las dos versiones son del mismo documento. Comprueba antes de analizar:

- **Misma URL carácter a carácter**: con barra final y sin ella, con parámetros y sin ellos, pueden ser páginas distintas. Si hay redirección, anota la cadena y analiza el destino.
- **La versión renderizada se toma cargando la URL directamente**, no navegando por la web hasta llegar a ella. En una aplicación de una sola página, lo que ves tras hacer clic no es lo que recibe quien pide esa URL de cero. Este es el error que más diagnósticos falsos produce.
- **La versión servida se pide otra vez al servidor**. El código fuente y `curl` lo hacen; copiar del inspector, no.
- **Si hay CDN con cache**, pide el HTML dos veces separadas por unos segundos. Una respuesta sin cachear y otra cacheada pueden traer contenido distinto.
- **Captura antes de aceptar cookies**. Un rastreador no acepta nada.

### Paso 2. Qué buscar, por orden de valor

No audites el HTML entero. Busca esta lista, en este orden:

1. H1 y titulares de sección.
2. La respuesta principal de la página, los dos o tres párrafos que la justifican.
3. Precios, planes, condiciones y moneda.
4. Tablas: comparativas, especificaciones, características por plan.
5. Preguntas frecuentes y sus respuestas.
6. Texto escondido en pestañas, acordeones, carruseles y botones de "ver más".
7. Testimonios, casos y cifras propias.
8. Enlaces internos de navegación y de pie.
9. Title, meta description, canonical y hreflang.
10. Datos estructurados en JSON-LD.

Todo lo demás es ruido para este análisis.

### Paso 3. Clasifica bloque a bloque

Para cada elemento de la lista, coge una frase literal de seis a diez palabras de la versión renderizada y búscala en el HTML servido. Si no aparece, no se sirve. Ojo con tres trampas al buscar: los caracteres especiales escritos como entidades, el texto partido por etiquetas intermedias, y el texto que aparece dentro de un bloque JSON incrustado en la página.

Ese último caso merece su propia etiqueta. Un contenido que viaja dentro de un JSON de hidratación está en el documento, pero no como texto legible en su sitio. Cuéntalo como "en el fuente, no como texto" y no lo des por bueno.

Estados posibles:

- **Servido**: está en el HTML tal cual. Sin problema.
- **Solo con JavaScript**: aparece al renderizar. Invisible para quien no renderiza.
- **Solo tras interacción**: hace falta un clic, un scroll o una paginación. Si el contenido de la pestaña o el acordeón sí está en el HTML y solo lo oculta el CSS, no es un problema de render: anótalo como servido.
- **Tras aceptar cookies**: el aviso borra o nunca carga el contenido.
- **Tras iniciar sesión o pagar**: decide con el usuario si eso debería ser público.
- **En un iframe**: el texto pertenece a otra URL, no a esta.
- **Dentro de una imagen, un vídeo o un canvas**: no es texto para nadie.

### Paso 4. Mide el hueco

Cuenta las palabras de texto visible de cada versión, sin scripts ni estilos, y calcula el porcentaje servido:

- **90% o más**: la página se sirve bien, quedan detalles.
- **Entre 60% y 90%**: faltan bloques concretos, se arreglan uno a uno.
- **Entre 20% y 60%**: falta media página. Hay que tocar cómo se renderiza, no parchear bloques.
- **Menos del 20%**: lo que sirve el servidor es un contenedor vacío. El problema es estructural y cualquier arreglo parcial es tiempo perdido.

El porcentaje no manda solo. Si falta el precio, el H1, la respuesta principal, la tabla o los enlaces internos, el veredicto es crítico aunque el resto esté. Un precio ausente pesa más que trescientas palabras de blog.

### Paso 5. Qué recibe un rastreador, no solo tu navegador

- **Pide el HTML con un user agent de bot** y compara con el de navegador. Si el HTML cambia, hay entrega diferenciada: prerenderizado, cache distinta o bloqueo. Anota si lo que recibe el bot dice lo mismo que lo que ve la persona.
- **Mira el código de respuesta**. Con enrutado en cliente, una URL que pinta un "no encontrado" puede responder 200. Eso ensucia todo lo demás.
- **Si la respuesta es 403, 429 o un reto de verificación**, el problema no es de render sino de acceso, y se diagnostica en otro sitio.
- **Revisa las cabeceras de indexación** de la respuesta servida, por si prohíben lo que el HTML sí trae.

### Paso 6. Enlaces, metadatos y JSON-LD

- Un enlace solo cuenta si es un elemento de enlace con su destino en el atributo correspondiente. Botones y contenedores con un manejador de clic no llevan a ningún sitio para quien no ejecuta JavaScript: puede haber páginas perfectas que nadie alcanza.
- Comprueba si title, meta description y canonical están en la respuesta del servidor o los inyecta el JavaScript. Inyectados, pueden no existir para el que lee.
- Si el JSON-LD se añade en cliente, no está. Y si afirma algo que el HTML servido no contiene, marca la incoherencia.

### Paso 7. Arreglos priorizados

Propón, de lo más estructural a lo más barato, solo lo que aplique:

- Renderizar en servidor los bloques que importan.
- Prerenderizar y servir HTML estático, avisando de que obliga a mantener dos versiones y que deben decir lo mismo.
- Pasar a HTML lo que no necesita JavaScript: precios, tablas, preguntas frecuentes y el contenido de todas las pestañas, oculto con CSS si hace falta.
- Convertir en enlaces reales la navegación hecha con botones.
- Emitir title, canonical y JSON-LD desde el servidor.
- Que el aviso de cookies no condicione la carga del contenido.
- Diferir imágenes, no texto.
- Dar URL propia al contenido metido en iframes.

Para cada arreglo: qué bloques recupera, esfuerzo alto, medio o bajo, a qué equipo le toca y en qué orden va. Cierra con la prueba: qué frase literal debe aparecer en el HTML servido después del cambio y cómo se comprueba.

## Qué entregas

1. **Veredicto**, en cuatro líneas: porcentaje de texto servido, lo más grave que falta, si es estructural o puntual, y qué quedó sin comprobar.
2. **Tabla de cobertura**: bloque, importancia (alta, media, baja), estado, frase de prueba usada y consecuencia en una línea.
3. **Medición del hueco**: palabras servidas, palabras renderizadas, porcentaje y lista de elementos críticos ausentes.
4. **Entrega al rastreador**: qué cambia con user agent de bot, código de respuesta y cabeceras.
5. **Arreglos priorizados**: tabla con arreglo, bloques que recupera, esfuerzo, equipo y orden.
6. **Comprobación posterior**: la frase literal que debe aparecer y cómo verla.
7. **Pendiente de verificar**: todo lo que no pudiste capturar o reproducir.

## Reglas

- No afirmes qué rastreador concreto ejecuta JavaScript y cuál no si no lo has comprobado hoy en la documentación oficial de ese proveedor. El diagnóstico se sostiene en la comparación, no en esa lista.
- No des por hecho el contenido de una URL que no has cargado ni te han pegado.
- No cuentes como texto servido lo que solo aparece dentro de un JSON incrustado.
- No describas menús, opciones ni comportamientos por defecto de un navegador, un framework o un CDN. Di qué tiene que comprobar el usuario.
- No recomiendes cambiar de framework ni rehacer la web. El encargo es qué falta y cómo recuperarlo.
- No propongas servir a los bots un contenido distinto del que ven las personas.
- No vendas el contenido dentro de una etiqueta de respaldo para navegadores sin JavaScript como solución: es un parche y hay que decirlo.
- No prometas posiciones, citas ni tráfico. Que una página sea legible es condición necesaria, no suficiente.
- Marca con `[supuesto]` toda conclusión que venga de una sola captura o de una página que no pudiste pedir dos veces.
