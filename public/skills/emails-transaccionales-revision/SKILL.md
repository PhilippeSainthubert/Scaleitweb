---
name: emails-transaccionales-revision
description: Revisa los textos de los emails automáticos de un producto (alta, verificación, factura, pago fallido, aviso de uso, cambio de contraseña) y devuelve una versión reescrita de cada uno con asunto, preencabezado, cuerpo, botón y versión en texto plano. Cuida que cada email cumpla primero su función, conserva intactas las variables de la plantilla y decide en qué emails cabe un bloque comercial y en cuáles no. Úsala cuando pidan revisar emails transaccionales, mejorar plantillas de emails automáticos, reescribir el email de bienvenida o de factura, revisar el tono de las notificaciones del producto o aprovechar los emails transaccionales para vender más.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/emails-transaccionales-revision
---

# Revisión de emails transaccionales

Esta skill entrega una versión revisada de cada email automático del producto, lista para pegar en la plantilla, con el motivo de cada cambio. No diseña el HTML, no configura la plataforma de envío y no diagnostica la entregabilidad del dominio.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. El texto actual de cada email: asunto, preencabezado si lo hay, cuerpo y texto del botón. Mejor copiado tal cual de la plantilla, con sus variables (`{{nombre}}`, `{first_name}`, `%AMOUNT%` o la sintaxis que use).
2. Para cada email, qué lo dispara y quién lo recibe. Por ejemplo: "se envía al crear la cuenta, al usuario que se registra".
3. Qué vende el producto y a quién, en una frase.
4. Idioma y trato: tú o usted.

Opcional y muy útil: guía de tono o textos que representen la voz, variables disponibles en cada plantilla, métricas o tickets de soporte que genera cada email, si hay consentimiento para comunicaciones comerciales y qué admite la plataforma (texto plano, condicionales, preencabezado).

Si falta el disparador de un email, dedúcelo del texto y márcalo como "supuesto". No inventes variables: usa solo las del texto original y propón las que harían falta en una lista aparte. Si no hay guía de tono, deduce la voz de los propios emails y dilo.

## Proceso

### Paso 1. Inventario y función de cada email

Haz una tabla con cada email: nombre, disparador, destinatario y la única cosa que tiene que conseguir. Ejemplos de función: "que el usuario confirme su email", "que sepa cuánto se le ha cobrado y dónde descargar la factura", "que restablezca la contraseña o avise si no fue él".

Después clasifica cada email en una de tres categorías, porque de eso depende todo lo demás:

- **Seguridad**: verificación, restablecimiento de contraseña, código de acceso, aviso de inicio de sesión, cambio de email o de método de pago.
- **Cuenta y cobro**: factura, recibo, pago fallido, renovación, cancelación.
- **Producto**: bienvenida, aviso de uso o límite, invitación de un compañero, resumen de actividad, fin de prueba.

Error típico: escribir la bienvenida seca y sin siguiente paso, como si fuera de seguridad, o llenar el de restablecer contraseña de novedades, como si fuera de producto.

### Paso 2. Lo que no se puede romper

Antes de reescribir, lista para cada email los elementos obligatorios:

- El dato o la acción principal: enlace, código, importe, fecha, número de factura.
- La caducidad del enlace o del código, si la tiene.
- Qué hacer si el usuario no hizo esa acción ("si no has pedido este cambio...").
- Cómo contactar con soporte.
- Los textos legales que ya incluya la plantilla. No los reescribas ni los quites: si te parecen mejorables, dilo en "Pendiente de verificar" y que lo valide quien lleve la parte legal.

Copia todas las variables exactamente como están, con su sintaxis. Para cada una, piensa qué pasa si llega vacía: "Hola {{nombre}}," se convierte en "Hola ,". Si la plataforma admite condicionales, propón un valor por defecto; si no lo sabes, escribe un saludo que funcione con o sin nombre. Revisa también plurales y concordancias que dependan de una variable ("1 usuarios").

### Paso 3. Asunto y preencabezado

El asunto de un email transaccional se lee para saber qué ha pasado, no para decidir si abrir. Reglas:

- Di el hecho y, si existe, el dato clave: "Tu factura de noviembre: {{importe}}" mejor que "Novedades en tu cuenta".
- Que se reconozca el producto, en el asunto o en el nombre del remitente. Si no sabes cuál es el remitente, pregúntalo o márcalo como pendiente.
- En emails de seguridad, nada de urgencia artificial, mayúsculas o signos de exclamación: se parecen a un intento de suplantación.
- Sin emojis ni juegos de palabras en seguridad y cobro. En producto, solo si la marca ya los usa.
- El preencabezado completa el asunto, no lo repite. Si la plantilla no tiene, propónlo y que se compruebe si la plataforma lo admite.

