---
title: "Cómo contactar a un influencer para colaborar: skill de mensajes"
description: "Cómo contactar a un influencer para colaborar: una skill que escribe el primer mensaje y los dos seguimientos personalizados de cada creador."
nombre: "Mensajes de contacto a creadores"
tema: influencers
pubDate: 2026-12-05
necesita:
  - "Lista de creadores con enlace a su perfil"
  - "Dos o tres piezas recientes de cada uno"
  - "Qué propones: formato, piezas, fechas y derechos"
  - "Qué paga: importe, rango o que preguntas por su tarifa"
  - "Quién eres y qué vende tu empresa, en una frase"
  - "Desde qué cuenta o buzón se envía"
entrega: "Para cada creador, el primer mensaje y dos seguimientos listos para copiar, con su canal, su asunto y su fecha de envío. Más la tabla de ruta de toda la lista y las respuestas preparadas a las cuatro reacciones más probables."
herramientas: ["Email", "Mensaje directo de Instagram o LinkedIn", "Perfil y piezas recientes del creador"]
preguntas:
  - p: "¿Es mejor escribir por email o por mensaje directo?"
    r: "Por email si el creador tiene una dirección de contacto o un media kit publicado: ahí es donde gestiona las propuestas. Si solo tiene perfil, mensaje directo en la red donde publica de verdad. Y si indica agencia o formulario, se usa eso aunque tengas su correo."
  - p: "¿Hay que decir el presupuesto en el primer mensaje?"
    r: "Hay que decir al menos que la colaboración es pagada. Si tienes importe o rango, ponlo; si no, di que preguntas por su tarifa. Un mensaje que no aclara si hay dinero de por medio se queda sin respuesta porque el creador asume que no lo hay."
  - p: "¿Cuántas veces se puede insistir si no contesta?"
    r: "Dos seguimientos y se cierra. El primero entre tres y cinco días laborables después, aportando algo nuevo; el segundo entre siete y diez días más tarde, como cierre cortés con la puerta abierta. Un tercer mensaje no mejora la tasa de respuesta y quema el contacto."
  - p: "¿Sirve para escribir a varios creadores a la vez?"
    r: "Sí, trabaja sobre una lista y devuelve un bloque por creador. Lo que varía siempre es el ancla y la petición final; las condiciones pueden repetirse. Si dos mensajes comparten frases que no sean de condiciones, la skill te hace reescribir uno."
---

Esta skill escribe el primer mensaje de contacto a un creador y sus dos seguimientos, uno por uno. Para contactar a un influencer y proponerle una colaboración parte de tres cosas: su perfil, dos o tres piezas suyas recientes y tu oferta concreta, y con eso decide el canal, encuentra el detalle de su contenido que justifica el mensaje y pone el pago, los entregables y los derechos ya en el primer correo.

Compensa cuando tienes una lista de creadores seleccionados y hay que escribir a todos sin que los mensajes suenen al mismo copiar y pegar, y cuando se te acumulan contactos sin respuesta porque nadie decidió cuándo ni cómo insistir.

## Para qué sirve

El contacto es el punto donde se pierde la mayoría del trabajo de selección. Has mirado perfiles, has descartado cuentas con audiencia inflada, has elegido a cinco personas, y luego les llega un mensaje de cuatro líneas que empieza con "nos encanta tu contenido" y no dice ni qué se les pide ni si se les va a pagar.

Hecho a mano se rompe siempre por los mismos sitios. El primero: el elogio genérico, que el creador identifica en dos segundos porque recibe diez iguales por semana. El segundo: esconder el dinero, dejar el mensaje en un "nos gustaría colaborar contigo" que obliga al otro a preguntar lo básico, y la mayoría no pregunta. El tercero: no tener plan de seguimiento, así que o no insistes nunca o insistes tres veces con un "¿lo viste?" que no aporta nada.

Con un prompt suelto sale otro problema. El modelo rellena los huecos: se inventa el título de una pieza que el creador no ha publicado, le atribuye una opinión que no ha dicho o pone un importe que tú no has aprobado. Y eso, en un mensaje que se envía a una persona real, se nota y cuesta la colaboración.

## Cómo trabaja

El orden va de lo que decide la respuesta a la redacción, que es lo último.

Primero el canal, porque el mejor mensaje en el sitio equivocado no se lee: email si hay dirección pública o media kit, mensaje directo si solo hay perfil, y el formulario o la agencia si el creador lo indica, aunque tengas su correo. Después el ancla, una frase por creador que señala una pieza concreta, dice qué sostenía y la conecta con lo que propones. La prueba es simple: si esa frase valdría para otro creador del mismo nicho, no vale.

Luego traduce tu oferta a lo que el otro necesita saber (qué le pides, qué cobra, qué haces con la pieza, cuánta libertad tiene) y solo entonces redacta: ancla, quién eres, propuesta, condiciones y una sola petición pequeña. Al final fija el calendario de los dos seguimientos, cada uno con algo nuevo que decir, y la regla de parada.

## Un ejemplo

```text
Usa la skill de mensajes de contacto a creadores.

Vendemos un software de gestión de turnos para hostelería,
en España. Queremos un reel por creador y poder usarlo en
nuestros anuncios tres meses. Presupuesto por pieza: un rango,
te lo paso abajo.

Te paso cinco creadores que hablan de gestión de restaurantes,
con el enlace a su perfil y dos o tres publicaciones recientes
de cada uno. Firmo yo, con mi nombre y mi correo de trabajo.
```

Devuelve la tabla de ruta con el canal y las fechas de los tres envíos de cada creador, y luego un bloque por persona con el asunto, el primer mensaje y los dos seguimientos listos para copiar. Lo que no le hayas dado aparece marcado como hueco, no inventado.

## Cuándo no usarla

No elige a los creadores ni comprueba si su audiencia es real. Si la lista está mal, los mensajes serán buenos y el resultado malo igual: la [auditoría del perfil](/blog/auditar-un-creador-antes-de-pagar) va antes que el primer contacto.

Tampoco negocia. En cuanto el creador responde con su tarifa, esta skill se acaba y empieza otra conversación, con sus rangos y sus contraofertas, que está en la [skill de tarifas y negociación](/skills/tarifas-y-negociacion-creadores).

Y no es el brief. El primer mensaje no lleva guion, requisitos de grabación ni calendario de entregas: eso se manda cuando hay un sí, con el [brief para el creador](/skills/brief-creador-ugc). Mandarlo de entrada es la forma más rápida de que no te contesten.
