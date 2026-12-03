---
title: "Skill para generar schema JSON-LD orientado a respuestas de IA"
description: "Cómo generar schema JSON-LD para IA: una skill que escribe Organization, Product, FAQPage, HowTo y Article desde el texto de tu propia página."
nombre: "Schema markup orientado a respuestas IA"
tema: geo
pubDate: 2026-12-03
necesita:
  - "El texto completo de la página, con sus encabezados"
  - "La URL exacta y el tipo de página"
  - "Nombre legal, dirección, contacto y perfiles oficiales de la empresa"
  - "Autor y fechas, si es un artículo"
  - "Precio y moneda, si es público"
entrega: "El bloque JSON-LD listo para pegar, con las entidades conectadas por @id, y la tabla que traza cada campo a la frase de la página de la que sale, más los huecos y el plan de validación."
herramientas: ["Texto de la página", "JSON-LD", "Validador de datos estructurados", "CMS"]
preguntas:
  - p: "¿El schema hace que ChatGPT o Perplexity me citen?"
    r: "No por sí solo, y la skill no lo promete. Lo que consigue el marcado es que los hechos de tu página (nombre, precio, fechas, pasos) se lean sin ambigüedad. Si el texto no responde a nada, el JSON-LD no lo arregla."
  - p: "¿Puedo marcar preguntas que no están en la página?"
    r: "No. La skill solo marca contenido visible. Si quieres FAQPage, primero publicas las preguntas y sus respuestas en la página, y luego se marcan tal y como están escritas."
  - p: "¿Qué pasa si no tengo todos los datos?"
    r: "Los campos sin dato se quedan vacíos y aparecen en la lista de huecos. No se rellenan con suposiciones solo para que el validador no avise."
  - p: "¿Sirve si ya tengo schema puesto por un plugin?"
    r: "Sí, y suele ser el caso más útil. La skill compara lo que hay con el texto real, señala las contradicciones y propone un único bloque coherente en lugar de varios que se pisan."
---

Esta skill convierte el texto de una página en su bloque JSON-LD: elige los tipos que corresponden (Organization, Product, FAQPage, HowTo o Article), saca cada valor de una frase concreta del contenido visible y conecta las entidades entre sí con identificadores estables. Devuelve el bloque listo para pegar, la tabla de qué campo sale de dónde y la lista de lo que falta por confirmar.

Compensa cuando quieres que un modelo pueda extraer los hechos de tu web (qué vendes, a quién, dónde, a qué precio, quién firma) sin tener que deducirlos del diseño de la página.

## Para qué sirve

Un asistente que responde sobre tu empresa trabaja con lo que puede leer. Si tu nombre legal aparece de tres formas distintas, el precio está dentro de una imagen y la fecha de publicación es "hace unos meses", lo que extraiga será aproximado o directamente falso. Los datos estructurados son la versión en texto plano y sin adornos de esos mismos hechos.

Hecho a mano o con un plugin, el problema no suele ser que falte schema: es que sobra y se contradice. Plantilla, plugin de SEO y bloque pegado a mano conviven en la misma página, cada uno con una versión del nombre de la empresa. También es frecuente marcar de más: una FAQPage con preguntas que no están en la página, pasos de HowTo inventados para rellenar, o una valoración media que nadie ha dejado nunca.

Con un prompt suelto aparece el riesgo peor. El asistente escribe un JSON-LD precioso y se inventa lo que le falta: una fecha de fundación, un rango de precios, un perfil social que no existe. El marcado queda válido para el validador y mentiroso para cualquiera que lo lea.

## Cómo trabaja

El orden va de los hechos al código, nunca al revés.

Primero decide qué tipos corresponden a esa página y cuáles no, con un criterio simple: una entidad principal y, como mucho, dos o tres secundarias. Si la página no contiene preguntas visibles, no hay FAQPage, por mucho que apetezca.

Después extrae los hechos uno a uno con la frase de la que salen, y los normaliza: fechas en ISO 8601, duraciones en formato de duración, precios como número con su moneda aparte, y el nombre de la empresa siempre igual. Lo que en la página está en vago ("desde unos 50 euros") no se convierte en una cifra exacta: se queda como hueco.

Solo entonces escribe el JSON-LD, con un identificador estable por entidad y todo dentro de un mismo bloque, para que Article apunte a su organización en lugar de repetirla con otros datos. Los perfiles oficiales van en sameAs, que es lo que permite distinguirte de otra empresa con nombre parecido. Si todavía no tienes fijados esos datos, el paso previo es la [ficha de entidad de marca](/skills/ficha-entidad-marca).

Al final compara campo a campo contra el texto visible, lista las contradicciones y deja el plan de validación: qué es error y qué es aviso, dónde se pega el bloque y qué revisar cuando cambie un precio o una fecha.

## Un ejemplo

```text
Usa la skill de schema para respuestas IA.

Te pego el texto completo de ejemplo.com/precios con sus
encabezados y el bloque de preguntas del final. Es la página de
precios: tres planes, dos con precio público en euros al mes y
uno a medida.

Nombre legal: Ejemplo Software SL. Dirección y teléfono abajo.
Perfiles: LinkedIn y GitHub (te paso las URLs). El plugin de SEO
ya mete algo de schema, te pego lo que hay en el HTML.
```

Lo que devuelve es el resumen de decisiones, el bloque JSON-LD completo con la organización, los planes y las preguntas conectados entre sí, la tabla que traza cada campo a la frase de la página, las contradicciones entre el schema del plugin y el texto, los datos que faltan y la lista de comprobaciones antes y después de publicar.

## Cuándo no usarla

Si la página tiene cuatro titulares y un formulario, el schema no va a añadir nada que extraer: lo que falta es contenido, y conviene empezar por [cómo escribir contenido que la IA pueda citar](/blog/escribir-para-que-la-ia-te-cite). Si lo que te preocupa es que tus datos aparezcan distintos en LinkedIn, en el registro y en los directorios, el marcado no lo resuelve y toca la [auditoría de consistencia de la entidad](/skills/auditoria-consistencia-entidad). Y si esperas que el JSON-LD por sí solo te meta en las respuestas de los asistentes, esta skill te va a decepcionar: sirve para que no te entiendan mal, no para que te elijan.
