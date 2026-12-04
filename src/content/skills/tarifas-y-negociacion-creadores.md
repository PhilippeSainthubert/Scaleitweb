---
title: "Cuánto cobra un influencer por un reel: skill de tarifas"
description: "Cuánto cobra un influencer por un reel: una skill que calcula un rango de tarifa por entregable y prepara el guion de negociación con tres contraofertas."
nombre: "Tarifas y guion de negociación"
tema: influencers
pubDate: 2026-12-04
necesita:
  - "Qué entregables quieres y en qué plataforma"
  - "Métricas del perfil: vistas e interacciones de sus últimas piezas"
  - "Derechos de uso que vas a pedir, con duración"
  - "Presupuesto de campaña y cuántos creadores quieres activar"
  - "La tarifa que ha pasado el creador, si ya la ha pasado"
  - "Tus referencias: lo que pagaste antes o el CPM de tus campañas"
entrega: "Un rango de tarifa por entregable (suelo, objetivo y techo) con los derechos cotizados línea a línea y el coste por mil impresiones útiles que implica la tarifa pedida. Y el guion de negociación: tres contraofertas, el mensaje de apertura listo para enviar y las respuestas a las objeciones que van a llegar."
herramientas: ["Métricas del perfil del creador", "Presupuesto de campaña", "Tarifas y resultados de colaboraciones anteriores"]
preguntas:
  - p: "¿Cuánto cobra un influencer por un reel?"
    r: "No hay una tarifa de mercado fiable: dos perfiles con los mismos seguidores pueden valer cosas muy distintas según sus vistas reales, qué parte de su audiencia está en tu mercado y qué derechos le pidas. La skill no te da una cifra de sector, te calcula el rango que tiene sentido para tu caso y te dice cómo defenderlo."
  - p: "¿Qué hago si su tarifa me parece cara?"
    r: "Antes de regatear, divide la tarifa entre las impresiones útiles que te va a dejar y compárala con lo que te cuesta ese alcance por otra vía. Si sale cara, la skill prepara tres contraofertas: el mismo dinero por menos alcance del trato, tu precio por el mismo paquete, o más dinero a cambio de más piezas y más derechos."
  - p: "¿Hay que pagar aparte por usar el vídeo en anuncios?"
    r: "Sí, es una línea distinta del precio y conviene cerrarla desde el principio. Si pides el derecho cuando la pieza ya ha funcionado, pagas con el poder de negociación del lado contrario. La skill lo cotiza como opción con precio cerrado para que puedas no comprarlo todavía."
  - p: "¿Sirve si el creador no publica y solo me graba el vídeo?"
    r: "Sí, y ese es el caso donde más dinero se ahorra. Si publicas tú, no compras distribución: compras producción y licencia, y sus seguidores dejan de importar. La skill separa las tres líneas para que no pagues alcance que nunca vas a recibir."
---

Esta skill calcula cuánto deberías pagar a un creador por cada entregable y te deja el guion de negociación preparado. Para responder a cuánto cobra un influencer por un reel no usa tarifas de sector, que no existen de forma fiable: parte de la mediana de vistas de sus últimas piezas, de cuánta de esa audiencia está en tu mercado y de los derechos que vayas a pedir, y devuelve un rango con suelo, objetivo y techo.

Compensa cuando te llega una tarifa y no sabes si es cara, cuando vas a cerrar con varios creadores y necesitas un criterio igual para todos, o cuando quieres usar el contenido en campañas de pago y esa línea todavía no está en el precio.

## Para qué sirve

El problema no es que no haya precio de referencia. Es que el precio se negocia sobre la cifra equivocada. El creador pasa un importe por seguidores, la marca contesta con un recorte a ojo y las dos partes discuten un total sin haber definido qué incluye.

Hecho a mano se rompe por tres sitios. El primero: usar seguidores en vez de vistas. Una cuenta grande con piezas que nadie ve cuesta lo mismo de negociar y vale mucho menos. El segundo: mezclar producción, distribución y derechos en un único número, que es como acabas pagando alcance por un vídeo que vas a publicar tú en tus anuncios. El tercero: entrar a negociar sin punto de abandono escrito, con lo que la conversación se convierte en una subasta y acabas cerrando por encima de lo que te compensa.

Con un prompt suelto pasa algo peor: el modelo te inventa un rango de mercado con pinta de dato, normalmente copiado de algún sitio que no es ni tu país ni tu sector, y negocias contra una cifra falsa.

## Cómo trabaja

El orden va de lo que determina el precio a cómo se defiende.

Primero separa qué estás comprando: producción, distribución y derechos, en tres líneas. Esa división sola ya cambia muchas negociaciones. Después estima el alcance con la mediana de las últimas 10 a 15 piezas del mismo formato, descartando virales y mirando sus colaboraciones pagadas anteriores, que suelen rendir por debajo de su contenido orgánico.

Luego recorta ese alcance a audiencia útil: la parte que está en tu mercado y encaja con tu comprador. Con esa cifra, convierte la tarifa pedida a coste por mil impresiones útiles y la pone al lado de tus propias referencias, lo que ya pagaste o lo que te costaría ese alcance por otra vía. Los derechos se cotizan aparte, cada uno con su ámbito y su duración, y los que no vayas a ejercer quedan como opción con precio cerrado.

Con el rango cerrado comprueba el encaje con el presupuesto y, solo entonces, escribe el guion: tres contraofertas, el mensaje de apertura y las respuestas a las objeciones. Primero el número, después la conversación.

## Un ejemplo

```text
Usa la skill de tarifas y guion de negociación.

Vendemos software de control horario a pymes, en España.
Queremos un reel para el perfil de un creador que habla
de gestión de equipos, y poder usar esa misma pieza en
nuestros anuncios de Meta durante seis meses.

Te paso capturas de sus estadísticas de los últimos tres
meses y la tarifa que nos ha pasado. Presupuesto de la
campaña y lo que pagamos el año pasado por algo parecido,
también abajo.
```

Lo que devuelve es el veredicto en tres líneas (si la tarifa está dentro del rango y qué coste por mil impresiones útiles implica), la tabla de tarifa por entregable con suelo, objetivo y techo, la tabla de derechos con el uso en pago cotizado aparte, las tres contraofertas comparadas y el mensaje listo para enviar. Si quieres el contexto completo de qué se negocia además del precio, está en [esta guía](/blog/cuanto-cobra-un-creador-y-que-negociar).

## Cuándo no usarla

No te dice si el perfil merece la pena. Calcula qué pagar por un creador que ya has elegido, no elige por ti, y tampoco comprueba si su audiencia es real: si las vistas vienen infladas, el rango saldrá alto con datos malos. Para eso va antes la [auditoría de audiencia falsa](/skills/auditoria-audiencia-falsa-influencer).

Tampoco sirve como tasación independiente ni como informe de tarifas de mercado. Todo lo que calcula sale de tus datos y de tus referencias, así que si no tienes ninguna, el rango será ancho y lo dirá.

Y no es el contrato. Cuando el precio y los derechos estén acordados, hay que pasarlos a papel con el [contrato de colaboración](/skills/contrato-colaboracion-influencer): un acuerdo de derechos de uso cerrado por mensajes se discute igual seis meses después.
