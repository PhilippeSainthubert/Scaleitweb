---
title: "Cómo medir los resultados de una campaña con influencers: skill"
description: "Skill que convierte capturas de insights, enlaces y analítica en un informe por creador, con coste por resultado y decisión de renovar o cortar."
nombre: "Informe de resultados por creador"
tema: influencers
pubDate: 2026-12-09
necesita:
  - "Lista de creadores y piezas publicadas con sus fechas"
  - "Capturas de estadísticas de cada publicación"
  - "Lo que se pagó a cada creador y el resto de costes"
  - "Export de clics por enlace o código"
  - "Datos de analítica y leads del CRM con su UTM"
  - "Tu coste por lead y tu valor de cliente actuales"
entrega: "Un informe con la tabla de métricas por pieza y por creador, el coste completo de cada perfil y su coste por resultado en cada escalón del embudo. Cierra con una decisión por creador: renovar, renegociar, repetir una vez o cortar, cada una con la cifra que la sostiene."
herramientas: ["Instagram Insights", "TikTok Analytics", "Google Analytics", "Acortador de enlaces", "CRM"]
preguntas:
  - p: "¿Cómo se miden los resultados de una campaña con influencers?"
    r: "Atribuyendo a cada creador un enlace, un código o una landing propios, y siguiendo esa marca hasta el escalón más profundo donde haya datos suficientes: clics, leads y oportunidades. Las métricas de la plataforma sirven para leer el contenido, no para decidir con quién se renueva."
  - p: "¿Qué pasa si no pusimos enlaces ni códigos por creador?"
    r: "La skill lo dice en la primera línea del informe y cambia lo que entrega: métricas de contenido y alcance, más una estimación de aporte por la subida del tráfico de marca en los días de cada publicación, marcada como suposición. No reparte leads entre creadores inventando una atribución que no existe."
  - p: "¿Por qué no compara las vistas entre Instagram y TikTok?"
    r: "Porque cada plataforma define vistas, alcance e impresiones a su manera y esas definiciones cambian. Entre plataformas solo se comparan costes por resultado del mismo tipo, como el coste por clic o por lead, que sí significan lo mismo en los dos sitios."
  - p: "¿Cuándo se mide, justo al acabar la campaña?"
    r: "La parte de tráfico y leads sí, con una ventana igual para todos los creadores. Si tu ciclo de venta es largo, las oportunidades y los cierres se revisan en una segunda lectura con fecha puesta, para no cerrar como fracaso algo que aún no ha dado tiempo a recorrer el embudo."
---

Esta skill monta el informe de cierre de una campaña con creadores. Para medir los resultados de una campaña con influencers no se queda en el alcance: reparte el coste completo de cada perfil, sigue su enlace o su código hasta los leads y las oportunidades del CRM, y calcula el coste por resultado de cada uno en el escalón más profundo donde haya datos suficientes.

Compensa cuando la campaña ya ha terminado y toca decidir con quién se sigue, cuando hay que justificar el gasto ante dirección y lo único que hay encima de la mesa son capturas de pantalla, o cuando trabajaste con varios creadores a la vez y nadie sabe cuál trajo algo.

## Para qué sirve

El problema habitual no es que falten números, es que sobran y no dicen nada. Acabas con un documento lleno de alcance, impresiones y porcentajes de interacción, y sin una sola línea que responda a la única pregunta que importa: con quién renovamos y a quién dejamos de pagar.

Hecho a mano se rompe por cuatro sitios. El primero: contar solo la tarifa como coste, y dejar fuera la producción, el producto enviado, la amplificación y las horas de equipo. El segundo: sumar vistas de plataformas distintas en un total que no mide nada, porque cada una cuenta una cosa. El tercero: comparar una pieza de hace tres días con otra de hace cinco semanas, cuando la segunda ha tenido todo ese tiempo para acumular. El cuarto: declarar ganador a un creador por dos leads de diferencia, que es ruido.

Con un prompt suelto sale algo peor. El modelo rellena los huecos de la captura con cifras plausibles, atribuye ventas a quien publicó ese día y entrega un ranking limpio construido sobre datos que no existen.

## Cómo trabaja

El orden va de lo que se puede demostrar hacia la decisión, y marca dónde se acaba el dato.

Primero fija la tabla base por pieza, con su fecha de publicación y su fecha de captura, porque sin eso ninguna comparación vale. Después normaliza: recalcula las tasas sobre una base conocida y prohíbe sumar métricas que no significan lo mismo. Luego cierra el coste completo por creador, con las líneas que suelen olvidarse y el criterio de reparto escrito.

Con eso resuelto, decide el nivel de atribución: del lead en el CRM con su UTM hasta la simple subida del tráfico de marca, en una jerarquía donde los niveles bajos infravaloran y los altos sobrevaloran. Si hay dos lecturas, entrega un rango en vez de una cifra con aspecto de certeza. Solo entonces calcula el coste por resultado, aparta a los creadores sin volumen suficiente y mira la calidad de los leads, no solo cuántos son.

Cierra con una decisión por creador y con los dos o tres huecos de medición que han limitado el informe, para cerrarlos antes de la siguiente ronda.

## Un ejemplo

```text
Usa la skill de informe de resultados por creador.

Campaña de octubre con cuatro creadores en Instagram y
TikTok para nuestro software de gestión de obra. 9.000
euros en total, un reel y tres stories por perfil, cada
uno con su enlace corto y su UTM.

Abajo te paso: las capturas de estadísticas de cada
pieza con la fecha en que las saqué, lo que pagamos a
cada uno, el export de clics del acortador, las sesiones
de GA4 por campaña y los leads del CRM con su origen.
Nuestro coste por lead en Google Ads es de referencia.
```

Lo que devuelve es el resumen en cinco líneas, la tabla de fiabilidad del dato, las métricas por pieza y por creador, el coste por resultado de cada uno comparado con tu referencia y la decisión de renovar, renegociar, repetir o cortar, con su cifra al lado.

## Cuándo no usarla

No sirve para decidir antes de lanzar. Si lo que necesitas es saber cuánto presupuesto poner y qué podría traer, eso es [la skill de presupuesto y ROI previsto](/skills/calculo-presupuesto-y-roi-influencers), que además deja preparado el plan de medición que esta luego usa.

Tampoco rescata una campaña que se lanzó sin marcar. Sin enlace, código ni landing por creador, el informe se queda en contenido y alcance, y el reparto de leads pasa a ser una estimación declarada como tal: [aquí está explicado hasta dónde se puede llegar](/blog/medir-campana-con-creadores).

Y no arregla un modelo de atribución roto. Si tu analítica se lo lleva todo al último clic, los creadores van a salir sistemáticamente peor de lo que son, porque su efecto aparece días después y por otra puerta: [conviene entender ese sesgo antes de leer el informe](/blog/atribucion-ultimo-clic-miente).
