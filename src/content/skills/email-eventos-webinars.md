---
title: "Emails para un webinar: skill de invitación y recordatorios"
description: "Skill que escribe los emails de un webinar o evento: invitación, confirmación, recordatorios y seguimiento distinto para quien asistió y quien no."
nombre: "Emails de un webinar o evento"
tema: email
pubDate: 2026-12-10
necesita:
  - "La ficha del evento con fecha, hora y zona horaria"
  - "Formato: webinar, presencial o híbrido"
  - "Qué quieres que pase después con los asistentes"
  - "Segmentos invitados y su volumen"
  - "Plataforma de registro y herramienta de envío"
entrega: "La cadena de emails completa del evento: calendario anclado a la hora de inicio, grupos de seguimiento según asistencia, cada email redactado y las reglas para no duplicar envíos con la plataforma."
herramientas: ["Zoom", "Livestorm", "HubSpot"]
preguntas:
  - p: "¿Cuántos recordatorios hay que mandar antes de un webinar?"
    r: "Normalmente dos o tres: el día anterior, una hora antes y, si la plataforma lo permite, uno al empezar. En presencial basta con el del día anterior con toda la logística, y uno el mismo día solo si hay algo útil que contar."
  - p: "¿Qué se manda a los que se registraron y no asistieron?"
    r: "La grabación o un resumen, sin reproche y con la próxima fecha si la hay. Es un email distinto del de los asistentes: a ellos se les habla de lo que preguntaron y del siguiente paso."
  - p: "¿Y si Zoom o Livestorm ya mandan sus propios recordatorios?"
    r: "La skill marca en el calendario quién envía cada email, la plataforma o tu herramienta, para que no salgan dos veces. Comprueba en tu cuenta qué emails envía la plataforma por defecto y desactiva los que duplican."
  - p: "¿En qué se diferencia de la skill de lanzamientos?"
    r: "La de lanzamientos trata cualquier campaña con fecha y su reparto por segmentos. Esta se centra en lo propio de un evento: registro, recordatorios atados a la hora, aforo y lista de espera, y un seguimiento separado por asistencia."
---

Esta skill escribe todos los emails de un webinar o de un evento presencial a partir de su ficha: invitación, confirmación de registro, recordatorios y seguimiento. La diferencia con una plantilla de invitación y recordatorio es que el después se separa según lo que hizo cada persona: quien asistió y preguntó, quien se fue a la mitad y quien se registró y no apareció reciben emails distintos.

Compensa cuando organizas eventos con cierta frecuencia y el email es lo que llena la sala, o cuando el evento tiene un objetivo comercial y no quieres que todo acabe en un "gracias por asistir, aquí tienes la grabación" igual para todos.

## Para qué sirve

En un evento, el email se rompe por los dos extremos. Por delante, se invierte casi todo en la invitación y los recordatorios salen tarde, sin la hora con su zona horaria o sin el enlace a mano. Mucha gente se registra y luego no se acuerda. En presencial, nadie avisa de que no va y la lista de espera nunca se mueve.

Por detrás, el seguimiento es un único email a todos los registrados con la grabación. A quien estuvo una hora preguntando se le trata igual que a quien no se conectó, y la persona que pidió en el chat que la llamaran recibe un correo automático en lugar de una llamada.

Hay un tercer fallo menos visible: la plataforma de webinar ya manda su confirmación y sus recordatorios, y tu herramienta de email manda los suyos. El registrado recibe cada aviso dos veces, con textos distintos.

Con un prompt suelto sale una serie correcta de cinco emails genéricos. Falta lo que decide el resultado: la hora exacta de cada envío respecto al inicio, quién emite cada correo y qué grupo recibe qué después.

## Cómo trabaja

Empieza por el tipo de evento, porque cambia dónde está la fricción. En un webinar, acordarse y conectarse; en presencial, desplazarse; en híbrido, hay dos cadenas desde la confirmación. Después fija en una frase qué se lleva el asistente por dedicar esa hora: si eso no está claro, la invitación habla del ponente en lugar de hablar del que lee.

Con eso monta el calendario anclado a la hora de inicio (E-14, E-1, E-1h, E+1), para que siga valiendo si la fecha se mueve. Antes de escribir, separa el seguimiento en grupos según los datos de asistencia que puedas exportar de la plataforma o de la acreditación, y define las reglas de supresión: quién sale de cada tramo de la cadena, qué se pausa durante el evento y quién envía cada correo.

Escribir es lo último. Para entonces ya sabe qué tiene que conseguir cada email y para quién es, y por eso los recordatorios salen cortos y los seguimientos parten de lo que pasó de verdad en el evento.

## Un ejemplo

```text
Usa la skill de emails de un webinar o evento.

Webinar en directo: "Cómo cerrar el trimestre fiscal sin
perseguir facturas". Martes 2 de febrero de 2027, de 10:00 a 11:00,
hora de Madrid. Ponentes: nuestra directora financiera y un
asesor fiscal externo.

Invitamos a 1.800 suscriptores de la newsletter y a 250 clientes.
Los comerciales quieren invitar en persona a 40 cuentas abiertas.

Objetivo: que los asistentes que no son clientes pidan una demo.

Usamos Livestorm para el registro y HubSpot para los emails.
Habrá grabación y una plantilla descargable. Firma la directora
financiera.
```

Devuelve el calendario con cada envío en horas relativas al inicio y quién lo emite, la invitación y su segundo aviso, el texto para que los comerciales inviten a sus cuentas, la confirmación, los recordatorios, cuatro versiones del seguimiento según asistencia y participación, las reglas de supresión, qué hacer si el webinar se aplaza y qué medir. Lo que falte en la ficha aparece marcado como supuesto para que lo revises.

## Cuándo no usarla

No organiza el evento ni decide el tema. Si todavía no sabes qué contar ni a quién, eso va antes.

No es una campaña de lanzamiento. Si el evento es solo una pieza dentro del lanzamiento de un producto, la [campaña de email para un lanzamiento](/skills/email-lanzamiento-producto) reparte mejor el conjunto de envíos.

No sustituye el trabajo con el contenido después del evento. Convertir la grabación en piezas para redes es otra tarea: para eso está la skill de [reciclar contenido largo en posts de LinkedIn](/skills/repurpose-contenido-a-linkedin).

Y no sirve para invitar en frío a contactos que no te han dado su email. Eso tiene otras reglas de volumen y de [entregabilidad](/blog/entregabilidad-email-frio). La skill entrega la cadena y su lógica; no promete registros ni asistencia.
