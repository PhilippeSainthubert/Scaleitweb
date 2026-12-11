---
title: "Preguntas para la primera llamada de ventas B2B: skill de diagnóstico"
description: "Skill que monta las preguntas de una primera llamada B2B de 30 minutos para un segmento concreto, con árbol según las respuestas y criterios de descarte."
nombre: "Diagnóstico exprés en primera llamada"
tema: ventas
pubDate: 2026-12-11
necesita:
  - "La categoría de cliente: sector, tamaño y cargo en la llamada"
  - "Qué vendes, a qué sustituye y rango de precio"
  - "Los síntomas típicos de esa categoría antes de comprar"
  - "Tu perfil de cliente ideal y qué hace que alguien no encaje"
  - "Clientes ganados y perdidos de ese segmento, si los tienes"
entrega: "Una batería de hasta quince preguntas organizada como árbol de ramificación por síntoma, con criterios de descarte inmediato y acumulado, la plantilla del diagnóstico hablado para cerrar y el siguiente paso según cómo acabe la llamada."
herramientas: ["Perfil de cliente ideal", "Síntomas típicos del sector", "Notas o transcripciones de llamadas"]
preguntas:
  - p: "¿Qué preguntas hacer en una primera llamada de ventas B2B?"
    r: "Las que separan causas, no las que confirman lo que ya sabes. Una buena pregunta de primera llamada distingue al menos dos explicaciones posibles del problema; si cualquier respuesta te deja igual, sobra."
  - p: "¿En qué se diferencia del guion de discovery consultivo?"
    r: "El guion de discovery es general para tu producto y ordena la llamada por bloques. Esta skill se especializa en una categoría de cliente: parte de sus síntomas típicos y monta un árbol que decide la siguiente pregunta según la respuesta, con criterios de descarte."
  - p: "¿Cuándo hay que descartar a un prospecto en la primera llamada?"
    r: "Cuando aparece un criterio que tu oferta no puede salvar, como un tamaño por debajo del mínimo o un problema cuya causa no resuelves, o cuando se juntan dos o más señales débiles. La skill los define antes de la llamada para que el descarte no dependa del ánimo del comercial."
  - p: "¿Sirve si no tengo claros los síntomas del sector?"
    r: "Sí. La skill los propone desde la lógica del negocio y los marca como hipótesis sin validar, para que los revises tras las primeras diez llamadas."
---

Esta skill prepara las preguntas para la primera llamada de ventas B2B con un segmento concreto: treinta minutos, una batería corta organizada como árbol según lo que conteste el prospecto y unos criterios claros para descartar cuando no hay encaje. Compensa cuando vendes a varias categorías de cliente y la primera llamada con un despacho, una clínica o una fábrica no debería sonar igual, porque los síntomas que llevan a comprar no son los mismos.

Está pensada para equipos que hacen muchas primeras llamadas cortas y necesitan salir de cada una con un diagnóstico que el prospecto reconozca como suyo, o con un no limpio.

## Para qué sirve

El problema de la primera llamada no suele ser la falta de preguntas, sino que no deciden nada. El comercial pregunta "¿cuál es vuestro mayor reto?", el prospecto responde algo vago y la conversación sigue sin rumbo hasta el minuto veinticinco, cuando ya no queda tiempo para saber quién decide ni si lo que cuenta lo resuelve tu oferta.

Hay un segundo error, más caro: confundir el síntoma con el encaje. Dos empresas pueden decir lo mismo, "los presupuestos tardan una semana", y tener causas distintas. Una tiene los precios repartidos en hojas de cálculo; la otra tiene a un socio que no delega la aprobación. Si tu producto resuelve la primera causa, la segunda empresa acabará en tu pipeline durante meses sin comprar.

Con un prompt suelto sale una lista de veinte preguntas correctas y genéricas, sin orden, sin saber qué hacer con cada respuesta y sin ninguna regla para cortar. Sirve para cualquier sector, que es lo mismo que decir que no sirve para el tuyo.

## Cómo trabaja

Primero cierra la categoría de cliente y reparte los treinta minutos, dejando cuatro al final para el diagnóstico. Sin ese reparto, el cierre se improvisa.

Después convierte cada síntoma típico del segmento en dos o tres causas posibles y marca cuáles resuelve lo que vendes. Ese mapa es la base de todo: las preguntas se escriben para distinguir entre causas, no para confirmar el síntoma.

Con el mapa hecho, escribe tres tipos de pregunta por rama, detección, causa y coste, y las conecta en un árbol de como mucho tres niveles. Cada respuesta típica lleva a un sitio: la siguiente pregunta, otro síntoma, las preguntas de impacto o el descarte.

Luego fija los criterios de descarte en dos niveles. Los inmediatos cierran la llamada con un solo dato. Los acumulados solo pesan cuando se juntan varios. Para cada uno indica la frase que lo delata y el minuto en el que debería haber aparecido.

Por último redacta el diagnóstico hablado: tres frases con huecos que el comercial rellena con lo que ha oído, y el siguiente paso según cómo haya terminado el árbol. El orden importa porque una pregunta solo es buena si sabes qué decisión ayuda a tomar.

## Un ejemplo

```text
Usa la skill de diagnóstico exprés en primera llamada.

Categoría: asesorías y gestorías de 8 a 40 personas en
España. En la llamada estará el socio o el gerente.

Vendemos un portal para que los clientes de la asesoría
suban documentación y vean el estado de sus trámites.
Sustituye al email y a WhatsApp. Suscripción anual.

Síntomas que oímos: "perseguimos a los clientes para que
nos manden facturas", "el cierre de trimestre es un caos",
"los clientes llaman para preguntar cómo va lo suyo".

No encajan las de menos de 5 personas ni las que ya tienen
un portal integrado con su programa de contabilidad.

Si va bien, el siguiente paso es una demo con el
responsable de administración.
```

Devuelve el mapa de síntomas con sus causas posibles, el árbol de preguntas numerado rama por rama con lo que hacer según cada respuesta, las preguntas comunes de impacto y decisión, la tabla de criterios de descarte, la plantilla del diagnóstico hablado y la hoja de notas para rellenar al colgar. Los síntomas que no vengan del usuario aparecen marcados como hipótesis.

## Cuándo no usarla

Si necesitas un guion general para todo tu producto, sin especializar por segmento, empieza por el [guion de discovery consultivo](/skills/guion-discovery-consultivo) y usa esta skill después para cada categoría importante.

No prepara una reunión con una empresa concreta: no investiga la cuenta ni sus personas. Tampoco arregla un segmento mal elegido; si las llamadas fallan porque hablas con quien nunca iba a comprar, revisa antes [tu ICP](/skills/definir-icp-b2b).

No sirve para ventas que se cierran en una sola llamada ni para conversaciones con clientes actuales. Y no garantiza más reuniones: hace que la primera llamada decida algo, y eso incluye decir que no. Para calificar la oportunidad más adelante, con más información, encaja mejor la [calificación con MEDDIC](/skills/calificacion-oportunidad-meddic).
