---
title: "Cómo sacar keywords de las conversaciones con clientes: skill"
description: "Skill que convierte transcripciones de llamadas, correos y notas de ventas en keywords con el lenguaje del comprador y las asigna a tus páginas."
nombre: "Keywords desde llamadas y correos de ventas"
tema: seo
pubDate: 2026-12-19
necesita:
  - "Transcripciones de llamadas, correos o notas de ventas, anonimizados"
  - "Qué vende la empresa y a quién"
  - "Lista de URLs de la web o el dominio"
  - "Opcional: export de Search Console o de una herramienta de keywords"
entrega: "Una tabla de consultas con la frase literal del cliente que las origina, su intención, su demanda comprobada o sin verificar y la página existente o nueva que debe responderlas, más el vocabulario del comprador frente al de la empresa."
herramientas: ["Transcripciones de llamadas", "Correos de ventas", "Notas de CRM", "Google Search Console"]
preguntas:
  - p: "¿Sirven las keywords sin volumen de búsqueda que salen de las llamadas?"
    r: "En B2B, muchas veces sí. Una consulta muy cercana a la compra que repiten varios clientes puede valer más que una genérica con mucho volumen. La skill no las descarta por no tener dato: las marca como demanda sin verificar y las prioriza por repetición y cercanía a la compra."
  - p: "¿Cuántas llamadas necesito para que salga algo útil?"
    r: "Con cinco o más conversaciones de cuentas distintas ya aparecen términos repetidos. Con menos, la skill trabaja igual pero avisa de que lo que sale son indicios, no patrones."
  - p: "¿Puedo pegar transcripciones con nombres de clientes?"
    r: "Mejor anonimízalas antes. La skill no pone en ninguna consulta ni ejemplo nada que identifique a un cliente, pero el material que pegas en un asistente de IA debe cumplir la política de datos de tu empresa."
---

Para sacar keywords de las conversaciones con clientes hay que copiar las frases literales del comprador, separar su vocabulario del de tu empresa y traducirlas a lo que esa persona escribiría en un buscador. Esta skill hace ese recorrido con tus transcripciones de llamadas, correos de ventas y notas del CRM, y termina asignando cada consulta a una página de tu web que ya existe o a una nueva.

Compensa cuando tienes llamadas grabadas o un CRM con notas decentes y sospechas que tu web habla de una forma y tus clientes de otra. También cuando las herramientas de keywords te devuelven poco para tu nicho, que en B2B es lo normal.

## Para qué sirve

Las herramientas de keywords parten de lo que ya buscan muchos. Tus compradores B2B a menudo buscan con palabras que no salen ahí, o que salen con volumen cero, y son justo las que usan cuando están cerca de comprar. Esas palabras están en las llamadas de ventas, pero nadie las saca.

Cuando se hace a mano suelen pasar tres cosas. Se resume la frase del cliente al copiarla y se pierde la formulación exacta, que era lo valioso. Se mezclan las palabras del comercial con las del cliente, y el resultado acaba repitiendo el vocabulario de la propia empresa. Y se propone una página nueva por cada idea, con lo que la web acaba con varias páginas que compiten por lo mismo.

Con un prompt suelto, el asistente tiende a inventar: devuelve una lista de keywords plausibles con volúmenes que nadie ha comprobado y sin decir de qué frase sale cada una.

## Cómo trabaja

Primero extrae solo lo que dice el comprador, clasificado por tipo: problema, disparador, solución que imaginaba, comparación, precio, objeción o duda de proceso. Aparta lo que dicen clientes actuales sobre cómo usar el producto, porque es de soporte.

Después monta la tabla de equivalencias entre cómo llama tu empresa a las cosas y cómo las llama el cliente, contando en cuántas conversaciones distintas aparece cada término. Con una sola es un indicio; con tres o más de cuentas distintas, un patrón.

Luego convierte las frases en consultas, en dos formas cuando tiene sentido: la corta de buscador y la pregunta completa que alguien le haría a un asistente de IA. Comprueba la demanda con lo que tengas, por este orden: Search Console, export de herramienta de keywords, resultados de búsqueda o nada, y en ese caso lo dice.

Por último asigna cada consulta a una página. Primero mira si ya hay una que responde esa intención; solo si no la hay propone una nueva, y agrupa en ella todas las consultas con la misma intención. Si te preocupa ese riesgo, el artículo sobre [canibalización de keywords](/blog/canibalizacion-de-keywords) explica por qué este orden importa.

El orden va de lo literal a lo buscable a propósito: si empiezas por las keywords, acabas encajando a los clientes en tu vocabulario, y no al revés.

## Un ejemplo

```text
Usa la skill de keywords desde llamadas y correos de ventas.

Vendemos un software de control horario y gestión de turnos
para empresas de 50 a 500 empleados en España.

Te pego 9 transcripciones de llamadas de descubrimiento,
anonimizadas, y 15 correos de leads que pedían información.
Indico en cada una si se ganó, se perdió o sigue abierta.

Nuestras URLs: home, /control-horario, /gestion-turnos,
/precios, /blog (te paso la lista de 30 artículos).
Adjunto el export de consultas de Search Console de seis meses.
```

Lo que devuelve es un resumen corto, la tabla de vocabulario del comprador frente al de la empresa, la tabla de consultas con su cita de origen, intención, demanda y destino, las páginas nuevas propuestas, los cambios en páginas existentes, las frases que van a ventas o a soporte y lo pendiente de verificar. Por ejemplo, podría señalar que la web habla de "gestión de turnos" mientras varios clientes describen su problema como "cuadrar los cuadrantes", y proponer meter ese término en la página de turnos en lugar de crear un artículo aparte.

## Cuándo no usarla

Si no tienes conversaciones reales, no hay nada que extraer y la skill no se inventa frases de cliente. Para una investigación de keywords partiendo de cero con herramientas, encaja mejor agrupar un export con la skill de [clusters de keywords e intención B2B](/skills/clusters-keywords-b2b). Si lo que quieres es usar ese lenguaje para escribir titulares y copy de una página, no para posicionar, la skill adecuada es la de [copy a partir de la voz del cliente](/skills/copy-desde-voz-de-cliente).

Tampoco sustituye a ver la primera página de resultados: si el asistente no tiene búsqueda web ni le das datos, las asignaciones de tipo de página quedan como suposición y hay que comprobarlas antes de publicar nada.