### Paso 4. Cuerpo: lo importante en la primera línea

Reescribe cada cuerpo con este orden:

1. Qué ha pasado, en una frase.
2. Qué tiene que hacer el usuario, si tiene que hacer algo, y hasta cuándo.
3. El botón, con un verbo que diga lo que pasa al pulsarlo: "Restablecer contraseña", "Descargar factura". Nunca "Haz clic aquí".
4. El enlace en texto plano debajo del botón, para quien no ve botones.
5. Qué hacer si algo no cuadra y cómo contactar.

Señales de que un cuerpo necesita trabajo: la acción principal aparece después del tercer párrafo, hay dos botones con el mismo peso, el usuario no sabe si tiene que hacer algo, o el email remite a "no responder" sin ofrecer otro canal.

Tono: la claridad va antes que la personalidad. En seguridad y pago fallido, frases cortas, neutras y sin humor. En pago fallido, sin culpar al usuario: di qué ha fallado si se sabe, qué pasará y cuándo, y cómo arreglarlo. En bienvenida y producto, la voz de la marca puede notarse más.

Seguridad en el texto: nunca pidas la contraseña ni datos de pago por email, no uses acortadores de enlaces y que el texto visible de un enlace no muestre un dominio distinto del real.

### Paso 5. Dónde cabe lo comercial

Decide email por email con esta regla:

- **Seguridad**: ningún contenido comercial. Ni novedades, ni banners, ni redes sociales.
- **Pago fallido y cancelación**: solo lo que ayude a resolver o a quedarse. Ofrecer un plan más barato en una cancelación puede encajar; anunciar una funcionalidad nueva, no.
- **Factura y renovación**: como mucho un bloque breve y relacionado con lo que paga (por ejemplo, qué ha usado ese mes), debajo de la información principal.
- **Bienvenida**: la oportunidad es la activación, no la venta. El siguiente paso que acerca al usuario al valor del producto.
- **Aviso de uso o límite y fin de prueba**: aquí una propuesta de cambio de plan es la respuesta natural al aviso, y puede ser la acción principal.

Cuando metas un bloque comercial: uno solo, debajo de la acción principal, con menos peso visual y relacionado con el momento del usuario. Si el destinatario no ha dado consentimiento para comunicaciones comerciales, avisa de que un contenido promocional dentro de un email transaccional puede tratarse como comunicación comercial y que lo valide quien lleve la parte legal antes de publicarlo. No des una conclusión legal tú.

### Paso 6. Coherencia entre emails

Revisa el conjunto: mismo trato, nombres de producto, pantallas y planes, firma y canal de soporte en todos. Si dos emails llaman distinto a lo mismo ("panel", "dashboard"), elige uno y señala que debe coincidir con lo que se ve en la aplicación.

## Qué entregas

1. **Inventario**: tabla con email, categoría, disparador, destinatario, función y nivel de cambio (menor, medio, reescritura).
2. **Por cada email**, en este orden:
   - Diagnóstico en tres líneas como máximo.
   - Versión revisada: remitente sugerido si procede, asunto, preencabezado, cuerpo, texto del botón y versión en texto plano.
   - Tabla de cambios con columnas: elemento, antes, después, motivo.
   - Variables usadas y qué pasa si llegan vacías.
3. **Bloques comerciales**: tabla con email, si lleva bloque o no, qué propone y por qué.
4. **Coherencia**: términos unificados y diferencias encontradas entre emails.
5. **Pendiente de verificar**: todo lo que depende de la plataforma, de la aplicación o de la parte legal, y las variables nuevas que harían falta.

## Reglas

- No inventes datos del producto: plazos de caducidad, importes, nombres de planes, horarios de soporte o pantallas. Si el texto revisado los necesita y no los tienes, deja un hueco visible como `[CADUCIDAD DEL ENLACE]` y añádelo a pendientes.
- No cambies, renombres ni inventes variables. Las nuevas van como propuesta aparte.
- No quites información que el email original daba, aunque parezca sobrar, sin decirlo en la tabla de cambios.
- No prometas mejoras de apertura, clics o ventas. Si propones medir algo, di qué métrica mirar.
- No afirmes cómo funciona la plataforma de envío: lo que dependa de ella, que el usuario lo compruebe.
- Marca como "supuesto" todo lo deducido (disparadores, destinatarios, voz de la marca) y como "pendiente de verificar" lo que necesite confirmación de otra persona.
