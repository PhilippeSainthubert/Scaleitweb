---
title: "Texto de consentimiento RGPD para formulario de email: skill"
description: "Skill que revisa tus formularios y listas de email, asigna la base legal de cada envío y redacta casillas y aviso de privacidad listos para pegar."
nombre: "Consentimiento y textos legales de email"
tema: email
pubDate: 2026-12-12
necesita:
  - "Cada formulario con sus campos y su texto legal actual"
  - "Cada lista, con su origen y fecha"
  - "Qué envías a cada lista"
  - "Nombre legal de la empresa y países"
  - "Política de privacidad, si la tienes"
entrega: "Una tabla con el estado de cada lista y tipo de envío, los fallos por gravedad y, para cada formulario, las casillas y el aviso de primera capa redactados, más lo que hay que guardar para demostrar el consentimiento."
herramientas: ["RGPD", "LSSI", "LOPDGDD", "Guías de la AEPD"]
preguntas:
  - p: "¿Qué tiene que decir la casilla de consentimiento de un formulario de newsletter?"
    r: "Qué vas a enviar, quién lo envía y que se puede retirar en cualquier momento. Tiene que estar desmarcada por defecto y separada de cualquier otra casilla, como la de la política de privacidad."
  - p: "¿Puedo enviar la newsletter a quien descargó un ebook?"
    r: "Solo si al descargarlo aceptó de forma expresa recibir comunicaciones comerciales en una casilla aparte. Aceptar recibir el ebook no cubre la newsletter."
  - p: "¿Necesito consentimiento para enviar emails comerciales a mis clientes?"
    r: "La LSSI tiene una excepción para clientes con relación contractual previa, si les ofreces productos o servicios similares a los contratados y pudieron oponerse al recoger sus datos y en cada envío. Si falta alguna de esas condiciones, la excepción no aplica."
  - p: "¿El doble opt-in es obligatorio?"
    r: "No lo exige la ley, pero ayuda a demostrar que la dirección es de quien la dio. La skill lo recomienda para la newsletter y lo presenta como recomendación, no como obligación."
---

Un texto de consentimiento RGPD para un formulario de email tiene que decir qué vas a enviar y quién lo envía, ir en una casilla desmarcada y separada de la de privacidad, y explicar cómo darse de baja. Esta skill parte de tus formularios y tus listas reales, decide qué base legal tiene cada tipo de envío y te devuelve las casillas y el aviso de privacidad de cada formulario listos para pegar, junto con las listas que no deberían recibir emails comerciales.

Compensa usarla cuando vas a lanzar una newsletter o un flujo de nurturing, cuando heredas una base de contactos que nadie sabe de dónde salió, o cuando el formulario de tu web lleva años con el mismo "acepto la política de privacidad" y sospechas que no basta.

## Para qué sirve

El error más común no está en el formulario de la newsletter, que suele estar más o menos bien. Está en el resto: el formulario de descarga de un ebook que mete a todo el mundo en la newsletter, la lista de una feria importada al CRM, la casilla única que mezcla aceptar la política con recibir novedades, o el email de "gracias por descargar" que lleva tres bloques de producto.

El segundo error es mezclar normas. Se dice "usamos interés legítimo" y se da por resuelto, cuando en España el envío de comunicaciones comerciales por email lo regula la LSSI, que pide autorización previa salvo la excepción de clientes, y no distingue entre direcciones personales y corporativas.

Con un prompt suelto, el asistente suele devolver una plantilla genérica de cláusula que sirve igual para todo y no mira tus listas. Esta skill revisa formulario por formulario y lista por lista, separa lo que puede afirmar de lo que depende de una interpretación y nunca te dice que algo "cumple".

## Cómo trabaja

Primero hace un inventario: cada formulario y cada lista como filas separadas, con qué se pidió, qué se prometió y qué envíos recibe hoy. Sin ese mapa, se corrige el texto de un formulario mientras la lista problemática sigue recibiendo campañas.

Después separa las dos capas, el tratamiento de datos (RGPD y LOPDGDD) y el envío comercial (LSSI), y clasifica cada combinación de lista y envío: email de servicio, excepción de cliente, requiere consentimiento o no enviar. Va antes que la redacción porque si una lista no tiene base, el mejor texto del mundo no la arregla.

Con eso revisa cada casilla: que esté desmarcada, separada, que diga qué se envía, que no condicione el recurso al consentimiento y que explique la baja. Redacta el aviso de primera capa de cada formulario, adaptado a su finalidad, y define qué hay que guardar para demostrar cada consentimiento: fecha, origen, texto mostrado y casillas marcadas. Termina con la baja y con lo que hacer con las listas que no se sostienen, y deja las dudas de interpretación en una lista de preguntas para tu asesor.

## Un ejemplo

```text
Usa la skill de consentimiento y textos legales de email.

Somos una empresa de software de RR. HH. en España.
Tenemos tres formularios: demo, descarga de una guía y
newsletter. Te pego los textos legales de cada uno. Listas:
clientes actuales, leads de la guía, newsletter y unos 400
contactos de una feria del año pasado. A todos les mandamos
la newsletter mensual y algunas ofertas.
```

El caso es inventado. La skill devuelve un resumen con lo bloqueante, una tabla con cada lista y su estado, los fallos ordenados por gravedad y, para cada formulario, el texto actual y el propuesto. En un caso así lo esperable es que los contactos de la feria queden en "no enviar hasta aclarar origen", que los leads de la guía solo puedan recibir la newsletter si marcaron una casilla aparte, y que la oferta a clientes dependa de que sea sobre productos similares a los que ya tienen.

Si después quieres ordenar qué recibe cada contacto y cómo se da de baja, encaja la [skill de centro de preferencias y flujo de baja](/skills/preferencias-y-bajas-email). Y si el formulario además rinde poco, la [skill de optimización de formulario de captación](/skills/optimizar-formulario-captacion) revisa los campos y el botón.

## Cuándo no usarla

No es asesoramiento jurídico ni sustituye al asesor o al delegado de protección de datos. Úsala para preparar esa revisión y llegar con las preguntas concretas.

No sirve para prospección en frío a contactos que nunca te dieron sus datos: ese caso tiene su propia revisión en la [skill de outbound en frío frente al RGPD](/skills/cumplimiento-rgpd-outbound). Tampoco redacta la política de privacidad completa ni cubre normativas de fuera de España: los envíos a otros países los marca para un asesor local.
