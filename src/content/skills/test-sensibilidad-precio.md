---
title: "Van Westendorp: skill para hacer la encuesta de precios y leerla"
description: "Skill que diseña tu encuesta de precios Van Westendorp o escalera, limpia las respuestas y devuelve el rango aceptable y el precio recomendado."
nombre: "Test de sensibilidad al precio"
tema: estrategia
pubDate: 2026-12-09
necesita:
  - "Qué se pone a precio y en qué unidad"
  - "A quién se va a preguntar"
  - "Precio actual, si existe"
  - "Precios públicos de dos o tres competidores"
  - "Las respuestas de la encuesta, una fila por persona"
entrega: "El cuestionario listo para lanzar y, con las respuestas pegadas, el rango de precios aceptable, el punto óptimo por segmento y un precio recomendado con su plan de prueba."
herramientas: ["Respuestas de encuesta en CSV o pegadas", "Lista de clientes y leads a encuestar", "Costes y precios de competidores"]
preguntas:
  - p: "¿Cuántas respuestas hacen falta para que un Van Westendorp sirva?"
    r: "Depende de en cuántos segmentos quieras leerlo, porque cada segmento se analiza por separado. La skill fija un mínimo de trabajo, avisa cuando un segmento está por debajo y presenta ese resultado como indicativo en lugar de darlo por bueno."
  - p: "¿Van Westendorp o escalera de precios?"
    r: "Van Westendorp si no hay precio todavía y buscas un rango. Escalera si ya cobras algo y la pregunta es si puedes subir, o si tienes tres candidatos y hay que elegir uno. La skill recomienda el método según la decisión que tengas delante."
  - p: "¿El precio que sale de la encuesta es el precio que hay que poner?"
    r: "No. La encuesta da el rango que tu mercado declara aceptable. El precio sale de cruzarlo con tu coste, con lo que cobra la competencia y con tu unidad de cobro, y se confirma vendiendo. Por eso la skill termina en un plan de prueba."
  - p: "¿Sirve para subir precios a clientes que ya tengo?"
    r: "Sirve, pero el resultado mide tolerancia al cambio, no disposición a pagar de un comprador nuevo. La skill lo separa por segmento y te pide decidir a quién se aplica el precio nuevo, desde cuándo y con qué aviso."
---

Esta skill diseña un estudio de sensibilidad al precio y lo analiza cuando llegan las respuestas. Monta el cuestionario Van Westendorp (las cuatro preguntas de demasiado barato, barato, caro y demasiado caro) o una escalera de precios, define a quién preguntar y con cuántas respuestas, limpia lo que no cuadra y devuelve el rango aceptable, el punto óptimo y un precio recomendado. Compensa cuando vas a lanzar algo sin referencia de precio, cuando sospechas que llevas años cobrando por debajo o cuando hay tres números encima de la mesa y la discusión se está resolviendo por quién habla más alto.

## Para qué sirve

El problema de poner precio en B2B casi nunca es de método, es de datos. Se mira lo que cobra el competidor que mejor se conoce, se le resta un poco y se llama a eso estrategia. Cuando alguien sí lanza una encuesta, los fallos se repiten: se pregunta "¿cuánto pagarías?" y la respuesta es una cifra baja sin significado, se describe el producto con el copy de la web y todo el mundo responde generosamente, se mezclan clientes actuales con mercado frío en la misma media, o se recogen 200 respuestas y nadie limpia las contradictorias antes de calcular.

Van Westendorp funciona porque no pregunta un precio, pregunta cuatro, y cada uno acota algo distinto: el suelo donde pierdes credibilidad y el techo donde te caes del proceso. Pero la mecánica de calcularlo (curvas acumuladas, cuatro cruces, interpolación) es justo donde una hoja de cálculo improvisada se tuerce, y donde un prompt suelto te devuelve un número redondo sin decirte con cuántas respuestas lo ha sacado.

## Cómo trabaja

El orden importa. Primero elige el método según la decisión real, porque si ya tienes precio y solo quieres saber cuánto puedes subir, la escalera responde con menos respuestas que el Van Westendorp. Después escribe la descripción del producto, antes que las preguntas: nadie pone precio a algo que no ha entendido, y una descripción con adjetivos de venta infla todas las respuestas a la vez. Luego monta las preguntas con la unidad repetida en cada una, y reparte la muestra por segmento en lugar de en bloque.

Con las respuestas delante, limpia antes de calcular: normaliza moneda y periodicidad, descarta las filas que rompen el orden lógico de las cuatro cifras, marca los extremos y cuenta cuántas quedan. Solo entonces construye las curvas y localiza los cuatro cruces. Y la última parte es la que falta casi siempre: cruzar el rango con tu coste, con los precios de la competencia y con la base instalada, y cerrar con un plan de prueba, porque lo que alguien dice en un formulario y lo que firma son dos cosas distintas. Si el precio que sale cambia tu estructura de planes, el siguiente paso natural es la [estrategia de pricing y empaquetado](/skills/estrategia-pricing-saas-b2b), y si solo cambia lo que se muestra, la [estructura de la página de precios](/skills/pricing-page-b2b).

## Un ejemplo

```
Usa la skill de test de sensibilidad al precio.
Vendemos software de gestión de flotas. Cobramos por vehículo y mes, en euros.
Hoy estamos en 18 euros por vehículo y mes y llevamos tres años sin tocarlo.
Quiero preguntar a clientes actuales y a leads que no cerraron en el último año.
Empieza diseñando la encuesta; cuando tenga las respuestas te las pego.
```

En la primera vuelta devuelve la descripción del producto, las cuatro preguntas con su unidad, los campos de segmentación y cuántas respuestas pedir a cada grupo. En la segunda, con las respuestas pegadas, devuelve el recuento de válidas y descartadas, una tabla con suelo, punto óptimo, punto de indiferencia y techo por segmento, el precio recomendado con su franja de descuento y qué medir durante la prueba para confirmarlo o revertirlo.

## Cuándo no usarla

No la uses si no puedes reunir respuestas suficientes del segmento que te importa: con un puñado de opiniones, mejor hacer cuatro [entrevistas a clientes](/skills/guion-entrevista-clientes) y escuchar cómo justifican lo que pagan hoy. Tampoco sirve cuando el precio no lo decide el comprador que responde, sino un concurso público, un pliego o una tarifa regulada. Y no es la herramienta para elegir cómo cobras: si la duda es si cobrar por usuario, por consumo o por proyecto, eso se resuelve antes, porque poner precio a la unidad equivocada no lo arregla ninguna encuesta.
