---
title: "Plantilla de traspaso de ventas a onboarding: skill para IA"
description: "Skill que convierte notas de venta, propuesta firmada y contactos en el documento de traspaso al equipo de entrega, con promesas, riesgos y plan de 30 días."
nombre: "Traspaso de venta a entrega"
tema: ventas
pubDate: 2026-12-12
necesita:
  - "Propuesta o contrato firmado"
  - "Notas, transcripciones o resumen de la venta"
  - "Contactos del cliente con su cargo"
  - "Fecha de firma y de arranque"
  - "Opcional: hilo de emails de la negociación"
  - "Opcional: tu plantilla de onboarding"
entrega: "Un documento de traspaso de dos a cuatro páginas: ficha del cliente, expectativas separadas en contratadas, de palabra e implícitas, mapa de contactos, riesgos con evidencia, plan de los primeros 30 días y preguntas abiertas para el comercial y el cliente."
herramientas: ["Notas de venta", "Propuesta firmada", "Contactos del cliente", "CRM"]
preguntas:
  - p: "¿Qué debe incluir un documento de traspaso de ventas a entrega?"
    r: "Lo mínimo es qué se contrató, qué se prometió además de palabra, quién es quién en el cliente, por qué compraron y cómo medirán el éxito, los riesgos conocidos y los primeros pasos con responsable. Sin la parte de promesas de palabra, el traspaso se queda en una copia de la propuesta."
  - p: "¿Quién debería redactar el traspaso, ventas o entrega?"
    r: "Lo prepara quien vendió, porque tiene el contexto, y lo valida quien entrega en una llamada conjunta antes del kickoff. La skill sirve a los dos: hace el borrador desde el material y deja las preguntas que hay que resolver en esa llamada."
  - p: "¿Puedo usarla si no tengo transcripciones de las reuniones?"
    r: "Sí, con la propuesta y las notas que tengas. El documento será más pobre en promesas de palabra y la skill lo indicará, en lugar de rellenar el hueco con suposiciones."
---

Una plantilla de traspaso de ventas a onboarding solo sirve si recoge lo que el cliente cree que ha comprado, no solo lo que pone el contrato. Esta skill lee la propuesta firmada, las notas de la venta y los contactos, separa lo contratado de lo prometido de palabra y entrega al equipo de entrega un documento con expectativas, quién es quién, riesgos y plan de los primeros 30 días.

Compensa en cualquier venta B2B donde quien vende no es quien ejecuta: servicios, consultoría, implantación de software, agencias. Cuanto más larga fue la venta y más personas intervinieron, más se pierde en el paso de un equipo a otro.

## Para qué sirve

El fallo típico no está en el contrato, está en todo lo que se dijo alrededor. En la tercera reunión alguien comentó "eso lo integramos sin problema", en un email de cierre se regaló una formación extra, y el cliente se quedó con la idea de que en dos semanas vería algo. Nada de eso está en la propuesta. El equipo de entrega arranca con el alcance firmado y el cliente con su versión, y el choque aparece en la primera revisión.

Hecho a mano, el traspaso suele ser una reunión de veinte minutos y un enlace al CRM. Lo que no está escrito depende de la memoria del comercial, que ya está en la siguiente oportunidad. Con un prompt suelto pasa otra cosa: el modelo resume las notas, mezcla lo firmado con lo hablado y, si falta algo, se inventa un contacto de compras o un plazo razonable. El resultado parece completo y no lo es.

Esta skill trabaja al revés: cada compromiso lleva su fuente y su tipo, cada contacto que no tiene papel claro se queda como desconocido, y lo que falta se convierte en pregunta.

## Cómo trabaja

Primero ordena las fuentes por fecha y fija qué manda cuando se contradicen: lo firmado sobre las notas, lo reciente sobre lo antiguo. Las contradicciones no las resuelve por su cuenta, las lista.

Después saca todos los compromisos y los clasifica en contratados, prometidos de palabra, expectativas implícitas y exclusiones. Es el paso que más valor aporta, y va antes que todo lo demás porque el resto del documento depende de él: los riesgos salen en buena parte de las promesas que no caben, y el plan de 30 días tiene que incluir las aclaraciones.

Luego monta el mapa de contactos con su papel en la compra y señala los huecos: quien firmó y no va a usar el servicio, el contacto único, la persona que se resistió en la venta. Resume por qué compraron y cómo dirá el cliente que ha funcionado; si nunca se habló de criterio de éxito, lo marca como primera pregunta del kickoff.

Con todo eso propone el plan de los primeros 30 días en tres tramos, empezando por lo que desbloquea al resto (accesos, datos, responsables) y buscando una primera entrega visible ligada al motivo de compra. Cierra con preguntas abiertas separadas para el comercial y para el cliente.

Si en la venta usaste un [plan mutuo de cierre](/skills/plan-mutuo-de-cierre), pásaselo: los hitos y responsables que se acordaron con el cliente son material directo para el traspaso. Y si tus notas son transcripciones largas, conviene pasarlas antes por [notas de llamada a resumen para CRM](/skills/notas-llamada-a-resumen-crm) para que lleguen ordenadas.

## Un ejemplo

```text
Usa la skill de traspaso de venta a entrega. Hemos firmado con una
empresa de distribución industrial un proyecto de implantación de CRM
y formación al equipo comercial, seis meses. Te pego la propuesta
firmada, las notas de cuatro reuniones, el hilo de emails de la
negociación y la lista de contactos que tengo. Firmamos el 5 de
diciembre y queremos arrancar el 8 de enero. Lo vendió Marta, lo lleva
Jorge en entrega. En la última llamada nos pidieron que la migración
de datos estuviera en enero, y no sé si eso entra en el alcance.
```

Lo que recibes: la ficha del cliente, una tabla de expectativas donde la migración en enero aparece como promesa de palabra con su fuente y una acción propuesta, el mapa de contactos con los huecos marcados, los riesgos con su evidencia, el plan de las cuatro primeras semanas con la agenda del kickoff y las preguntas que Jorge tiene que hacerle a Marta antes de reunirse con el cliente.

## Cuándo no usarla

No compensa en ventas transaccionales donde el producto se activa solo y no hay equipo de entrega: ahí lo que necesitas es una secuencia de bienvenida, no un traspaso. Tampoco sustituye a la conversación entre quien vendió y quien entrega; el documento prepara esa llamada, no la evita.

Y depende del material que le des. Si en la venta no se tomaron notas y solo tienes la propuesta, la skill hará un traspaso honesto pero corto, con muchas preguntas abiertas. No puede recuperar lo que nadie escribió.
