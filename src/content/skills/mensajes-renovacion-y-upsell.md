---
title: "Email de renovación de contrato a un cliente: skill con plantillas"
description: "Skill que escribe los emails de renovación, subida de plan y venta cruzada a tus clientes B2B desde sus datos de uso y el histórico de la cuenta."
nombre: "Emails de renovación y ampliación de cuenta"
tema: email
pubDate: 2026-12-11
necesita:
  - "Plan, importe y fechas de renovación y preaviso de cada cuenta"
  - "Datos de uso: licencias, usuarios activos y evolución"
  - "Contactos: quién usa, quién firma y quién paga"
  - "Planes, módulos y precios que puedes ofrecer"
  - "Opcional: tickets, encuestas y notas de reuniones"
entrega: "Una tabla con la jugada de cada cuenta, el calendario de envíos hacia atrás desde el preaviso y los emails de renovación, ampliación o rescate listos para revisar."
herramientas: ["CRM", "Datos de uso de producto"]
preguntas:
  - p: "¿Con cuánta antelación se envía el email de renovación de contrato?"
    r: "Depende del plazo de preaviso del contrato y de lo que tarde el cliente en aprobar el gasto. La skill calcula hacia atrás desde la fecha de preaviso, no desde la de renovación, y empieza antes en cuentas con comité de compra. Como punto de partida propone unos 60 días antes del preaviso en cuentas normales y entre 90 y 120 en cuentas con comité, plazos orientativos que tú ajustas."
  - p: "¿Se puede proponer una subida de plan en el mismo email de renovación?"
    r: "La skill lo evita. La ampliación va en un email propio o en la reunión de revisión, apoyada en un límite que el cliente ya ha tocado, para que la renovación no quede bloqueada por una decisión nueva."
  - p: "¿Cómo se comunica una subida de precio en la renovación?"
    r: "Por escrito, con el importe exacto, la fecha desde la que aplica y el motivo, y con margen para que el cliente lo presupueste. La skill nunca la esconde ni la presenta como una mejora."
  - p: "¿Qué pasa si un cliente usa poco el producto?"
    r: "La skill lo clasifica como cuenta en riesgo y no le escribe un email de venta. El primer mensaje pide una conversación para revisar qué no funciona y, si sobran licencias, plantea ajustarlas antes de que lo pida el cliente."
---

Un buen email de renovación de contrato no empieza recordando la fecha de la factura: empieza por lo que el cliente ha conseguido con el producto y pide una sola cosa. Esta skill prepara esos emails, y los de subida de plan y venta cruzada, a partir de los datos de uso y el histórico de cada cuenta que pegas. Compensa cuando tienes varias renovaciones en el trimestre y quieres decidir con datos a quién proponer más, a quién renovar sin tocar nada y a quién hay que rescatar antes de hablar de dinero.

## Para qué sirve

En muchas empresas B2B la renovación se trata como un trámite: alguien envía la misma plantilla a todas las cuentas un mes antes de la fecha, con un párrafo genérico sobre lo contentos que están de trabajar juntos. El problema aparece después. A la cuenta que usaba la mitad de las licencias se le ofreció el plan superior y contestó pidiendo bajar. La que había tocado el límite de usuarios no recibió ninguna propuesta. Y la subida de precio llegó en la factura, sin aviso, a una persona de compras que no sabía nada.

Si le pides el email a un asistente con un prompt suelto, el resultado suele ser peor: frases sobre el valor entregado sin un solo dato, descuentos que nadie ha autorizado, urgencias inventadas y un mismo texto para el usuario diario y para quien firma. Esta skill obliga a mirar los datos antes de escribir y a no poner en un email nada que no salga de ellos.

## Cómo trabaja

Primero lee la salud de cada cuenta con tres señales: la ocupación de licencias, la tendencia de uso de los últimos meses y el estado de la relación (cambios de contacto, tickets abiertos, quejas). Con eso asigna una sola jugada por cuenta: renovar tal cual, renovar con subida de plan, venta cruzada, rescatar antes de renovar o ajustar a la baja. Si una cuenta da señales de ampliación y de riesgo a la vez, gana el riesgo.

Después fija el calendario hacia atrás desde la fecha de preaviso, que es la que de verdad limita lo que se puede negociar. Luego saca de los datos dos o tres hechos de valor que importen a quien firma, y solo entonces escribe: emails cortos, con una petición, distintos para el usuario y para el decisor, y con un seguimiento que aporta un dato nuevo.

El orden importa porque el texto depende de la jugada, y la jugada depende de los datos. Escribir primero y buscar después los argumentos es la forma más rápida de mandar un upsell a un cliente que está a punto de irse.

## Un ejemplo

```text
Usa la skill de emails de renovación y ampliación. Vendemos un
software de gestión de proyectos para ingenierías. Te pego el export
de 6 cuentas que renuevan entre febrero y abril: plan, importe anual,
fecha de renovación, preaviso de 60 días, licencias contratadas y
usuarios activos mes a mes desde junio. Tenemos un plan superior con
más usuarios y un módulo de facturación. El precio sube en la
renovación; te paso la tabla nueva. Firma la gestora de cuenta.
```

Con esto devuelve una tabla con la jugada de cada cuenta y el motivo en una frase, el calendario de envíos con destinatario y condición, y los emails escritos para cada caso: renovación con el aviso de precio claro, propuesta de ampliación apoyada en el límite de usuarios que han tocado, o petición de reunión de revisión para la cuenta cuyo uso está cayendo. Al final lista las preguntas que necesita cerrar contigo, como el ahorro que puedes atribuir al producto, y lo que ha supuesto.

Si después del primer email el cliente pide rebaja, la preparación de esa conversación es otro trabajo: para eso está la [preparación de negociación de precio](/skills/negociacion-precio-y-descuentos).

## Cuándo no usarla

No sirve para detectar qué clientes se van a ir en toda tu base: trabaja cuenta a cuenta con los datos que le pasas. Si lo que quieres es ver cómo se comporta la retención por cohorte, empieza por el [análisis de cohortes de clientes](/skills/cohortes-retencion-clientes).

Tampoco sustituye una conversación cuando la cuenta está en riesgo serio o la fecha de preaviso ya está encima: en esos casos la skill te dirá que llames. Y si no tienes datos de uso, solo podrá escribir renovaciones sin prueba de valor, que es justo lo que conviene evitar. Para el resto de emails repetidos del ciclo comercial, la [biblioteca de plantillas para ventas](/skills/plantillas-email-ventas-ciclo) encaja mejor.
