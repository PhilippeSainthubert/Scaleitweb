---
title: "Cómo optimizar el anchor text de los enlaces internos: la skill"
description: "Una skill que audita el texto de tus enlaces internos, detecta anchors genéricos, repetidos o contradictorios y entrega la reescritura de cada uno."
nombre: "Auditoría de anchor text interno"
tema: seo
pubDate: 2026-12-04
necesita:
  - "Export de enlaces internos del crawler: origen, destino y texto del enlace"
  - "El tema o keyword objetivo de cada URL de destino, o su title y H1"
  - "Qué vende la empresa y qué URLs son comerciales"
  - "Export de Search Console, si lo tienes"
entrega: "El perfil de anchors de cada página de destino y la tabla de reescrituras enlace por enlace, con el texto actual literal, el texto nuevo ya redactado y la acción a aplicar."
herramientas: ["Export de crawl", "Hoja de cálculo", "Google Search Console"]
preguntas:
  - p: "¿Cuál es el anchor text ideal para un enlace interno?"
    r: "El que dice a dónde lleva leído solo, sin la frase que lo rodea. En la práctica, de dos a seis palabras que describan el tema de la página de destino. No hay un texto ideal único: lo que importa es el conjunto de textos que recibe esa página, no un enlace aislado."
  - p: "¿Es malo repetir siempre el mismo anchor exacto?"
    r: "Cuando una página recibe muchos enlaces y casi todos usan el mismo texto exacto, se lee como una plantilla y deja de aportar matices. La skill trabaja con un umbral propio, no de ningún buscador: por encima del 60% de un mismo texto con más de diez enlaces, marca el destino para variar."
  - p: "¿Cuentan los enlaces del menú y del pie?"
    r: "Para el perfil de cada página, no. Los recibe el sitio entero y no diferencian nada. La skill los separa y los trata en bloque, con una sola decisión por cada bloque de plantilla."
  - p: "¿En qué se diferencia del plan de enlazado interno?"
    r: "El plan de enlazado interno propone enlaces nuevos entre páginas que hoy no se enlazan. Esta skill solo mira los enlaces que ya existen y arregla su texto, su destino o los quita."
---

Esta skill audita el texto de los enlaces internos que ya tiene tu web y devuelve la reescritura de cada uno. Partiendo del export de enlaces de un crawler, clasifica cada anchor (vacío, genérico, de marca, descriptivo, exacto, contradictorio), mide qué textos recibe cada página de destino y entrega una tabla donde cada fila trae el texto actual literal, el texto nuevo ya redactado y la acción: reescribir, cambiar el destino o quitar el enlace.

Compensa cuando la web ya tiene cientos o miles de enlaces internos acumulados por años de publicar, y lo que falta no son enlaces nuevos sino que los que hay digan algo.

## Para qué sirve

El anchor text interno es la única parte del enlazado que le dice al buscador, y al lector, de qué va la página a la que apunta. Y es la primera que se pierde cuando el contenido se publica con prisa: "aquí", "leer más", "este artículo", el nombre del servicio repetido ochenta veces exactamente igual, o un enlace cuyo texto habla de precios y lleva a una página que no menciona ninguno.

El problema no se ve enlace a enlace. Cada uno aislado parece aceptable. Se ve al agrupar: una página comercial que recibe cuarenta enlaces y treinta y cinco dicen "más información", o un mismo texto apuntando a dos URLs distintas, con lo que el propio sitio está diciendo que las dos páginas van de lo mismo.

Hecho a mano, se atasca en el volumen. Abres el export, tiene nueve mil filas, la mitad son el menú repetido en cada página, y ordenar eso por destino para ver el patrón ya es media mañana. Con un prompt suelto sale lo contrario: una lista de buenas prácticas genéricas y cero filas aplicables, o peor, anchors "nuevos" para enlaces que nadie ha comprobado que existan.

## Cómo trabaja

Primero limpia, luego mide, y solo al final escribe. Separa los enlaces de plantilla de los editoriales, porque si cuentas el menú todas las páginas salen bien enlazadas y ninguna señal significa nada. Después clasifica cada anchor editorial y construye el perfil de cada página de destino: cuántos textos distintos recibe, cuál domina y en qué porcentaje, cuántos son genéricos.

De ahí salen las dos comprobaciones que sostienen la auditoría: el mismo texto apuntando a varias URLs, que hay que resolver eligiendo cuál se queda con esa señal, y los enlaces cuyo destino redirige, da error o está canonicalizado a otra página, donde lo que se cambia no es el texto sino la URL.

Al priorizar, el orden no es alfabético ni por volumen: primero los contradictorios, que mandan la señal a otra parte, luego los genéricos hacia páginas comerciales. Y la primera tanda se queda entre cuarenta y sesenta reescrituras, porque una auditoría de miles de filas no la ejecuta nadie.

## Un ejemplo

```text
Usa la skill de auditoría de anchor text interno.

Te paso el export de enlaces internos de mi crawler para
ejemplo.com: origen, destino, texto del enlace, posición y
código de respuesta del destino. También el mapa de keyword a
URL con el tema de cada página. Vendemos software de firma
electrónica a asesorías y despachos. Las páginas comerciales
son /producto, /precios y /sectores/asesorias.
```

Lo que devuelve es el perfil de anchors de cada destino con su estado, la tabla de reescrituras con el texto actual literal y el nuevo, las frases que hay que sustituir enteras cuando el texto nuevo no encaja, la lista de textos que hoy apuntan a varias URLs con la que se queda cada uno, los enlaces hacia destinos rotos con su URL final, y el orden de ejecución por tandas.

## Cuándo no usarla

Si el problema es que hay páginas que no recibe ningún enlace, esto no lo arregla: ahí necesitas enlaces nuevos, y eso es el [plan de enlazado interno](/skills/plan-enlazado-interno). Si no tienes claro qué keyword ataca cada página, la auditoría no puede juzgar si un anchor contradice a su destino, y conviene cerrar antes el [mapa de keywords a URLs](/skills/mapa-keyword-url). Y si dos páginas compiten de verdad por la misma consulta, unificar sus anchors ayuda pero no resuelve el fondo: eso se decide en la [canibalización de keywords](/blog/canibalizacion-de-keywords).
