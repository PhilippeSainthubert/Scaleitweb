---
title: "Skill para sincronizar bajas y rebotes entre el CRM y el email"
description: "Skill que reconcilia bajas, quejas y rebotes entre tu CRM y tus herramientas de envío y lee el código de cada rebote para decidir qué suprimir."
nombre: "Reconciliación de bajas y rebotes entre CRM y email"
tema: crm
pubDate: 2026-12-13
necesita:
  - "Export de contactos del CRM"
  - "Registro de rebotes, bajas y quejas de cada herramienta de envío"
  - "Para qué se usa cada herramienta"
  - "Opcional: integraciones entre herramientas y alcance de las bajas"
entrega: "Un estado consolidado por dirección con su motivo y su acción en cada sistema, las listas de supresión por herramienta, las discrepancias entre CRM y herramientas y las reglas de sincronización."
herramientas: ["Export de contactos", "Informe de rebotes", "HubSpot", "Mailchimp", "Brevo"]
preguntas:
  - p: "¿Hay que borrar del CRM los contactos que rebotan?"
    r: "Casi nunca. Lo seguro es suprimirlos: el registro se queda con su marca de rebote o de baja para que una importación futura no lo reactive."
  - p: "¿Todos los rebotes duros significan que el email no existe?"
    r: "No. Un rechazo por política o reputación habla del remitente, no de la dirección, y suprimirlo te haría perder contactos buenos. La skill lee el motivo o el código de cada rebote y separa los buzones inexistentes de los bloqueos."
  - p: "¿Por qué un contacto dado de baja sigue recibiendo correos?"
    r: "Lo habitual es que la baja se registre en una herramienta y no llegue al CRM ni a la herramienta desde la que escribe ventas. La skill cruza todos los sistemas, aplica la baja en todos y señala por dónde se cuela."
  - p: "¿Sirve para corregir erratas y emails mal escritos?"
    r: "No. Esta skill reconcilia estados entre sistemas y lee rebotes. Para sintaxis, erratas de dominio, buzones de función o duplicados está la limpieza de la lista de contactos."
---

Para limpiar los rebotes del CRM sin perder contactos buenos, esta skill cruza el export de contactos con los registros de rebotes, bajas y quejas de cada herramienta de envío y lee el motivo o el código de cada rebote. Devuelve un estado único por dirección, lo que hay que hacer en el CRM y en cada herramienta, las listas de supresión y las reglas para que las bajas viajen entre sistemas.

Compensa cuando marketing envía desde una herramienta y ventas desde otra, cuando los rebotes suben y nadie sabe si es la lista o el remitente, antes de cambiar de herramienta de email y cuando sospechas que el CRM y la plataforma de envío ya no cuentan la misma historia.

## Para qué sirve

El problema rara vez está en una sola herramienta. La plataforma de email suele saber quién rebotó o se dio de baja, pero esa información no siempre llega al CRM ni a la herramienta de secuencias. El resultado es conocido: un contacto dado de baja en la newsletter que sigue recibiendo la secuencia de un comercial, o un buzón que no existe desde hace un año y que vuelve a la lista en cada importación.

A mano, la limpieza suele quedarse en exportar los rebotes duros de una herramienta y borrarlos. Eso tiene tres fallos. El primero, que no todos los rebotes duros significan lo mismo: un bloqueo por reputación no dice nada de la dirección y suprimirlo te hace perder contactos buenos. El segundo, que borrar un contacto borra también su marca, y la próxima vez que entre por un formulario o un Excel lo hará limpio. El tercero, que lo que se limpia en una herramienta sigue intacto en las demás.

Con un prompt suelto aparecen otros: se mezclan las etiquetas de rebote de herramientas distintas como si significaran lo mismo, se ignora la fecha de cada evento o se usa la apertura como prueba de que alguien existe.

## Cómo trabaja

Empieza por unir los ficheros con el email normalizado y montar una fila por dirección con su estado en cada sistema. Las discrepancias salen aquí, antes de nada, porque son las que pueden hacer que alguien escriba a quien pidió que no le escribieran.

Después lee cada rebote por su motivo: buzón inexistente, dominio inexistente, buzón lleno o rechazo por política. Solo los primeros dicen que la dirección no sirve, y entonces se suprime en todas las herramientas. Cuando dos sistemas se contradicen, manda el evento más concreto. De paso detecta una señal útil para ventas: cuando varias personas de un mismo dominio empiezan a rebotar como desconocidas, probablemente han dejado la empresa, y eso se avisa al propietario de la cuenta en lugar de borrarse.

Luego aplica las bajas y quejas, que mandan sobre todo lo demás, y asigna un estado consolidado por fila: contactable, suprimir, en observación, no suprimir porque el problema es el remitente, o revisar.

Termina buscando por dónde se han colado las discrepancias para escribir reglas de sincronización, empezando por la fuga que más direcciones afecta. El orden va de lo que tiene consecuencias legales y comerciales a lo que es higiene, y los umbrales que propone, como cuántos rebotes blandos cuentan, quedan marcados para que los fijes tú.

## Un ejemplo

```text
Usa la skill de reconciliación de bajas y rebotes.

Adjunto el export de contactos de nuestro CRM (id, email, empresa,
etapa, propietario, estado_email) y dos registros: los rebotes y
bajas de la herramienta de newsletter y los de la herramienta de
secuencias de ventas.

La newsletter es mensual y las secuencias son comerciales. No sé si
las bajas de una herramienta llegan a la otra ni al CRM.
```

Lo que devuelve es un resumen con el recuento por estado y las discrepancias entre sistemas; la tabla de reconciliación con el estado en cada herramienta, el evento decisivo y la acción en cada sistema; las listas de supresión por herramienta, listas para importar; los rechazos por política agrupados por dominio y fecha; los avisos para ventas sobre contactos que parecen haber salido de su empresa; las reglas de sincronización; y lo pendiente de verificar, como el umbral de rebotes blandos.

## Cuándo no usarla

Si lo que quieres es limpiar la lista y decidir qué contactos enviar, suprimir o eliminar por sintaxis, erratas de dominio, buzones de función, correo gratuito o duplicados, usa la [limpieza y normalización de la lista de contactos](/skills/limpieza-lista-contactos). Esta skill no revisa la dirección en sí, solo lo que dicen de ella los sistemas.

Si estás leyendo las respuestas y rebotes de una campaña en frío para decidir qué hacer con cada prospecto en la secuencia, encaja mejor el [triaje de respuestas de la bandeja](/skills/triaje-respuestas-bandeja).

Si la mayoría de los rebotes resultan ser rechazos por política o bloqueos, la lista no es el problema: lo es el dominio, la autenticación o el contenido, y para eso está la [auditoría de entregabilidad de email](/skills/auditoria-entregabilidad-email).

Tampoco comprueba buzones por su cuenta, no escribe en el CRM ni decide si tienes base legal para escribir a un contacto. Prepara las decisiones y los ficheros; aplicarlos y revisarlos es cosa tuya.
