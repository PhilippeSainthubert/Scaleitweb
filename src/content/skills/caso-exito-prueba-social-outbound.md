---
title: "Cómo usar casos de éxito en emails en frío: skill de prueba social"
description: "Skill que convierte un caso de cliente en prueba social para emails en frío: una línea, un bloque con cifra y un mini relato, con versión anónima."
nombre: "Convertir un caso de éxito en prueba social"
tema: outbound
pubDate: 2026-12-13
necesita:
  - "El caso o las notas del proyecto, pegadas tal cual"
  - "El resultado con su punto de partida, periodo y fuente"
  - "Qué permiso hay para nombrar al cliente y dar cifras"
  - "Sector, tamaño y cargo de los prospectos"
entrega: "Tres piezas de prueba social (una línea, un bloque de tres líneas y un mini relato de cinco) en versión con nombre y anonimizada, con la ficha de hechos y su fuente y la lista de lo que confirmar antes de enviar."
herramientas: ["Notas de caso de cliente", "Testimonios", "Datos de resultados"]
preguntas:
  - p: "¿Cómo se mete un caso de éxito en un email en frío sin alargarlo?"
    r: "Con una sola frase dentro del párrafo: tipo de empresa parecida al prospecto, resultado y plazo. El caso entero se guarda para cuando el prospecto pregunte o para un toque avanzado de la secuencia."
  - p: "¿Puedo usar un caso si el cliente no me deja nombrarlo?"
    r: "Sí, describiendo al cliente por sector, tamaño y país en lugar de por nombre. La skill entrega siempre la versión anonimizada y avisa cuando el nicho es tan pequeño que describirlo equivale a nombrarlo."
  - p: "¿Es mejor poner un porcentaje o un número absoluto?"
    r: "Depende de la base. Con números pequeños, el absoluto es más creíble: 'de 3 a 9 clientes' convence más que 'un 200% más'. La skill elige la cifra según lo que le importa al cargo que vas a contactar."
  - p: "¿En qué se diferencia de escribir un caso de éxito para la web?"
    r: "El caso de la web es largo y lo lee alguien que ya te está evaluando. Aquí el formato es de una a cinco líneas y lo lee alguien que no te conoce, así que lo que decide es que se reconozca en la situación de partida."
---

Esta skill toma un caso de cliente o un resultado real y lo convierte en tres piezas de prueba social para emails y mensajes en frío: una línea de una frase, un bloque de tres líneas con cifra y un mini relato de cinco líneas. Para usar un caso de éxito en un email en frío, lo que funciona es una frase en la que el prospecto se reconozca, con un resultado que tenga punto de partida y plazo, no un enlace al PDF del caso.

Compensa cuando tienes clientes con buenos resultados y tus secuencias siguen sin mencionarlos, o cuando los mencionas con un "trabajamos con empresas como X, Y y Z" que nadie lee.

## Para qué sirve

La mayoría de equipos de outbound tienen casos y los usan mal de una de tres formas. Pegan el caso entero y el email pasa de seis líneas a quince. Ponen una cifra suelta, "un 300% más de leads", que sin punto de partida ni plazo suena a anuncio. O tiran de logos, que solo funcionan si el prospecto conoce la marca y se parece a ella.

Hay además dos riesgos que no se ven hasta que pasan: nombrar a un cliente que no ha dado permiso para salir en comunicaciones comerciales, y atribuirte un resultado que en parte vino de otra cosa que cambió en su empresa esos meses. Lo primero te cuesta la relación con el cliente; lo segundo te lo puede preguntar el prospecto en la primera llamada.

Con un prompt suelto, el asistente coge la cifra más llamativa, la redondea y la envuelve en adjetivos. No sabe qué dato es un objetivo y cuál un resultado, ni qué le importa a un director financiero frente a un director comercial.

## Cómo trabaja

Primero separa hechos de interpretaciones: cada dato del caso pasa a una ficha con su fuente y su estado (confirmado, declarado por el cliente o estimación). Las estimaciones no salen en un email en frío.

Después elige una sola cifra con cuatro criterios: que tenga punto de partida y periodo, que le importe al cargo del prospecto, que sea absoluta si la base es pequeña y que no se atribuya en exclusiva lo que tuvo otras causas. Luego decide el ancla de parecido (sector, tamaño o problema), porque en frío la prueba social funciona cuando el prospecto se reconoce en la situación de partida, no cuando el resultado es enorme.

Con eso fija el nivel de confidencialidad, redacta los tres formatos en versión con nombre y anonimizada, les quita el vocabulario de vendedor y dice dónde va cada uno en la secuencia. El orden importa: si escribes antes de decidir la cifra y el permiso, acabas reescribiendo todo.

Si estás montando el mensaje donde va a ir la pieza, el artículo sobre [cómo escribir un primer email en frío que se conteste](/blog/primer-email-que-se-contesta) explica dónde encaja la prueba dentro del email, y la skill de [email en frío de primer contacto](/skills/email-frio-primer-contacto) lo redacta entero.

## Un ejemplo

```text
Usa la skill de convertir un caso de éxito en prueba social.

Te pego las notas de un proyecto con una consultora de
ingeniería de unos 80 empleados en España. Podemos describirla
por sector y tamaño, pero no nombrarla. El resultado, sacado de
su CRM: pasaron de 5 a 12 reuniones cualificadas al mes entre
febrero y julio. En ese tiempo también cambiaron su web.
Vamos a prospectar a directores comerciales de consultoras y
de despachos técnicos de 50 a 300 empleados.
```

Lo que devuelve es la ficha de hechos con la fuente de cada dato, las tres decisiones (cifra, ancla y nivel de confidencialidad), una tabla con los tres formatos en versión anonimizada y la indicación de en qué toque de la secuencia usar cada uno, variantes de la línea para cada segmento y la lista de lo que confirmar con el cliente. En un caso así, la redacción evitaría el "gracias a" por el cambio de web y usaría números absolutos en lugar de porcentaje.

## Cuándo no usarla

Si necesitas el caso largo para la web o para enviar en PDF, el formato es otro: para eso está la skill de [caso de éxito B2B con datos reales](/skills/caso-de-exito-b2b-desde-datos). Si no tienes ningún resultado medible ni una cita del cliente, la skill te lo dirá en vez de rellenar: puedes usar el cliente como referencia, pero no como prueba. Y si el caso no se parece en nada al segmento que vas a prospectar, una prueba social bien escrita no arregla eso; busca otro caso para ese segmento.
