---
title: "Copy para landing de webinar B2B: skill de página de registro"
description: "Skill que redacta la landing de registro de un webinar o evento B2B: titular, para quién es, qué se lleva, ponentes, formulario y recordatorios."
nombre: "Copy de landing de webinar o evento"
tema: contenido
pubDate: 2026-12-13
necesita:
  - "Título provisional, formato, fecha y hora con zona horaria"
  - "Ponentes con cargo y su relación con el tema"
  - "Agenda o los puntos que se van a tratar"
  - "Perfil del asistente y su problema actual"
  - "Qué quieres que pase después del evento"
  - "La página de registro actual, si existe"
entrega: "El texto completo de la página de registro bloque a bloque, con tres titulares, bios de ponentes, formulario justificado, preguntas frecuentes, página de confirmación y los recordatorios cortos, más la lista de lo que queda por confirmar."
herramientas: ["agenda del evento", "bios de ponentes", "página de registro actual"]
preguntas:
  - p: "¿Qué tiene que llevar la landing de un webinar B2B?"
    r: "Una promesa concreta de lo que se lleva el asistente, fecha y hora con zona horaria visibles arriba, para quién es, la agenda, por qué escuchar a cada ponente, un formulario corto y respuestas a las dudas típicas, como si habrá grabación o si es una demo comercial."
  - p: "¿Cuántos campos debe tener el formulario de registro?"
    r: "Los que alguien vaya a usar de verdad. La skill justifica cada campo con quién lo usa y para qué, y recomienda quitar los que solo sirven para cualificar si el evento no tiene un objetivo comercial."
  - p: "¿Escribe también los emails de invitación y seguimiento?"
    r: "Solo los recordatorios cortos ligados a la página, que repiten la promesa y llevan el enlace. La cadena completa de invitación, confirmación y seguimiento según asistencia es otra skill."
---

Esta skill escribe el copy completo de la landing de registro de un webinar o evento B2B a partir del título, los ponentes, la agenda y el perfil de asistente. Antes de redactar, fija en una frase qué se lleva quien asiste, y desde ahí escribe titular, para quién es, qué se lleva, agenda, bios de ponentes, formulario, preguntas frecuentes, página de confirmación y los recordatorios cortos.

Compensa cuando organizas un evento y la página de registro se escribe a última hora copiando la descripción interna, o cuando ya tienes una landing que recibe visitas y no convierte en registros.

## Para qué sirve

La mayoría de landings de webinar B2B fallan en lo mismo: hablan del evento y no de quien lo lee. El titular es el título interno de la sesión, los puntos de la agenda describen temas ("hablaremos de la normativa") en lugar de lo que la persona obtiene, y las bios de los ponentes repiten su trayectoria entera sin explicar por qué saben de este tema en concreto.

Hay fallos menos visibles. La hora aparece sin zona horaria o escondida al final. El formulario pide ocho campos porque ventas los quiere todos, aunque nadie vaya a usar la mitad. Se promete grabación sin que nadie lo haya confirmado. Y si la sesión incluye una parte de producto, la página lo calla, y la sala lo descubre a mitad de la sesión.

Con un prompt suelto sale una página correcta y sin promesa: frases como "descubre las claves" o "no te lo puedes perder", que valen para cualquier evento. Falta el criterio que decide si alguien se registra: algo concreto que comprobar al salir.

## Cómo trabaja

El orden importa. Primero, la promesa: una frase que alguien podría dar por cumplida o no al terminar la sesión. Si la agenda no la sostiene, la skill lo dice y propone recortarla en lugar de rellenar con adjetivos.

Después define para quién es en forma de situaciones reconocibles y añade una línea de para quién no es, que filtra los registros que no te interesan. Con eso escribe tres titulares con ángulos distintos (resultado, problema o tesis), recomienda uno y comprueba que continúa el mensaje del anuncio o el email que lleva el tráfico.

Luego convierte la agenda en lo que se lleva el asistente, reduce cada bio a por qué escuchar a esa persona sobre ese tema, justifica cada campo del formulario y responde las dudas que frenan el registro. Termina con la página de confirmación y los recordatorios de la víspera y de una hora antes, que repiten la promesa. Todo lo que no está confirmado queda marcado entre corchetes en el propio texto.

Si le pasas la página actual, antes del texto nuevo señala los tres cambios que más pesan. Para una revisión más amplia de una landing que no es de evento, encaja mejor la [auditoría heurística de landing B2B](/skills/auditoria-landing-b2b).

## Un ejemplo

```text
Usa la skill de copy de landing de webinar o evento.

Webinar en directo, 45 minutos: "Factura electrónica obligatoria:
qué cambia para tu empresa". Jueves 11 de marzo de 2027, 10:00,
hora de Madrid.

Ponentes: nuestra responsable de producto y una asesora fiscal
externa (te pego sus bios de LinkedIn abajo).

Agenda: calendario de la obligación, qué hay que pedir al proveedor
de software, errores frecuentes en la adaptación, preguntas.

Asistente: responsable de administración o finanzas en pymes de
10 a 200 empleados que aún no se han adaptado.

Objetivo: que los que no son clientes pidan una demo.
Te pego también la landing actual.
```

Devuelve la promesa de la sesión y si la agenda la sostiene, los tres cambios prioritarios frente a la página actual, tres titulares con el recomendado, el bloque de para quién es y para quién no, los puntos de lo que se lleva, la agenda en tabla, una bio corta por ponente, el formulario con el uso de cada campo, las preguntas frecuentes, la página de confirmación y dos recordatorios. Lo que falte, como si habrá grabación, sale marcado como pendiente de confirmar. Es un ejemplo ilustrativo del tipo de salida, no un resultado real.

## Cuándo no usarla

No elige el tema ni diseña el evento. Si todavía no sabes qué contar ni a quién, eso va antes, y la página no lo va a arreglar.

No monta la cadena de emails del evento. Para la invitación, los segundos avisos y el seguimiento distinto para asistentes y ausentes, usa la skill de [emails de un webinar o evento](/skills/email-eventos-webinars). Y para la difusión en redes, la de [promoción de evento o webinar en LinkedIn](/skills/evento-linkedin-promocion).

No maqueta la página ni configura la plataforma de registro. Entrega el texto y el criterio de cada bloque, no el diseño.

Y no inventa lo que no tienes. Si los ponentes no tienen experiencia demostrable en el tema, la skill te avisa de que esa es la debilidad de la página, pero no la tapa con logros que no existen. Tampoco promete registros ni asistencia.
