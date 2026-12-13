---
title: "Plantillas de emails transaccionales en español: skill de revisión"
description: "Skill que revisa los emails automáticos de tu producto (alta, factura, aviso, contraseña) y los reescribe con asunto, tono claro y venta solo donde encaja."
nombre: "Revisión de emails transaccionales"
tema: email
pubDate: 2026-12-13
necesita:
  - "El texto actual de cada email, con sus variables"
  - "Qué dispara cada email y quién lo recibe"
  - "Qué vende el producto y a quién"
  - "Trato de tú o de usted"
  - "Guía de tono o textos de referencia, si los hay"
entrega: "Una versión revisada de cada email con asunto, preencabezado, cuerpo, botón y texto plano, la tabla de cambios con su motivo y la decisión de en qué emails cabe un bloque comercial."
herramientas: ["textos actuales de la app", "plataforma transaccional"]
preguntas:
  - p: "¿Se puede meter publicidad en un email transaccional?"
    r: "Depende del email. La skill no pone nada comercial en los de seguridad, como el cambio de contraseña, y en el resto como mucho un bloque relacionado con el momento del usuario. Si no tienes consentimiento para comunicaciones comerciales, te avisa de que lo valide quien lleve la parte legal antes de publicarlo."
  - p: "¿La skill cambia las variables de mis plantillas?"
    r: "No. Copia las variables tal cual, con su sintaxis, y revisa qué pasa si llegan vacías. Si hace falta una variable que no existe, la propone en una lista aparte para que desarrollo la cree."
  - p: "¿Sirve para emails en inglés?"
    r: "Trabaja en el idioma que le indiques, pero sus criterios de tono y trato están pensados para el español. Para adaptar unos emails ya revisados de un idioma a otro conviene una revisión de adaptación aparte."
---

Si buscas plantillas de emails transaccionales en español, esta skill hace algo más útil que darte unas genéricas: toma los textos reales de los emails automáticos de tu producto (alta, verificación, factura, pago fallido, aviso de uso, cambio de contraseña) y los devuelve reescritos, con asunto, preencabezado, cuerpo, botón y versión en texto plano. Mantiene tus variables intactas, cuida que cada email cumpla su función antes que nada y decide en cuáles cabe un mensaje comercial.

Compensa cuando los emails del producto los escribió un desarrollador con prisa hace años, cuando cada uno suena de una manera, cuando soporte recibe preguntas que el email debería haber resuelto o cuando quieres aprovecharlos para activar o ampliar cuentas sin convertirlos en un boletín.

## Para qué sirve

Los emails transaccionales responden a algo que el usuario acaba de hacer, así que suele estar atento a ellos. Por eso un texto confuso sale caro: el usuario no encuentra el enlace, no sabe si tiene que hacer algo o no reconoce el remitente y piensa que es un intento de suplantación.

Hecho a mano o con un prompt suelto, suele salir mal de cuatro formas. Se reescribe el texto y se rompen las variables, o se cambia `{{nombre}}` por otra sintaxis que la plataforma no entiende. Se mejora el tono a costa de la claridad, con un email de restablecer contraseña lleno de entusiasmo. Se mete publicidad en todos por igual, incluidos los de seguridad. Y se revisa cada email por separado, de modo que uno habla de "panel", otro de "dashboard" y un tercero firma con un canal de soporte distinto.

## Cómo trabaja

La skill sigue un orden que pone la función por delante del estilo:

1. **Inventario y categoría.** Cada email se clasifica en seguridad, cuenta y cobro, o producto, y se escribe en una frase qué tiene que conseguir. De esa categoría depende el tono y si admite algo comercial.
2. **Lo que no se puede romper.** Antes de tocar nada, lista el dato o la acción principal, la caducidad, qué hacer si el usuario no hizo esa acción, el contacto de soporte, los textos legales y las variables, con lo que pasa si llegan vacías.
3. **Asunto y preencabezado.** El asunto dice qué ha pasado y, si existe, el dato clave. Sin urgencia artificial en los de seguridad.
4. **Cuerpo.** Qué ha pasado en la primera línea, qué hacer y hasta cuándo, un botón con un verbo claro, el enlace en texto plano y la salida si algo no cuadra.
5. **Dónde cabe lo comercial.** Nada en seguridad, solo lo que ayude a resolver en pago fallido y cancelación, un bloque breve en factura, activación en bienvenida y cambio de plan donde es la respuesta natural, como en un aviso de límite.
6. **Coherencia.** Mismo trato, mismos nombres de planes y pantallas y mismo canal de soporte en todos.

El orden importa porque lo comercial y el tono son lo último que se decide: si se empieza por ahí, es fácil perder por el camino la caducidad del enlace o el aviso de "si no has sido tú".

Cuando la revisión toca el email de bienvenida, la skill se centra en el primer paso de activación. Si lo que necesitas es la serie completa de emails de los primeros días, la [secuencia de onboarding por email](/skills/secuencia-onboarding-saas) se encarga de eso.

## Un ejemplo

```text
Revisa los emails automáticos de nuestra app. Somos un software de
facturación para despachos profesionales, tratamos de tú.
Te paso cinco: bienvenida (al registrarse), verificación de email,
restablecer contraseña, factura mensual y aviso de que se acerca al
límite de documentos del plan. Van con sus variables tal cual están
en la plataforma. No sé si tenemos consentimiento comercial de todos.
```

La skill devuelve el inventario con la categoría y la función de cada email, y luego, uno a uno, un diagnóstico breve, la versión revisada lista para pegar, la tabla de cambios con antes, después y motivo, y las variables con su comportamiento si llegan vacías. En este caso dejaría sin contenido comercial la verificación y la contraseña, propondría un cambio de plan como acción principal en el aviso de límite y señalaría como pendiente de validar con la parte legal cualquier bloque promocional, porque no hay consentimiento confirmado. Donde falta un dato del producto, como la caducidad del enlace, deja un hueco visible en lugar de inventarlo.

## Cuándo no usarla

- Si tus emails no llegan o caen en spam. Eso es un problema de dominio y reputación, no de texto: empieza por la [auditoría de entregabilidad de email](/skills/auditoria-entregabilidad-email).
- Si buscas el diseño HTML o la maquetación. La skill trabaja el texto y su orden, no el código de la plantilla.
- Si necesitas una revisión legal de los textos. La skill no reescribe avisos legales ni dictamina si un contenido es comercial; lo señala para que lo valide quien corresponda. Para la base legal de tus envíos de marketing, mira la skill de [consentimiento y textos legales de email](/skills/consentimiento-rgpd-email).
- Si lo que quieres revisar son newsletters o campañas. Ahí la lógica es otra: el email tiene que ganarse la apertura y no responde a una acción del usuario.
