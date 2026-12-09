---
title: "Qué poner en la página de gracias de una web B2B: skill"
description: "Skill que escribe la página de gracias, el email de confirmación y el siguiente paso de cada formulario B2B según lo que pidió el lead."
nombre: "Página de gracias y seguimiento postenvío"
tema: cro
pubDate: 2026-12-10
necesita:
  - "Los formularios de la web y qué ofrece cada uno"
  - "Los campos que recoge cada formulario"
  - "Qué vendes, a quién y cuánto dura el ciclo"
  - "La página de gracias y el email que hay ahora"
  - "Opcional: calendario de reservas, datos de envíos y asistencia, contenidos disponibles"
entrega: "Por cada formulario, el texto de la página de gracias, el email de confirmación y la regla que decide el siguiente paso, con una tabla resumen y qué medir."
herramientas: ["Oferta solicitada", "Plantilla de email", "Calendario de reuniones"]
preguntas:
  - p: "¿Qué debe poner una página de gracias?"
    r: "Qué ha pasado, qué va a pasar ahora y una sola acción siguiente. En una descarga, el enlace al recurso; en una demo, el hueco para reservar o quién llama y cuándo. La propuesta de valor de la landing ya no hace falta repetirla."
  - p: "¿Conviene ofrecer una reunión en la página de gracias de un ebook?"
    r: "Como opción secundaria y discreta, sí; como acción principal, casi nunca. Quien descarga un recurso quiere el recurso. Si el formulario recoge cargo o tamaño de empresa, la skill propone mostrar la reunión solo a quien encaja con tu cliente ideal."
  - p: "¿Hay que indexar la página de gracias?"
    r: "No suele convenir. No responde a nada que alguien busque y, si la conversión se mide por visitas a esa URL, las entradas desde buscadores ensucian el recuento."
---

Una página de gracias de una web B2B debería decir qué ha pasado, qué va a pasar ahora y ofrecer una sola acción siguiente adaptada a lo que la persona pidió. Esta skill la escribe para cada formulario de tu web, junto con el email de confirmación y la regla que decide qué paso proponer: reservar una reunión, abrir el recurso, empezar la prueba o confirmar asistencia.

Compensa cuando tienes varios formularios (descargas, demo, presupuesto, webinar) y todos acaban en la misma página de "Gracias, nos pondremos en contacto", o cuando muchas reuniones reservadas no se celebran y nadie sabe por qué.

## Para qué sirve

Justo después de enviar un formulario, el lead está pendiente de lo que ocurra a continuación, y en muchas webs ese momento se desperdicia con un mensaje genérico. Lo que suele salir mal cuando se hace a mano:

- Una sola página de gracias para todo, que no dice ni qué se ha pedido.
- La descarga que solo llega por email. Si el email cae en spam, el lead se queda sin nada y con mala impresión.
- Un "reserva una llamada" enorme después de bajar un ebook, que se ignora o genera reuniones que no se presentan.
- Promesas de contacto que el equipo no cumple: "te llamamos en minutos" y la llamada llega dos días después.
- Emails de confirmación con asunto misterioso y cuatro enlaces, cuando la persona solo busca lo que pidió.

Con un prompt suelto obtienes textos amables pero intercambiables. La skill parte de la intención de cada formulario y del proceso real del equipo, y marca como hueco lo que no sabe en lugar de rellenarlo.

## Cómo trabaja

Primero clasifica cada formulario por intención: alta (demo, presupuesto, contacto comercial), media (prueba, webinar, calculadora) o baja (ebook, plantilla, newsletter). Ese orden importa porque la intención decide el siguiente paso, y el siguiente paso decide qué se escribe. Empezar por los textos lleva a poner lo mismo en todas partes.

Después fija un paso principal y como mucho uno secundario por formulario. Si el formulario recoge datos de ajuste, como el cargo o el tamaño de empresa, propone una regla para mostrar la opción de reunión solo a quien encaja, y avisa de que compruebes si tu herramienta permite hacerlo.

Con eso escribe la página de gracias en una estructura fija: confirmación concreta, qué pasa ahora, la acción, preparación para la reunión si la hay y el paso secundario. Luego el email de confirmación, corto, con asunto que dice lo que contiene y una sola llamada a la acción. Si hay reuniones, añade un recordatorio con el enlace para mover o cancelar la cita.

Por último deja escrito qué medir en cada formulario y cómo comprobar que el recuento de conversiones cuadra con los envíos del CRM. Si el formulario en sí tiene problemas, eso es otra tarea: la [optimización de formulario de captación](/skills/optimizar-formulario-captacion) se ocupa de los campos y los errores.

## Un ejemplo

```text
Tenemos tres formularios en la web: descarga de una plantilla de
presupuesto anual, petición de demo y webinar mensual. Vendemos
software de gestión de flotas a empresas de transporte de 20 a 200
vehículos, ciclo de unos 3 meses. La demo pide nombre, email,
empresa, número de vehículos y cargo. Hoy todos llevan a la misma
página "Gracias, te contactaremos pronto" y no se envía email.
Tenemos calendario de reservas para el equipo comercial.
```

La skill devolvería una tabla con los tres formularios, su intención y su paso principal. Para la demo, una página de gracias con el calendario de reservas, qué datos conviene tener a mano para la reunión y un email de confirmación con la fecha y el enlace para cambiarla, más un recordatorio la víspera. Para la plantilla, una página que abre la descarga al momento y ofrece la demo solo a empresas dentro del rango de vehículos, si la herramienta lo permite. Para el webinar, la confirmación con el botón para añadirlo al calendario. Al final, la lista de lo que queda pendiente de comprobar, como el plazo de contacto si alguien no reserva.

## Cuándo no usarla

- Si lo que necesitas es la secuencia de emails de las semanas siguientes, usa el [flujo de nurturing B2B](/skills/flujo-nurturing-b2b). Esta skill cubre el momento del envío y la confirmación.
- Si el problema es la gente que empieza el formulario y no lo termina, o pide demo y no la celebra durante días, encaja mejor el [flujo de formularios y demos sin cerrar](/skills/flujo-carritos-demos-abandonadas).
- Si casi no entran formularios, el cuello de botella está antes: en la landing o en el tráfico. Mejorar la página de gracias no va a mover nada visible.
- No configura tu herramienta de formularios, de email ni de calendario. Te dice qué hace falta y tú compruebas si tu herramienta lo permite.
