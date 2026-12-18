---
title: "Cómo saber si una colaboración con influencer funcionó: skill"
description: "Skill que decide si renovar, renegociar o terminar con un creador según sus resultados y su coste, y redacta el email que le envías."
nombre: "Decisión de renovar o cortar con un creador"
tema: influencers
pubDate: 2026-12-19
necesita:
  - "Historial de colaboraciones con sus resultados"
  - "Coste completo de cada colaboración"
  - "Tu coste por lead u oportunidad en otros canales"
  - "La nueva propuesta o tarifa del creador"
  - "Condiciones del contrato e incidencias"
entrega: "Una tabla con la decisión por creador (renovar, renegociar o terminar), el paso del árbol y la cifra que la sostienen, y un email listo para revisar por cada uno."
herramientas: ["Google Sheets", "GA4", "Email"]
preguntas:
  - p: "¿Cómo sé si una colaboración con un influencer funcionó?"
    r: "Comparando su coste por resultado, en el escalón más profundo donde tengas volumen suficiente, con lo que te cuesta ese mismo resultado en tus otros canales. Las vistas y la interacción describen el contenido, pero no dicen si compensa pagar otra vez."
  - p: "¿Qué hago si el creador me sube la tarifa al renovar?"
    r: "Recalcula el coste por resultado con el precio nuevo. Si sigue por debajo de tu referencia, renueva; si la supera, la skill propone qué pedir a cambio, como más entregables, derechos de uso o una parte variable."
  - p: "¿Y si solo hemos hecho una colaboración y trajo pocos datos?"
    r: "Con menos resultados que el mínimo fijado no se decide por números. La salida es una pieza de prueba con enlace propio y criterio de éxito escrito antes de publicar."
---

Esta skill responde a una pregunta concreta: cómo saber si una colaboración con un influencer funcionó y qué hacer ahora con ese creador. Toma los resultados de las colaboraciones pasadas y su coste completo, aplica un árbol de decisión que termina en renovar, renegociar o terminar, y redacta el email que le mandas.

Compensa en el momento de la renovación: cuando el creador te escribe con una tarifa nueva, cuando se acaba un contrato de embajador o cuando tienes varios perfiles en marcha y el presupuesto del trimestre no da para todos.

## Para qué sirve

La decisión de seguir con un creador se suele tomar por simpatía o por la última pieza. El que publicó un reel que gustó al equipo se renueva, y el que trajo leads discretos pero buenos se cae sin que nadie haya mirado el coste por oportunidad.

Hecho a mano falla por sitios previsibles. Se compara la tarifa de uno con el coste total de otro. Se decide con dos leads de diferencia. Se renueva al precio nuevo sin recalcular nada, o se mira el acumulado y no se ve que cada ronda rinde peor que la anterior porque la audiencia ya conoce la marca. Y luego el email: o es tan vago que el creador no entiende por qué se le pide bajar, o es una lista de reproches que quema la relación.

Con un prompt suelto, el modelo tiende a dar una recomendación razonable en apariencia, sin decir en qué cifra se apoya, y a escribir un mensaje genérico que promete cosas que nadie ha aprobado.

## Cómo trabaja

El árbol va siempre en el mismo orden, de lo que corta la conversación a lo que la matiza.

Primero normaliza el historial: misma ventana de medición para todas las colaboraciones y coste completo en cada una. Después filtra incumplimientos graves, porque un creador que no identificó la publicidad o no publicó lo pagado se termina aunque los números sean buenos. Luego comprueba si hay volumen para decidir: si no lo hay, la salida es una pieza de prueba con criterio escrito, ni renovación larga ni corte.

Con volumen suficiente, divide el coste por resultado del creador entre la referencia de tus propios canales y asigna una salida provisional con umbrales que puedes ajustar. Después mira la tendencia entre rondas y recalcula con la tarifa nueva. Los factores cualitativos, como la calidad del lead o el valor del contenido en anuncios, solo mueven la decisión un nivel y siempre por escrito. Así los números deciden y el criterio humano ajusta, sin que una impresión tape un dato.

Antes de redactar revisa el contrato: preaviso, derechos de uso, exclusividad y pagos pendientes. El email sale con el tono que ya tenía la relación y una estructura distinta para cada decisión.

## Un ejemplo

```text
Usa la skill de decisión de renovar o cortar con un creador.

Tenemos tres creadores con los que hemos hecho entre dos y
cuatro colaboraciones este año para nuestro software de
facturación. Te pego la hoja con una fila por colaboración:
coste completo, sesiones de GA4 por UTM, leads y
oportunidades del CRM. Nuestro coste por oportunidad en
LinkedIn Ads es la referencia.

Uno de ellos nos ha pedido subir la tarifa para el año que
viene. Te paso también las condiciones del contrato y dos
retrasos que tuvimos con otro.
```

Lo que devuelve es una tabla con la decisión de cada creador, el paso del árbol en el que se decidió y la cifra que la sostiene, las condiciones a pedir en cada renegociación, lo que queda pendiente de contrato y tres emails listos para revisar: uno de renovación, uno de renegociación con dos opciones y uno de cierre que deja resueltos pagos, derechos de uso y códigos activos.

Si los resultados todavía están en capturas de pantalla sin procesar, el paso previo es [el informe de resultados por creador](/skills/medicion-resultados-campana-creadores), que deja la hoja lista para esta skill.

## Cuándo no usarla

No sirve si la colaboración no se midió con enlace, código o landing propios. Puede decidir sobre cumplimiento, coste y contenido, pero la marca "sin base de resultados" va en la decisión, y conviene leer antes [cómo medir una campaña con creadores hasta la oportunidad](/blog/medir-campana-con-creadores).

Tampoco es una guía de negociación completa. Dice qué pedir y hasta dónde ceder según tus números, pero el contexto de tarifas y lo que se negocia además del precio está en [cuánto cobra un creador y qué negociar](/blog/cuanto-cobra-un-creador-y-que-negociar).

Y no es para crisis. Si el creador ha protagonizado una polémica pública que afecta a tu marca, la decisión ya no es comercial y hace falta un plan con comunicados y contrato en la mano.
