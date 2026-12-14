---
title: "Investigar una cuenta antes de una llamada en frío: skill de IA"
description: "Skill que lee la web, las noticias, el LinkedIn del contacto y las ofertas de empleo de una cuenta y te dice si llamarla en frío hoy, por qué y cómo abrir."
nombre: "Preparar una cuenta antes de la llamada en frío"
tema: outbound
pubDate: 2026-12-14
necesita:
  - "La web de la cuenta o el texto de sus páginas clave"
  - "El perfil de LinkedIn de la persona a la que vas a llamar"
  - "Notas de prensa y ofertas de empleo, con su fecha"
  - "Qué vendes y si ya hubo contacto previo"
entrega: "Una tarjeta de media página por cuenta con la decisión de llamar o no, el motivo fechado de la llamada, la hipótesis de dolor con su pregunta, la apertura redactada, tres preguntas, los riesgos y los huecos. Si son varias cuentas, la lista del día ordenada."
herramientas: ["Web de la cuenta", "LinkedIn", "Ofertas de empleo", "Notas de prensa"]
preguntas:
  - p: "¿Por qué dar tanta importancia a las ofertas de empleo?"
    r: "Porque describen el trabajo que a la empresa le falta por hacer, con herramientas y responsabilidades concretas. La web cuenta lo que la empresa quiere parecer; una oferta cuenta dónde le aprieta el zapato. Aun así, la skill las usa como evidencia de una hipótesis, no como prueba."
  - p: "¿Qué pasa si la IA no puede navegar por la web de la cuenta?"
    r: "Le pegas el texto de la home, del perfil y de las ofertas y trabaja con eso. Cada dato de la tarjeta lleva su fuente, así que ves enseguida qué se ha comprobado y qué falta."
  - p: "¿Sirve si la reunión ya está agendada?"
    r: "No es para eso. Esta skill prepara la llamada en frío, cuando aún no hay nada agendado y lo que decides es si llamar y con qué motivo. Con una reunión ya cerrada hace falta un dossier con asistentes, agenda, objeciones y qué registrar al salir."
---

Para investigar una cuenta antes de una llamada en frío sin que el modelo se invente la mitad, esta skill parte solo de lo que la empresa ha publicado: su web, sus notas de prensa, el perfil de LinkedIn de la persona a la que vas a llamar y sus ofertas de empleo. Con eso te dice si conviene llamar hoy, cuál es el motivo concreto y fechado para hacerlo, cómo abrir en dos frases y qué tres preguntas hacer.

Compensa cuando tienes una lista de llamadas del día con empresas que no te conocen y quieres que cada llamada tenga un motivo propio, sin dedicar a cada cuenta el tiempo de una reunión.

## Para qué sirve

El problema de investigar una cuenta antes de llamar no es encontrar información, es saber qué significa y cuándo parar. Abres la web, ves que han levantado una ronda, que tu contacto lleva cuatro meses en el puesto y que tienen ofertas abiertas, y marcas con todo eso en la cabeza pero sin una sola frase mejor que "te llamo porque trabajamos con empresas como la tuya".

Hecho a mano, lo habitual es quedarse en la home y el titular de LinkedIn, que son justo las dos fuentes que menos dicen de lo que le pasa a la empresa. Las ofertas de empleo, que describen el trabajo que les falta por hacer, casi nadie las lee. Y las noticias se usan sin mirar la fecha, así que se felicita al prospecto por una expansión de hace dos años.

Con un prompt suelto aparece el otro fallo: el modelo completa los huecos con cifras de facturación, herramientas o problemas que suenan plausibles y no están escritos en ningún sitio. Si sueltas uno de esos datos en los primeros segundos de una llamada en frío y es falso, la llamada se acaba ahí.

## Cómo trabaja

Primero limita lo que busca: un motivo para llamar hoy, una razón para no llamar todavía y una pregunta que no se responda leyendo su web. Lo demás no entra, porque una llamada en frío no necesita un dossier.

Después lee cada fuente por lo que revela y por su sesgo: la web por cómo se posicionan y a quién venden, las noticias por los hechos con fecha, el perfil del contacto por su tiempo en el puesto y su trayectoria, y las ofertas por el trabajo que falta. Cada dato se guarda con su fuente, su fecha y la marca de si es hecho o deducción.

Con eso elige el motivo de la llamada: mejor un hecho reciente que sostienen dos fuentes, después uno de una sola fuente, y si solo hay deducciones, lo marca como motivo de segmento y no de cuenta. Luego decide: llamar hoy, buscar otro ángulo u otra persona, o no llamar todavía. Solo entonces redacta la hipótesis de dolor, la apertura y las preguntas. Ese orden evita lo más caro: abrir una llamada afirmando un dolor en lugar de preguntarlo.

Si preparas varias cuentas, devuelve también la lista del día ordenada por la fuerza del motivo. Para el guion general de llamada de un segmento, con respuestas a los cortes y buzón de voz, está el [guion de llamada en frío](/skills/guion-llamada-fria); y si lo que quieres es vigilar señales en muchas cuentas a la vez, la skill de [señales de compra](/skills/senales-de-compra).

## Un ejemplo

```text
Usa la skill de preparar una cuenta antes de la llamada en frío.

Esta tarde quiero llamar a la directora de operaciones de una
empresa de logística de frío. Le mandamos dos emails de una
secuencia y no contestó. Te pego:
- El texto de su home y de la página de servicios.
- Su perfil de LinkedIn (lleva cinco meses en el puesto).
- Una nota de prensa sobre la apertura de un almacén nuevo,
  sin fecha visible.
- Dos ofertas de empleo: jefe de turno y analista de datos
  de operaciones.

Vendemos software de planificación de turnos para almacenes.
```

La skill devuelve la tarjeta: la decisión con su porqué, la cuenta en tres líneas, el motivo de la llamada con su fuente (las ofertas, porque la nota de prensa va marcada como "sin fecha, comprobar"), la tabla de señales, la hipótesis de dolor con la pregunta que la valida, la apertura redactada, tres preguntas, los riesgos y lo que no se pudo comprobar. Es un ejemplo ilustrativo del formato, no de un caso real.

## Cuándo no usarla

No sirve para reuniones ya agendadas. Ahí no decides si llamar, sino cómo llevar la conversación con varias personas, y para eso está la [preparación de reunión comercial B2B](/skills/preparacion-reunion-comercial-b2b), con mapa de asistentes, objeciones y lo que registrar al salir.

Tampoco sirve para cuentas sin presencia pública. Si la empresa apenas tiene web y no publica ofertas, la tarjeta saldrá con motivo de segmento y casi todo en forma de preguntas, y eso es lo honesto.

No califica la oportunidad ni dice si la vas a cerrar. Te deja mejor preparado para los primeros minutos; lo que decide son las respuestas del prospecto.
