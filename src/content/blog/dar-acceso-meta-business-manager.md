---
title: "¿Cómo dar acceso a tu Meta Business Manager a una agencia?"
description: "Los pasos para dar acceso de socio en Meta, qué activos se comparten uno a uno, qué permiso toca en cada uno y cómo retirarlo cuando quieras."
pubDate: 2026-12-02
author: "Philippe Saint-Hubert"
cluster: "paid"
tags: ["Meta Ads", "permisos", "onboarding", "B2B"]
---

Se da como socio: le pides a la agencia el ID de su portafolio empresarial, entras en la configuración de tu negocio y le asignas los activos uno a uno con el permiso mínimo que necesita para trabajar. No se hace dando de alta a sus empleados como usuarios de tu portafolio, y mucho menos compartiendo tu contraseña de Facebook.

Abajo tienes el orden en que conviene repartir cada activo, qué permiso le toca a cada uno y cómo quitarlo cuando se acabe la relación.

## ¿Qué le tengo que pedir a la agencia antes de empezar?

El ID de su portafolio empresarial. Es un número largo, es público para ti y no da acceso a nada por sí solo. Meta lo pone como paso cero en la guía donde documenta el flujo de socios: "Ask the partner for their business portfolio ID. You will need this ID to complete the remaining steps" ([Meta, compartir cuentas con un socio](https://developers.facebook.com/documentation/business-messaging/whatsapp/whatsapp-business-accounts/)).

Si lo que te piden es el correo de un empleado suyo para añadirlo como usuario de tu portafolio, para y pregunta por qué. Con la relación de socio, el acceso queda atado a la empresa, no a una persona: cuando ese empleado se va, no se lleva nada y no tienes que rehacer permisos.

## ¿Cuáles son los pasos para dar acceso a un socio?

Estos son los pasos tal como los publica Meta en la guía citada arriba, que está escrita para cuentas de WhatsApp pero describe el panel de socios del portafolio:

1. "Sign into Meta Business Suite. Use the top-left dropdown menu to select the business portfolio if you have multiple portfolios".
2. Abre el panel del tipo de activo que vas a compartir, dentro de "Settings (gear icon) > Accounts".
3. "In the list, select the account you want to share, or click its Details link".
4. "In the details overlay that appears to the right, click the Assign partner button".
5. "In the overlay that appears, enter the partner's business portfolio ID and use the toggles to define which permissions to grant to the partner, then click the Assign button".

Para añadir más activos a un socio que ya existe, Meta remite a otro panel: "Navigate to the Settings (gear icon) > Users > Partners panel". Ahí es donde vive la lista de socios de tu portafolio, y donde vas a mirar el día que quieras saber quién tiene acceso a qué.

## ¿Qué activos hay que compartir y en qué orden?

El error de bulto es compartir la cuenta publicitaria y dar por hecho que el resto va dentro. En Meta cada activo se comparte por separado.

| Orden | Activo | Para qué lo necesita | Si no lo compartes |
|---|---|---|---|
| 1 | Cuenta publicitaria | Crear, editar y medir campañas | No puede hacer nada |
| 2 | Conjunto de datos (el píxel) | Optimizar a conversiones y construir públicos | Campañas a ciegas, optimizadas a clics |
| 3 | Página de Facebook | Es la identidad que firma los anuncios | No puede publicar ni asociar la página |
| 4 | Cuenta de Instagram | Anuncios con tu perfil de Instagram | No puede usar tu perfil en los anuncios |
| 5 | Acceso a los leads | Descargar o sincronizar los formularios instantáneos | Los leads se quedan dentro de Meta |

El método de pago no se comparte y no hace falta que lo hagas. Se queda en tu cuenta publicitaria, a tu nombre.

## ¿Qué permiso le doy en la cuenta publicitaria?

Hay tres niveles, y la [documentación de Meta sobre cuentas publicitarias](https://developers.facebook.com/docs/marketing-api/business-asset-management/guides/ad-accounts) los describe así, con su constante de API:

| Nombre | Constante | Qué permite |
|---|---|---|
| Solo informes | `['ANALYZE']` | "Se pueden ver datos sobre el rendimiento de los anuncios" |
| Usuario general | `['ADVERTISE', 'ANALYZE']` | "Se pueden ver y editar anuncios y crear anuncios con el método de pago asociado a la cuenta publicitaria. No se puede establecer nada en el nivel de cuenta publicitaria, como el propio método de pago" |
| Administrador | `['MANAGE', 'ADVERTISE', 'ANALYZE']` | "Se pueden administrar todos los aspectos de las campañas, los informes, la facturación y los permisos de la cuenta publicitaria" |

Para una agencia que gestiona tus campañas, **usuario general** es el nivel correcto: puede montar, lanzar y optimizar, y la propia documentación te quita el miedo principal, porque con ese permiso no se toca nada a nivel de cuenta, incluido el método de pago.

Deja **administrador** para alguien de tu empresa. Es el único nivel que reparte permisos.

**Solo informes** es el que se le da a quien audita sin tocar: un consultor externo, un socio, o un agente de IA que te prepara el reporte semanal, como el de [reporting de campañas](/blog/agente-ia-reporting-campanas).

## ¿Y en la página de Facebook?

La [documentación de páginas](https://developers.facebook.com/docs/marketing-api/business-asset-management/guides/pages) define cinco combinaciones de tareas:

| Rol | Constantes | Qué permite |
|---|---|---|
| Administrador | `['MANAGE', 'CREATE_CONTENT', 'MODERATE', 'ADVERTISE', 'ANALYZE']` | "Puede administrar los roles de administrador, enviar mensajes y publicar en nombre de la página, crear anuncios y ver informes" |
| Editor | `['CREATE_CONTENT', 'MODERATE', 'ADVERTISE', 'ANALYZE']` | "Puede editar la página, enviar mensajes y publicar en nombre de la página, crear anuncios y ver informes" |
| Moderador | `['MODERATE', 'ADVERTISE', 'ANALYZE']` | "Puede responder a comentarios en la página y eliminarlos, enviar mensajes en nombre de la página, crear anuncios y ver informes" |
| Anunciante | `['ADVERTISE', 'ANALYZE']` | "Puede crear anuncios para la página y ver insights" |
| Analista | `['ANALYZE']` | "Puede ver informes" |

Si la agencia solo lleva los anuncios, **anunciante** le basta. Si además publica contenido orgánico o responde mensajes, **editor**. Administrador de página a una empresa externa, nunca: es el que gestiona los roles de los demás.

## El permiso que más se olvida: el conjunto de datos

Es el que convierte una campaña en algo medible, y es el que casi nadie comparte a la primera. Meta lo dice sin rodeos en su guía de compartir el píxel: "Puede haber distintos casos de uso en los que las empresas deban acceder a un conjunto de datos del píxel de una empresa en otra empresa (normalmente una agencia)".

Las tareas que puedes asignar son `ANALYZE`, `UPLOAD`, `ADVERTISE` y `EDIT`, y según la [documentación de compartir el píxel](https://developers.facebook.com/docs/business-management-apis/business-asset-management/guides/business-pixel-sharing/) sirven para ver y analizar, para "subir datos de conversiones en el sitio web a este conjunto de datos", para "conectar cuentas publicitarias a este conjunto de datos" y para administrar la configuración. `EDIT` no lo asignas sin trámite: la misma página avisa de que "Actualmente, el acceso de tipo EDIT está restringido; contacta con tu representante de Meta para añadir la aplicación a la lista de permitidos".

En B2B la que importa de verdad es `UPLOAD`. Es la que permite devolver a Meta lo que pasa después del formulario, que es la diferencia entre optimizar a leads y optimizar a oportunidades reales. Por qué eso cambia la cuenta entera está en [conversiones desde servidor](/blog/conversiones-desde-servidor-b2b), y el orden de trabajo completo, en [cómo optimizar campañas de Meta Ads en B2B](/blog/optimizar-campanas-meta-ads-b2b).

## Los leads de los formularios van por otro sitio

Si usas formularios instantáneos, el acceso a los leads se gestiona aparte, en el Leads Access Manager. Meta lo explica en la [guía de recuperación de leads](https://developers.facebook.com/docs/marketing-api/guides/lead-ads/retrieving): "if the Page admin did not customize leads and has not granted access permission with the Leads Access Manager, then all Page admins will have leads access permission", y si un administrador del negocio personaliza esos permisos, entonces el acceso depende de esa configuración.

Traducido: en cuanto alguien toca ese panel, el acceso a los leads deja de ir implícito en el rol de página. Comprueba que tu agencia, tu CRM o tu integración lo tienen asignado antes de gastar un euro en formularios, y mejor aún, que los leads ni se descarguen a mano: [que entren solos en el CRM](/blog/conectar-crm-con-plataformas).

## ¿Quién debe ser el propietario de la cuenta publicitaria?

Tú. En el modelo de Meta cada activo tiene un propietario y unos socios, y la [guía de funciones entre empresas](https://developers.facebook.com/docs/marketing-api/business-asset-management/guides/business-to-business) es explícita: "el acceso a dicho activo solo se puede conceder si la empresa es la propietaria (`OWNER`) del activo". Y la documentación de cuentas publicitarias que enlazo más arriba lo remata: "`access_type` define si tu empresa actúa como `OWNER` o `AGENCY` de la cuenta publicitaria".

Si tu agencia crea la cuenta dentro de su portafolio, tú entras como socio en tu propia cuenta. Y hay un escenario peor: Meta documenta una [solución de Business Manager de dos niveles](https://developers.facebook.com/docs/business-management-apis/2tier-bm-solution) para quien gestiona muchas cuentas pequeñas, en la que "la cuenta de Business Manager principal paga la actividad publicitaria de las cuentas de Business Manager secundarias y factura a sus clientes por separado". Si acabas ahí, ni eres propietario ni tienes la facturación a tu nombre.

Diez minutos de prevención: crea tú el portafolio y la cuenta publicitaria, con un correo de tu empresa, y después añade a la agencia como socio. Es el mismo criterio que en [dar acceso a Google Ads](/blog/dar-acceso-google-ads) y en [dar acceso a LinkedIn Campaign Manager](/blog/dar-acceso-linkedin-campaign-manager).

## ¿Cómo le quito el acceso a la agencia?

Desde el panel de socios, el mismo "Settings (gear icon) > Users > Partners" donde lo diste. Puedes quitarle un activo suelto o retirar al socio entero, que corta todo de golpe. Por API es un `DELETE` sobre `act_<AD_ACCOUNT_ID>/agencies` pasando el `business` de la agencia, y con el píxel el equivalente, `Delete <adspixel>/agencies?business=<agency_business_id>`.

No necesitas su permiso ni su colaboración, y tus campañas, tu histórico y tus públicos se quedan donde están: son activos de tu portafolio.

Revísalo una vez al trimestre. En esa lista suele haber fósiles de dos agencias atrás.

## Los errores que más se repiten en B2B

**Dar control total en vez de acceso parcial.** Es lo que sale por defecto cuando vas rápido con los interruptores. Asigna solo la tarea que la agencia necesita para su trabajo.

**Añadir a la agencia como usuario del portafolio.** Un administrador de portafolio, según la [guía de Business Manager de Meta](https://developers.facebook.com/docs/marketing-api/business-manager/get-started), "puede controlar todos los aspectos de la empresa, incluidas la modificación o eliminación de la cuenta". Eso no se le da a un proveedor: el sitio de una agencia es la pestaña de socios.

**Compartir la contraseña.** Rompe la verificación en dos pasos, borra el rastro de quién hizo qué y te obliga a cambiarla el día que la relación termina.

**Compartir la cuenta publicitaria y nada más.** Sin conjunto de datos no hay optimización a conversiones, sin página no hay anuncio y sin acceso a los leads los formularios no llegan a ninguna parte.

**Tener un solo administrador en el portafolio.** El día que esa persona se va de la empresa o pierde la cuenta, el portafolio se queda sin quien reparta permisos. Que sean dos, las dos de tu empresa.

## ¿Qué ha cambiado en el último año?

Solo lo confirmado por fuente oficial, y poco: el reparto de accesos en Meta es de lo más estable que hay.

| Cambio | Qué implica para ti | Fuente |
|---|---|---|
| En la documentación de Meta, Business Manager se llama portafolio empresarial: "business portfolios were formerly known as Business Managers" | Si buscas Business Manager y no lo encuentras, es eso. El panel de socios es el mismo | [Meta, identificadores de usuario por negocio](https://developers.facebook.com/documentation/business-messaging/whatsapp/business-scoped-user-ids/) |
| La versión 27 de la Marketing API salió el 4 de noviembre de 2026 | Si una herramienta de tu agencia apunta a una versión antigua, tiene fecha de caducidad | [Changelog de la Graph API](https://developers.facebook.com/docs/graph-api/changelog/) |

## Preguntas frecuentes

**¿Cómo doy acceso a mi Business Manager a una agencia sin perder el control?**
Añadiéndola como socio con su ID de portafolio y asignándole cada activo con acceso parcial: usuario general en la cuenta publicitaria, anunciante en la página y las tareas que necesite en el conjunto de datos. Tú sigues siendo el propietario de todo.

**¿La agencia necesita mi contraseña de Facebook?**
No. Ni la contraseña ni tu usuario personal. Si te la piden, es señal de que no saben trabajar con el panel de socios.

**¿Qué pasa con mis campañas si cambio de agencia?**
Nada, si la cuenta publicitaria es tuya. Retiras al socio y el histórico, los públicos y el conjunto de datos siguen en tu portafolio. El problema aparece cuando la cuenta la creó la agencia dentro del suyo.

**¿Puedo dar acceso solo a los informes?**
Sí, con la tarea `ANALYZE` en la cuenta publicitaria: "Se pueden ver datos sobre el rendimiento de los anuncios" y nada más. Es lo que se da para una auditoría previa a contratar.

**¿Por qué mi agencia dice que no ve el píxel?**
Porque el conjunto de datos se comparte aparte de la cuenta publicitaria. Es el olvido más común de todo este proceso y el que deja las campañas optimizando a clics.

## Lo que esto dice del proveedor

Que te pidan acceso de socio con permisos por activo, y que te expliquen que puedes cortarlo cuando quieras, es buena señal. Que te pidan crear la cuenta publicitaria dentro de su portafolio, no.

En [Scale It](/servicios/paid) trabajamos como socio sobre activos que son tuyos y con la facturación a tu nombre, y lo primero que miramos con el acceso puesto es el conjunto de datos, no las pujas. Si quieres que revisemos quién tiene acceso a tu portafolio ahora mismo, [media hora y te lo contamos](/#contacto).
