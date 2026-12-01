---
title: "¿Cómo dar acceso a Google Tag Manager? Quién puede publicar"
description: "Se hace en Administrador > Gestión de usuarios, y hay dos niveles de permiso: cuenta y contenedor. El de Publicación es el que saca código a tu web."
pubDate: 2026-09-09
updatedDate: 2026-12-01
author: "Philippe Saint-Hubert"
cluster: "revops"
tags: ["Tag Manager", "medición", "onboarding", "permisos"]
---

Entra en **Administrador**, elige **Gestión de usuarios** en la columna Cuenta o en la columna Contenedor, escribe el correo y pulsa **Invitar**. Lo que importa no son esos clics, son los dos niveles de permiso que se asignan a la vez: el de contenedor llamado **Publicación** deja a esa persona sacar código a tu web en producción sin que nadie lo revise.

Esa es la única decisión real. El resto es rellenar un formulario.

## Los pasos para dar acceso a Google Tag Manager

Según la [ayuda oficial de Tag Manager sobre usuarios y permisos](https://support.google.com/tagmanager/answer/6107011?hl=es):

1. Selecciona **Administrador** (el enlace de la ayuda apunta a `tagmanager.google.com/#/admin/`).
2. Verás dos columnas, **Cuenta** y **Contenedor**. Elige el nivel:
   - **Gestión de usuarios** en la columna Cuenta, para dar de alta a alguien en la cuenta y de paso asignarle contenedores.
   - **Gestión de usuarios** en la columna Contenedor, si solo quieres darle un contenedor concreto.
3. Pulsa el icono de añadir y luego **Añadir usuarios**.
4. "Introduzca una o varias direcciones de correo". Se pueden invitar varias de golpe.
5. Elige los **Permisos de cuenta**. La opción **Usuario** viene marcada por defecto.
6. Elige los **Permisos de contenedor**. Ojo con esto: la ayuda marca este paso como *Opcional*, así que es el que más se salta.
7. Pulsa **Invitar**.

Dos detalles que ahorran el típico "no me llega nada". El primero, que "solo puede delegar el acceso a cuentas de Google": un correo corporativo que no esté registrado en Google no recibe nada. El segundo, que la invitación hay que aceptarla: la persona la ve en la pantalla de cuentas de Tag Manager y pulsa **Aceptar**.

## Qué permisos hay: los dos niveles

**A nivel de cuenta** solo hay dos opciones. **Usuario** permite "ver información básica de la cuenta". **Administrador** sirve para que el usuario "pueda crear contenedores y modificar los permisos de usuario de cuentas y contenedores".

**A nivel de contenedor** hay cinco, y son los que deciden quién toca tu web. Estos son los nombres y las descripciones tal como aparecen hoy en la ayuda en español:

| Permiso | Qué puede hacer | Cuándo tiene sentido |
|---|---|---|
| **Sin acceso** | "el usuario no podrá ver el contenedor que aparece en la cuenta" | Contenedores que no son de su proyecto |
| **Lectura** | Ver el contenedor y consultar etiquetas, activadores y variables, "pero no puede hacer cambios" | Auditorías, un externo que solo diagnostica |
| **Edición** | "crear espacios de trabajo y hacer cambios, pero no crear versiones o publicar" | Implementación con revisión por tu parte |
| **Permitido** | "crear versiones, espacios de trabajo y realizar cambios, pero no publicar" | Proveedor nuevo en los primeros despliegues |
| **Publicación** | "derechos plenos para crear versiones, espacios de trabajo, realizar cambios y publicar" | Relación rodada, agencia que mide y despliega |

Si buscas "Aprobar" en el desplegable y no lo encuentras, no estás ciego: la ayuda en español llama **Permitido** a ese nivel en la lista de permisos, y "aprobación" en el párrafo de arriba de la misma página. La propia página avisa de que "puede incluir contenido traducido con tecnología de IA", así que los rótulos no son estables. Lo que no cambia es el orden: Lectura, Edición, aprobación, Publicación.

## Qué permiso le doy a mi agencia

Depende de una sola pregunta: ¿quieres revisar lo que sale a producción, o te vale con que lo publiquen ellos?

- **Quieres revisar**: da **Edición** o **Permitido**. Tu proveedor prepara los cambios en un espacio de trabajo y tú publicas.
- **Confías y quieres velocidad**: da **Publicación**. Es lo que acaba haciendo casi todo el mundo, porque el ida y vuelta cansa.

Lo que casi nunca hace falta es **Administrador** de cuenta para alguien de fuera. Y esto no es opinión nuestra: en la misma página de ayuda, Google recomienda "Asegúrate también de que tu cuenta la gestione alguien de tu organización, no una agencia externa".

Nuestra posición: empieza en **Permitido** durante la implementación inicial y sube a **Publicación** cuando hayáis hecho dos o tres despliegues juntos. No es desconfianza, es que los primeros despliegues son donde se rompen las cosas.

## Por qué el permiso de aprobación no te da un flujo de revisión

Aquí hay una trampa que cuesta descubrir. El permiso de contenedor existe en todas las cuentas, pero el **flujo de aprobación** (pedir aprobación, elegir aprobador, la pestaña **Aprobaciones** con los botones Aprobar, Responder y Cancelar) solo está en Tag Manager 360. La [documentación de publicación, versiones y aprobaciones](https://support.google.com/tagmanager/answer/6107163?hl=es) lo dice sin rodeos: "Esta función solo está disponible en Google Tag Manager 360, que se incluye en Google Marketing Platform".

En una cuenta gratuita, dar **Edición** o **Permitido** no abre ninguna cola de revisión. Lo que hace es que esa persona deja los cambios en un espacio de trabajo y te avisa por Slack o por correo. El control existe, pero el aviso lo pones tú.

Y hay un segundo límite que estrangula ese flujo: las [áreas de trabajo](https://support.google.com/tagmanager/answer/7059647?hl=es). "Los clientes de Tag Manager 360 pueden crear un número ilimitado de áreas de trabajo. El resto de usuarios puede tener hasta tres áreas de trabajo simultáneas: una predeterminada y dos personalizadas". Si tienes a dos personas con cambios abiertos y nadie publica, el tercero se queda sin sitio. En cuenta gratuita, el modelo de "ellos editan, yo publico" funciona si publicas rápido, no si acumulas.

## Quién puede dejarte fuera de tu propia cuenta

Un administrador de cuenta puede modificar los permisos de los demás, y eso te incluye. Tag Manager pone dos barreras, y conviene conocerlas:

- "Tag Manager no permite eliminar a todos los administradores. Si intenta hacerlo, se producirá un error".
- "Si una cuenta o un contenedor no tienen ningún administrador, se eliminan automáticamente". Los usuarios que quedan con acceso de lectura tienen "30 días" para exportar su información de la papelera.

Por eso la propia ayuda pide "Asegúrese de que haya al menos dos cuentas de administrador activas". Que los dos administradores sean de tu empresa, no uno tuyo y uno de la agencia. Es la misma lógica que aplicamos al [dar acceso a Google Ads](/blog/dar-acceso-google-ads) y al [dar acceso a GA4](/blog/dar-acceso-google-analytics-4): la propiedad se queda dentro.

## Cómo sé quién publicó qué, y cómo vuelvo atrás

"Cada vez que se publica un contenedor, se registra una versión de este", y Tag Manager da "un historial de publicaciones en el que puede consultar cuándo se han publicado las versiones y quién lo ha hecho". Lo tienes en la sección **Versiones** del contenedor, mirando la columna **Publicada**.

Para deshacer, en **Versiones** > **Acciones** tienes "Configurar como la última versión", o "Publicar en" para sacar una versión concreta. La documentación lo plantea exactamente para el caso que te preocupa: "si alguien publica accidentalmente una versión de contenedor antes de estar lista para su producción, puede volver a una versión anterior y publicarla".

Traducción práctica: quitar el acceso a alguien no revierte nada de lo que publicó. Si quieres deshacer, es el historial de versiones.

## Los fallos habituales

**Dar acceso de cuenta y olvidar el contenedor.** El paso de permisos de contenedor es opcional en el formulario de invitación, y se salta solo. Para usuarios gestionados por Google Marketing Platform la ayuda lo deja escrito: quien tiene permiso **Usuario** a nivel de cuenta "no hereda ningún permiso de contenedor" y un administrador tiene que asignarlos uno a uno.

**Tener varios contenedores y dar el que no es.** Web, AMP, iOS, Android y el de servidor son contenedores distintos. Comprueba el ID antes de invitar.

**Confundir Tag Manager con Analytics.** GTM despliega la medición, GA4 la recoge. Son dos productos con dos permisos distintos, igual que [Search Console](/blog/dar-acceso-search-console).

**No revisar nunca la lista.** Una vez al trimestre, entra en Gestión de usuarios de cada contenedor y quita a quien ya no trabaja contigo. Vas a encontrar a la agencia de hace dos años.

**Acumular etiquetas que nadie reclama.** Es donde más deuda silenciosa se junta: contenedores con decenas de etiquetas, la mitad de proveedores que ya no están, disparándose en cada carga. Cuando entramos en un contenedor nuevo, el primer entregable es el inventario de qué hay, qué dispara y qué se puede apagar.

En [Scale It](/servicios/revops-crm) pedimos el permiso de aprobación al empezar y publicamos nosotros cuando ya nos conoces. Si quieres que miremos qué llevas cargando en el contenedor, [media hora y te lo decimos](/#contacto).

## Preguntas frecuentes

**¿Cómo doy acceso a Google Tag Manager a mi agencia?**
En **Administrador** > **Gestión de usuarios** de la columna Contenedor, añades su correo de Google y le asignas el permiso de contenedor. Si va a desplegar y publicar, **Publicación**; si quieres revisar tú, **Edición** o **Permitido**.

**¿Qué permiso de Tag Manager hace falta para publicar?**
El permiso de contenedor **Publicación**. **Edición** permite cambiar cosas pero no crear versiones ni publicar, y el nivel de aprobación permite crear versiones pero tampoco publicar.

**¿Puedo quitar el acceso a mitad de un proyecto?**
Sí, desde Gestión de usuarios con la opción **Eliminar**. Lo que ya publicaron sigue en vivo: para deshacerlo tienes que volver a una versión anterior.

**¿El contenedor de servidor va aparte y cuánto cuesta?**
Va aparte: se crea como contenedor nuevo eligiendo **Server** como plataforma de destino, con sus propios permisos. Corre en Cloud Run y sí tiene coste: la [guía de configuración de Cloud Run](https://developers.google.com/tag-platform/tag-manager/server-side/cloud-run-setup-guide) cifra cada servidor en "approximately $45 /month (USD)" y recomienda "a minimum of 2 instances". Si estás valorándolo, aquí explicamos [cuándo hacen falta las conversiones desde servidor en B2B](/blog/conversiones-desde-servidor-b2b).

**¿Necesita mi agencia de paid acceso a Tag Manager?**
Sí, si va a implementar las conversiones. Y también va a necesitar acceso a Google Ads, que son permisos distintos.
