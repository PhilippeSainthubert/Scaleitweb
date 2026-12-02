---
title: "Skill para crear una página de alternativas a un competidor"
description: "Plantilla de página de alternativas a un competidor: una skill que monta la tabla, la ficha de cada opción y las evidencias fechadas de cada afirmación."
nombre: "Página de alternativas a un competidor"
tema: geo
pubDate: 2026-12-02
necesita:
  - "La ficha de tu producto, con precios y límites"
  - "Las páginas públicas del competidor: producto, precios, integraciones"
  - "Por qué se va la gente de ese competidor, con pruebas"
  - "Qué otras alternativas existen en el mercado"
  - "País, idioma y dominio donde se publica"
entrega: "La página de alternativas completa en markdown lista para el CMS, con tabla comparativa, ficha de cada opción incluida la tuya, la sección de cuándo quedarse con el competidor y la hoja de evidencias con fuente y fecha de cada afirmación."
herramientas: ["Web del competidor", "Ficha de producto", "CMS", "Google Search Console"]
preguntas:
  - p: "¿Es legal hacer una página comparando con un competidor?"
    r: "La skill no da consejo legal, así que la respuesta corta es que lo compruebes con quien lleve el tema en tu empresa. Lo que sí hace es ponerte en el lado seguro: cada afirmación sobre el competidor lleva fuente y fecha, nada se publica sin verificar y queda prohibido el lenguaje denigrante."
  - p: "¿Tengo que incluir competidores que me ganan?"
    r: "Sí, y además conviene. Una página donde ganas en todos los criterios se lee como un anuncio y pierde el valor que tiene para quien está decidiendo. La skill obliga a que haya al menos dos criterios donde el competidor gane o empate."
  - p: "¿Mejor una página de alternativas o una de X vs nosotros?"
    r: "Depende de dónde está el que busca. Si todavía está viendo el mapa de opciones, lista de alternativas; si ya os ha reducido a dos, comparativa directa. La skill decide el formato en el primer paso y, si hacen falta las dos, las separa y las enlaza."
  - p: "¿Cada cuánto hay que revisar la página?"
    r: "Cada vez que el competidor cambie precios o planes, y en cualquier caso con una revisión fijada en el calendario. La skill deja la fecha de consulta visible debajo de la tabla y una lista de qué celdas caducan antes."
---

Esta skill convierte la ficha de tu producto y las páginas públicas de un competidor en una página de alternativas completa: la tabla comparativa, la ficha de cada opción incluida la tuya, la sección de cuándo quedarse con el competidor y la hoja de evidencias que respalda cada afirmación con su fuente y su fecha. Devuelve el markdown listo para pegar en el CMS.

Compensa cuando hay un competidor que se lleva las búsquedas de la categoría y tú apareces en las conversaciones de venta pero no en la primera lista que alguien se hace al empezar a comparar.

## Para qué sirve

"Alternativas a X" es una de las pocas consultas en las que el que busca ya ha decidido que va a cambiar algo. Y es, además, el tipo de pregunta que la gente le hace directamente a un asistente: qué opciones hay, en qué se diferencian, cuál encaja con mi caso. Para que tu página entre en esa respuesta tiene que contener varias opciones comparadas con criterios concretos, no una ventaja propia repetida cinco veces.

Hecho a mano, falla casi siempre por el mismo sitio: la tabla sale con ticks verdes en tu columna y cruces en la del otro, tu ficha ocupa el triple que las demás y no hay un solo escenario en el que recomiendes al competidor. El lector lo detecta en diez segundos, y un modelo que resume la página tampoco tiene mucho que extraer de ahí.

El segundo fallo es el peligroso. Con un prompt suelto, el asistente rellena los huecos de la columna ajena: se inventa un precio, un límite de plan o una integración que no existe. Publicar eso sobre un competidor no es solo un error de contenido.

## Cómo trabaja

El orden está pensado para que lo verificable vaya antes que lo redactado.

Primero decide el formato. Lista de alternativas o comparativa directa, según dónde esté el que busca, porque mezclarlas da una página que no responde bien ninguna de las dos consultas.

Después monta la hoja de evidencias, antes de escribir una sola frase de la página. Cada afirmación sobre el competidor se clasifica en publicada, inferida o no verificable, con URL, frase literal y fecha de consulta. Lo no verificable no entra. Y las que entran se formulan por lo que sí es cierto: no "no tiene integración con Y", sino qué no aparece publicado y a qué fecha.

Solo entonces elige los ejes, y los saca de los motivos reales por los que alguien se va, no de tu lista de funcionalidades. El control de sesgo va aquí: al menos dos criterios donde el competidor gane o empate. Si ganas en todos, los ejes están elegidos a tu medida. Para fijar antes los ejes del mercado entero, encaja bien el [mapa de posicionamiento frente a competidores](/skills/mapa-posicionamiento-competencia).

Al final escribe la tabla con valores concretos, la ficha de cada opción en el mismo molde y la sección de cuándo quedarse con el competidor, que suele ser el bloque que mejor se cita porque responde algo que casi nadie responde. La estructura sigue las mismas reglas de bloques autocontenidos de [cómo escribir contenido que la IA pueda citar](/blog/escribir-para-que-la-ia-te-cite).

## Un ejemplo

```text
Usa la skill de página de alternativas a un competidor.

Vendemos un software de facturación para asesorías en España, de 5 a
50 empleados, desde 39 euros por usuario y mes. El competidor es el
líder de la categoría: te pego su página de precios, la de producto
y la de integraciones, copiadas hoy.

Te paso también los 14 motivos de pérdida del CRM de este año y las
otras cuatro herramientas que nos salen en las demos. Público España,
español, se publica en nuestro blog.
```

Lo que devuelve es el veredicto con el formato elegido, los datos on-page, la página entera en markdown con su tabla y sus fichas, la hoja de evidencias con el estado de cada afirmación, los fragmentos citables con la pregunta que contesta cada uno, lo que falta que aporte alguien de la empresa y qué revisar y cada cuánto.

## Cuándo no usarla

Si no tienes material público del competidor más allá de su home, no hay con qué comparar: la skill lo pide y, si no llega, deja las celdas en "no publicado", lo que da una página pobre. Si tampoco sabes por qué se va la gente del competidor, el trabajo es anterior y empieza por hablar con clientes. Y si lo que quieres es arreglar una comparativa que ya tienes publicada y no se cita nunca, el camino corto es [reescribir esa página para ser citada](/skills/reescribir-pagina-citable).
