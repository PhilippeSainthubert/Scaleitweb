---
title: "Emails para el lanzamiento de un producto: la skill que los monta"
description: "Cómo montar la campaña de emails de un lanzamiento: una skill que define segmentos, calendario de avisos, recordatorios y seguimiento, con cada email escrito."
nombre: "Campaña de email para un lanzamiento"
tema: email
pubDate: 2026-12-04
necesita:
  - "Qué lanzas y qué cambia para el cliente"
  - "La fecha y si hay un cierre o plazo"
  - "Los segmentos de tu base y su volumen"
  - "La propuesta de valor y la objeción principal"
  - "La herramienta de envío y quién firma"
entrega: "La campaña de email completa de un lanzamiento: calendario en días relativos a la fecha, matriz de qué recibe cada segmento, los emails redactados, las reglas de supresión y frecuencia, el plan de envío y qué medir después."
herramientas: ["HubSpot", "ActiveCampaign"]
preguntas:
  - p: "¿Cuántos emails lleva una campaña de lanzamiento?"
    r: "Depende de si hay cierre. Con fecha límite (un evento, una oferta que termina), entre cinco y siete por segmento, con dos el último día. Sin cierre, entre tres y cinco repartidos en dos o tres semanas. Si salen diez, suele ser el mismo email repetido con asuntos distintos."
  - p: "¿Hay que avisar antes del lanzamiento o anunciarlo el mismo día?"
    r: "El aviso previo solo se justifica si quien lo recibe gana algo por saberlo antes: una plaza, acceso anticipado, tiempo para organizarse. Si no gana nada, el aviso se quita y la campaña empieza el día del lanzamiento."
  - p: "¿Sirve para un webinar o un evento, no solo para un producto?"
    r: "Sí. La skill trata cualquier lanzamiento con fecha: producto, funcionalidad, versión, cambio de precio, webinar o evento. Lo que cambia es el tipo de cierre, y eso lo decide en el primer paso."
  - p: "¿Qué pasa con el nurturing y la newsletter durante el lanzamiento?"
    r: "Se pausan o se reprograman dentro de la ventana, y la skill lo deja escrito. Sin esa regla, hay contactos que reciben el anuncio, el recordatorio, el email tres del nurturing y la newsletter en la misma semana."
---

Esta skill monta la campaña de emails de un lanzamiento a partir de tres cosas: la fecha, qué resuelve lo que lanzas y los segmentos que tienes en la base. Devuelve el calendario en días relativos al lanzamiento, la matriz de qué recibe cada segmento, los emails redactados y las reglas para que nadie acabe con cinco correos en tres días.

Compensa cuando hay una fecha cerrada y la lista de correos es el canal principal: un producto nuevo, una funcionalidad grande, un cambio de precio, un webinar o una oferta con plazo.

## Para qué sirve

Los lanzamientos fallan casi siempre por lo mismo, y no es el copy. Se manda un solo email a toda la base el día D, a las once de la mañana, contando lo orgulloso que está el equipo del trabajo de los últimos meses. Lo abre quien ya lo sabía, reaccionan unos cuantos y no vuelve a pasar nada. Buena parte de la conversión de un lanzamiento llega en los días siguientes, cuando la gente vuelve a tener tiempo, y ahí no hay nada programado.

El otro fallo es de coordinación. Marketing lanza su campaña, el nurturing sigue corriendo, la newsletter sale el jueves y los comerciales mandan su propio correo a sus contactos. El resultado lo recibe una persona concreta, que se da de baja de todo.

Hecho con un prompt suelto, sale una serie de cinco emails correctos y genéricos, iguales para todo el mundo, con urgencia inventada ("¡últimas plazas!" sin plazas contadas) y sin ninguna regla de quién no debe recibirlos. Lo que decide el resultado no es el texto, es el reparto: quién recibe qué, en qué orden, y quién deja de recibir cuando ya ha comprado.

## Cómo trabaja

Primero clasifica el lanzamiento, porque de ahí sale todo el calendario: con cierre (hay urgencia real y el último recordatorio es el que más convierte), sin cierre (no hay prisa legítima y la campaña se estira por detrás) o con impacto en el cliente actual (el aviso a los afectados va antes que cualquier anuncio y en otro tono).

Después nombra la acción de éxito segmento a segmento. Si para un segmento no se puede nombrar, ese segmento no recibe email. Con eso monta el calendario hacia atrás desde la fecha, en días relativos, para que siga sirviendo si el lanzamiento se mueve, y cruza emails con segmentos en una matriz: quién lo recibe, quién recibe otra versión y quién queda fuera.

Solo entonces escribe. Y antes de cerrar, el paso que casi nadie pone por escrito: las exclusiones, qué automatizaciones se pausan durante la ventana, cuántos correos puede recibir como máximo un contacto y la salida inmediata de quien ya ha convertido.

## Un ejemplo

```text
Usa la skill de campaña de email para un lanzamiento.

Lanzamos un módulo de facturación dentro de nuestro software de
gestión para despachos profesionales. Sale el 20 de enero. No hay
plazo de cierre, queda publicado. Es un complemento de 90 euros al
mes sobre el plan actual.

Lo que cambia: hoy nuestros clientes exportan a Excel y facturan
en otra herramienta. Con esto facturan desde dentro.

Base: 340 clientes activos, 1.200 leads de la newsletter, 90 leads
en conversación con comerciales, 2.000 contactos inactivos de más
de un año.

Acción de éxito: que el cliente actual lo active en una prueba de
30 días, y que el lead pida una demo.

Objeción que esperamos: "ya pagamos otra herramienta de facturación
y nos funciona".

Tenemos landing, un vídeo de 3 minutos y 12 despachos en beta.
Enviamos con ActiveCampaign. Firma la responsable de producto.
```

Lo que devuelve es el calendario en días relativos con la hora de cada envío, la matriz de qué recibe cada uno de los cuatro segmentos, los emails escritos con sus variantes, las reglas de supresión y pausa de automatizaciones, el plan de envío con la prueba previa y qué hacer si la fecha se mueve, y el plan de medición.

## Cuándo no usarla

No es el plan de lanzamiento. Si todavía no está decidido el segmento, el mensaje ni los canales, eso se resuelve antes con un [plan de go to market](/skills/plan-go-to-market-lanzamiento); esta skill da por hecho que ya sabes qué lanzas y a quién.

No arregla una base mal organizada. Si no puedes distinguir un cliente de un lead ni sacar quién está activo, primero toca [segmentar la base](/skills/segmentacion-base-emails), porque sin segmentos la campaña se convierte en un envío masivo.

No sirve para anunciar un lanzamiento a contactos que no te han dejado su email. Eso es contacto en frío, con otras reglas de volumen y [entregabilidad](/blog/entregabilidad-email-frio).

Y no promete resultados. Entrega la campaña, su lógica y qué medir, no cuántas ventas va a traer.
