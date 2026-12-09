---
title: "La IA no lee mi web por el JavaScript: skill para comprobarlo"
description: "Si la IA no lee tu web por el JavaScript: una skill que compara el HTML servido con el renderizado y prioriza los arreglos técnicos."
nombre: "Comprobación de contenido visible sin JavaScript"
tema: geo
pubDate: 2026-12-09
necesita:
  - "La URL exacta que quieres comprobar"
  - "El HTML servido, con curl o viendo el código fuente"
  - "El HTML renderizado, copiado desde el inspector"
  - "Qué tiene que ver ahí un modelo: precio, tabla, respuesta"
  - "Opcional: framework, CDN y una captura con user agent de bot"
entrega: "La tabla de qué bloques de la página llegan al HTML servido y cuáles necesitan JavaScript, un clic o aceptar cookies, el hueco medido en palabras, y los arreglos técnicos ordenados por lo que hay en juego con su prueba de verificación."
herramientas: ["Código fuente HTML", "Chrome DevTools", "curl"]
preguntas:
  - p: "¿Los rastreadores de IA ejecutan JavaScript?"
    r: "Depende de cada uno y conviene comprobarlo en su documentación antes de dar nada por hecho. La skill no se apoya en esa respuesta: mide la diferencia entre lo que sirve tu servidor y lo que se ve en pantalla, y ese hueco es un riesgo con cualquiera que no renderice."
  - p: "¿Hace falta cambiar de framework para arreglarlo?"
    r: "Casi nunca, y la skill no lo propone. Lo habitual es renderizar en servidor los bloques que importan, sacar precios y tablas a HTML y convertir en enlaces reales la navegación hecha con botones."
  - p: "¿Vale con meter el contenido en una etiqueta noscript?"
    r: "Es un parche y la skill lo marca como tal. Sirve para dejar algo donde no había nada, pero no equivale a servir el contenido real en su sitio dentro del documento."
  - p: "¿Analiza toda la web o una página?"
    r: "Una URL por análisis, para que la comparación sea limpia. Lo práctico es pasarla por una página de cada plantilla: home, página de servicio, precios y un artículo."
---

Esta skill compara el HTML que tu servidor entrega con lo que se ve en pantalla una vez renderizada la página, y te dice qué texto, titulares, precios, tablas y enlaces no existen para un rastreador que no ejecuta JavaScript. Si sospechas que la IA no lee tu web por el JavaScript, esto lo convierte en una lista concreta: qué bloque falta, qué consecuencia tiene y qué hay que tocar para recuperarlo.

Compensa cuando la web está hecha con un framework moderno, el contenido se ve perfecto en el navegador y aun así nadie lo cita, nadie lo resume bien o el precio nunca aparece en las respuestas.

## Para qué sirve

El fallo es silencioso y por eso dura años. Abres la página, ves el titular, la tabla de planes y las preguntas frecuentes, y das por hecho que eso es lo que hay. Pero lo que sale del servidor puede ser un contenedor casi vacío con un paquete de JavaScript que monta la página en el navegador. Quien no renderiza recibe el contenedor.

Hecho a mano, el análisis se queda a medias por tres motivos muy repetidos. El primero es comparar mal: se mira la página navegando por la web hasta llegar a ella, cuando lo que importa es pedir esa URL de cero, que es lo que hace un rastreador. El segundo es buscar a ojo: el texto puede estar en el documento dentro de un bloque JSON de hidratación, lo encuentras con un buscador y lo das por bueno, aunque no esté como texto legible en su sitio. El tercero es quedarse en el texto y olvidar lo demás: los enlaces hechos con botones, el canonical inyectado en cliente y el JSON-LD que se añade al renderizar fallan igual, y dejan páginas correctas a las que nadie llega.

Un prompt suelto tipo "mira si mi web es legible para la IA" no resuelve nada de esto, porque no fija el método de captura ni el criterio de qué cuenta como servido. Antes de revisar el render conviene descartar lo otro: que no haya un bloqueo de acceso, cosa que mira la skill de [auditoría de acceso de los bots de IA](/skills/auditoria-rastreo-bots-ia).

## Cómo trabaja

El orden va de capturar bien a medir, y solo al final propone arreglos. Empezar por los arreglos es lo que lleva a renderizar en servidor cosas que ya estaban servidas.

Primero fija las dos capturas de la misma URL, con sus trampas: redirecciones, barra final, cache del CDN y el aviso de cookies, que hay que esquivar porque un rastreador no acepta nada. Después recorre una lista corta de lo que de verdad importa, de H1 y precios a tablas, preguntas frecuentes, enlaces internos y datos estructurados, en vez de auditar el HTML entero.

Luego clasifica bloque a bloque buscando una frase literal de la versión renderizada dentro del HTML servido, y cada uno queda como servido, solo con JavaScript, solo tras un clic, tras aceptar cookies o fuera de alcance. Con eso mide el hueco en palabras y pone el umbral: por encima del 90% son detalles, por debajo del 20% la página es un contenedor vacío y los parches no valen. El porcentaje no decide solo, porque un precio ausente pesa más que trescientas palabras de blog.

Al final comprueba qué recibe un rastreador y no solo tu navegador, revisa enlaces, metadatos y JSON-LD, y ordena los arreglos por lo que recuperan y lo que cuestan, con la frase exacta que tendrá que aparecer en el código fuente para dar el cambio por bueno.

## Un ejemplo

```text
Usa la skill de comprobación de contenido visible sin JavaScript.

URL: https://dominio.com/precios

Te pego dos cosas: el HTML que devuelve curl y el HTML
renderizado copiado del inspector.

La web está hecha con React, creo que sin renderizado en
servidor, y hay un CDN delante. Lo que me importa que se
lea es la tabla de planes con los precios, las preguntas
frecuentes y los enlaces a cada página de producto.
```

Lo que devuelve es el veredicto en cuatro líneas, la tabla de cobertura bloque a bloque con la frase de prueba usada en cada uno, el hueco medido en palabras con los elementos críticos ausentes, qué cambia cuando la página se pide con un user agent de bot, los arreglos ordenados con su esfuerzo y su equipo, y la comprobación que hay que repetir después.

## Cuándo no usarla

No es una auditoría SEO técnica. Mira una URL a fondo, no el sitio entero: para rastrear miles de páginas, redirecciones e indexación hace falta otra herramienta y otro enfoque, como el de [auditoría SEO técnica](/blog/auditoria-seo-tecnica).

Tampoco arregla el contenido. Que una página sea legible es condición necesaria y nada más: si el texto no responde a lo que la gente pregunta, servirlo en HTML no cambia nada, y ese trabajo es el de [reescribir una página para ser citada](/skills/reescribir-pagina-citable).

Y si la página devuelve un error, un 403 o un reto de verificación al pedirla, el problema es de acceso y no de render. Ahí la skill lo dice y para, porque sin HTML que comparar no hay diagnóstico que hacer.
