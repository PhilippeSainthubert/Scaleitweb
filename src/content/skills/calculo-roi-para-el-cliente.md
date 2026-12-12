---
title: "Cómo calcular el ROI de una propuesta comercial: skill de IA"
description: "Skill que monta el caso económico de tu propuesta B2B con los datos del prospecto: ahorro o ingreso, ROI, mes de retorno y supuestos a la vista."
nombre: "Cálculo de ROI para presentar al cliente"
tema: ventas
pubDate: 2026-12-12
necesita:
  - "Qué vendes y qué cambia en el cliente al comprarlo"
  - "Datos del prospecto sobre su situación actual, con su origen"
  - "Tu precio: alta, cuota y duración del contrato"
  - "Horizonte que le importa al cliente"
  - "Referencias del sector con fuente, si las tienes"
entrega: "Un caso económico con ROI y mes de retorno en tres escenarios, punto de equilibrio, tabla de supuestos marcados por origen, flujo mensual y las preguntas para validarlo en la reunión, más una versión de una diapositiva."
herramientas: ["Datos del cliente", "Tarifas de tu servicio", "Benchmarks del sector", "Hoja de cálculo"]
preguntas:
  - p: "¿Cómo se calcula el ROI de una propuesta comercial?"
    r: "Se estima el beneficio que obtiene el cliente en un horizonte (ahorro de coste o margen del ingreso incremental), se le resta el coste total de la solución y se divide entre ese coste. Lo que lo hace creíble no es la fórmula, sino que cada supuesto tenga origen y que el cliente pueda rehacer la cifra."
  - p: "¿Qué diferencia hay entre ROI y periodo de retorno?"
    r: "El ROI dice cuánto gana el cliente por cada euro invertido en todo el horizonte. El periodo de retorno dice en qué mes recupera lo invertido. Muchos equipos financieros deciden por el segundo, así que la skill da los dos."
  - p: "¿Qué pasa si el prospecto no me ha dado datos?"
    r: "La skill sigue, pero cada dato que falta pasa a ser un supuesto marcado con su pregunta para la reunión. Si más de la mitad del valor depende de supuestos, lo dice al principio: tienes una hipótesis para validar con el cliente, no un caso cerrado."
---

Esta skill calcula el ROI de tu propuesta comercial con los datos que te ha dado el prospecto: estima cuánto ahorra o cuánto ingresa de más el cliente, le resta el coste total de lo que le vendes y devuelve el retorno y el mes en que recupera la inversión. Cada cifra va con su fórmula y cada supuesto con su origen, para que la conversación en la reunión sea sobre los supuestos y no sobre si te crees tu propio número.

Compensa cuando vendes algo con un precio que exige justificación interna, el comprador tiene que defenderlo ante finanzas o dirección, y te ha contado lo suficiente de su situación como para cuantificar algo.

## Para qué sirve

Un caso de ROI tiene que sobrevivir a la primera pregunta del director financiero. Casi todos los que se hacen a mano no lo consiguen, y por los mismos motivos.

Se cuenta como ahorro cada hora liberada, aunque nadie vaya a dejar de cobrar su sueldo. Se valora el ingreso incremental en facturación en lugar de en margen. Se aplica la mejora completa desde el primer mes, sin tiempo de implantación. Se olvida que el cliente también pone horas propias. Y se suman dos palancas que cuentan el mismo efecto dos veces. El resultado es un ROI espectacular que el cliente descuenta mentalmente a la mitad, o que su equipo financiero desmonta en cinco minutos.

Con un prompt suelto pasa algo parecido: sale una cifra limpia, sin decir qué es dato del cliente y qué se ha inventado el modelo para completar el cálculo.

## Cómo trabaja

El orden va del mecanismo a la cifra, y de la cifra a lo que hay que validar.

Primero elige dos o tres palancas como máximo (ahorro de coste, ingreso incremental o riesgo evitado), cada una con un mecanismo que se explique en una frase, y descarta las que no tienen ningún dato del cliente detrás. Después fija la línea base de cada palanca y etiqueta cada número: lo dijo el cliente, sale de una referencia con fuente o es un supuesto tuyo.

Con eso calcula el impacto, separando el ahorro de caja de la capacidad liberada y aplicando una rampa de adopción. Luego suma el coste total para el cliente, que incluye su tiempo interno, no solo tu precio. Monta el flujo mes a mes, del que salen el ROI y el mes de retorno, y pasa una comprobación de cordura: un ahorro mayor que el coste actual del proceso es un error, no una buena noticia.

Por último, tres escenarios y el punto de equilibrio: el valor mínimo que tiene que alcanzar el supuesto principal para que la inversión se pague dentro del horizonte. La cifra principal es la del escenario conservador. Si el conservador no se paga, la skill lo dice y propone cambiar alcance o fases en vez de forzar los supuestos.

Este cálculo encaja como anexo de la [propuesta comercial B2B](/skills/propuesta-comercial-b2b), y te deja preparado para la [negociación de precio](/skills/negociacion-precio-y-descuentos): cuando sabes dónde está el punto de equilibrio, sabes cuánto margen real tiene un descuento.

## Un ejemplo

```text
Usa la skill de cálculo de ROI para presentar al cliente.

Vendemos un servicio que automatiza la entrada de pedidos
que llegan por email a su ERP.

Lo que nos dijo el prospecto en la llamada:
- Entran unos 1.500 pedidos al mes por email.
- Tres personas de administración dedican "más o menos la
  mitad de su jornada" a picarlos.
- Tienen errores de pedido que generan devoluciones, pero
  no saben cuántas.

Nuestro precio: alta de 6.000 € y cuota de 900 €/mes,
contrato mínimo de 12 meses.

Quieren verlo a 24 meses. El director financiero pide que
se recupere en menos de un año.
```

Lo que devuelve es un resumen con ROI y mes de retorno en escenario conservador y base, la tabla de supuestos (ahí aparecería que el coste por hora del equipo de administración es un supuesto, y que la "mitad de la jornada" es un rango que conviene concretar), el impacto separado en ahorro de caja y capacidad liberada, el flujo de los 24 meses y el punto de equilibrio expresado en horas que tiene que dejar de dedicar el equipo. Las devoluciones irían como beneficio no cuantificado, con la pregunta para conseguir el dato, y el resultado incluiría una versión de una diapositiva para la reunión.

## Cuándo no usarla

Si no sabes qué cambia en el cliente cuando te compra, el problema no es el cálculo: antes conviene un buen discovery, y la skill no puede suplirlo. Tampoco sirve si el prospecto no te ha contado nada de su situación y no hay forma de preguntarle: saldría un caso hecho entero de supuestos, que no resiste una reunión.

Si lo que quieres medir es el retorno real una vez el proyecto está en marcha, eso es medición con datos de uso, no una estimación previa. En el caso concreto de la IA, el artículo sobre [cómo medir si un agente de IA te ahorra dinero](/blog/medir-retorno-agente-de-ia) explica cómo plantearlo.
