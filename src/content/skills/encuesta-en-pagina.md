---
title: "Preguntas para una encuesta en la web: skill de encuesta de salida"
description: "Skill que escribe las preguntas, el momento y las reglas de una encuesta en la web B2B y codifica las respuestas en frenos de compra con su acción."
nombre: "Encuestas en página y de salida"
tema: cro
pubDate: 2026-12-11
necesita:
  - "Qué vendes y cuál es la conversión que importa"
  - "Las páginas candidatas, con visitas y conversiones de GA4"
  - "La herramienta de encuestas que usas"
  - "Opcional: el export completo de respuestas"
  - "Opcional: objeciones que oye ventas"
entrega: "El diseño de la encuesta con páginas, preguntas exactas, disparador y reglas de exposición, o, si ya hay respuestas, la tabla de temas con peso, citas literales y una acción por tema."
herramientas: ["Herramienta de encuestas web", "Respuestas exportadas en CSV", "GA4"]
preguntas:
  - p: "¿Qué preguntas hacer en una encuesta en la web para saber por qué no convierten?"
    r: "Una pregunta abierta sobre lo que falta o lo que hace dudar, como \"¿Qué te falta para pedir una demo hoy?\", y como mucho una segunda sobre el papel en la decisión. Evita preguntas dirigidas, dobles o hipotéticas, porque no descubren frenos reales."
  - p: "¿Cuándo debe aparecer una encuesta de salida?"
    r: "Nunca al cargar la página. La versión en página aparece tras un tiempo mínimo o tras ver la oferta, y la de salida cuando el visitante va a irse. En móvil no hay cursor que salga de la ventana, así que conviene comprobar qué alternativa ofrece tu herramienta."
  - p: "¿Cuántas respuestas hacen falta para sacar conclusiones?"
    r: "La skill trata como indicios los temas de páginas con menos de 40 o 50 respuestas válidas. Además recomienda parar cuando las últimas 20 o 30 respuestas ya no traen ningún tema nuevo."
  - p: "¿En qué se diferencia de la encuesta de cómo nos conociste?"
    r: "La pregunta de cómo nos conociste mide canales de adquisición. Esta skill busca lo que frena la conversión en una página concreta y lo convierte en cambios de esa página."
---

Las buenas preguntas para una encuesta en la web son pocas, abiertas y aparecen cuando el visitante ya ha visto la oferta y todavía no se ha ido. Esta skill escribe esas preguntas, decide en qué páginas ponerlas, cuándo deben aparecer y a quién, y después convierte las respuestas exportadas en temas con su peso y una acción concreta. Compensa cuando tu página de precios o de demo recibe tráfico con intención, convierte poco y nadie sabe decir por qué sin recurrir a opiniones internas.

## Para qué sirve

GA4 te dice dónde se va la gente, no por qué. Las grabaciones de sesión enseñan dudas y clics perdidos, pero no lo que el visitante pensaba. Una encuesta bien colocada es la forma más directa de oír el freno con las palabras de quien lo tiene: no ve el precio, no sabe si sirve para su sector, tiene que convencer a su jefe.

Hecho a mano, suele salir mal en los mismos sitios. Se pregunta "¿Qué te ha parecido la página?" y llegan elogios vagos. La ventana salta al cargar y responde gente que no ha leído nada. Se lanza en el blog, donde casi nadie está decidiendo. Y cuando llegan las respuestas, alguien las lee por encima, recuerda las tres más llamativas y propone el cambio que ya quería hacer. Si se las pegas a un asistente con un prompt suelto, te devuelve una lista de temas redonda, sin recuento, sin citas y con porcentajes que nadie puede comprobar.

## Cómo trabaja

La skill tiene dos fases que puedes usar por separado.

En el diseño, primero elige las páginas con tus datos de GA4, porque una encuesta en una página sin tráfico tarda meses en dar algo útil. Luego escribe un máximo de tres preguntas, con la primera pensada para funcionar sola: abierta si no hay hipótesis, cerrada con opciones sacadas de objeciones reales si ventas ya las conoce. Después fija el disparador (tiempo, scroll, intención de salida o abandono del formulario) y las reglas: a quién excluir, cada cuánto mostrarla y cuándo parar. Ese orden importa: la pregunta depende de la página, y el momento depende de lo que la persona tiene que haber visto para poder contestarla.

En el análisis, limpia las respuestas y fija la base sobre la que se calculan los porcentajes. Lee una muestra para proponer un libro de códigos con definición y ejemplo literal de cada tema, codifica todo, divide los temas demasiado amplios y vuelve a revisar. Por último pesa cada tema, lo separa por perfil si hay pregunta de rol y le asigna un cambio en la página con la cita que lo justifica. Lo que la web no puede resolver, como un presupuesto congelado, se informa pero sin acción.

## Un ejemplo

```text
Usa la skill de encuestas en página. Vendemos software de gestión
de turnos a cadenas de clínicas y la conversión que importa es pedir
demo. Quiero saber por qué la página de precios convierte tan poco.
Te paso visitas y conversiones de GA4 de los últimos 90 días de
/precios, /demo y /solucion-clinicas. Usamos Hotjar. Ventas dice
que la objeción más repetida es "no sé si se integra con mi software
de citas".
```

Con esto devuelve las páginas elegidas con una estimación de respuestas al mes marcada como suposición, el texto exacto de cada pregunta con sus opciones, el disparador y las reglas de exposición, y la lista de lo que tienes que comprobar en la herramienta. Cuando vuelvas con el export, entrega la base de respuestas válidas, el libro de códigos, la tabla de temas con menciones, porcentaje, dos citas literales y acción, y los tres cambios prioritarios. Esos cambios son hipótesis: el siguiente paso natural es convertirlos en pruebas con el [banco de hipótesis para test A/B](/skills/hipotesis-test-ab).

## Cuándo no usarla

Si la página recibe muy poco tráfico, la encuesta tardará demasiado en reunir respuestas y te conviene más hablar con clientes o con quienes pidieron demo. Tampoco sustituye a ver cómo se mueve la gente en la página: para eso está el [análisis de grabaciones de sesión](/skills/grabaciones-sesion-friccion), que combina bien con esta skill.

No sirve para medir de qué canal llegan tus leads, ni para validar precios. Y si ya tienes claros los frenos y lo que falta es responderlos en la página, salta directamente a [objeciones y respuestas en la landing](/skills/mensajes-objeciones-landing). Ten en cuenta también que quien contesta una encuesta no representa a todos los visitantes: los porcentajes orientan, no miden la población entera.
