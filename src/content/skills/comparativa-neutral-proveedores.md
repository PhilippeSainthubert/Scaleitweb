---
title: "Cómo hacer una comparativa de proveedores para SEO: skill"
description: "Skill que redacta una comparativa de proveedores de tu sector con criterios explícitos, tabla con fuentes y recomendación por caso de uso, lista para citar."
nombre: "Comparativa neutral de proveedores del sector"
tema: geo
pubDate: 2026-12-12
necesita:
  - "La categoría y el comprador al que va dirigida"
  - "La lista de proveedores candidatos"
  - "Las páginas públicas de cada uno: producto, precios, integraciones"
  - "Si tienes interés en alguno de los proveedores"
  - "Opcional: reseñas públicas y preguntas reales de compradores"
entrega: "La comparativa completa en markdown para el CMS, con tabla de atributos, recomendación por caso de uso, ficha de cada proveedor y metodología, más la hoja de evidencias con fuente y fecha de cada dato."
herramientas: ["Webs de los proveedores", "Reseñas públicas", "CMS"]
preguntas:
  - p: "¿Puedo hacer una comparativa neutral si yo soy uno de los proveedores?"
    r: "Sí, siempre que lo declares al principio de la página y que la comparativa lo aguante: criterios fijados antes de ver resultados, al menos dos donde no ganas y al menos un caso de uso en el que recomiendas a otro. Si no se cumple, la skill te avisa de que la página no es neutral."
  - p: "¿Cuántos proveedores conviene comparar?"
    r: "Entre tres y ocho. Con dos es un X vs Y, que es otro tipo de página, y con más de ocho la tabla deja de leerse y las fichas se quedan en la superficie."
  - p: "¿Por qué no pone una nota global a cada proveedor?"
    r: "Solo la pone si todos los criterios tienen datos para todos los proveedores. Una media que mezcla datos publicados con huecos rellenados a ojo da un número que parece objetivo y no lo es."
  - p: "¿Garantiza que la página aparezca en ChatGPT o en Google?"
    r: "No. La skill da a la página la estructura que facilita que se extraiga y se cite, pero que ocurra depende de muchas cosas que no controla, empezando por la autoridad del dominio."
---

Esta skill convierte la información pública de varios proveedores de una categoría en una comparativa lista para publicar: criterios explícitos con su peso, una tabla de atributos donde cada dato tiene fuente y fecha, una ficha por proveedor y una recomendación según el caso de uso del comprador. Es la forma de hacer una comparativa de proveedores para SEO que además tenga opciones de entrar en las respuestas de los asistentes de IA, porque responde a la pregunta que se les hace: qué proveedor me conviene a mí.

Compensa cuando tu sector tiene una categoría con varias opciones parecidas, la gente busca "mejores X para Y" y las páginas que hoy responden son listas de afiliados o comparativas que solo ensalzan a quien las publica.

## Para qué sirve

Quien compara proveedores está cerca de una decisión, y cada vez más hace esa comparación preguntando a un asistente. Para que una página tuya entre en esa respuesta tiene que contener lo que el modelo necesita extraer: varias opciones, criterios concretos, datos con fecha y una recomendación que dependa del caso.

A mano o con un prompt suelto suele salir mal por tres sitios. El primero, los criterios: se eligen después de saber quién gana, y casualmente gana siempre el mismo. El segundo, los datos: el asistente rellena los huecos con precios, límites o integraciones que recuerda o se inventa, y publicar eso sobre otras empresas tiene consecuencias. El tercero, la recomendación: un "el mejor es X" en abstracto no ayuda a nadie que tenga un caso concreto, y tampoco es lo que se cita.

Si la comparativa es entre tu producto y un solo competidor, el formato es otro: para eso está la [comparativa X vs Y desde objeciones y precios](/skills/pagina-comparativa-alternativas). Y si lo que quieres es captar a quien se quiere ir de un competidor concreto, la [página de alternativas a un competidor](/skills/pagina-alternativas-a).

## Cómo trabaja

El orden está pensado para que nada de lo que se publica se decida mirando el resultado.

Primero fija el alcance: para qué comprador es la comparativa y con qué criterio entra cada proveedor. Ese criterio se escribe porque va publicado en la metodología, y avisa si falta el líder de la categoría, porque la página pierde credibilidad, y declara la exclusión si decides mantenerla.

Después escribe los criterios y sus pesos, sacados de lo que decide la compra (preguntas reales, motivos de cambio, reseñas) y no de lo que destaca tu producto. Se fijan antes de mirar a los proveedores y no se tocan.

Luego monta la hoja de evidencias: cada dato con su fuente, la frase literal y la fecha, clasificado como publicado, patrón de reseñas, inferido o no publicado. Lo que no tiene fuente no llega a la página, y lo que falta se escribe "no publicado", nunca "no lo tiene".

Solo entonces redacta. La tabla lleva valores, no estrellas. La recomendación se hace por caso de uso, con mejor opción, alternativa y qué haría cambiar la elección. Las fichas siguen el mismo molde para todos, y cada bloque se escribe para entenderse solo, con las reglas de [cómo escribir contenido que la IA pueda citar](/blog/escribir-para-que-la-ia-te-cite). Si quien publica compite en la categoría, la declaración va arriba, no al pie.

## Un ejemplo

```text
Usa la skill de comparativa neutral de proveedores.

Categoría: software de gestión de turnos para cadenas de restauración
en España, de 5 a 50 locales. Quiero comparar seis herramientas: te
paso la lista y te pego de cada una su página de producto, la de
precios y la de integraciones, copiadas hoy.

Nosotros somos una de las seis, lo declaramos. Te adjunto también 20
preguntas que nos hacen en demos y los motivos por los que los
clientes dicen que dejaron su herramienta anterior. Se publica en el
blog, consulta objetivo "software de turnos para restaurantes".
```

Devuelve primero un resumen de decisiones: quién entra, quién se queda fuera y por qué, y el aviso de interés. Después, title, meta description y slug, y la página completa en markdown con la respuesta corta, la tabla de atributos, la tabla de recomendación por caso de uso, las seis fichas, la metodología y las preguntas frecuentes. Al final, la hoja de evidencias celda a celda, la lista de lo pendiente de verificar y qué datos revisar antes porque caducan rápido. Si en ningún caso de uso sale recomendado otro proveedor, te lo dice antes de que publiques.

## Cuándo no usarla

Si solo tienes la home de cada proveedor, no hay con qué comparar: la tabla saldrá llena de "no publicado" y la página no aportará nada. Si la categoría no está clara o cada proveedor resuelve un problema distinto, el trabajo previo es definir bien el mercado, no comparar. Si buscas una pieza de venta que gane en todo, esta skill no te sirve: está hecha para que la recomendación cambie según el caso. Y no sustituye una revisión legal si te preocupa la publicidad comparativa en tu sector.
