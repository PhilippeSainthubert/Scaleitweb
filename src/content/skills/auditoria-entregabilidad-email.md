---
title: "Cómo mejorar la entregabilidad de tus emails: la skill"
description: "Cómo mejorar la entregabilidad de tus emails: una skill que audita SPF, DKIM y DMARC, tus rebotes y quejas, y el texto de cada envío, y da la corrección."
nombre: "Auditoría de entregabilidad de email"
tema: email
pubDate: 2026-12-09
necesita:
  - "Dominio de envío y remitente exacto"
  - "Los registros SPF, DKIM y DMARC pegados tal cual"
  - "Con qué se envía, con qué volumen y desde cuándo"
  - "Rebotes duros y blandos, quejas y bajas de los últimos envíos"
  - "El texto completo de dos o tres emails"
  - "De dónde salen los contactos y cuándo se limpió la lista"
entrega: "Una auditoría con el estado de la autenticación del dominio, la lectura de tus rebotes y quejas, la revisión de los emails y los hallazgos ordenados por gravedad, cada uno con su corrección y un plan a 7, 30 y 90 días."
herramientas: ["Registros SPF DKIM DMARC", "Google Postmaster", "Mail Tester"]
preguntas:
  - p: "¿La skill cambia mis registros DNS?"
    r: "No. Lee lo que le pegues, te dice qué está mal y cuál sería el valor correcto con los datos que tienes. Publicarlo lo hace quien gestione el dominio, y conviene confirmar el valor exacto en la documentación de tu proveedor de envío."
  - p: "¿Me vale si lo que hago es email en frío?"
    r: "Sí, y es donde más se nota. En frío el riesgo mayor no es el copy, es enviar desde el dominio corporativo y quemar el correo de toda la empresa. La parte legal del consentimiento no la resuelve la skill: eso se revisa con quien lleve ese tema."
  - p: "¿Por qué no basta con pasar el email por una herramienta de prueba?"
    r: "Porque esas herramientas puntúan un correo aislado y no ven tu historial de quejas, tus rebotes ni a quién estás escribiendo. Sirven como una entrada más, pero la reputación es lo que manda y no cabe en una nota sobre diez."
  - p: "¿Cuánto tarda en notarse un cambio?"
    r: "Depende de la gravedad y del proveedor de buzón, y nadie serio te dará un plazo. La skill te deja la métrica con la que comprobarlo, normalmente las quejas, los rebotes y la entrega por proveedor, para que lo midas en lugar de intuirlo."
---

Esta skill audita la entregabilidad de tus emails y te dice por qué no están llegando a la bandeja de entrada. Mejorar la entregabilidad no empieza por reescribir el asunto: empieza por comprobar si el proveedor de buzón puede verificar que ese correo lo envías tú, sigue por lo que dicen tus rebotes y tus quejas, y solo después mira el texto.

Funciona con lo que puedas pegar: los registros SPF, DKIM y DMARC del dominio, las métricas de tus últimos envíos, los datos de Google Postmaster si los tienes y un par de emails completos. Compensa cuando las respuestas se han desplomado sin motivo aparente, cuando los rebotes suben, cuando vas a estrenar dominio de envío o cuando alguien del equipo dice que vuestros correos le llegan a spam.

## Para qué sirve

El problema de la entregabilidad es que se diagnostica al revés. Como el síntoma se ve en el email, la reacción es tocar el email: quitar palabras sospechosas, cambiar el asunto, aligerar la plantilla. Mientras tanto, el fallo real suele estar dos capas más abajo, en un SPF duplicado, en una firma DKIM que no alinea con el remitente, en una lista heredada a la que nadie dio de baja o en un dominio nuevo del que salieron cinco mil correos el primer día.

Lo que suele salir mal a mano es eso: confundir síntoma con causa. También dar por buena la autenticación porque el panel de la plataforma muestra un check verde, cuando lo que decide es el registro publicado y la alineación que se ve en las cabeceras del correo recibido. Y mirar un porcentaje de rebotes sin separar los duros de los blandos, que es justo la diferencia entre un problema de lista y un bloqueo por reputación.

Con un prompt suelto sale lo previsible: una lista genérica de buenas prácticas de entregabilidad, las mismas de cualquier artículo, sin mirar tus registros ni tus números. La diferencia está en el orden y en la evidencia: cada hallazgo con el dato que lo sostiene, y nada de copy mientras haya un fallo de autenticación encima de la mesa.

## Cómo trabaja

Separa el trabajo en tres planos y los recorre siempre en el mismo orden. Primero autenticación: SPF, DKIM, DMARC y, sobre todo, la alineación entre el dominio que ve el destinatario y el que firma. Después reputación: qué dicen las quejas, los rebotes duros, los blandos con mensaje de bloqueo, las bajas y el reparto por proveedor de buzón. Al final el contenido del email, que es donde casi todo el mundo empieza.

Ese orden no es estético. Un fallo de autenticación o unas quejas por encima del umbral hacen irrelevante cualquier retoque del texto, así que corregirlos primero es lo único que mueve la aguja. Entre medias revisa la infraestructura, que es donde aparecen los riesgos más caros: enviar en frío desde el dominio corporativo, estrenar dominio sin rampa de volumen o pedir una IP dedicada con un volumen que no da para construir reputación.

Cierra priorizando por impacto y coste, y dejando un plan a 7, 30 y 90 días con la métrica que comprueba cada cambio.

## Un ejemplo

```text
Usa la skill de auditoría de entregabilidad.

Enviamos desde contacto@nuestrodominio.com, el mismo dominio
de la web. Te pego el SPF, el DKIM con su selector y el TXT
de _dmarc tal como salen de la consulta DNS.

Plataforma de envío con IP compartida, unos 8.000 correos al
mes a base propia, más 400 a la semana de prospección en frío
desde la misma herramienta.

Últimos 3 meses por campaña: enviados, entregados, rebotes
duros, blandos, quejas, bajas y aperturas. Te paso también
el texto de dos rebotes que se repiten mucho.

Van dos emails completos, con asunto, enlaces y pie.
```

Lo que devuelve es la tabla de autenticación con el estado de cada registro y su corrección, la lectura de las métricas con los rebotes duros separados de los blandos, los hallazgos ordenados por gravedad, los cambios concretos de cada email y el plan por fases.

## Cuándo no usarla

No publica nada. Te da el valor que debería tener cada registro, pero quien lo pone en el DNS es quien gestiona el dominio, y el formato exacto conviene confirmarlo en la documentación del proveedor de envío.

No sustituye a entender el problema de fondo si lo tuyo es prospección. Si el diagnóstico apunta a que estás escribiendo a quien no toca, el trabajo siguiente es otro: [limpiar y deduplicar la lista](/skills/limpiar-deduplicar-lista), o [decidir qué hacer con los contactos inactivos](/skills/reactivacion-contactos-inactivos) en vez de seguir enviándoles. Y si quieres el contexto de por qué el cold email acaba en spam, está [explicado aquí](/blog/entregabilidad-email-frio).

No resuelve la parte legal. Señala el riesgo de enviar a contactos sin origen claro, pero el consentimiento y la base legal se revisan con quien lleve ese asunto.

Y no promete resultados ni plazos de recuperación. Entrega la corrección y la métrica con la que vas a comprobar si ha funcionado.
