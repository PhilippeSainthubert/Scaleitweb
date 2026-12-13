---
title: "Qué preguntas poner en un formulario para cualificar leads: skill"
description: "Skill que decide qué preguntas de cualificación pide tu formulario B2B, cuáles se infieren y cuáles van tras el envío, con el scoring resultante."
nombre: "Preguntas de cualificación sin perder leads"
tema: cro
pubDate: 2026-12-14
necesita:
  - "El formulario actual: campos, orden y opciones"
  - "El perfil de cliente ideal"
  - "Qué pasa tras el envío y cuántos leads puede atender ventas"
  - "Envíos al mes y cuántos llegan a oportunidad"
  - "Leads descartados con su motivo, si los tienes"
entrega: "El reparto de cada criterio entre pedir, inferir o mover después del envío, las preguntas escritas con sus opciones y una tabla de scoring con tramos, criterios excluyentes y la acción de cada tramo."
herramientas: ["Formulario actual", "Perfil de cliente ideal", "Export de leads descartados", "CRM"]
preguntas:
  - p: "¿Cuántas preguntas de cualificación debe tener un formulario B2B?"
    r: "Las que hagan falta para decidir qué pasa con el lead en las primeras horas, y ninguna más. La skill parte de que más de tres en un formulario de contacto o demo suele indicar que alguna debería ir a la página de gracias o a la llamada, y justifica cada excepción."
  - p: "¿Conviene preguntar el presupuesto en el formulario?"
    r: "Casi nunca. Es una pregunta que muchos no saben o no quieren responder, y produce abandonos o respuestas falsas. La skill suele sustituirla por el momento de compra o la solución actual, o la mueve a la llamada."
  - p: "¿Funciona si no tengo datos de leads descartados?"
    r: "Sí, pero el reparto se apoya en lo que tú digas sobre por qué se pierden los leads y todos los pesos del scoring salen marcados como provisionales. Con un export de descartes y convertidos, además, comprueba el scoring contra tu histórico."
---

Esta skill decide qué preguntas poner en un formulario para cualificar leads sin hundir la conversión: cuáles se piden, cuáles se deducen del email, el dominio o la fuente, y cuáles se mueven a la página de gracias, al email o a la llamada. Parte de tu perfil de cliente ideal y de los motivos por los que ventas descarta leads, y termina con las preguntas escritas y un scoring que las aprovecha.

Compensa cuando ventas se queja de que entra mucho lead que no encaja, cuando alguien propone añadir "presupuesto" y "plazo" al formulario de demo, o cuando el formulario ya pide cosas que nadie usa para decidir.

## Para qué sirve

El problema de la cualificación en el formulario es que se negocia por intuición. Ventas quiere saber todo antes de llamar y marketing quiere el formulario corto. Lo habitual es que gane quien más insista: o se añaden preguntas hasta que el formulario filtra a los buenos junto con los malos, o se quitan todas y ventas pasa la semana llamando a estudiantes y proveedores.

Con un prompt suelto sale una lista genérica de "preguntas de cualificación B2B" (presupuesto, autoridad, necesidad, plazo) que no tiene nada que ver con por qué se pierden tus leads. Y casi nunca se plantea lo más útil: que buena parte de lo que quieres saber ya está en el email que el visitante escribe, o en la página desde la que llega.

Esta skill pone un criterio único sobre la mesa: un dato se pide en el formulario solo si no se puede deducir, si hace falta para decidir qué pasa con el lead en las primeras horas y si se responde en segundos sin miedo. Si quieres repasar antes el perfil del que parte, mira [cómo definir tu ICP en B2B sin inventártelo](/blog/definir-icp-b2b).

## Cómo trabaja

Primero fija si el formulario debe dejar pasar o filtrar, comparando los envíos con lo que ventas puede atender. Esa decisión cambia todo lo demás, por eso va antes que los campos.

Después cruza el perfil de cliente ideal con los motivos de descarte reales y se queda con los criterios que de verdad separan. Un criterio del perfil que nunca aparece como motivo de descarte no necesita una pregunta.

Para cada criterio que queda, decide si se infiere, se mueve o se pide, y marca la fiabilidad de lo inferido. Luego escribe las preguntas que se quedan: en lenguaje normal, con tramos que coinciden con los cortes de tu perfil de cliente ideal y con una salida honesta para quien no sabe la respuesta.

Con eso monta el scoring: encaje e intención por separado, criterios excluyentes que enrutan en vez de restar, tres tramos con una acción concreta y una regla para cuando el enriquecimiento no encuentra la empresa. Si le das leads convertidos y descartados, prueba el scoring contra ellos antes de entregarlo. Para el modelo de puntuación completo con más señales, está la skill de [modelo de lead scoring con datos reales](/skills/modelo-lead-scoring-b2b).

Cierra revisando qué reglas del CRM dependen de campos que dejan de pedirse y cómo medir el cambio por oportunidades, no por número de leads.

## Un ejemplo

```text
Usa la skill de preguntas de cualificación sin perder leads.

Formulario de "hablar con ventas": nombre, email, teléfono,
empresa, cargo, nº de empleados (texto libre), presupuesto
(desplegable) y mensaje. Todo obligatorio salvo el mensaje.

Vendemos software de planificación de turnos a empresas de
logística y retail con más de 100 empleados en España.

Te pego 60 leads descartados del último trimestre con el motivo
que puso ventas, y 25 que pasaron a oportunidad.

El equipo es de dos comerciales y dicen que no llegan a todo.
```

Devuelve un veredicto corto (en este caso, un formulario que puede filtrar porque ventas va saturado), la tabla de criterios con su decisión y su fuente, las preguntas finales con sus opciones, lo que pasa a la página de gracias y a la llamada, la tabla de scoring con sus tramos y la acción de cada uno, cuántos de los leads históricos caen en cada tramo y qué reglas del CRM revisar. Las cifras dependen de los datos que pegues: la skill no da porcentajes de mejora.

## Cuándo no usarla

Si el problema es que el formulario en sí cuesta de rellenar (etiquetas confusas, errores mal escritos, demasiados pasos), lo que necesitas es la [optimización de formulario de captación](/skills/optimizar-formulario-captacion), que revisa campo a campo la fricción y el texto.

No sirve para formularios nativos de plataformas de anuncios, donde las preguntas y su formato dependen de la herramienta.

Tampoco arregla un problema de tráfico: si casi nadie de los que llegan encaja con tu perfil, filtrar en el formulario solo esconde el síntoma, y el trabajo está en la segmentación de las campañas.

Y si tienes muy pocos envíos al mes, el scoring será orientativo durante bastante tiempo: los pesos salen marcados como supuestos y conviene revisarlos cuando haya más histórico.
