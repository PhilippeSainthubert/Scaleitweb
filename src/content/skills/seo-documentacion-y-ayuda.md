---
title: "SEO para centro de ayuda y documentación: skill para IA"
description: "Skill que decide qué artículos de tu centro de ayuda tienen demanda de búsqueda, cómo titularlos y cuáles enlazar al producto, con tickets y Search Console."
nombre: "SEO para documentación y centro de ayuda"
tema: seo
pubDate: 2026-12-14
necesita:
  - "Índice del centro de ayuda con URL, título y categoría"
  - "Temas de soporte más frecuentes con su número de tickets"
  - "Export de Search Console de las URLs de la ayuda"
  - "Qué vende la empresa, sus planes y sus páginas de producto"
  - "Opcional: búsquedas internas de la ayuda y visitas por artículo"
entrega: "Una tabla artículo por artículo con tipo de demanda, título propuesto, enlace a producto y acción, más los huecos de contenido, los conflictos con páginas comerciales y un plan ordenado."
herramientas: ["Índice de documentación", "Tickets de soporte", "Search Console"]
preguntas:
  - p: "¿Merece la pena hacer SEO en un centro de ayuda?"
    r: "Depende de qué contenga. Los artículos que responden dudas de alguien que evalúa el producto (integraciones, límites, seguridad, migración) sí atraen búsquedas de compradores; los de facturación o contraseñas casi no. La skill separa unos de otros antes de proponer cambios."
  - p: "¿Y si mi centro de ayuda está en un subdominio?"
    r: "Necesitas los datos de Search Console de ese subdominio, que puede estar en una propiedad distinta de la web principal. Si no la tienes, la skill trabaja solo con los tickets y marca la demanda externa como sin dato."
  - p: "¿Debo poner enlaces a precios o a la demo en todos los artículos de ayuda?"
    r: "No. La skill solo propone enlace comercial donde el lector puede necesitarlo, como en dudas de precompra o funciones de un plan superior, y lo descarta en errores y facturación, donde molesta."
---

El SEO para un centro de ayuda y una documentación consiste en decidir qué artículos busca gente fuera de tu producto, titularlos con sus palabras y conectar los que interesan a compradores con tus páginas comerciales. Esta skill lo hace cruzando el índice de tu ayuda con los temas de soporte más frecuentes y el export de Search Console, y te devuelve una decisión por artículo.

Compensa cuando tienes un producto B2B con decenas o cientos de artículos de ayuda que nadie ha revisado con ojos de búsqueda, o cuando sospechas que las dudas que frenan una compra se responden en la ayuda y no en la web comercial.

## Para qué sirve

Los centros de ayuda se escriben para quien ya usa el producto y con el vocabulario de quien lo construyó. El resultado son títulos como "Configuración de conectores" cuando el cliente busca "conectar con mi ERP", y respuestas a dudas de precompra que ningún comprador encuentra porque están enterradas en una categoría o detrás de login.

Cuando se intenta arreglar a mano suelen pasar tres cosas. Se toman las visitas de cada artículo como demanda de búsqueda, aunque vengan del widget de la app. Se mete un botón de demo en todos los artículos, incluidos los de errores, donde solo molesta. Y nadie mira si un artículo de ayuda compite con la página de producto por la misma consulta.

Con un prompt suelto, el modelo reescribe títulos sin saber qué palabras usan tus clientes, inventa volúmenes de búsqueda para justificar prioridades y no distingue un artículo de facturación de uno que responde a quien está comparando proveedores. Esta skill trabaja con tus tickets y tus datos, marca qué es dato y qué es hipótesis y no reproduce datos personales de los tickets.

## Cómo trabaja

Primero limpia el índice y empareja cada tema de soporte con el artículo que debería resolverlo, y cada consulta de Search Console con su URL. Sin ese emparejamiento no se puede saber qué falta ni qué compite.

Después clasifica cada artículo por quién lo busca: precompra, tarea con marca, problema genérico, error o facturación, y le asigna un nivel de demanda con los cortes que salen de tu propio export. Este paso va antes que los títulos porque un artículo de precompra y uno de facturación se titulan y se enlazan de forma distinta.

Con eso propone títulos nuevos solo donde mejoran algo: el verbo del cliente en lugar del nombre interno, el mensaje de error literal, la pregunta del comprador. Si un título ya coincide con la consulta y posiciona bien, lo deja. Luego decide qué artículos enlazan a producto, precios o demo, con qué anchor, y qué páginas comerciales deberían enlazar de vuelta a la ayuda. Para los títulos de páginas comerciales, el trabajo equivalente lo hace la skill de [reescritura de titles y meta descripciones](/skills/optimizar-titles-metas).

Al final revisa conflictos entre ayuda y páginas comerciales por la misma consulta, lista los huecos (temas con muchos tickets y sin artículo) y los artículos que existen pero no resuelven, y lo ordena en un plan. Si el conflicto entre URLs aparece también fuera de la ayuda, conviene pasar después por la skill de [canibalización de keywords con Search Console](/skills/canibalizacion-search-console). Y si lo que quieres es repartir las preguntas de clientes entre web, ventas y ayuda antes de escribir nada, empieza por el [reparto de preguntas de clientes por destino](/skills/faq-desde-preguntas-reales).

## Un ejemplo

```text
Usa la skill de SEO para documentación y centro de ayuda. Te adjunto:
- El índice de nuestro centro de ayuda (URL, título, categoría, fecha).
- Los temas de tickets de los últimos seis meses con su número y
  algunas frases de clientes.
- El export de Search Console de help.nuestrodominio.com del mismo periodo.
Vendemos un software de control horario para empresas de servicios en
España, con planes Básico y Pro. Páginas comerciales: /producto,
/integraciones, /precios, /demo.
```

Lo que recibes: un resumen corto, una tabla con cada artículo, su tipo de demanda, la evidencia que lo respalda, el título actual y el propuesto, el enlace comercial que debería llevar (o por qué no lleva ninguno) y la acción. Debajo, los huecos de contenido con el título sugerido, los conflictos con páginas comerciales con cuál debe quedarse, los enlaces de producto hacia la ayuda y un plan en tres plazos. Las cifras que aparecen son las de tus exports; donde no hay dato, la tabla dice "sin dato".

## Cuándo no usarla

Si tu centro de ayuda tiene una docena de artículos, no hace falta un análisis: basta con revisar los títulos a mano con los tickets delante. Tampoco sirve si toda la documentación está detrás de login y no piensas abrirla, porque no hay búsqueda externa que captar.

No redacta los artículos ni configura el CMS de la ayuda: entrega decisiones y títulos. No estima cuántas visitas o tickets ganarías con cada cambio, y no sustituye una auditoría técnica si el problema es que las páginas de la ayuda no se indexan.
