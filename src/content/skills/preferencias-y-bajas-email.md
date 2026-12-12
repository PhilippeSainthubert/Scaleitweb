---
title: "Página de baja de suscripción: texto, plantilla y skill"
description: "Skill que diseña el centro de preferencias, la página de baja y la encuesta de salida de tu email B2B desde tus envíos y tus motivos de baja."
nombre: "Centro de preferencias y flujo de baja"
tema: email
pubDate: 2026-12-12
necesita:
  - "La lista de tipos de envío con su frecuencia real"
  - "Los motivos de baja que ya tengas: encuestas, quejas, respuestas"
  - "Cómo se organizan los contactos en tu plataforma"
  - "Qué vendéis, a quién y tu tono de marca"
entrega: "Las opciones del centro de preferencias conectadas con tu plataforma, los textos de baja, confirmación y error listos para pegar, y la encuesta de salida con la reacción a cada respuesta."
herramientas: ["Mailchimp", "HubSpot", "Brevo"]
preguntas:
  - p: "¿Qué tiene que poner una página de baja de suscripción?"
    r: "Una confirmación clara de que te vas a dar de baja, un botón que lo hace en una sola acción y, como mucho, una alternativa que responda al motivo más común. Después, en la confirmación, qué dejas de recibir, qué sigues recibiendo y cómo volver."
  - p: "¿Puedo pedir el motivo antes de dar de baja a alguien?"
    r: "La skill no lo hace: la encuesta va después de completar la baja y es opcional. Ponerla antes convierte una pregunta útil en un obstáculo, y quien no encuentra cómo salir acaba marcando el correo como spam."
  - p: "¿Cuántas opciones debe tener un centro de preferencias?"
    r: "La skill trabaja con entre 3 y 6, y solo las que la plataforma puede cumplir de verdad. Con más opciones la gente no lee y se da de baja de todo."
  - p: "¿Sirve si todavía no tengo datos de por qué se da de baja la gente?"
    r: "Sí. Diseña las opciones a partir de tus tipos de envío y deja la encuesta de salida como primera fuente de datos, para revisar las opciones cuando haya respuestas."
---

Esta skill escribe el texto de tu página de baja de suscripción, diseña las opciones del centro de preferencias y monta la encuesta de salida, todo a partir de los envíos que haces y de los motivos por los que la gente ya se ha ido. No es una plantilla genérica: cada opción y cada frase sale de tus datos, y la baja sigue siendo de una sola acción.

Compensa cuando tienes varios tipos de envío (newsletter, producto, eventos, ofertas) y la única salida que ofreces es "darme de baja de todo", cuando suben las quejas de spam en ciertas campañas o cuando la página de baja la escribió alguien hace años y nadie la ha vuelto a mirar. Funciona con lo que exportes de Mailchimp, HubSpot, Brevo o cualquier plataforma que separe contactos por listas, segmentos o propiedades.

## Para qué sirve

Cuando una persona se da de baja suele estar rechazando un tipo de correo o un ritmo de envío, no a la empresa entera. Pero si el único botón es la baja total, pierdes también a quien solo quería menos correos o solo los de eventos.

Hecho a mano, el fallo habitual es diseñar el centro de preferencias por cómo se organiza el equipo por dentro: una casilla por producto, otra por departamento, una docena de opciones con nombres internos que el suscriptor no reconoce. O al revés: ofrecer opciones bonitas que la plataforma no puede filtrar, de modo que quien eligió "solo eventos" sigue recibiendo la newsletter y acaba marcando spam.

Con un prompt suelto sale un texto de baja correcto y genérico, a menudo con algo que sobra: la encuesta obligatoria antes de confirmar, el "¿seguro que quieres irte?" con culpa, la oferta de última hora. Eso no retiene a nadie que quiere irse y empeora las quejas.

## Cómo trabaja

Empieza por el inventario de envíos con su frecuencia real, porque la opción "1 correo al mes" solo es honesta si de verdad sale uno al mes. Ahí separa también los transaccionales, que no se ofrecen como opción de marketing.

Después codifica los motivos de baja en categorías (frecuencia, tema, no recuerda haberse suscrito, cambio de puesto, calidad) y decide qué se arregla en la página y qué no. Si la gente se va porque no recuerda haberse apuntado, el problema está en la captación; si se va por calidad, está en los correos. La página no arregla ninguno de los dos, y la skill lo dice.

Solo entonces diseña las opciones del centro de preferencias, comprobando que cada una corresponde a algo que exista en tu plataforma. Luego escribe los textos del flujo (pie del correo, página de baja, confirmaciones, error) y la encuesta de salida, que va después de la baja, con una sola pregunta y una reacción para cada respuesta. Cierra con qué medir al mes y qué cambios piden los motivos en los propios envíos.

El orden importa: si escribes primero la página y después miras los motivos, acabas ofreciendo opciones que no responden a por qué se va nadie.

## Un ejemplo

```text
Usa la skill de centro de preferencias y flujo de baja.

Enviamos desde HubSpot. Tipos de envío:
- Newsletter de contenido, cada dos semanas, a toda la base.
- Novedades de producto, cuando hay lanzamiento, a clientes y
  pruebas activas.
- Invitaciones a webinars, unas dos al mes, a toda la base.
- Ofertas de formación, sin calendario fijo.

Te pego los 85 motivos de baja de la encuesta actual (texto
libre) y el recuento de quejas de spam por campaña del último
semestre.

Vendemos software de gestión de flotas a empresas de transporte.
Tono cercano pero sobrio. Te paso el texto actual de la página
de baja.
```

Devuelve el inventario de envíos con alertas (por ejemplo, si las ofertas de formación van a gente que no las pidió), la tabla de motivos codificados con su palanca, entre tres y seis opciones de preferencias con su correspondencia en la plataforma, los textos completos listos para pegar, la encuesta de salida y la lista de lo que hay que comprobar en la herramienta o con quien lleve protección de datos.

## Cuándo no usarla

No sustituye a una base sana. Si buena parte de los contactos lleva meses sin abrir ni hacer clic, eso se resuelve antes con una [campaña de reactivación de inactivos](/skills/reactivacion-contactos-inactivos), que decide a quién se da de baja directamente.

No arregla la entregabilidad. Si tus correos llegan a spam por la autenticación del dominio o por los rebotes, revisa primero la [auditoría de entregabilidad de email](/skills/auditoria-entregabilidad-email).

No reparte la base por mensaje. Las preferencias recogen lo que el suscriptor elige; decidir qué segmentos existen y qué recibe cada uno es trabajo de la [segmentación de la base de contactos](/skills/segmentacion-base-emails).

No es asesoría legal: señala lo que conviene revisar sobre consentimientos y casillas, pero no lo valida. Y no promete menos bajas: busca que quien se queda quiera estar y que quien se va pueda irse sin fricción.
