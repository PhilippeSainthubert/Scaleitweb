---
title: "Prompt para guiones de vídeo UGC: skill por formato"
description: "Prompt para guiones de vídeo UGC: una skill que convierte un ángulo y un dolor en guiones de 15, 30 y 60 segundos, plano a plano y con texto en pantalla."
nombre: "Guion de vídeo UGC por formato"
tema: influencers
pubDate: 2026-12-02
necesita:
  - "El ángulo de la pieza y el dolor del cliente que toca"
  - "Qué vendes, a quién y qué se puede ver en cámara"
  - "Dónde se publica y en qué plataforma"
  - "Quién graba: cliente, empleado, creador o fundador"
  - "Qué se puede afirmar y qué no"
entrega: "Tres guiones del mismo mensaje en 15, 30 y 60 segundos, cada uno con su gancho, el desglose plano a plano con qué se dice, qué se ve y qué texto aparece en pantalla, y su llamada a la acción. Más una lista de grabación única para sacar las tres piezas en una sola sesión."
herramientas: ["TikTok", "Reels", "Shorts"]
preguntas:
  - p: "¿Cuánto debe durar un vídeo UGC?"
    r: "Depende de dónde se publique y de cuánto haya que enseñar, por eso esta skill escribe las tres duraciones del mismo mensaje en vez de elegir por ti. Lo normal es probar la corta y la media en anuncios, y dejar la de 60 para cuando el producto necesita varios pasos o un caso con detalle."
  - p: "¿Puedo recortar el vídeo de 60 segundos para tener el de 15?"
    r: "No suele funcionar. Al cortar por la mitad se pierde el cierre y se queda el contexto, que es justo lo prescindible. Cada duración necesita su gancho y su final, aunque compartan el mismo material grabado."
  - p: "¿Hace falta un guion si el creador ya sabe lo que hace?"
    r: "El guion no es para dirigirle la voz, es para que lo que se ve no se improvise: qué planos hacen falta, qué número aparece escrito y qué no puede salir en pantalla. Lo que se dice se deja como idea, salvo lo que tenga que ser literal."
  - p: "¿Sirve el mismo guion para TikTok, Reels y Shorts?"
    r: "La estructura sí, el acabado no del todo. Cambian el tono y el ritmo de entrada, y la interfaz tapa partes distintas de la imagen. La skill te marca qué línea ajustarías en cada sitio y deja las especificaciones técnicas para que las confirmes en la documentación de cada plataforma."
---

Esta skill convierte un ángulo de producto y un dolor concreto del cliente en tres guiones grabables del mismo mensaje: 15, 30 y 60 segundos. Como prompt para guiones de vídeo UGC no devuelve un texto corrido, sino el desglose plano a plano de cada versión, con qué se dice, qué se ve, qué rótulo aparece en pantalla y cuál es la llamada a la acción, más una lista de grabación única para sacar las tres piezas en una sola sesión.

Compensa cuando vas a probar el mismo mensaje en varios sitios, cuando el material que te llega no sirve para anuncios porque nadie pensó los primeros segundos, o cuando grabas tú con el móvil y necesitas saber qué planos hacen falta antes de montar nada.

## Para qué sirve

El problema no es escribir un vídeo, es escribir el mismo tres veces sin que las tres versiones sean la misma cosa mal cortada. Lo habitual es grabar una pieza de un minuto, cortarla a quince segundos para probar en anuncios y descubrir que la versión corta se queda en alguien presentándose, porque lo que se ve funcionando estaba en el segundo cuarenta.

Hecho a mano se rompe por tres sitios. El primero: se escribe solo lo que se dice, y el día de la grabación nadie sabe qué hay que enseñar. El segundo: se mete todo en una pieza, dolor, producto, precio y tres llamadas a la acción distintas, y no se recuerda ninguna. El tercero: el texto en pantalla se deja para la edición, cuando es parte del guion y muchas veces es lo único que se lee, porque el vídeo se ve sin sonido.

Con un prompt suelto suele pasar lo contrario: sale un monólogo de tres párrafos, sin tiempos, sin planos y con un dolor genérico del tipo "optimiza tus procesos", que no se puede grabar porque no se ve.

## Cómo trabaja

El orden va de lo que condiciona todo a lo que se ajusta al final.

Primero baja el dolor a una escena concreta y cierra un solo ángulo, con una comprobación simple: si la frase le valdría igual a un competidor, todavía no hay ángulo. Después elige la versión madre, que no siempre es la larga: si el producto se entiende viéndolo una vez, manda la de 30; si hay que enseñar varios pasos o un antes y un después, manda la de 60 y la de 15 se convierte en gancho, resultado visible y cierre.

Solo entonces escribe los ganchos, varios y de ángulos distintos, con lo que se dice y lo que se ve a la vez, y monta el plano a plano de cada duración en tabla. El texto en pantalla se decide ahí, no en la edición, y la llamada a la acción es una por pieza. Al final junta todos los planos de las tres versiones en una lista sin repetidos, que es lo que convierte tres guiones en una sola sesión de grabación.

## Un ejemplo

```text
Usa la skill de guion de vídeo UGC por formato.

Vendemos un software de control horario para talleres
mecánicos de 10 a 40 empleados en España. El ángulo es
la demostración: fichar desde el móvil en la puerta del
taller, sin pasar por oficina.

El dolor que nos cuentan: el jefe de taller dedica el
viernes a cuadrar partes de horas en papel.

Lo graba un cliente con su móvil, en su taller. Las piezas
las publicamos nosotros en Reels y TikTok. Te paso lo que
podemos afirmar y lo que no.
```

Lo que devuelve son las tres versiones completas: la cabecera con el ángulo y la versión madre, la tabla de ganchos con el principal marcado, el plano a plano de cada duración con sus rótulos y su cierre, qué se corta y qué se añade entre versiones, la lista de grabación única y las notas de producción. Si todavía no tienes claro el ángulo, antes va [el trabajo de ángulos y copies](/skills/angulos-creatividades-paid-social-b2b).

## Cuándo no usarla

Si lo que necesitas es el documento que se le manda a un creador contratado, con plazos, derechos, entregables y lo que no se puede decir, eso es otra cosa: el [brief para creador de UGC](/skills/brief-creador-ugc). Esta skill escribe los guiones; el brief enmarca la colaboración. Se complementan, pero no se sustituyen.

Tampoco es un plan de medición. Deja escrito qué acción pide cada pieza, nada más. Para saber qué pasó con el material una vez publicado, eso va por otro lado: [medir la campaña hasta la oportunidad](/blog/medir-campana-con-creadores).

Y no la fuerces si el creador tiene un formato propio que funciona y publica en su canal. Ahí conviene darle el mensaje, los límites y los planos obligatorios, y dejar que la estructura la ponga él. El plano a plano cerrado es para cuando la pieza la publicas tú.
