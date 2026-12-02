---
title: "Asuntos de email que se abran: la skill que los genera y testea"
description: "Cómo escribir asuntos de email que se abran: una skill que genera variantes con su preencabezado, las puntúa y monta el test A/B con su criterio de medición."
nombre: "Asuntos de email y test A/B"
tema: email
pubDate: 2026-12-02
necesita:
  - "El cuerpo del email o su borrador"
  - "A quién se envía y qué relación tiene con la marca"
  - "El objetivo medible del envío"
  - "La herramienta de envío y qué permite testear"
  - "Los asuntos anteriores con sus datos, si existen"
entrega: "Entre ocho y doce variantes de asunto con su preencabezado, puntuadas con la misma rúbrica y ordenadas, más la ficha del test A/B: variable, hipótesis, métrica principal, momento de corte y criterio de decisión."
herramientas: ["Mailchimp", "HubSpot"]
preguntas:
  - p: "¿Sigue sirviendo la tasa de apertura para elegir un asunto?"
    r: "Como señal orientativa, sí. Como veredicto, no: la protección de privacidad del correo y los proxies de imágenes cuentan aperturas que no ocurrieron, y en distinta proporción según qué clientes de correo use cada segmento. La skill decide con clics o respuestas sobre los emails entregados."
  - p: "¿Cuántos contactos hacen falta para que un test A/B de asunto signifique algo?"
    r: "Depende del tamaño de la diferencia. Una diferencia pequeña necesita muchísimos envíos por variante para distinguirse del azar; con listas de pocos cientos solo se detectan diferencias grandes. Si la diferencia es pequeña, la skill lo llama empate en vez de inventar un ganador."
  - p: "¿Puedo usarla para emails de prospección en frío?"
    r: "Sí, y cambia las reglas: asunto corto, plano y sin lenguaje de campaña. Pero si los emails no llegan a la bandeja de entrada, el asunto no arregla nada; eso es un problema de entregabilidad y va antes."
  - p: "¿Qué se aprende de un test ganado?"
    r: "El ángulo, no el asunto literal. Que una pregunta concreta funcione mejor que un titular de beneficio es algo que puedes aplicar al siguiente envío; copiar las mismas palabras en otro email no traslada nada."
---

Esta skill genera asuntos de email que se abran para un envío concreto: entre ocho y doce variantes con su preencabezado, cada una desde un ángulo distinto, puntuadas con la misma rúbrica y ordenadas. Después monta el test A/B que decide cuál se queda, con una sola variable, hipótesis escrita, métrica principal y criterio de corte declarado antes de enviar.

Compensa cuando hay una campaña o un flujo listos y el asunto se decide en treinta segundos por intuición, o cuando se llevan meses haciendo tests A/B de asunto y nadie sabe decir qué se ha aprendido de ellos.

## Para qué sirve

El asunto es lo único que casi todo el mundo escribe al final, con el email ya montado y la prisa de programar el envío. Y es la parte que decide si lo demás existe.

Hecho a mano pasan dos cosas. La primera es escribir tres variantes que son la misma frase con sinónimos: cambiar "cómo reducir" por "la forma de reducir" no es un test, es una tirada de dados. La segunda es elegir el asunto más ingenioso, que abre bien una vez y deja al lector con la sensación de que le han vendido una cosa y le han dado otra, lo que se paga en el siguiente envío.

Con un prompt suelto salen veinte asuntos correctos y vacíos, llenos de "descubre" y "no te lo pierdas", que prometen cosas que el cuerpo del email no cumple porque el modelo no lo ha leído. Y el problema de medición sigue intacto: casi todo el mundo declara ganador por aperturas, que hoy es un dato sucio, y lo hace a las dos horas de enviar.

## Cómo trabaja

Primero lee el cuerpo y saca una sola línea: qué se lleva esta persona si abre. De ahí salen los asuntos. Si esa línea no se puede escribir, el problema no es el asunto y la skill lo dice antes de generar nada.

Luego sitúa el envío, porque las reglas no son iguales en una lista propia, en un email dentro de un flujo o en contacto en frío, y genera las variantes forzando un ángulo distinto en cada una: beneficio, dato del propio email, pregunta, objeción frontal, momento real, curiosidad honesta y una descriptiva plana que hace de control. Cada asunto lleva su preencabezado, que continúa la frase en vez de repetirla.

Después puntúa. Primero descalifica lo que promete lo que el cuerpo no da, finge un "Re:" o usa un campo de personalización que puede estar vacío. Al resto le aplica la misma rúbrica, con la fidelidad al cuerpo pesando doble.

Y cierra por donde casi nadie: el test. Una variable, hipótesis con su porque, clics o respuestas sobre entregados como métrica principal, bajas y quejas como control, momento de corte declarado antes y una bitácora donde queda escrito qué se aprendió.

## Un ejemplo

```text
Usa la skill de asuntos de email y test A/B.

Email: campaña puntual a nuestra lista de suscriptores
anunciando un informe sobre plazos de cobro en el sector
industrial. Te pego el cuerpo abajo. Pide descargar el PDF.

A quién: 3.200 contactos, directores financieros y
controllers de empresas industriales españolas, suscritos
al blog en los últimos dos años.

Objetivo: clics en el botón de descarga.

Herramienta: Mailchimp. Creo que deja testear asunto, lo
confirmo.

Últimos seis asuntos enviados y sus datos: te paso el CSV.
```

Lo que devuelve es la ficha del envío, la tabla de variantes con asunto, preencabezado y puntuación por dimensión, la recomendación si no se testeara, la ficha del test A/B con su hipótesis y su criterio de decisión, las descartadas con el motivo y la bitácora lista para ir rellenando.

## Cuándo no usarla

No arregla un email malo. Si el cuerpo no entrega lo que el asunto promete, un asunto mejor solo consigue más gente decepcionada. Antes de testear asuntos conviene revisar qué dice el email y a qué lleva.

No sustituye al diseño del flujo. Si lo que falla es qué emails se envían, en qué orden y con qué objetivo, eso se resuelve con el [flujo de nurturing](/skills/flujo-nurturing-b2b), no cambiando titulares.

No resuelve la entregabilidad. Si los emails caen en spam, el asunto es el último de tus problemas: [eso se mira antes](/blog/entregabilidad-email-frio), en el dominio, la autenticación y el volumen.

Y no promete resultados. Entrega variantes, criterio y un test honesto, no una subida garantizada de aperturas.
