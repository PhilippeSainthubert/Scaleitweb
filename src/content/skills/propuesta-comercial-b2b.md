---
title: "Cómo hacer una propuesta comercial B2B: skill con plantilla"
description: "Cómo hacer una propuesta comercial B2B con IA: una skill que convierte tus notas de discovery, tu catálogo y tus tarifas en una propuesta lista para enviar."
nombre: "Propuesta comercial B2B a medida"
tema: ventas
pubDate: 2026-12-02
necesita:
  - "Las notas del discovery o la transcripción"
  - "Quién decide y quién va a leer la propuesta"
  - "Tu catálogo de servicios"
  - "Tus tarifas y tu modelo de cobro"
  - "Cuándo puedes empezar de verdad"
entrega: "La propuesta comercial completa lista para copiar, con situación actual, objetivos, alcance con lo que no entra, entregables, calendario e inversión, más el resumen de una página, las objeciones probables y la lista de lo que hay que confirmar antes de enviarla."
herramientas: ["Notas de discovery", "Catálogo de servicios", "Tarifas"]
preguntas:
  - p: "¿Qué pasa si no tengo tarifa para una parte del alcance?"
    r: "La skill no se inventa el precio. Deja la línea marcada como pendiente dentro de la tabla de inversión y la incluye en la lista de cosas que tienes que resolver antes de enviar el documento."
  - p: "¿Cuánto debería ocupar una propuesta comercial B2B?"
    r: "De cuatro a ocho páginas equivalentes, más un resumen de una página al principio. Lo que no cabe ahí va a un anexo. Las propuestas largas no se leen enteras: se lee el resumen y se lee el precio."
  - p: "¿Sirve si el discovery lo hice hace un mes y tengo cuatro notas sueltas?"
    r: "Sirve, pero la skill te lo dirá. Si encuentra menos de tres hechos dichos por el cliente, avisa de que saldrá una propuesta genérica y te da las preguntas concretas que te faltan para cerrarla."
  - p: "¿Puede garantizar resultados dentro de la propuesta?"
    r: "No, y está puesto como regla. Formula los objetivos como compromiso de trabajo y resultado esperado, con sus dependencias, en vez de como una cifra garantizada que acaba siendo una reclamación."
---

Esta skill monta una propuesta comercial B2B a partir de tus notas de discovery, tu catálogo de servicios y tus tarifas. Devuelve el documento entero listo para copiar: situación actual con las palabras del cliente, objetivos con su forma de medirlos, alcance con lo que entra y lo que no, entregables verificables, calendario con sus dependencias e inversión con sus condiciones.

Compensa cuando mandas varias propuestas al mes y cada una se escribe partiendo de la anterior, o cuando la que te funciona bien la tiene en la cabeza una sola persona del equipo y nadie más sabe reproducirla.

## Para qué sirve

La propuesta es donde se pierde lo que se ganó en el discovery. En la llamada el cliente contó su problema con sus palabras y sus números, y en el documento aparece una descripción de tu metodología que podría ir en la propuesta de cualquier otro proveedor. El comprador no se reconoce en la primera página, baja directo al precio y compara importes sin contexto.

Hecho a mano aparecen siempre los mismos fallos. El alcance se describe en genérico, sin decir qué no está incluido, y el mes tres se discute por algo que nadie escribió. Los entregables son conceptos y no cosas: acompañamiento, optimización continua, soporte. El calendario empieza a contar el día de la firma y se incumple a la segunda semana porque faltaban accesos. Y la inversión llega sin saber qué se factura aparte, así que la primera factura genera una conversación incómoda.

Con un prompt suelto del tipo "hazme una propuesta para este cliente" el resultado es peor: sale un documento largo, entusiasta y bien escrito que inventa el precio, promete porcentajes de mejora que nadie ha prometido y da por acordado lo que el cliente solo comentó de pasada. Es el mismo problema de fondo que afecta a los [KPIs de ventas B2B](/blog/kpis-ventas-b2b) cuando se eligen sin criterio: queda bien y no se sostiene.

## Cómo trabaja

Primero separa lo que dijo el cliente de lo que supones tú, y cuenta cuántos hechos reales tiene sobre la mesa. Ese orden importa: si hay menos de tres, te avisa de que la propuesta va a ser genérica y te da las preguntas que faltan, en lugar de rellenar los huecos con frases plausibles.

Después construye la parte que el cliente lee de verdad, en este orden: su situación con su vocabulario, los objetivos con punto de partida y plazo, el alcance en dos listas (lo que entra y lo que no), y los entregables pasados por un filtro simple, que se pueda responder sí o no a si están entregados. Solo cuando eso está cerrado monta el calendario, con cada fecha atada a la dependencia que la condiciona, y la inversión usando únicamente los precios de tu catálogo.

Al final añade supuestos y riesgos, el resumen de una página pensado para quien no estuvo en la reunión, las objeciones que puedes esperar y la lista de lo que tienes que confirmar antes de darle a enviar.

## Un ejemplo

```text
Usa la skill de propuesta comercial B2B.

Hicimos dos reuniones con una empresa de software
industrial de unos 60 empleados. Venden a fabricantes
y quieren más reuniones cualificadas. Te pego las notas.

Te paso también nuestro catálogo de servicios y la hoja
de tarifas. La inversión en medios la paga el cliente
directamente, eso nunca va en nuestra factura.

Decide el director comercial, firma el CEO. Podemos
arrancar en tres semanas, no antes.

[notas] [catálogo] [tarifas]
```

Lo que devuelve son el resumen de una página, la propuesta completa por secciones lista para pegar en tu plantilla, la tabla de entregables con quién aprueba cada uno, la tabla de inversión separando lo que se factura aparte, las objeciones probables con su respuesta y la lista de puntos a confirmar antes de enviarla.

## Cuándo no usarla

No hace el discovery por ti. Si todavía no has tenido esa conversación, lo que necesitas antes es el [guion de discovery consultivo](/skills/guion-discovery-consultivo), y esta skill viene después.

No decide tu política de precios. Trabaja con las tarifas que le des: no calcula cuánto deberías cobrar ni propone descuentos por su cuenta.

No sirve para la página de precios de tu web, que es otro formato con otras reglas: para eso está la skill de [estructura de página de precios B2B](/skills/pricing-page-b2b).

Y no reemplaza la reunión de presentación. Una propuesta enviada por email sin explicar se lee de abajo arriba, empezando por el importe. El documento ayuda a que la decisión se sostenga, no a que se tome sola.
