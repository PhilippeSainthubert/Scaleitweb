---
title: "Propuesta de valor de un producto B2B con IA: skill de mensaje"
description: "Skill que convierte notas de producto, precios y llamadas de venta en la casa de mensajes de un producto B2B: promesa, pruebas, segmentos y frases vetadas."
nombre: "Mensaje y propuesta de valor de producto"
tema: contenido
pubDate: 2026-12-13
necesita:
  - "Notas de producto, con limitaciones y hoja de ruta aparte"
  - "Hoja de precios con lo que incluye cada plan"
  - "Tres o cuatro transcripciones de llamadas de venta"
  - "Texto o URL de la web actual del producto"
  - "Opcional: segmentos, competidores y pruebas disponibles"
entrega: "La casa de mensajes del producto: promesa principal, hasta tres pilares con su prueba graduada, mensajes por segmento, frases prohibidas con su alternativa y la lista de pruebas e incoherencias con el precio pendientes."
herramientas: ["Notas de producto", "Transcripciones de llamadas de venta", "Web actual", "Hoja de precios"]
preguntas:
  - p: "¿Bastan tres o cuatro llamadas para definir la propuesta de valor?"
    r: "Bastan para empezar con criterio, no para sacar conclusiones estadísticas. La skill trata lo que aparece en dos llamadas de empresas distintas como patrón provisional, lo que sale en una como señal, y te deja preguntas para confirmarlo en las siguientes."
  - p: "¿En qué se diferencia de la skill de propuesta de valor de empresa?"
    r: "Aquella define el mensaje raíz de toda la empresa y la versión larga para la home. Esta trabaja un producto o módulo concreto, cruza lo que promete con lo que incluye cada plan y su precio, y añade mensajes por segmento y la lista de frases que ventas no debe usar."
  - p: "¿Por qué hace falta la hoja de precios para escribir un mensaje?"
    r: "Porque el precio es la primera comprobación que hace el comprador. Si la promesa depende de un plan alto o la métrica de cobro la contradice, el mensaje se cae en la primera conversación de precio, y conviene saberlo antes de publicarlo."
---

Esta skill define la propuesta de valor de un producto B2B con IA a partir de material que ya tienes: las notas de producto, la hoja de precios, la web actual y tres o cuatro transcripciones de llamadas de venta. Devuelve una casa de mensajes con la promesa principal, los pilares con su prueba, el mensaje para cada segmento y las frases que nadie debería decir. Compensa cuando lanzas un producto o un módulo nuevo, cuando el producto ha cambiado y la web se ha quedado atrás, o cuando cada comercial lo explica de una forma distinta.

## Para qué sirve

El mensaje de un producto suele escribirse desde dentro: el equipo de producto enumera funcionalidades, marketing las convierte en beneficios y la web acaba diciendo lo que la empresa cree que importa. Las llamadas de venta, que es donde se ve qué hace reaccionar a un comprador y qué le hace dudar, se quedan en la grabadora.

Hecho a mano o con un prompt suelto, falla casi siempre por los mismos sitios. Se cita lo que dijo el comercial como si fuera la voz del cliente. Se promete algo que solo está en el plan más caro o que ni siquiera existe todavía, porque estaba en la hoja de ruta. Se da por patrón lo que dijo un único prospecto. Y la lista de lo que no hay que decir no existe, así que cada comercial improvisa promesas que luego no se cumplen.

## Cómo trabaja

Primero ordena las fuentes por lo que valen: las llamadas son evidencia del comprador, pero solo cuando habla el prospecto; las notas de producto dicen qué hace, no qué gana el cliente; la web es la hipótesis que se revisa, nunca la prueba. En cada llamada busca cinco momentos: qué disparó la búsqueda, cómo nombran el problema, qué usan ahora, cuándo mostraron interés y cuándo dudaron.

Después cruza cada capacidad con el plan donde está, su prueba y las llamadas que la apoyan. Ese cruce va antes de redactar nada porque decide qué se puede prometer: una promesa que no está en el plan que más se vende, o que choca con la forma de cobrar, no sobrevive a la primera conversación de precio.

Con eso elige la promesa entre tres candidatas, monta como mucho tres pilares con la prueba graduada de fuerte a ninguna, adapta el orden de los pilares a cada segmento sin cambiar la promesa y saca las frases prohibidas de lo que el producto no hace, de lo que enfrió a los prospectos y de los comodines que podría decir cualquier competidor. Cada frase prohibida lleva su alternativa, porque una lista de vetos sin alternativa no la usa nadie.

Si lo que necesitas es el mensaje de la empresa entera, empieza por la skill de [propuesta de valor y mensaje principal](/skills/propuesta-de-valor-b2b). Y cuando la casa esté aprobada, la de [vocabulario común y auditoría de materiales](/skills/casa-de-mensajes-messaging) revisa frase a frase que el deck, los emails y la web la cumplen.

## Un ejemplo

```text
Usa la skill de mensaje y propuesta de valor de producto.

Producto: un módulo nuevo de nuestro software de gestión para
controlar gastos de viaje. Te pego las notas de producto con
lo que hace hoy, sus limitaciones y lo que llega el año que viene.

Precios: tres planes, cobro por usuario activo, el módulo va
incluido solo en los dos superiores.

Te adjunto cuatro transcripciones de demos: dos con despachos
profesionales, una con una ingeniería y una con una consultora.
Dos avanzaron y dos se perdieron. Y la URL de la página actual.
```

La skill devuelve un resumen de cinco líneas con el nivel de evidencia, el mapa de las cuatro llamadas con citas literales, la tabla de capacidad, plan y prueba, la promesa elegida con las dos descartadas, los pilares, una tabla de mensajes por segmento y la lista de frases prohibidas con su alternativa. En un caso así lo esperable es que marque como pendiente cualquier promesa que dependa de lo que llega el año que viene y que avise si el mensaje habla de "todo el equipo" mientras se cobra por usuario. Los segmentos con una sola llamada detrás salen marcados como hipótesis.

## Cuándo no usarla

No sirve sin llamadas reales si buscas algo más que una hipótesis. La skill trabaja igual con notas internas, pero lo marca todo como provisional y el resultado vale lo que valga la opinión del equipo.

No decide precios ni empaquetado. Señala dónde el precio contradice el mensaje y deja la decisión fuera; para eso está la skill de [estrategia de pricing y empaquetado](/skills/estrategia-pricing-saas-b2b).

Tampoco escribe la página del producto, los emails ni el deck. Entrega la casa de mensajes de la que salen esas piezas. Y si el material no da para ningún diferencial que un competidor no pueda decir igual, te lo dirá en el resumen: eso no se arregla redactando mejor.
