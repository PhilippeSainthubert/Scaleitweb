---
title: "Cómo poner UTM a los enlaces de influencers: skill de seguimiento"
description: "Skill que monta las UTM, los enlaces y los códigos de cada creador y entregable de una campaña, con la tabla de control lista para pegar en tu hoja."
nombre: "UTM y códigos para atribuir creadores"
tema: influencers
pubDate: 2026-12-10
necesita:
  - "Lista de creadores con sus entregables y fechas"
  - "URL de destino de cada pieza"
  - "Qué cuenta como resultado: compra, demo o lead"
  - "Tu convención de UTM actual, si la hay"
  - "Dónde se canjean los códigos, si los usáis"
entrega: "La nomenclatura de UTM para creadores, la URL etiquetada y el código de cada creador y entregable, y una tabla de control separada por tabuladores con estado y pruebas, más el mensaje con su enlace para cada creador."
herramientas: ["Google Analytics", "Hoja de cálculo", "Códigos de descuento", "Acortador de enlaces", "CRM"]
preguntas:
  - p: "¿Cómo se ponen las UTM a los enlaces de un influencer?"
    r: "Con un medio fijo para todo el trabajo con creadores, la plataforma como origen, el nombre de la campaña igual para todos y el creador más el entregable en utm_content. Así puedes sumar por creador o leer cada pieza sin romper los informes del resto de canales."
  - p: "¿Es mejor un enlace con UTM o un código de descuento?"
    r: "Lo mejor es usar los dos, porque cubren huecos distintos. El enlace mide a quien hace clic, y el código recupera parte de lo que llega sin clic: vídeos sin enlace, menciones en voz alta o gente que escribe la dirección a mano."
  - p: "¿Qué código uso en B2B si no vendo online?"
    r: "Un código de referencia en un campo del formulario de demo o de contacto, ligado a una ventaja concreta si la hay. Si no existe ningún sitio donde introducirlo, la skill te lo dice, porque un código que nadie puede canjear no atribuye nada."
---

Esta skill prepara el seguimiento de una campaña con creadores antes de que se publique nada: decide cómo se nombran las UTM, monta la URL etiquetada de cada creador y cada entregable y asigna un código por creador. Para poner UTM a los enlaces de influencers sin desordenar tu analítica, la clave es usar un medio fijo para todos los creadores, la plataforma como origen y el creador y la pieza en `utm_content`, y probar cada enlace antes de enviarlo.

Compensa cuando vas a trabajar con varios creadores a la vez, cada uno con dos o tres piezas, y quieres que en el informe final cada lead o cada venta tenga un nombre detrás en lugar de una subida difusa del tráfico.

## Para qué sirve

El problema aparece siempre después, cuando ya no tiene arreglo. Se cierra la campaña, se abre la analítica y resulta que un creador recibió el enlace limpio de la home, otro uno con `utm_source=Laura`, un tercero lo acortó por su cuenta con un servicio que perdía los parámetros, y la story que más funcionó no llevaba nada. Los datos recogidos no se pueden reetiquetar, así que el informe por creador se convierte en una estimación.

Hecho a mano, el fallo típico es improvisar enlaces uno a uno según llegan las fechas de publicación: cada persona del equipo escribe los valores a su manera y nadie comprueba que la URL final conserva las UTM. Con un prompt suelto sale una URL de ejemplo correcta, pero no la decisión de qué piezas se pueden atribuir y cuáles no, ni qué pasa con lo promocionado con presupuesto, ni una tabla con la que controlar treinta enlaces.

## Cómo trabaja

Empieza por decidir qué mecanismo atribuye cada entregable: enlace con UTM donde la pieza admite un enlace clicable, código donde no lo admite o donde mucha gente llega sin clic, y una landing propia solo cuando el creador lo va a decir en voz alta. Ese orden importa porque te dice desde el principio qué piezas no vas a poder medir, y prefieres saberlo antes de pagar.

Después fija la nomenclatura. Si ya tienes una convención general, se adapta a ella; si no, la propone y la marca como pendiente de validar. El creador va en `utm_content` y no en el origen, para no inventar una plataforma nueva por cada perfil. Las piezas promocionadas con pago llevan su propio medio, para que no se mezcle lo comprado con lo orgánico. Si la convención de toda la empresa está por hacer, la base es el [sistema de nomenclatura de UTMs](/skills/nomenclatura-utm-b2b), y esta skill trabaja encima.

Luego construye las URL, con la fórmula para que tu equipo genere filas nuevas desde la hoja, y define los códigos: uno por creador, fáciles de decir, sin caracteres ambiguos, con caducidad y el mismo beneficio para todos. Cierra con las pruebas de cada enlace (ventana privada, informe en tiempo real, llegada al CRM) y un estado por fila que no pasa a listo hasta que alguien lo ha probado.

## Un ejemplo

```text
Usa la skill de UTM y códigos para creadores.

Campaña: lanzamiento del módulo de inventario, enero de 2027.
Creadores:
- @martaruiz.ops, LinkedIn: 2 posts y 1 vídeo
- @logisticaconpablo, YouTube: 1 vídeo con mención
- @almacenpro, Instagram: 1 reel y 2 stories
Destino: /inventario para los posts, /demo para las stories.
Resultado: demo reservada. No vendemos online.
Nuestra convención: utm_campaign con año-mes_tema.
La story de @almacenpro se promocionará desde la cuenta de la marca.
```

Devuelve la tabla de decisiones (el vídeo de YouTube con mención en voz alta queda cubierto por código, porque el enlace de la descripción no recoge a quien solo escucha), la nomenclatura con `creadores` como medio, siete filas en la tabla de control con su URL completa, un código por creador como campo de referencia en el formulario de demo, la story promocionada con medio de pago separado, la lista de pruebas y un mensaje corto para cada creador con su enlace y su código. Es un ejemplo ilustrativo: los nombres y piezas son inventados.

## Cuándo no usarla

No mide nada. Cuando la campaña ya ha corrido, lo que necesitas es el [informe de resultados por creador](/skills/medicion-resultados-campana-creadores), que usa la tabla que sale de aquí. Y si tu ciclo de venta es largo, lee antes cómo [medir una campaña con creadores hasta la oportunidad](/blog/medir-campana-con-creadores): el clic es solo el primer escalón.

No configura tu analítica, tu CRM ni tu sistema de códigos. Te dice qué comprobar en cada uno, pero la regla de canal, los campos ocultos del formulario y el alta de los códigos los haces tú.

Tampoco recupera toda la atribución. Siempre habrá gente que ve una pieza y busca tu marca días después, o que copia el enlace sin parámetros. Los códigos recuperan una parte, y el resto conviene leerlo con otros métodos en lugar de darlo por perdido o atribuírselo a ojo a un creador.
