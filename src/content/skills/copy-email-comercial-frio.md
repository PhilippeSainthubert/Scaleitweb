---
title: "Plantilla de email comercial de primer contacto: skill B2B"
description: "Skill que escribe el email comercial de primer contacto a un prospecto concreto desde su web y su LinkedIn, en tres longitudes y con el gancho elegido."
nombre: "Copy de email comercial de primer contacto"
tema: email
pubDate: 2026-12-09
necesita:
  - "Nombre, cargo y empresa del destinatario"
  - "El dominio de la empresa y su perfil público"
  - "Qué vendes y a qué problema responde"
  - "La señal de interés, si ya la tienes"
  - "Una prueba: caso, dato propio u observación"
  - "Qué pides y quién firma"
entrega: "El mismo email en tres longitudes, corta, media y larga, cada una con dos asuntos y su número de palabras, más la ficha del destinatario con las fuentes leídas, la tabla de hallazgos puntuados y el criterio de cuándo usar cada versión."
herramientas: ["LinkedIn", "Web del cliente potencial"]
preguntas:
  - p: "¿En qué se diferencia de escribir el email en frío de una campaña?"
    r: "Esta skill trabaja una cuenta y una persona a la vez: lee lo que publican, puntúa los hallazgos y elige el gancho de ese caso. La de campaña parte del segmento y entrega variantes de ángulo para enviar a muchos. Si vas a escribir a quince cuentas grandes, esta; si vas a lanzar una secuencia a trescientas, la otra."
  - p: "¿Para qué sirve tener tres longitudes del mismo email?"
    r: "Porque la longitud correcta depende de quién lee y de cuánto hay que explicar, no de una regla fija. Un director general en el móvil necesita cincuenta palabras; un responsable técnico que no conoce tu categoría necesita un ejemplo. La versión larga no añade argumentos nuevos, añade prueba y una objeción respondida."
  - p: "¿Puede consultar la web y LinkedIn por sí sola?"
    r: "Depende del asistente que uses y de si tiene acceso a navegación. Si no lo tiene, lo dice al empezar y te pide que pegues el texto de las páginas y del perfil. No escribe sobre la empresa de memoria."
  - p: "¿Qué pasa si no encuentra nada aprovechable del prospecto?"
    r: "Te lo dice. Cada hallazgo se puntúa por relevancia y frescura, y si ninguno llega al umbral, escribe apoyándose en el problema del segmento y lo marca como gancho no específico, en vez de forzar un puente entre una noticia cualquiera y tu oferta."
---

Esta skill escribe el email comercial de primer contacto a una persona concreta de una empresa concreta, usando lo que esa empresa y ese perfil publican en abierto. Entrega el mismo email en tres longitudes, corta, media y larga, cada una con su asunto y el criterio de cuándo conviene.

Compensa cuando escribes a pocas cuentas y cada una importa: ventas grandes, ABM, cuentas que llevas meses queriendo abrir. Ahí el email genérico no solo no funciona, sino que te quema el contacto para los próximos seis meses.

## Para qué sirve

El primer email a un prospecto concreto se juega en dos sitios: en la primera línea, que es lo único que se ve en la vista previa, y en el puente entre lo que has visto de su empresa y lo que tú haces. Si el puente no existe, da igual lo bien escrito que esté el resto.

Hecho a mano, el fallo más caro no es escribir mal, es investigar sin criterio. Pasas veinte minutos leyendo su web y su perfil, acabas con una lista de datos sueltos y metes tres en el email para demostrar que te has preparado. El resultado suena a vigilancia y no a interés. El fallo gemelo es el salto forzado: has visto que han abierto mercado en Portugal y escribes sobre tu producto como si una cosa llevara a la otra. El destinatario lo detecta en la primera frase.

Con un prompt suelto aparece otro problema más grave: el asistente rellena los huecos. Como no puede ver la web, afirma cosas plausibles sobre esa empresa que nadie ha comprobado, y acabas enviando a un director de operaciones un correo que da por hecho algo falso de su negocio. Ese email no se contesta, se reenvía al equipo con un comentario. El contexto de qué hace que un primer correo se conteste está en [cómo escribir un primer email en frío que se conteste](/blog/primer-email-que-se-contesta).

## Cómo trabaja

El orden va de la persona al texto, y no al revés.

Primero comprueba que escribes a quien toca: si ese cargo sufre el problema, lo paga o solo lo aprueba, y cuánto lleva en el puesto. Si el perfil no encaja, lo dice y propone otro antes de gastar el contacto.

Después lee la web con una lista de preguntas concretas, no para resumirla: a quién dicen vender, con qué palabras nombran lo que hacen, qué ha cambiado últimamente y cómo venden. Y lee el perfil público con la misma disciplina, descartando todo lo personal y todo lo que te obligaría a explicar de dónde lo has sacado.

Luego viene el paso que cambia el resultado: puntuar. Cada hallazgo va a una tabla con su fuente, su fecha, su relevancia y su frescura, y solo entra en el email lo que supera el umbral. Si nada lo supera, lo dice en vez de inventar un puente. Con el hallazgo elegido monta el puente en tres piezas, hecho, consecuencia probable en condicional y qué haces tú, y recién entonces escribe las tres longitudes, con una sola petición en todas. Al final pasa un control de calidad con la prueba del calco, la de la fuente y la de la incomodidad.

## Un ejemplo

```text
Usa la skill de copy de email comercial de primer contacto.

Destinatario: directora de operaciones de una empresa de
mantenimiento industrial en Valencia, unos 120 empleados.
Te paso su perfil público y el dominio de la empresa; si no
puedes abrirlos, te pego el texto.

Vendemos un software de partes de trabajo en movilidad. El
dolor típico: los técnicos rellenan partes en papel y la
facturación va con dos semanas de retraso.

Prueba: una empresa de climatización de 90 técnicos, no puedo
dar el nombre. Quiero una respuesta, no una reunión. Firma el
responsable comercial.
```

Devuelve la ficha del destinatario con las fuentes leídas, la tabla de hallazgos puntuados con cuáles se usan y cuáles se descartan, el puente elegido en tres líneas, los tres emails completos con sus asuntos y su número de palabras, y la tabla de cuándo enviar cada versión.

## Cuándo no usarla

Si lo que vas a hacer es una campaña a varios cientos de contactos, esta skill no escala: ahí va la [skill de escribir el email en frío de primer contacto](/skills/email-frio-primer-contacto), que trabaja por segmento y entrega variantes de ángulo. Y si el volumen está entre medias, lo que necesitas es [personalizar a escala con líneas de apertura](/skills/personalizacion-a-escala).

Tampoco la uses si todavía no sabes a qué empresas escribes, si ya has hablado antes con esa persona, porque entonces el gancho correcto es la conversación anterior y no su web, o si lo que falla es que tus correos no llegan a la bandeja de entrada. Eso último no lo arregla ningún copy.
