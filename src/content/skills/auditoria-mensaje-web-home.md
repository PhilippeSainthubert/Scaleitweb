---
title: "Cómo mejorar el mensaje de tu web B2B: skill de auditoría"
description: "Skill que audita el texto de la home y las páginas clave de tu web B2B en claridad, diferenciación, prueba y CTA, con reescrituras por bloque."
nombre: "Auditoría del mensaje de la web"
tema: estrategia
pubDate: 2026-12-12
necesita:
  - "Texto de la home, bloque a bloque"
  - "Texto de dos a cinco páginas clave"
  - "Posicionamiento objetivo: a quién, qué problema, frente a qué alternativa"
  - "Acción principal que debe hacer el visitante"
  - "Pruebas disponibles y titulares de competidores, si los hay"
entrega: "Un diagnóstico por bloque con puntuación en claridad, diferenciación, prueba y llamada a la acción, los desajustes con el posicionamiento y entre páginas, y las reescrituras listas para pegar, ordenadas por prioridad."
herramientas: ["Texto de la web", "Posicionamiento objetivo"]
preguntas:
  - p: "¿Cómo sé si el mensaje de mi web B2B funciona?"
    r: "Empieza por la prueba de los cinco segundos: lee solo el titular, el subtitular y el botón de la home y comprueba si se entiende qué vendes, para quién y qué hacer ahora. Después aplica la prueba de sustitución: si cambias tu nombre por el de un competidor y la frase sigue siendo cierta, no te diferencia."
  - p: "¿Qué pasa si no tengo el posicionamiento por escrito?"
    r: "La skill deduce uno provisional a partir del propio texto de la web, lo marca como pendiente de validar y audita contra esa deducción. Si no consigue completar la frase de posicionamiento, te lo dice: en ese caso el problema está antes de la web."
  - p: "¿En qué se diferencia de auditar una landing?"
    r: "Esta mira solo el mensaje y su coherencia entre la home y varias páginas. Una auditoría de landing revisa una página concreta entera, con formulario, objeciones, diseño y móvil."
  - p: "¿Inventa testimonios o cifras para las reescrituras?"
    r: "No. Si una frase nueva necesita una prueba que no le has dado, deja el hueco marcado y lo añade a la lista de pruebas que conseguir."
---

Para mejorar el mensaje de una web B2B hay que medir cada bloque de texto contra el posicionamiento que quieres transmitir, no contra el gusto de quien lo lee. Esta skill hace eso: toma el texto de tu home y de las páginas clave, lo puntúa bloque a bloque en claridad, diferenciación, prueba y llamada a la acción, y te devuelve la reescritura de lo que falla, ordenada por prioridad.

Compensa cuando acabas de redefinir a quién vendes y la web sigue contando lo de antes, cuando los comerciales tienen que explicar en cada llamada lo que la home debería dejar claro, o cuando vas a mandar tráfico de pago o de outbound a una web que nadie ha revisado con criterio en años.

## Para qué sirve

La mayoría de webs B2B no fallan por estar mal escritas, sino por decir cosas que podría decir cualquiera. "Soluciones a medida", "acompañamos a tu empresa", "tecnología puntera": frases correctas que no ayudan a nadie a decidir. Y cuando la web tiene varias páginas escritas en momentos distintos, aparecen las contradicciones: la home habla de una plataforma, la página de servicios de consultoría y la de precios de un programa.

Cuando se revisa a mano, la conversación se va al estilo: a uno le gusta más esta frase, a otro aquella. Con un prompt suelto pasa algo peor: te devuelve un texto más pulido, pero igual de genérico, a veces con una cifra o un cliente que tu empresa no puede respaldar. Ninguna de las dos vías comprueba si la web dice lo que la empresa ha decidido decir.

Si todavía no tienes claro ese mensaje, el paso previo es fijarlo. Esta skill parte de ahí y comprueba si la web lo cumple.

## Cómo trabaja

Primero convierte tu posicionamiento en una frase de control: para quién, qué problema, qué categoría, qué resultado, frente a qué alternativa y por qué. Si no se puede completar, lo dice antes de tocar la web, porque ninguna reescritura arregla un mensaje sin decidir.

Después hace la prueba de los cinco segundos sobre la parte superior de la home: qué vende, para quién y qué hago ahora. Es lo único que ve casi todo el mundo, así que es lo primero que se arregla.

Luego divide cada página en bloques y puntúa cada uno de 1 a 3 en las cuatro dimensiones. La diferenciación se mide con una prueba simple: si pones el nombre de un competidor y la frase sigue siendo cierta, no diferencia. La prueba, mirando si cada afirmación tiene algo al lado que la sostenga.

Con eso contrasta la web con la frase de control y revisa la coherencia entre páginas: público, categoría, nombres que cambian para lo mismo, cifras que no coinciden y botones que piden cosas distintas sin motivo.

Al final prioriza por impacto y reescribe solo los bloques que fallan. El orden importa: reescribir antes de fijar la frase de control lleva a pulir textos que apuntan en la dirección equivocada.

## Un ejemplo

```text
Usa la skill de auditoría del mensaje de la web.

Vendemos un servicio de mantenimiento industrial predictivo
a plantas de fabricación de 100 a 500 empleados. Decide el
director de planta; compite con el mantenimiento correctivo
de toda la vida y con el equipo interno.

Te pego el texto de la home, la página de servicios y la de
"sobre nosotros", bloque a bloque.

La acción principal es pedir una visita técnica.
Tenemos dos clientes que nos dejan citarlos con nombre.
```

La skill devuelve un veredicto corto, la frase de control, la prueba de los cinco segundos con el texto que la provoca, una tabla con la puntuación de cada bloque, los desajustes con cita literal, las reescrituras priorizadas con texto actual y propuesto, y la lista de pruebas que faltaría conseguir. Los huecos sin prueba aparecen marcados, no rellenados.

## Cuándo no usarla

No sirve para decidir el posicionamiento: lo contrasta, no lo crea. Si tu equipo no se pone de acuerdo en a quién vendéis, resuelve eso primero.

Tampoco es la herramienta para alinear el vocabulario de toda la empresa. Si lo que necesitas es fijar un mensaje común y revisar frase a frase la web, el deck y los emails contra él, usa la skill de [vocabulario común y auditoría de materiales de ventas](/skills/casa-de-mensajes-messaging). Esta se queda en la web y la lee como un comprador de fuera: si se entiende, si diferencia, si prueba lo que dice y si lleva a un siguiente paso.

No revisa diseño, velocidad, formularios ni SEO. Si quieres revisar una página concreta de arriba abajo, formulario y objeciones incluidos, usa la [auditoría de landing B2B](/skills/auditoria-landing-b2b). Si solo necesitas reescribir el bloque superior con varias variantes de ángulo, la skill de [propuesta de valor del above the fold](/skills/propuesta-valor-above-the-fold) va más a fondo en esa parte.

Y no te dirá cuánto va a mejorar la conversión. Entrega un mensaje más claro y coherente; el efecto lo mides tú después.
