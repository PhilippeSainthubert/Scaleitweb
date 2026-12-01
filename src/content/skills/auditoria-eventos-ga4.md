---
title: "Auditoría de GA4: cómo hacerla con una skill paso a paso"
description: "Cómo hacer una auditoría de eventos de GA4 con IA: una skill que detecta duplicados, nombres inconsistentes, eventos sin uso y conversiones mal marcadas."
nombre: "Auditoría de eventos de GA4"
tema: analitica
pubDate: 2026-12-01
necesita:
  - "El listado de eventos de GA4 con su recuento de 30 y 90 días"
  - "Cuáles están marcados como evento clave y cuáles se importan a anuncios"
  - "El listado de parámetros y dimensiones personalizadas registradas"
  - "Qué vende la empresa y cuál es la acción que genera un lead de verdad"
  - "Opcional: etiquetas de Google Tag Manager y leads del CRM del mismo periodo"
entrega: "Un informe de auditoría con los hallazgos priorizados por severidad, el inventario de eventos con la decisión de cada uno (se queda, renombrar, retirar, investigar), los eventos clave antes y después, y un plan de limpieza en tres fases con responsable."
herramientas: ["GA4", "Export de eventos", "Google Tag Manager", "CRM"]
preguntas:
  - p: "¿Cómo se hace una auditoría de GA4?"
    r: "Se empieza por el listado de eventos con su recuento y los eventos clave marcados, y se revisa en este orden: duplicados y dobles disparos, nomenclatura, eventos sin uso, parámetros y conversiones infladas. La skill hace ese recorrido y devuelve una tabla de hallazgos con severidad y acción."
  - p: "¿Por qué las conversiones de GA4 no cuadran con los leads del CRM?"
    r: "Las causas habituales son un doble disparo del evento, conversiones marcadas sobre acciones que no generan lead, o pérdida de medición por rechazo de cookies y bloqueadores. La skill compara ambos números y deja la hipótesis con la forma de comprobarla, en vez de dar una explicación por buena."
  - p: "¿Conviene renombrar los eventos mal nombrados?"
    r: "No siempre. Renombrar parte el histórico en dos, así que solo compensa cuando el nombre es ambiguo, está en otro idioma que el resto o impide juntar datos que deberían ir juntos. La skill te dice en qué casos merece la pena y en cuáles es mejor dejarlo."
  - p: "¿Esta skill entra en mi cuenta de GA4 y la arregla?"
    r: "No. Trabaja con lo que exportas o pegas y devuelve el diagnóstico y el plan. Los cambios en la propiedad y en Google Tag Manager los hace una persona con permisos."
---

Esta skill audita una propiedad de GA4 a partir del listado de eventos, parámetros y eventos clave que exportas, y devuelve qué está mal, con qué evidencia y en qué orden arreglarlo. Hacer una auditoría de GA4 consiste en cruzar cuatro cosas: qué eventos se recogen, cuántas veces se disparan, quién mira ese dato y qué acción genera un lead de verdad. Todo lo que no cuadra en ese cruce es un hallazgo.

Compensa cuando heredas una cuenta que montó otro, cuando el número de conversiones no se parece al de leads del CRM, o cuando llevas meses sin fiarte de los informes y nadie quiere ser el que lo diga.

## Para qué sirve

La propiedad típica después de dos años sin mantenimiento tiene el mismo cuadro clínico: cuarenta y tantos eventos, ocho marcados como conversión (entre ellas una descarga y la vista de la página de precios), nombres en dos idiomas con tres separadores distintos, media docena de eventos con recuento cero y un `form_submit` que mide exactamente el doble de los leads que entran al CRM. Nada de eso avisa. Los informes siguen saliendo y las cifras siguen subiendo.

Hecho a mano, la auditoría se cae por dos sitios. Se mira el listado y se opina sobre los nombres, que es la parte visible y la menos importante, mientras el doble disparo sigue inflando el dato que usa el comité de dirección. Y se propone retirar eventos sin saber quién los mira, así que o no se ejecuta nunca o se rompe el informe de alguien.

Con un prompt suelto sale una lista de buenas prácticas de GA4 que vale para cualquier cuenta del mundo, sin tocar tus datos. El problema es justo el contrario: lo que necesitas es que alguien lea tu export y señale la fila concreta. Y si además estás midiendo campañas con esos datos, el riesgo no es cosmético, porque [el último clic ya te miente bastante](/blog/atribucion-ultimo-clic-miente) sin ayuda de conversiones infladas.

## Cómo trabaja

Primero monta una tabla única con todo (evento, recuentos, origen, evento clave, parámetros) y clasifica cada evento según si lo recoge GA4 por su cuenta o lo implementó alguien. Ese paso evita el error más común de las auditorías automáticas: proponer cambios sobre eventos que no se tocan desde ninguna parte.

Luego va de lo grave a lo cosmético. Duplicados y dobles disparos, porque son los que corrompen el número que se usa para decidir. Nomenclatura, con freno incluido: renombrar rompe el histórico, así que la skill solo lo propone cuando el nombre impide entender o juntar datos. Eventos sin uso, cruzando volumen con informes reales. Parámetros, empezando por si hay datos personales donde no debería haberlos. Y al final los eventos clave, con un filtro de una sola pregunta: si alguien hace esa acción, ¿entra en el CRM o la toca un comercial?

Cierra priorizando por coste de no arreglarlo y repartiendo cada acción entre la interfaz de GA4, Google Tag Manager y el sitio, con la nota de quién publica el contenedor.

## Un ejemplo

```text
Usa la skill de auditoría de eventos de GA4.

Te pego el listado de eventos de los últimos 90 días con sus
recuentos, los que están marcados como evento clave y las
dimensiones personalizadas registradas.

Vendemos software de gestión a despachos profesionales. El lead
de verdad es el formulario de contacto y la reunión reservada
en el calendario.

En el CRM entraron 212 leads en ese mismo periodo. La cuenta la
montó una agencia anterior y nadie la ha tocado en año y medio.
```

Lo que devuelve es el veredicto en cinco líneas, la tabla de hallazgos ordenada por severidad con la evidencia de cada uno sacada de tu export, el inventario con la decisión evento a evento, la tabla de renombrados indicando cuáles no compensan, los eventos clave antes y después con lo que se gana y lo que se pierde, y el plan de limpieza en tres fases. Más una sección de lo que no se ha podido auditar, que suele ser la que te dice qué export falta.

## Cuándo no usarla

Si la propiedad no tiene casi nada montado, esto no es lo que necesitas: no hay nada que auditar, hay que diseñar la medición, y para eso está la skill de [plan de medición GA4 para B2B](/skills/plan-medicion-ga4-b2b). Tampoco sustituye a la implementación: el informe dice qué cambiar, pero alguien tiene que entrar con permisos y hacerlo, así que conviene tener resuelto antes [quién tiene acceso a GA4](/blog/dar-acceso-google-analytics-4).

No entra en tu cuenta ni valida nada en vivo. Las hipótesis de doble disparo o de medición perdida se confirman en el modo de vista previa del contenedor y en el depurador, y eso lo hace una persona. Y si lo que te preocupa es el gasto en campañas más que la analítica, el orden es otro: empieza por [auditar la cuenta de anuncios heredada](/blog/auditar-cuenta-google-ads-heredada) y vuelve aquí cuando toque revisar qué conversión está alimentando esas campañas.
