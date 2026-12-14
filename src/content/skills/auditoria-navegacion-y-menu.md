---
title: "Cómo estructurar el menú de una web B2B: skill de auditoría"
description: "Skill que audita el menú y la navegación de tu web B2B, detecta rutas confusas y etiquetas ambiguas y propone un árbol nuevo con nombres claros."
nombre: "Auditoría de navegación y menú de la web"
tema: cro
pubDate: 2026-12-14
necesita:
  - "El menú actual con sus desplegables y destinos"
  - "Qué vende la empresa y cuál es la conversión principal"
  - "Listado de URLs o mapa del sitio"
  - "Opcional: clics en el menú, pie de página y búsqueda interna"
entrega: "El árbol actual con sus incidencias, las tareas del comprador recorridas paso a paso, un árbol de menú nuevo con etiquetas justificadas y un plan para validarlo antes de construirlo."
herramientas: ["Mapa del sitio", "Analítica de clics en el menú", "Listado de URLs"]
preguntas:
  - p: "¿Cuántos elementos debe tener el menú principal de una web B2B?"
    r: "No hay un número correcto. La skill usa como referencia práctica entre cinco y siete elementos de primer nivel y pide justificar cualquier cifra mayor con una tarea real del comprador."
  - p: "¿Necesito datos de clics del menú para usar la skill?"
    r: "No. Sin datos de uso hace la auditoría con el árbol y las tareas del comprador, y marca como hipótesis todo lo que dependería de saber qué pulsa la gente."
  - p: "¿Cambiar el menú afecta al SEO?"
    r: "Cambiar etiquetas y orden no cambia URLs, pero sí los enlaces internos que ve el buscador. Si la propuesta mueve o renombra URLs, la skill lo marca y avisa de que hace falta un plan de redirecciones antes de publicar."
---

Para estructurar el menú de una web B2B hay que partir de lo que el comprador intenta hacer, no del organigrama: entender qué haces, ver si encaja con su caso, ver precios y pruebas, y hablar contigo. Esta skill reconstruye tu menú actual, recorre esas tareas una a una, señala dónde se pierde la gente y te devuelve un árbol nuevo con sus etiquetas y un plan para validarlo.

Compensa cuando la web ha crecido a base de añadir enlaces al desplegable, cuando ventas oye a menudo "no encontré los precios" o "no sabía que también hacíais esto", o antes de un rediseño, para no trasladar los mismos problemas a una plantilla nueva.

## Para qué sirve

El menú de muchas webs B2B acaba con "Soluciones", "Servicios" y "Productos" en el mismo nivel, un "Recursos" donde cabe todo y nombres de producto que solo entiende el equipo. Cada decisión tuvo sentido cuando se tomó, pero el conjunto obliga al visitante a adivinar.

Cuando se revisa a mano, se suele mirar solo el primer nivel y se decide por gusto. Cuando hay datos de clics, se cae en el error contrario: quitar lo que menos se pulsa, sin tener en cuenta que los primeros elementos reciben más clics por estar ahí o que un enlace poco usado puede ser imprescindible para quien está a punto de comprar. Con un prompt suelto, el modelo propone un menú razonable pero genérico, sin comprobar qué páginas existen ni separar lo que dicen tus datos de lo que supone.

La skill evita eso con un orden fijo y una regla: cada etiqueta nueva se marca como dato si sale de palabras de clientes o búsquedas reales, y como hipótesis si sale de criterio.

## Cómo trabaja

Primero reconstruye el árbol actual con nivel, etiqueta y destino, incluido el pie de página y los menús secundarios. Ahí aparecen los destinos duplicados, las etiquetas que llevan a sitios distintos, la profundidad de cada página comercial y las páginas importantes que ningún menú enlaza.

Después recorre entre cinco y ocho tareas del comprador y anota, para cada una, la ruta, los clics y el punto donde alguien que no te conoce duda. Este paso va antes de mirar etiquetas o clics porque es el que decide qué es importante: una ruta de compra a más de dos clics o que pasa por una etiqueta ambigua es prioritaria, aunque el menú parezca ordenado.

Luego revisa cada etiqueta con una pregunta simple: ¿se adivina qué hay detrás sin pulsar? Si tienes búsquedas internas, las usa como fuente; si vienen muchas consultas de algo que ya está en el menú, el fallo es de nombre o de sitio. Para ese análisis más a fondo existe la skill de [análisis de búsqueda interna del sitio](/skills/analisis-busqueda-interna-web).

Los datos de clics llegan al final y se leen con cautela: posición, volumen mínimo para concluir y separación entre clientes actuales y compradores. Si mucha gente pulsa "Precios" y luego no convierte, la skill dice que el problema está en la página, no en el menú.

Con todo eso propone el árbol nuevo: primer nivel corto, un criterio por desplegable, la conversión principal como botón aparte y el pie como red de seguridad. Si algún cambio mueve URLs, lo marca para que prepares las redirecciones con un [plan de migración SEO](/skills/plan-migracion-seo). Si lo que necesitas es decidir las secciones y silos de la web pensando en posicionamiento, eso lo cubre la skill de [arquitectura y silos de una web B2B](/skills/arquitectura-web-b2b).

## Un ejemplo

```text
Usa la skill de auditoría de navegación y menú. Somos una consultora de
ciberseguridad para empresas industriales en España; la conversión principal
es pedir una evaluación inicial. Te pego el menú actual con sus desplegables
y destinos, el menú del pie, el sitemap y un CSV con los clics en cada
elemento del menú de los últimos tres meses. Ventas nos dice que los
clientes preguntan mucho si trabajamos con plantas con sistemas antiguos.
```

Lo que recibes: un resumen con los tres problemas principales, el árbol actual con las incidencias marcadas, una tabla con cada tarea del comprador y su ruta actual y propuesta, una tabla de etiquetas con su problema y su alternativa marcada como dato o hipótesis, la lectura de los clics indicando qué es concluyente y qué no, el árbol nuevo completo, la lista de cambios con las URLs afectadas y un test de árbol con sus tareas y criterio de acierto. Las cifras son las de tu export; la skill no añade ninguna ni promete cuánto mejorará la conversión.

## Cuándo no usarla

Si tu web tiene muy pocas páginas, el menú rara vez es el problema: mira antes el mensaje de la home o la landing principal. Tampoco sirve para webs con miles de fichas de catálogo, donde la navegación depende de filtros y buscador más que de un menú.

No implementa los cambios en el CMS, no diseña la parte visual del menú y no sustituye un test con usuarios reales: te da el árbol y el plan para probarlo, pero la validación la tienes que hacer tú con personas de tu público.
