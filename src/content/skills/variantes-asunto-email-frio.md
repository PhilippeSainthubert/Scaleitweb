---
title: "Asuntos de email en frío que se abren: la skill que los prioriza"
description: "Cómo escribir asuntos de email en frío que se abran: una skill que genera doce variantes, las puntúa por claridad y riesgo de spam y monta el test por lotes."
nombre: "Asuntos de email en frío y test por lotes"
tema: outbound
pubDate: 2026-12-05
necesita:
  - "El cuerpo del email en frío y su petición"
  - "La señal que justifica escribir a esa empresa"
  - "A quién se escribe: cargo, sector, tamaño y volumen del segmento"
  - "Cómo se envía: buzones, correos al día y pasos de la secuencia"
  - "Asuntos ya usados con sus respuestas, si existen"
entrega: "Doce asuntos por ángulos distintos, puntuados con la misma rúbrica y marcados con su riesgo de spam, más los asuntos de seguimiento y el plan de test por lotes con su métrica y su criterio de decisión."
herramientas: ["Borrador del email", "Datos de respuesta de la secuencia", "Herramienta de envío en frío"]
preguntas:
  - p: "¿Por qué doce asuntos y no tres?"
    r: "Porque con tres casi siempre sales de la misma idea con otras palabras, y eso no es un test. Doce fuerzan a recorrer ángulos opuestos: la señal, el problema, la pregunta, la petición directa y el descriptivo plano. Luego al lote solo entran tres o cuatro."
  - p: "¿Se puede hacer un test A/B de asunto en email en frío?"
    r: "No como en una campaña a lista propia, donde se parte el envío en dos. En frío se mandan pocos correos por buzón y por día, así que se prueba por lotes consecutivos del mismo segmento, repartiendo cada variante entre todos los buzones y todos los días."
  - p: "¿Puede el asunto sacarme de spam?"
    r: "Poco. Lo que decide es la reputación del dominio y del buzón, la autenticación, el volumen, los rebotes y cuánta gente responde o se queja. La skill marca el riesgo de cada variante, pero no vende el asunto como arreglo de entregabilidad."
  - p: "¿Qué métrica decide el ganador?"
    r: "Respuestas sobre emails entregados, y respuestas positivas como segunda lectura. Las aperturas en frío son un dato sucio y además medirlas tiene su coste. Si la diferencia entre variantes es de un puñado de respuestas, la skill lo llama empate."
---

Esta skill genera asuntos para email en frío que se abren a partir del cuerpo que ya tienes: doce variantes, cada una desde un ángulo distinto, puntuadas con la misma rúbrica y marcadas con su riesgo de spam. Después monta el plan para probarlas por lotes, que es la única forma realista de testear un asunto cuando envías pocos correos por buzón y por día.

Compensa cuando una secuencia tiene un cuerpo decente, una lista con criterio y aun así casi nadie contesta, o cuando llevas meses cambiando el asunto a ojo sin poder decir qué has aprendido de cada cambio.

## Para qué sirve

El asunto de un email en frío no vende nada. Su único trabajo es que alguien que no te conoce abra en vez de borrar, y que al abrir encuentre exactamente lo que el asunto anunciaba. Es un trabajo pequeño y muy fácil de estropear.

Hecho a mano se estropea de tres formas. La primera es escribir el asunto al final, en diez segundos, con el email ya montado. La segunda es generar tres variantes que son la misma frase con sinónimos: eso no se puede testear, porque no hay nada distinto que comparar. La tercera es tirar de trucos que abren mucho una vez, el "Re:" falso, la urgencia inventada, la referencia que no existe, y que se pagan con quejas y con un dominio tocado.

Con un prompt suelto salen veinte asuntos de campaña disfrazados de correo personal, llenos de promesas que el cuerpo no cumple, y sin ninguna idea de cómo elegir entre ellos. Y queda el problema de siempre: la gente declara ganador con diez envíos y dos respuestas, que es ruido.

## Cómo trabaja

Empieza por la señal, no por el producto: qué sabes de esa empresa que justifique el correo y qué le pides. Si no hay señal, lo dice antes de generar nada, porque entonces el problema está en la lista y ningún asunto lo tapa.

Luego fija el registro. Un asunto en frío tiene que parecer correo de trabajo, y el filtro es simple: ¿lo escribiría una persona a otra que no conoce? Con eso generado, saca los doce ángulos, desde la señal dicha tal cual hasta el descriptivo plano que hace de control.

Después puntúa. Primero descalifica lo que promete lo que el cuerpo no da, finge un hilo anterior o depende de un campo que puede venir vacío. Al resto le aplica la misma rúbrica, con la fidelidad al cuerpo pesando doble y una dimensión que casi nadie mira: si el asunto sirve igual para otras 500 empresas, es malo. En paralelo marca el riesgo de spam de cada uno, sin exagerar su peso.

Y cierra por el test. Tres o cuatro variantes por lote, cada una repartida entre todos los buzones y todos los días, respuestas sobre entregados como métrica, criterio de parada escrito antes de enviar y un aviso honesto cuando el lote es demasiado pequeño para concluir.

## Un ejemplo

```text
Usa la skill de asuntos de email en frío y test por lotes.

Cuerpo del email: te lo pego abajo. Pide una llamada de 15
minutos para enseñar cómo reducimos el tiempo de alta de
proveedores.

Señal: empresas que han publicado una oferta de empleo de
responsable de compras en los últimos 60 días.

A quién: directores de compras de industriales españolas de
50 a 500 empleados. El segmento tiene 420 contactos.

Envío: 3 buzones, unos 30 correos al día cada uno,
secuencia de 4 pasos, los seguimientos van en el mismo hilo.

Asuntos usados hasta ahora y sus respuestas: te paso el CSV.
```

Lo que devuelve es la ficha del envío, la tabla de los doce asuntos con su ángulo, su puntuación por dimensión y su riesgo de spam, el que enviaría si no hubiera test, dos asuntos de seguimiento, el plan de lotes con contactos por variante y criterio de decisión, las descartadas con su motivo y la bitácora para ir anotando cada lote.

## Cuándo no usarla

No sirve si los correos no llegan. Cuando hay rebotes altos o el dominio está tocado, cambiar palabras en el asunto no mueve nada: [eso se arregla antes](/blog/entregabilidad-email-frio), en la autenticación, el volumen y el calentamiento.

No escribe el email. Si lo que falla es el cuerpo, la petición o la prueba, el trabajo es otro y empieza por [el primer contacto](/skills/email-frio-primer-contacto).

No vale para campañas a lista propia. Ahí sí puedes partir un envío en dos y testear en un día, y las reglas de tono son distintas: para eso está la skill de [asuntos de email y test A/B](/skills/asuntos-email-ab-test).

Y no promete respuestas. Entrega variantes con criterio y un test que no miente, no una subida garantizada.
