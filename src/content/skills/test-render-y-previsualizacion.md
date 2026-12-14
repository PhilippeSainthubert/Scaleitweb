---
title: "Revisar un email antes de enviarlo: skill de render y vista previa"
description: "Cómo revisar un email antes de enviarlo: una skill que audita imágenes, vista previa, modo oscuro, móvil y accesibilidad y da la corrección de cada fallo."
nombre: "Checklist de render y previsualización"
tema: email
pubDate: 2026-12-14
necesita:
  - "El HTML del email o el texto con capturas"
  - "Asunto y texto de vista previa"
  - "El tipo de envío"
  - "Qué clientes de correo usa la audiencia, si lo sabes"
  - "Capturas de previsualización en claro y oscuro, opcional"
entrega: "Un veredicto de envío y una tabla de hallazgos ordenada por gravedad, con la corrección de cada uno, los fragmentos de código arreglados y la lista de lo que hay que comprobar en la herramienta de previsualización."
herramientas: ["HTML del email", "Editor de la plataforma de email", "Herramienta de previsualización"]
preguntas:
  - p: "¿Puede la IA ver cómo queda mi email en Outlook o en Gmail?"
    r: "No, a menos que le pases las capturas. Con el código detecta los riesgos, y la skill los marca como pendientes de comprobar en un envío de prueba o en una herramienta de previsualización, en vez de darlos por vistos."
  - p: "¿Sirve si diseño los emails con el editor visual y no toco código?"
    r: "Sí. Puedes exportar el HTML si la plataforma lo permite o pasar el texto con capturas de escritorio y móvil. Las correcciones se dan en términos del bloque del editor cuando no hay código."
  - p: "¿Qué es el preheader y por qué importa?"
    r: "Es el texto que la bandeja muestra junto al asunto. Si no lo defines, el cliente coge las primeras palabras del cuerpo, que suelen ser 'Ver en el navegador' o el texto alternativo del logo."
---

Para revisar un email antes de enviarlo, esta skill lee su HTML o su texto con capturas y devuelve un informe de lo que se rompe: imágenes bloqueadas, texto de vista previa, modo oscuro, versión móvil, accesibilidad, enlaces y variables de personalización. Cada hallazgo lleva su gravedad y la corrección concreta, y lo que no se puede ver desde el código queda en una lista para comprobar en la previsualización.

Compensa antes de enviar una newsletter o una campaña a toda la base, al estrenar una plantilla que van a heredar muchos envíos y cuando alguien avisa de que "en Outlook se ve raro" y nadie sabe por qué.

## Para qué sirve

Un email no se ve igual en todas partes. Cada cliente de correo interpreta el HTML a su manera, unos bloquean las imágenes por defecto, otros invierten los colores en modo oscuro y otros ignoran parte del CSS. El editor de la plataforma enseña una versión ideal que pocos destinatarios llegan a ver.

A mano, la revisión suele ser mandarse una prueba, abrirla en el móvil propio y dar el visto bueno. Ese móvil es un cliente entre muchos, con las imágenes ya cargadas y casi siempre en modo claro. Lo que falla queda fuera: el logo que desaparece sobre fondo oscuro, el botón que era una imagen, el "Hola ," de la variable vacía o la vista previa que dice "Ver en el navegador".

Con un prompt suelto pasa lo contrario: sale una lista genérica de buenas prácticas que no mira tu código, mezcla cosas graves con manías de estilo y afirma cómo se ve tu email en clientes que nadie ha abierto.

## Cómo trabaja

Empieza por fijar el tipo de envío y qué material hay, porque un email comercial uno a uno y una newsletter no se revisan con el mismo criterio, y porque decide qué se puede afirmar y qué queda como riesgo.

Después lee el email en las condiciones más hostiles primero: sin imágenes, desde la bandeja, en modo oscuro y en móvil. Ese orden va de lo que deja el mensaje vacío a lo que solo lo afea. Si el email no se entiende sin imágenes, el resto de detalles importa poco.

Luego pasa por accesibilidad y por las piezas que se rompen sin que nadie las mire: enlaces vacíos, UTM incoherentes, variables sin valor por defecto, enlace de baja y versión en texto plano.

Al final clasifica cada hallazgo en bloqueante, alto, medio o menor, y escribe la corrección aplicable: el fragmento de código cambiado o qué tocar en el bloque del editor. Lo que depende de ver el email en un cliente concreto va a una lista corta de comprobaciones para la herramienta de previsualización.

## Un ejemplo

```text
Usa la skill de checklist de render y previsualización.

Te paso el HTML exportado de la newsletter mensual que sale
el jueves a 4.000 contactos, casi todos de empresas
industriales, así que imagino mucho Outlook corporativo.

Asunto: "Lo que cambia en la facturación electrónica en 2027"
Preheader: no lo hemos definido.

Adjunto capturas de la prueba en mi iPhone en modo claro.
No tengo herramienta de previsualización de pago.
```

La skill devolvería un veredicto de envío, cómo se leería ese email en la bandeja con una propuesta de preheader, la tabla de hallazgos ordenada por gravedad con su corrección, los fragmentos de código arreglados de los fallos graves y una lista breve de lo que conviene mirar en un envío de prueba a otros clientes y en modo oscuro, ya que solo hay capturas de un móvil en modo claro.

## Cuándo no usarla

No sirve para saber si el email llega a la bandeja de entrada. Eso depende de la autenticación del dominio, la reputación y la lista, y tiene su propia [auditoría de entregabilidad](/skills/auditoria-entregabilidad-email). Si son emails en frío, la revisión que toca es la de [riesgo de spam](/skills/revisar-email-riesgo-spam).

Tampoco mejora el mensaje. Revisa cómo se ve el email, no si dice lo correcto ni si el asunto convence; para eso está la skill de [asuntos de email y test A/B](/skills/asuntos-email-ab-test).

Y no sustituye a la prueba real. Sin capturas de los clientes que usa tu audiencia, parte del informe queda como riesgo pendiente de comprobar, y así lo dice.
