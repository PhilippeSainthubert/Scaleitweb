---
title: "Cómo escribir microcopy UX con IA: skill de textos de la app"
description: "Skill que reescribe botones, errores, estados vacíos y onboarding de tu app desde capturas o cadenas, con una tabla de antes y después razonada."
nombre: "Microcopy de producto y mensajes de la app"
tema: contenido
pubDate: 2026-12-14
necesita:
  - "Capturas de pantalla, textos copiados o el fichero de cadenas con sus claves"
  - "Qué hace el producto y quién lo usa"
  - "Qué intenta hacer el usuario en cada pantalla"
  - "Guía de tono y glosario, si existen"
  - "Límites de caracteres e idiomas, si aplican"
entrega: "Una tabla de antes y después por pantalla, con tipo de texto, motivo del cambio, caracteres y prioridad, más el glosario de términos, los problemas que no se arreglan con texto y las dudas para el equipo de producto."
herramientas: ["Capturas de pantalla", "Fichero de cadenas de texto", "Guía de tono"]
preguntas:
  - p: "¿Qué es el microcopy en una aplicación?"
    r: "Son los textos cortos de la interfaz: botones, etiquetas, mensajes de error, estados vacíos, confirmaciones y pasos de onboarding. Son pocos caracteres, pero deciden si el usuario entiende qué pasa y qué tiene que hacer."
  - p: "¿Puedo pasarle directamente el fichero de traducciones de la app?"
    r: "Sí. La skill respeta claves, variables y formato, y te devuelve el mismo fichero con los textos nuevos. Lo que suele faltar es contexto: si una cadena no se entiende sin ver la pantalla, la marca como dudosa en vez de reescribirla a ciegas."
  - p: "¿Cómo debe ser un buen mensaje de error?"
    r: "Dice qué ha pasado, por qué si sirve saberlo y qué puede hacer el usuario, sin culparle y sin humor. Si el sistema no conoce la causa, la skill no se la inventa: lo anota como cambio de producto."
  - p: "¿Sirve si no tenemos guía de tono?"
    r: "Sí. Trabaja con un tono neutro, claro y de tú, y lo avisa. Si quieres que la interfaz suene como la marca, conviene definir antes la guía."
---

Para escribir microcopy UX con IA sin que salgan frases genéricas, hay que darle a la IA el contexto de cada pantalla y un criterio distinto para cada tipo de texto. Esta skill hace eso: toma capturas, textos copiados o el fichero de cadenas de tu producto y reescribe botones, etiquetas, errores, estados vacíos, confirmaciones y onboarding, con una tabla de antes y después que explica cada cambio.

Compensa cuando la interfaz ha crecido a trozos y cada pantalla habla distinto, cuando soporte recibe preguntas que un texto mejor evitaría, o antes de traducir el producto, porque traducir textos confusos multiplica el problema por cada idioma.

## Para qué sirve

Los textos de una aplicación B2B se escriben casi siempre al final, por quien programa la pantalla y con prisa. El resultado se reconoce enseguida: botones que dicen "Aceptar" en un diálogo que borra datos, errores que muestran un código y nada más, listas vacías que no dicen qué aparecerá ahí ni cómo empezar, y la misma cosa llamada "proyecto" en un menú y "espacio" en otro.

Hacerlo a mano funciona, pero es lento y depende de quién revise. Con un prompt suelto suele salir peor: la IA no sabe qué hace el botón ni qué causa el error, así que rellena con suposiciones. Promete que "tus datos están a salvo" sin saberlo, mete un "¡Ups!" en un fallo de pago o alarga un botón hasta que deja de caber. Y como revisa cada frase por separado, no detecta que el título de un diálogo y su botón cuentan cosas distintas.

## Cómo trabaja

Empieza por el inventario: cada cadena con su clave y su tipo (acción, etiqueta, ayuda, estado vacío, error, confirmación, carga, diálogo destructivo, onboarding). El tipo va primero porque cada uno se evalúa con reglas propias. Un error necesita qué ha pasado y cómo salir; un estado vacío necesita distinguir si es el primer uso, una búsqueda sin resultados o una lista que el usuario acaba de completar.

Después anota el contexto de cada texto: dónde aparece, qué acaba de pasar y qué puede hacer el usuario. Lo que no sabe, no lo supone: lo deja como duda para el equipo.

Con eso fija un glosario mínimo, un término por concepto, y solo entonces reescribe. Ajusta el tono a la situación (cercano en una bienvenida, sobrio en un error o un pago) siguiendo la [guía de tono de la marca](/skills/guia-tono-de-marca-b2b) si existe. Respeta variables, plurales y longitudes, y marca para diseño cualquier texto que crezca en un sitio estrecho.

Al final prioriza: primero lo que puede provocar un error o una pérdida de datos, después lo confuso o inconsistente, y por último el estilo. Lo que ya está bien se queda como está.

## Un ejemplo

```text
Usa la skill de microcopy de producto y mensajes de la app.

Te adjunto el fichero es.json de nuestra app y seis capturas
del flujo de alta y de la pantalla de facturas.

Es un software de facturación para despachos profesionales.
Lo usan administrativos, no siempre con soltura técnica.

En la pantalla de facturas el usuario crea, envía y anula
facturas. "Anular" no borra: genera una factura rectificativa.

Nuestro tono: de tú, directo, sin chistes. Los botones no
pueden pasar de 24 caracteres.
```

Lo que devuelve es un resumen con los patrones de fallo más repetidos, el glosario con los términos elegidos, la tabla de antes y después agrupada por pantalla con el motivo de cada cambio y su prioridad, la lista de problemas que no se arreglan con texto (por ejemplo, un error cuya causa el sistema no comunica) y las dudas que el equipo tiene que resolver. Si se le pasa un fichero, también lo devuelve con los textos nuevos y las mismas claves.

## Cuándo no usarla

No arregla un flujo mal diseñado. Si el onboarding obliga a recorrer cinco pantallas antes de hacer nada útil, la skill lo señala, pero el arreglo es de producto, no de copy.

Tampoco es la herramienta para los textos de una landing o de captación: los botones de una página comercial siguen otra lógica, la del compromiso que pides, y se trabajan con [la skill de copy de CTA](/skills/copy-cta-b2b). Los emails automáticos del producto tienen su propia [revisión de emails transaccionales](/skills/emails-transaccionales-revision).

No revisa textos legales, de consentimiento o de privacidad: los marca para quien corresponda. Y no dice cuánto va a mejorar la activación o a bajar el soporte. Entrega textos más claros con su razón; el efecto lo mide tu equipo.
