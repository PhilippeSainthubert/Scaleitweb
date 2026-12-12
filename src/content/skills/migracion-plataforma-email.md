---
title: "Cómo migrar de plataforma de email marketing: skill con plan"
description: "Skill que convierte el inventario de tus listas, flujos y plantillas en un plan para cambiar de herramienta de email, con calentamiento y controles previos."
nombre: "Plan de migración de plataforma de email"
tema: email
pubDate: 2026-12-12
necesita:
  - "Plataforma actual y plataforma nueva"
  - "Contactos desglosados por estado: suscrito, baja, rebote, queja"
  - "Campos personalizados, listas y etiquetas en uso"
  - "Flujos activos con su disparador y contactos dentro"
  - "Plantillas, formularios e integraciones que alimentan la herramienta"
  - "Dominio de envío y quién gestiona el DNS"
  - "Opcional: volumen, rebotes y quejas recientes, y última actividad por contacto"
entrega: "Un plan de migración por fases con inventario y criba, supresiones, mapa de datos, tareas con dependencias, calentamiento por segmentos, orden de reconstrucción de flujos y la lista de controles antes del corte."
herramientas: ["Mailchimp", "HubSpot", "ActiveCampaign", "Brevo"]
preguntas:
  - p: "¿Hay que calentar el dominio al cambiar de plataforma de email aunque el dominio sea el mismo?"
    r: "Conviene hacerlo, porque lo que cambia es la infraestructura desde la que sale el correo y los proveedores todavía no la asocian a tu remitente. La skill lo plantea por segmentos de actividad, empezando por los contactos más activos, y pide seguir las pautas que publique la plataforma nueva."
  - p: "¿Qué pasa con los contactos que están a mitad de un flujo cuando migro?"
    r: "Para cada flujo hay tres opciones: dejar que terminen en la herramienta antigua, importarlos en el paso equivalente de la nueva o reiniciarlos. La skill elige una por flujo según su duración y cuidando que nadie esté activo en el mismo flujo en las dos plataformas a la vez."
  - p: "¿Puedo importar todos mis contactos de golpe a la nueva herramienta?"
    r: "No es buena idea. Primero van las bajas, los rebotes y las quejas como suprimidos, después los activos y los inactivos al final, en un segmento separado. Importar todo junto es la forma habitual de volver a escribir a quien se dio de baja."
---

Migrar de plataforma de email marketing sin perder entregabilidad ni contactos exige hacer las cosas en un orden concreto: primero las bajas y los rebotes, después el modelo de datos y la autenticación, y solo al final los envíos, empezando por los contactos más activos. Esta skill convierte el inventario de tu herramienta actual (listas, campos, flujos, plantillas, formularios e integraciones) en ese plan por fases, con tareas, responsables, dependencias y los controles que hay que pasar antes del corte.

Compensa cuando vas a cambiar, por ejemplo, de Mailchimp a HubSpot, de ActiveCampaign a Brevo o al revés, y tienes una fecha límite de contrato, varios flujos en marcha y nadie que haya hecho una migración antes.

## Para qué sirve

Una migración de email casi nunca falla por la parte técnica del import. Falla por lo que nadie apuntó:

- Se exportan los suscritos y se olvidan las bajas, y el primer envío de la nueva herramienta llega a gente que pidió no recibir nada más.
- Se copian las listas tal cual, aunque la nueva plataforma organice los contactos de otra manera, y aparecen duplicados que además pueden encarecer el plan.
- Se reconstruye el nurturing antes que la confirmación del formulario, y durante unos días los leads de la web no reciben el recurso que pidieron.
- Un contacto queda activo en el mismo flujo en las dos herramientas y recibe cada email dos veces.
- Se envía a toda la base desde el primer día, inactivos incluidos, y los rebotes y quejas castigan al remitente justo cuando la infraestructura es nueva.
- Un formulario o un webhook olvidado sigue mandando contactos a la cuenta antigua durante semanas.

Si le pides a un asistente "un plan para migrar de Mailchimp a Brevo" con un prompt suelto, te devolverá una lista genérica de pasos y, con suerte, cifras de calentamiento que no salen de ningún sitio. No sabe qué flujos tienes, cuántos contactos hay dentro ni qué depende de qué.

## Cómo trabaja

La skill empieza por el inventario y la criba: decide qué se migra, qué se rehace y qué se deja atrás, porque migrar flujos muertos y plantillas viejas cuesta lo mismo que migrar lo útil. Después lleva las supresiones antes que nada, y separa a los contactos sin estado o sin origen conocido para que no entren como suscritos.

Luego traduce el modelo de datos al de la nueva herramienta, con atención a los campos que usan los flujos, y revisa la autenticación del dominio: SPF, DKIM y DMARC para la plataforma nueva sin retirar la de la antigua antes de tiempo. El calentamiento lo plantea por segmentos de actividad, con un criterio para avanzar y otro para parar, en lugar de un calendario de volúmenes inventado.

Los flujos se reconstruyen por orden de lo que se rompe si faltan: confirmaciones y avisos a ventas primero, nurturing después. Para cada uno decide qué pasa con los contactos que están dentro. Cierra con las pruebas previas, incluido un import de prueba con un contacto dado de baja para comprobar que queda suprimido, y con el plan del día del corte y la marcha atrás.

Ese orden no es caprichoso: cada fase depende de la anterior, y saltarse una suele obligar a deshacer trabajo de las siguientes.

## Un ejemplo

```text
Vamos a pasar de Mailchimp a HubSpot el mes que viene porque
se acaba el contrato. Somos una consultora de software industrial.
Te paso: export de contactos con su estado, la lista de 14 campos
personalizados, 6 flujos activos (bienvenida, descarga de guía,
webinar, nurturing de 8 emails, reactivación y aviso a ventas) con
los contactos que hay dentro de cada uno, 9 plantillas, 3 formularios
de la web y una integración con el CRM. Enviamos desde
nuestrodominio.com y el DNS lo lleva un proveedor externo.
```

La skill devolvería un resumen con el riesgo principal y la fecha de corte propuesta, la tabla de inventario con la decisión para cada elemento, cómo exportar e importar las bajas, rebotes y quejas, el mapa de campos, un plan de tareas por semanas con sus dependencias, la tabla de calentamiento por segmentos, el orden de los seis flujos con la opción elegida para quien está dentro y la lista de controles antes del primer envío. Al final, lo que hay que comprobar en HubSpot porque depende de la configuración de la cuenta.

## Cuándo no usarla

- Si todavía no has elegido herramienta: la skill no compara plataformas ni precios.
- Si el problema es que ya llegas a spam, empieza por la [auditoría de entregabilidad de email](/skills/auditoria-entregabilidad-email). Migrar no arregla una base sucia ni un dominio mal autenticado, solo cambia el sitio desde el que fallas.
- Si lo que cambias es el CRM entero y no solo la herramienta de email, necesitas un emparejamiento de propiedades más completo, como el del [mapa de campos para migrar de CRM](/skills/mapa-campos-migracion-crm).
- Si tus flujos tienen problemas de lógica, conviene arreglarlos antes y no copiarlos: para eso está la [revisión de flujos ya montados](/skills/revision-flujos-existentes).
- No toca la configuración de ninguna herramienta ni conoce las opciones de tu plan: describe qué hacer y qué comprobar, y la ejecución es tuya.
