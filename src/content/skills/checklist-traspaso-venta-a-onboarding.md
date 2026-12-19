---
title: "Checklist de traspaso de ventas a customer success: skill de IA"
description: "Skill que define los datos obligatorios, el documento, la reunión de paso y las comprobaciones del CRM para traspasar cada venta cerrada a onboarding."
nombre: "Traspaso de venta cerrada a onboarding"
tema: crm
pubDate: 2026-12-19
necesita:
  - "Campos actuales de la oportunidad en el CRM"
  - "Pasos del proceso de onboarding"
  - "Tamaño de los equipos y ventas al mes"
  - "Opcional: export de oportunidades ganadas"
  - "Opcional: traspasos que salieron mal"
entrega: "La especificación del proceso de traspaso: tabla de datos obligatorios y recomendados con su campo en el CRM, plantilla del documento, reunión de paso con criterio de aceptación, comprobaciones del CRM y checklist del comercial al cerrar."
herramientas: ["Campos del CRM", "Notas de ventas", "Proceso de onboarding"]
preguntas:
  - p: "¿Qué datos debería exigir el CRM al marcar una venta como ganada?"
    r: "Solo los que bloquean el arranque y que el comercial conoce en el momento de cerrar: alcance, fechas, contacto de arranque, compromisos fuera de contrato. Lo que ventas no puede saber no se exige en el cierre, se pregunta en el kickoff con el cliente."
  - p: "¿En qué se diferencia de la skill de traspaso de venta a entrega?"
    r: "Esta diseña el proceso que se aplica a todas las ventas, una vez. La de traspaso de venta a entrega redacta el documento de un cliente concreto a partir de su material. Lo normal es montar primero el proceso y usar la otra en cada cierre."
  - p: "¿Hace falta una reunión de traspaso en todas las ventas?"
    r: "No siempre. Con ventas pequeñas y estándar suele bastar un documento completo; la skill propone un criterio para decidir a partir de qué importe o complejidad hace falta reunión, y el umbral lo fijas tú."
---

Un checklist de traspaso de ventas a customer success sirve si decide qué datos son obligatorios al cerrar, quién los rellena y qué pasa cuando faltan. Esta skill cruza lo que tu equipo comercial ya recoge en el CRM con lo que onboarding necesita para arrancar, y devuelve el proceso completo: campos obligatorios, plantilla del documento de traspaso, reunión de paso y comprobaciones en el CRM.

Compensa cuando entrega se queja de que los clientes llegan sin información, cuando el kickoff se dedica a preguntar lo que ya se habló en la venta o cuando cada comercial traspasa a su manera.

## Para qué sirve

El problema rara vez es que nadie apunte nada. Es que cada comercial apunta cosas distintas en sitios distintos, y onboarding no sabe dónde buscar ni qué falta hasta que lo necesita. Lo que más se pierde es lo que no cabe en un campo: lo prometido de palabra, quién usará de verdad el servicio, por qué compró el cliente.

La reacción habitual es añadir campos obligatorios al CRM. Sale mal por dos motivos: se exigen datos que el comercial no conoce al cerrar, y se piden textos libres sin pauta. El resultado son campos rellenos con "n/a" o "ver notas" que dan una falsa sensación de control. Con un prompt suelto pasa algo parecido: el modelo devuelve una lista genérica de veinte campos que no tiene en cuenta qué recoges hoy ni qué usa tu equipo de entrega.

## Cómo trabaja

Empieza por el lado de entrega, no por el CRM. Recorre el onboarding y saca cada dato que se usa en las dos primeras semanas, clasificado en si bloquea, retrasa o solo mejora el arranque. Empezar por ahí evita diseñar campos que nadie va a leer.

Después mira dónde está hoy cada dato: campo estructurado, texto libre, documento aparte o en ningún sitio. Si le das un export de ganadas, mide cuánto se rellena cada campo y detecta los que ya fracasaron como obligatorios.

Con ese cruce decide el nivel de cada dato con una regla simple: obligatorio solo si bloquea el arranque y el comercial lo sabe al cerrar. Lo demás pasa a recomendado, al documento o a la agenda del kickoff. Así la lista de obligatorios se queda corta y se rellena bien.

Luego diseña la plantilla del documento, separando lo que sale solo del CRM de lo que escribe el comercial, con una sección de compromisos fuera de contrato que no puede quedar en blanco. Define la reunión de paso con su criterio de salida: entrega acepta el traspaso o lo devuelve con lo que falta. Y termina con las comprobaciones del CRM al cerrar, después del cierre y cada semana, indicando qué tienes que confirmar en tu herramienta.

Si quieres profundizar en la parte de campos por etapa, la skill de [campos obligatorios por etapa](/skills/definicion-campos-obligatorios-por-etapa) mide si se rellenan de verdad en todo el pipeline, y el [diccionario de datos del CRM](/skills/diccionario-datos-crm) documenta cada campo nuevo que salga de aquí. Para el traspaso de cada cliente concreto, una vez montado el proceso, está la skill de [traspaso de venta a entrega](/skills/handoff-venta-a-entrega).

## Un ejemplo

```text
Usa la skill de traspaso de venta cerrada a onboarding. Vendemos
software de planificación a empresas industriales con implantación de
dos a tres meses. Somos cuatro comerciales y tres personas en
onboarding, cerramos entre seis y diez ventas al mes. Te paso la lista
de campos de la oportunidad en nuestro CRM, un export de las ganadas
del último año y los pasos que sigue onboarding en las dos primeras
semanas. Onboarding dice que la mitad de los kickoffs empiezan sin
saber quién da los accesos ni qué se prometió en la negociación.
```

Lo que recibes: una tabla con cada dato del traspaso, su nivel, quién lo rellena y si el campo existe o hay que crearlo; la plantilla del documento lista para copiar; la reunión de paso con agenda y criterio de aceptación, con una versión sin reunión para ventas pequeñas; las comprobaciones del CRM con lo que debes confirmar en tu herramienta; el checklist del comercial al cerrar y la lista de campos actuales que sobran.

## Cuándo no usarla

Si vendes un producto que el cliente activa solo y no hay equipo de onboarding, no hay traspaso que diseñar: lo que necesitas es una buena secuencia de bienvenida.

No configura el CRM ni sabe qué permite el tuyo: entrega la especificación y marca lo que tienes que comprobar. Tampoco arregla una venta mal hecha. Si los comerciales prometen lo que no se puede cumplir, el proceso hará que se sepa antes, pero el problema está en la venta.

Y necesita la parte de entrega. Si nadie en onboarding puede decir qué usa en sus primeras semanas, la skill trabajará con supuestos marcados como "a validar" y el resultado será un borrador, no un proceso listo para aplicar.
