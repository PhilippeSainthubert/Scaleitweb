---
title: "Auditoría SEO de una página gratis: skill para IA con tu HTML"
description: "Skill gratuita que audita el SEO on-page de una URL con su HTML y su keyword y devuelve los cambios priorizados, con title, H1, alts y schema listos."
nombre: "Auditoría SEO express de una página"
tema: seo
pubDate: 2026-12-14
necesita:
  - "HTML de la página (código fuente) o, en su defecto, su texto completo"
  - "Keyword objetivo y una o dos variantes"
  - "Tipo de página y qué vende la empresa"
  - "País e idioma del público"
  - "Texto de dos o tres páginas que ya posicionan, si lo tienes"
entrega: "Un veredicto de tres líneas y una tabla de hasta 15 cambios priorizados, cada uno con la cita del HTML actual, más los textos nuevos listos para pegar: title, meta, encabezados, alts y JSON-LD."
herramientas: ["HTML de la página", "Keyword objetivo", "Search Console (opcional)"]
preguntas:
  - p: "¿Qué diferencia hay entre esta skill y una herramienta SEO de pago?"
    r: "La skill no rastrea la web ni tiene datos de volumen, autoridad o enlaces entrantes: trabaja solo con el HTML que le pegas. A cambio, no te da una puntuación genérica, sino cambios concretos con el texto nuevo escrito y la cita de lo que hay ahora."
  - p: "¿Sirve si solo tengo el texto de la página y no el HTML?"
    r: "Sí, para contenido, encabezados y cobertura de términos. Title, meta, enlaces, imágenes, indexabilidad y datos estructurados quedan fuera, y la skill te lo indica al principio."
  - p: "¿Me dice qué densidad de keyword tengo que tener?"
    r: "No. Repetir más la keyword no ayuda y no hay un porcentaje objetivo con base. La skill revisa qué entidades y términos del tema trata la página y cuáles faltan, y si la keyword aparece de forma natural donde importa."
  - p: "¿Cómo saco el HTML de una página?"
    r: "En el navegador, con la opción de ver el código fuente de la página, que muestra lo que envía el servidor. Si puedes, pega también el HTML renderizado desde las herramientas de desarrollo: comparar los dos permite detectar contenido que solo aparece con JavaScript."
---

Esta skill hace una auditoría SEO de una página gratis y en minutos: le das el HTML de una URL y la keyword por la que quieres posicionar, y te devuelve una lista corta de cambios priorizados con el texto nuevo ya escrito. Compensa cuando tienes una página concreta que no despega, vas a publicar una landing o un artículo y quieres revisarlo antes, o te piden un diagnóstico rápido sin montar una auditoría de todo el sitio.

## Para qué sirve

Revisar el SEO on-page de una URL parece sencillo y por eso se hace mal. A mano, lo normal es mirar el title y el H1, comprobar que la keyword aparece "suficientes veces" y dar la página por buena, sin abrir el `<head>`. Ahí es donde están los fallos que anulan todo lo demás: un `noindex` que se quedó del entorno de pruebas, un canonical que apunta a otra URL o un contenido que solo existe después de ejecutar JavaScript.

Con un prompt suelto pasa lo contrario: el asistente devuelve una lista larga de consejos genéricos ("mejora la velocidad", "añade más contenido"), una puntuación inventada y una densidad de keyword objetivo que no tiene base. Nada de eso se puede aplicar el lunes.

La skill obliga a citar el fragmento real del HTML en cada hallazgo, a escribir el cambio en lugar de describirlo y a parar en 15 cambios como máximo.

## Cómo trabaja

Va de lo que bloquea a lo que pule:

1. **Indexabilidad**: meta robots, canonical, hreflang y si el contenido está en el HTML servido o solo en el renderizado.
2. **Encaje de intención**: si el tipo de página (servicio, artículo, producto) es el que suele ganar esa keyword.
3. **Title y meta description**, con caracteres contados y sin promesas que la página no cumple.
4. **Encabezados**: un H1 coherente con el title, H2 que respondan preguntas reales y jerarquía sin saltos.
5. **Cobertura de entidades**: una lista de 8 a 15 conceptos que una página completa sobre el tema debería tratar, marcados como cubiertos, de pasada o ausentes. Si le das el texto de las páginas que ya posicionan, la lista sale de ahí; si no, la marca como propuesta sin contrastar.
6. **Enlaces** del contenido principal, con sus anclas, y propuestas solo hacia URLs que existan en el material.
7. **Imágenes**: alt de las que informan, texto metido en imágenes y detalles de rendimiento como prioridad baja.
8. **Datos estructurados**: JSON válido, tipo correcto y que cada dato del schema esté visible en la página.

El orden importa porque reescribir el title de una página con `noindex` es trabajo perdido, y afinar encabezados en un artículo que compite por una consulta comercial no lo va a hacer posicionar.

## Un ejemplo

```text
Usa la skill de auditoría SEO express de una página.

Keyword: software de gestión de turnos para hospitales
Variante: planificación de turnos sanitarios
Página: landing de producto. Vendemos un software de cuadrantes
para hospitales y clínicas privadas en España.

Te pego el código fuente de la página y debajo el texto de las
dos primeras páginas que salen en Google para esa búsqueda.
```

Lo que devuelve es un veredicto de tres líneas (si la página puede posicionar, si el tipo encaja y cuál es el cambio principal), la tabla de cambios con la cita literal de lo que hay ahora, qué cambiar, prioridad y esfuerzo, los textos nuevos listos para pegar (title y meta con caracteres contados, H1, H2, alts y un bloque JSON-LD con los datos que faltan marcados como pendientes), la tabla de cobertura de entidades, lo que conviene dejar como está y una lista de lo que no se pudo comprobar sin la web en vivo o sin Search Console.

## Cuándo no usarla

No sirve para auditar un sitio entero: para eso necesitas un crawler y la [auditoría técnica desde export de crawl](/skills/auditoria-tecnica-crawl). Tampoco mira datos de rendimiento: si la página ya está publicada y tiene impresiones, la [optimización de contenido ya publicado](/skills/optimizar-contenido-existente) cruza el texto con tus consultas de Search Console y afina mejor. Si sospechas que el problema es que el contenido depende de JavaScript, la [comprobación de contenido visible sin JavaScript](/skills/render-visible-para-modelos) entra en ese detalle. Y no explica caídas de tráfico ni problemas de autoridad o enlaces externos, que no se ven en el HTML de una página.
