---
title: "Auditoría de Google Tag Manager: skill para limpiar el contenedor"
description: "Skill que audita el export JSON de tu contenedor de Google Tag Manager: etiquetas duplicadas, disparadores solapados, consentimiento y píxeles que sobran."
nombre: "Auditoría de GTM, etiquetas duplicadas y consentimiento"
tema: analitica
pubDate: 2026-12-13
necesita:
  - "El export en JSON de la versión publicada del contenedor"
  - "Entre 5 y 15 URLs clave de la web"
  - "Qué cuenta como lead y a qué plataformas se envían conversiones"
  - "Qué herramienta de consentimiento usa la web"
  - "Opcional: eventos de GA4 con recuento y leads del CRM del mismo periodo"
entrega: "Un diagnóstico del contenedor con los hallazgos ordenados por severidad, el inventario de etiquetas con la decisión de cada una, un plan de limpieza en tres fases y un checklist para validar en el modo de vista previa."
herramientas: ["Google Tag Manager", "GA4", "Google Ads", "CRM"]
preguntas:
  - p: "¿Cómo se hace una auditoría de Google Tag Manager?"
    r: "Se exporta la versión publicada del contenedor y se revisa en este orden: inventario, etiquetas duplicadas, disparadores frágiles, variables rotas, píxeles que sobran y consentimiento. Después se valida en el modo de vista previa sobre las páginas clave antes de publicar ningún cambio."
  - p: "¿Por qué una conversión cuenta el doble en GA4 o en Google Ads?"
    r: "Las causas habituales son dos etiquetas enviando el mismo evento, el mismo ID cargado desde GTM y desde el código de la web, o un formulario que dispara a la vez por clic y por envío. La skill señala qué etiquetas pueden provocarlo y cómo confirmarlo."
  - p: "¿Puede la skill decirme si mi web cumple con las cookies?"
    r: "No hace juicios legales. Te dice qué etiquetas pueden dispararse sin que el usuario haya aceptado según la configuración del contenedor y cómo comprobarlo cargando la web sin aceptar cookies. La valoración legal es del responsable de privacidad."
  - p: "¿La skill entra en mi contenedor y lo arregla?"
    r: "No. Trabaja con el JSON que exportas y devuelve el diagnóstico y el plan. Los cambios los publica una persona con permisos, después de probarlos en vista previa."
---

Esta skill hace una auditoría de Google Tag Manager a partir del export en JSON de tu contenedor y de una lista de URLs clave, y te devuelve qué etiquetas sobran, cuáles cuentan doble y cuáles se disparan sin respetar el consentimiento. El resultado es un plan de limpieza ordenado por riesgo, con lo que hay que confirmar en vivo separado de lo que ya se ve en el contenedor.

Compensa cuando heredas un contenedor que han tocado varias agencias, cuando las conversiones de GA4 o de Google Ads no se parecen a los leads que entran al CRM, o cuando nadie sabe ya qué hace la mitad de las etiquetas y da miedo borrar ninguna.

## Para qué sirve

Un contenedor de GTM acumula capas. Cada campaña nueva añade un píxel, cada rediseño deja un disparador que ya no apunta a nada, cada proveedor pega su HTML personalizado. Al cabo de un par de años conviven dos etiquetas de GA4 al mismo ID, un formulario que dispara la conversión por clic y por envío, un píxel de una plataforma que dejó de usarse y un script de mapas de calor de un proyecto cerrado. Todo sigue funcionando en apariencia, y precisamente por eso nadie lo revisa.

Hecho a mano, la revisión suele fallar por dos lados. Uno, se mira la lista de etiquetas en la interfaz y se juzga por el nombre, sin cruzar disparadores ni IDs de destino, así que los duplicados reales no aparecen. Dos, se borra con prisa lo que parece viejo y resulta que alimentaba una conversión que usa una campaña para pujar.

Con un prompt suelto sale una lista genérica de buenas prácticas de GTM que no toca tu contenedor. Y el consentimiento queda fuera casi siempre: nadie comprueba qué etiquetas de terceros pueden saltarse el banner, que es justo donde más riesgo hay.

## Cómo trabaja

Empieza por un inventario de etiquetas, disparadores y variables, con quién usa qué. Sin esa tabla, cualquier recomendación de borrar algo es una apuesta.

Después va de lo que más daña los datos a lo que menos. Primero los duplicados, agrupando por ID de destino y evento, con un criterio claro: si una sola acción del usuario puede provocar dos envíos iguales, es un problema; si los disparadores se excluyen entre sí, puede estar bien. Luego los disparadores frágiles, como los que dependen del texto de un botón o de una página de gracias que se puede recargar. Luego las variables rotas y, sobre todo, las que pueden mandar un email o un teléfono a un tercero. Después los píxeles que sobran, con la regla de pausar antes de borrar si hay dudas.

El consentimiento va al final del recorrido pero arriba en la prioridad: la skill revisa en qué momento se lee la elección del usuario y qué etiquetas pueden dispararse antes o sin condición. Cierra repartiendo cada acción entre quien publica en GTM, desarrollo web y quien gestiona las campañas, con un checklist para comprobarlo todo en el modo de vista previa.

## Un ejemplo

```text
Usa la skill de auditoría de GTM.

Te adjunto el JSON de la versión publicada del contenedor.
URLs clave: la home, las tres páginas de servicio, /contacto,
/gracias y /precios.

Somos una consultora de software para logística. El lead de
verdad es el formulario de contacto. Enviamos conversiones a
GA4, Google Ads y LinkedIn. El banner de cookies es de una
herramienta externa conectada a GTM.

El contenedor lo han tocado dos agencias y ahora mismo GA4
marca bastantes más envíos de formulario que leads tenemos
en el CRM.
```

Lo que devuelve es un veredicto breve, la tabla de hallazgos por severidad con la evidencia sacada del JSON y el nombre exacto de cada elemento, el inventario de etiquetas con la decisión de cada una, el plan en tres fases y el checklist de validación por URL. Más una lista de lo que no se pudo comprobar, como si el mismo ID está también pegado en el código de la web.

## Cuándo no usarla

Si lo que quieres revisar son los eventos que ya llegan a GA4, sus nombres y cuáles están marcados como clave, la skill adecuada es la [auditoría de eventos de GA4](/skills/auditoria-eventos-ga4); se complementan bien, pero miran capas distintas. Si tu duda es cuántos datos pierdes por las cookies rechazadas, eso lo estima la skill de [impacto del consentimiento en los datos](/skills/consentimiento-y-huecos-de-datos).

No valida nada en vivo ni sustituye a una revisión legal del banner. Tampoco publica: alguien con permisos tiene que entrar, probar en vista previa y publicar, así que conviene tener claro antes [quién puede publicar en Google Tag Manager](/blog/dar-acceso-google-tag-manager). Y si el contenedor está casi vacío, no hay nada que auditar: lo que toca es diseñar la medición desde cero.
