---
title: "Cómo mejorar el enlazado interno de una web: la skill"
description: "Una skill que propone enlaces internos nuevos entre tus páginas existentes, con origen, destino, texto del enlace y el párrafo exacto donde colocarlo."
nombre: "Plan de enlazado interno"
tema: seo
pubDate: 2026-12-03
necesita:
  - "Listado de URLs con su tema o keyword principal"
  - "El texto de las páginas de origen, o sus H2 y primeras frases"
  - "Qué vende la empresa y qué URLs son comerciales"
  - "Export de enlaces del crawler y de Search Console, si los tienes"
entrega: "El diagnóstico de páginas huérfanas e infraenlazadas y la tabla de enlaces propuestos, cada uno con origen, destino, texto del enlace y el párrafo donde va, ordenados en tres tandas de ejecución."
herramientas: ["Sitemap XML", "Export de crawl", "Google Search Console", "Hoja de cálculo"]
preguntas:
  - p: "¿Cuántos enlaces internos debe tener una página?"
    r: "No hay un número bueno para todas. La skill trabaja con un criterio práctico: entre dos y cinco enlaces nuevos por página de destino en cada tanda, y máximo cinco enlaces nuevos por página de origen, para que el plan se pueda ejecutar y el texto siga leyéndose bien."
  - p: "¿Los enlaces del menú y del pie cuentan para esto?"
    r: "Para el diagnóstico, no. Los recibe el sitio entero, así que no diferencian ninguna página de otra. La skill cuenta solo los enlaces que están dentro del cuerpo del texto, que son los que indican de qué va cada página."
  - p: "¿Qué es una página huérfana?"
    r: "Una URL que existe y está en el sitemap, pero a la que no apunta ningún enlace interno desde el contenido. Se llega a ella por el sitemap o por un enlace externo, y poco más. Son el primer destino del plan."
  - p: "¿Hace falta un crawler para usar la skill?"
    r: "No, pero sin el export de enlaces no se pueden detectar huérfanas ni contar lo que ya existe. La skill lo avisa en la primera línea y trabaja sobre el contenido y los temas de cada página."
---

Esta skill propone enlaces internos nuevos entre las páginas que ya tienes publicadas. Devuelve una tabla donde cada fila es un enlace concreto: desde qué URL, hacia qué URL, con qué texto y en qué párrafo exacto se mete, además del diagnóstico de qué páginas están huérfanas o reciben menos enlaces de los que merecen.

Compensa cuando la web ya tiene volumen de contenido, hay páginas comerciales que nadie enlaza desde el blog, y antes de publicar nada más conviene aprovechar lo que ya está escrito.

## Para qué sirve

El enlazado interno es de lo poco en SEO que depende solo de ti: no hay que convencer a nadie ni esperar a que otro sitio te enlace. Y aun así suele estar abandonado, porque no hay un momento natural para hacerlo. Cada artículo se publica mirando hacia delante, nadie vuelve a los veinte anteriores a añadir el enlace que ahora tendría sentido, y el resultado es una web donde el contenido nuevo nace sin una sola conexión y las páginas que venden reciben enlaces solo desde el menú.

Hecho a mano, falla por agotamiento. Abres el primer artículo, metes tres enlaces con criterio, y para el quinto ya estás poniendo "puedes leer más aquí" al final de cada sección para avanzar. Ese tipo de enlace no ayuda a nadie: ni dice a dónde lleva, ni está donde el lector lo necesita.

Con un prompt suelto sale otra cosa distinta y peor: una lista de pares de URLs sin texto del enlace y sin ubicación. Es decir, el trabajo fácil hecho y el difícil pendiente. Lo que cuesta de verdad no es decidir que el artículo A debería enlazar al B, es encontrar el párrafo donde ese enlace cabe sin forzar la lectura y escribir la frase que lo sostiene.

## Cómo trabaja

Primero mide, luego propone. Cuenta los enlaces internos que recibe cada página contando solo los del cuerpo del texto, porque los del menú y el pie los recibe todo el sitio y no distinguen nada. De ahí salen las huérfanas, las casi huérfanas y el desequilibrio típico: artículos del blog con diez enlaces y la página de servicio del mismo tema con ninguno.

Después elige entre diez y quince destinos y los ordena: páginas comerciales infraenlazadas, páginas publicadas hace poco, páginas que rondan la segunda página de resultados y huérfanas con función real. Un plan corto se ejecuta; uno de doscientos enlaces se queda en el cajón.

Solo entonces busca los orígenes, y por relevancia antes que por fuerza: la página que enlaza tiene que hablar ya del tema del destino en algún párrafo. Y cierra con lo que casi nadie entrega: el texto del enlace, variado entre todos los que apuntan al mismo sitio, y el H2 y las primeras palabras del párrafo donde va. Cuando no hay párrafo que lo admita, escribe la frase nueva que hay que insertar.

## Un ejemplo

```text
Usa la skill de plan de enlazado interno.

Te paso el export de mi crawler de ejemplo.com (URL, title,
enlaces internos entrantes y salientes, código de respuesta) y
el export de Search Console de los últimos 6 meses. Vendemos
software de gestión de almacén a empresas industriales. Las
páginas comerciales son /producto, /sectores y /precios, y
acabamos de publicar cuatro guías en /blog.
```

Lo que devuelve es el diagnóstico de cada URL con sus enlaces entrantes actuales y su estado, la tabla de enlaces propuestos con origen, sección, texto del enlace, destino y motivo, las frases nuevas ya redactadas para las que no tienen hueco, la lista de enlaces existentes que apuntan a redirecciones, y tres tandas de ejecución.

## Cuándo no usarla

Si todavía no sabes qué keyword ataca cada página, el plan va a mover fuerza sin saber hacia dónde: eso se resuelve antes con el [mapa de keywords a URLs](/skills/mapa-keyword-url). Si lo que buscas es empujar consultas concretas que ya están cerca de la primera página, el enlazado es una de las acciones posibles, pero la priorización sale mejor de la skill de [oportunidades en posiciones 4 a 20](/skills/oportunidades-posicion-4-20). Y si el problema de fondo es que las secciones del sitio no tienen sentido ni jerarquía, los enlaces del cuerpo no lo van a tapar: eso se decide en la [arquitectura web](/blog/arquitectura-web-seo-b2b).
