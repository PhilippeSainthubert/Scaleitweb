---
title: "Extensiones de anuncio en Google Ads: ejemplos y una skill"
description: "Cómo escribir las extensiones de anuncio de Google Ads en B2B: una skill que redacta enlaces de sitio, textos destacados, extractos e imágenes."
nombre: "Extensiones de anuncio para B2B"
tema: google-ads
pubDate: 2026-12-03
necesita:
  - "Lista o export de campañas y grupos con sus keywords"
  - "Texto de las páginas de destino, pegado o con la URL"
  - "URL del sitio que podrían ser destino de un enlace"
  - "Qué vendéis, a quién y cuál es la conversión que cuenta"
  - "Los límites de caracteres y formatos que muestra tu cuenta"
entrega: "Los enlaces de sitio, textos destacados, extractos, imágenes y formulario de clientes potenciales redactados, cada uno con su recuento de caracteres, su destino y el nivel al que va. Incluye la prueba de solapamiento con el anuncio y lo que hoy el sitio no sostiene."
herramientas: ["Texto de landing", "Export de grupos de anuncios", "Google Ads"]
preguntas:
  - p: "¿Las extensiones siguen llamándose así?"
    r: "En la interfaz actual aparecen como recursos o assets, pero la mayoría de la gente las sigue llamando extensiones. La skill usa el nombre que veas en tu cuenta y no da por buena ninguna etiqueta de menú."
  - p: "¿Cuántos enlaces de sitio hay que poner?"
    r: "Los que tengan una página detrás que responda algo distinto. Si solo hay tres destinos buenos, mejor tres que seis inventados: dos enlaces que apuntan a anclas de la misma landing son el mismo destino disfrazado."
  - p: "¿Pongo las extensiones a nivel de cuenta o de grupo?"
    r: "Cada recurso baja al nivel más bajo en el que siga siendo cierto para todo lo que cuelga de él. Lo transversal, a cuenta; lo que depende de la intención de búsqueda, a grupo. Dejarlo todo a nivel de cuenta hace que veinte grupos enseñen lo mismo."
  - p: "¿Merece la pena el formulario de clientes potenciales en B2B?"
    r: "Solo si la oferta se entiende sin visitar la página y hay alguien que contesta rápido. Rellena más y califica menos que una landing, así que la skill dice si procede o no antes de redactarlo."
---

Esta skill convierte tu export de grupos de anuncios y el texto de tus páginas de destino en el juego completo de extensiones de anuncio de Google Ads: enlaces de sitio, textos destacados, extractos de sitio, imágenes y, si procede, formulario de clientes potenciales. Si buscabas ejemplos de extensiones de anuncio, aquí no te vas con una lista genérica: cada pieza se redacta contra una página concreta que existe, se asigna al nivel que le toca y se comprueba que no repita lo que ya dice el anuncio.

Compensa cuando montas una campaña nueva, cuando heredas una cuenta en la que todo cuelga del nivel de cuenta o cuando los anuncios y sus extensiones parecen escritos por dos personas distintas.

## Para qué sirve

Las extensiones ocupan la mayor parte del espacio del anuncio, y casi siempre son lo último que alguien escribe. Se copian de otra campaña, se ponen a nivel de cuenta para quitárselas de encima y se olvidan durante un año.

Lo que sale mal a mano es repetible. Enlaces que apuntan a "Inicio", "Blog" y "Sobre nosotros", es decir, clics que ya ibas a tener llevados a páginas que no cierran nada. Textos destacados que son adjetivos: "calidad", "profesionalidad", "atención personalizada". Un enlace a precios en una cuenta que no tiene página de precios. Y el fallo más caro: prometer en un enlace algo que la página de destino no sostiene, que es la misma rotura de coherencia que castiga [el nivel de calidad de la cuenta](/blog/mejorar-nivel-calidad-google-ads).

Con un prompt suelto sale peor, porque el resultado parece correcto: cuatro enlaces simétricos con URL inventadas que suenan verosímiles y que nadie comprueba hasta que un comercial hace clic.

## Cómo trabaja

Primero decide el nivel, antes de redactar una sola línea. Cada recurso baja al nivel más bajo en el que siga siendo cierto para todo lo que cuelga de él, con una prueba sencilla: si se mostrase junto a la búsqueda más fría del grupo, ¿seguiría teniendo sentido?

Después hace el inventario de destinos reales. Lee lo que responde cada URL candidata en sus dos primeras líneas y descarta las que redirigen o repiten la página del anuncio. Lo que no existe no se escribe: se apunta en la lista de lo que falta en el sitio.

Solo entonces redacta, tipo por tipo y con criterio propio para cada uno. Los enlaces responden preguntas distintas del comprador. Los textos destacados quitan objeciones con hechos comprobables, no con adjetivos. Los extractos necesitan una lista homogénea de verdad. Las imágenes, material propio que aguante los recortes.

Al final hace la prueba que casi nadie hace: montar el anuncio completo sobre papel, titulares y recursos juntos, y leerlo del tirón buscando ideas repetidas y contradicciones, del tipo "precios desde X" conviviendo con "presupuesto a medida".

## Un ejemplo

```text
Usa la skill de extensiones de anuncio para B2B.

Te paso el export de grupos de anuncios con sus keywords y
el texto de las dos landings de destino. URL que podrían ser
enlace: /precios, /casos/industria, /integraciones, /demo.
Vendemos software de mantenimiento a fábricas en España y la
conversión es pedir demo. Límites que me muestra la cuenta:
[caracteres de título y descripción de los enlaces, número de
textos destacados, cabeceras de extracto disponibles].
Legal no deja hablar de ahorro garantizado.
```

Lo que devuelve es el mapa de niveles, la tabla de enlaces con su recuento de caracteres y la pregunta que responde cada uno, los textos destacados con la objeción que quitan y su respaldo, el extracto con su cabecera, qué imagen pedir, la decisión sobre el formulario y la lista de solapamientos con el anuncio que ha tenido que corregir.

## Cuándo no usarla

Si no tienes el texto de las páginas de destino ni la lista de URL reales, no la uses: saldrán enlaces plausibles hacia páginas que no existen. Si el anuncio en sí está sin tocar, empieza por [los titulares y descripciones del RSA](/skills/variantes-rsa-b2b) y deja los recursos para después, porque la prueba de solapamiento necesita saber qué dice ya el anuncio. Y si la página a la que llega el clic es el problema, ninguna extensión lo arregla: antes toca [auditar la landing](/skills/auditoria-landing-b2b).
