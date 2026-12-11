---
title: "Cómo negociar precio en una venta B2B: skill de preparación"
description: "Skill que prepara la negociación de precio de un acuerdo B2B: límites de descuento, concesiones a cambio de algo y respuestas a cada petición."
nombre: "Preparación de negociación de precio"
tema: ventas
pubDate: 2026-12-11
necesita:
  - "La propuesta enviada, con precio por partida"
  - "Márgenes o margen mínimo aceptable"
  - "La política de descuentos y quién aprueba qué"
  - "Lo que ha pedido el cliente, con sus palabras"
  - "Notas de discovery y competidores, si los hay"
entrega: "Una hoja de dos páginas para llevar a la reunión: apertura, objetivo y suelo, plan de concesiones en formato si..., nosotros..., argumentos de valor con los datos del cliente y la respuesta a cada petición probable."
herramientas: ["Propuesta enviada", "Márgenes y política de descuentos", "Peticiones del cliente"]
preguntas:
  - p: "¿Cuánto descuento se puede dar en una venta B2B?"
    r: "No hay un porcentaje correcto en general: depende de tu margen, de tu política y de qué recibes a cambio. La skill calcula el suelo con tu margen mínimo y no usa porcentajes del sector inventados."
  - p: "¿Qué pido a cambio de un descuento?"
    r: "Algo que valga para ti y le cueste poco al cliente: contrato más largo, pago por adelantado, firma antes de una fecha, ser caso de éxito o reducir el alcance. La skill monta esa lista con tu acuerdo concreto y ordena las concesiones de mayor a menor."
  - p: "¿Y si el cliente dice que la competencia es más barata?"
    r: "Primero se comprueba si comparan lo mismo. La skill prepara la comparación partida por partida con lo que tú sabes de la otra oferta y no afirma nada del competidor que no esté en tus datos."
---

Esta skill prepara la negociación de precio de un acuerdo B2B concreto: fija hasta dónde puedes bajar, qué pedir a cambio de cada concesión y qué responder a cada petición del cliente. Para negociar precio en una venta B2B sin regalar margen, lo que más cuenta es lo que traes decidido antes de la reunión, y eso es lo que entrega.

Compensa cuando el cliente ya ha recibido la propuesta y ha pedido una rebaja, cuando entra el departamento de compras al final del proceso o cuando el acuerdo es lo bastante grande como para que un punto de descuento se note en el trimestre.

## Para qué sirve

La mayoría de los descuentos no se deciden en la reunión, se deciden por no haber preparado la reunión. El comercial llega sin un suelo claro, el cliente pide un 15% y la conversación se convierte en un regateo de porcentajes donde gana quien aguanta más el silencio.

Cuando se hace a mano suelen pasar tres cosas. Se confunde el límite de aprobación del comercial con el punto en el que deja de compensar firmar. Se baja el precio sin pedir nada a cambio, y el cliente aprende que el primer precio no iba en serio. Y se da la misma rebaja en escalones iguales, lo que invita a pedir uno más.

Con un prompt suelto sale una lista de "técnicas de negociación" que vale para cualquier acuerdo y no sirve para ninguno: no conoce tu margen, no sabe qué partidas puedes mover y rellena los argumentos de valor con cifras que nadie ha dicho. Esas cifras se caen en cuanto el cliente pregunta de dónde salen.

## Cómo trabaja

Empieza por entender qué hay detrás de la petición: un presupuesto que no llega, una comparación con otra oferta, un valor que el cliente no ve, el ritual habitual de compras o una simple prueba de firmeza. Cada caso se responde distinto, y tratarlos todos con descuento es lo que más margen cuesta.

Luego fija tres números, apertura, objetivo y suelo, con el suelo calculado sobre tu margen mínimo. Si no le das el margen, deja el hueco marcado en vez de suponerlo. Añade qué hace cada parte si no hay acuerdo, porque eso decide cuánto puedes aguantar.

Después construye el plan de concesiones. Lista todo lo que se puede mover además del precio, puntúa cuánto te cuesta y cuánto vale para el cliente, y ata cada concesión a una contrapartida en formato "si vosotros..., nosotros...". Las concesiones bajan de tamaño en cada escalón.

Con eso escribe los argumentos de valor, usando solo los datos del cliente que tengas, y prepara la respuesta a las cinco a ocho peticiones más probables, incluida la de última hora cuando todo parece cerrado. El orden importa: sin límites ni plan de concesiones, las respuestas acaban ofreciendo lo que no se puede dar.

Si todavía estás escribiendo la oferta, empieza por la [propuesta comercial B2B](/skills/propuesta-comercial-b2b). Si lo que te bloquea no es el precio sino una objeción concreta del proceso, encaja mejor la de [respuestas a objeciones de venta](/skills/manejo-objeciones-ventas).

## Un ejemplo

```text
Usa la skill de preparación de negociación de precio.

Propuesta enviada: implantación de software de planificación
de turnos para una cadena de 40 clínicas. Licencia anual
48.000 euros, implantación 12.000 euros, formación 4.000.
Contrato de un año, pago trimestral.

Margen mínimo del acuerdo: 55%. El comercial puede aprobar
hasta un 8%; hasta un 15% lo aprueba dirección comercial.
No se regala la implantación.

El cliente ha dicho: "Nos encaja, pero compras necesita un
20% menos para aprobarlo" y "otra herramienta nos sale más
barata". No sabemos cuál.

Discovery: planifican turnos con hojas de cálculo, dos
personas a jornada completa, quieren arrancar en marzo.
```

Devuelve la hoja de preparación: un resumen de cinco líneas, la tabla de apertura, objetivo y suelo con el margen resultante y quién aprueba cada nivel, el mapa de variables que se pueden mover (duración, pago, fases de implantación, formación), los escalones de concesión con su contrapartida, los argumentos de valor construidos sobre las dos personas dedicadas a planificar y la fecha de marzo, la tabla de respuestas a "un 20% menos" y "la otra es más barata", y lo pendiente de confirmar, como qué incluye exactamente la otra oferta.

## Cuándo no usarla

No sirve para fijar tu política de precios ni tus tarifas. Si el problema es que el precio de lista no encaja con el mercado en general, es un trabajo de [estrategia de pricing](/skills/estrategia-pricing-saas-b2b), no de una negociación.

No ayuda si no conoces tu margen. Puede preparar argumentos y respuestas, pero sin margen no hay suelo, y negociar sin suelo es lo que quieres evitar.

No sustituye la autoridad. Si el comercial no puede aprobar las concesiones del plan, hay que pedirlas internamente antes de la reunión.

Y no promete que el cliente acepte. Lo que hace es que, digas sí o no, lo digas sabiendo cuánto cuesta cada respuesta.
