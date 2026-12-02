---
title: "Skill de manejo de errores en automatizaciones n8n y Make"
description: "Manejo de errores en automatizaciones de n8n o Make: una skill que define los puntos de fallo, los reintentos, las rutas alternativas, las alertas y el registro."
nombre: "Plan de manejo de errores de una automatización"
tema: agentes
pubDate: 2026-12-02
necesita:
  - "Los pasos de la automatización en orden, o su diagrama"
  - "Qué apps toca cada paso y si lee o escribe"
  - "Qué pasa aguas abajo si el flujo no termina"
  - "Volumen de ejecuciones y picos"
  - "Logs de ejecución de las últimas semanas, si los tienes"
  - "Quién está de guardia y en qué canal mira"
entrega: "El plan de errores completo: tabla de puntos de fallo priorizados, política de reintentos con su clave de idempotencia, rutas alternativas con punto de reanudación, plan de alertas, esquema del registro de incidencias, runbook y pruebas de fallo."
herramientas: ["n8n", "Make", "Esquema del workflow", "Logs de ejecución", "Canal de alertas"]
preguntas:
  - p: "¿Sirve para cualquier plataforma o solo para n8n y Make?"
    r: "Sirve para cualquiera, incluido un script propio. El plan razona sobre los pasos del flujo, no sobre los menús de una herramienta. Lo que ofrezca tu plataforma de serie en reintentos y avisos lo compruebas tú en su panel, y el plan se apoya en ello."
  - p: "¿Hace falta tener los logs de ejecución?"
    r: "No son obligatorios, pero cambian el resultado. Con logs, los fallos se ordenan por frecuencia real. Sin ellos, la prioridad sale solo del impacto y la frecuencia queda marcada como estimada."
  - p: "¿En qué se diferencia de especificar el workflow?"
    r: "La especificación describe el camino que debe funcionar y toca los errores de pasada. Esta skill asume que el flujo ya existe y se centra en lo que se rompe: qué se reintenta, qué se desvía, a quién se avisa y dónde queda anotado cada caso perdido."
  - p: "¿Arregla una automatización que está fallando ahora mismo?"
    r: "No. No diagnostica una caída concreta ni toca el flujo. Entrega el plan y las pruebas, y los cambios los hace una persona en el editor."
---

Esta skill convierte el diagrama o el listado de pasos de una automatización en su plan de manejo de errores: dónde puede romperse cada paso, qué se reintenta y cuántas veces, qué casos se desvían a una ruta alternativa, quién recibe la alerta y dónde queda anotado lo que ha fallado. Vale igual para n8n, Make o un script propio, porque trabaja sobre los pasos del flujo y no sobre los menús de una herramienta.

Compensa cuando el flujo ya está en producción y empiezas a enterarte de los fallos por el camino equivocado: un comercial que pregunta por un lead que nunca llegó, un contacto duplicado tres veces en el CRM, una credencial caducada hace dos semanas.

## Para qué sirve

Casi todas las automatizaciones se montan pensando en el camino bueno. Funciona a la primera, se activa y durante unas semanas no da guerra. Lo que la rompe llega después y casi nunca es el paso principal: la API que corta por volumen justo el día de la campaña, el campo vacío que manda la rama al lado contrario, el token que caduca sin avisar, el reintento automático que crea el registro dos veces.

El problema de fondo no es que falle, es cómo falla. Hay tres patrones que se repiten. El primero es el fallo silencioso: la ejecución termina en verde, pero el resultado no está en destino y nadie lo mira hasta que alguien pregunta. El segundo es el canal saturado: se activa una alerta por cada error, llegan cuarenta avisos de campos vacíos en una mañana y a la semana siguiente nadie abre el canal. El tercero es que no queda rastro: los casos que se perdieron no están en ninguna lista, así que no se pueden recuperar ni contar.

Con un prompt suelto suele salir una lista genérica de buenas prácticas sin decidir nada: reintentos sin número ni espera, alertas sin dueño ni canal, y ninguna distinción entre un fallo que se arregla repitiendo y uno que va a dar el mismo error siempre.

## Cómo trabaja

Primero recorre el flujo paso a paso y hace el inventario de lo que puede romperse, con una lista de familias para no dejarse ninguna: red, límite de peticiones, autenticación, dato mal formado, respuesta inesperada, duplicado, cuota agotada, rama sin cubrir y basura que entra desde arriba. Marca aparte los pasos que escriben, porque un fallo después de una escritura deja el caso a medias.

Después clasifica cada fallo en pasajero, permanente o de datos. Ese orden importa: es la clasificación la que decide el resto. El pasajero se reintenta, el permanente se avisa y se para, y el de datos se manda a revisión sin molestar a nadie. Confundir los dos últimos es lo que llena el canal de alertas inútiles.

Luego prioriza por impacto y por frecuencia real de los logs, subiendo un punto los fallos silenciosos, y solo entonces define los mecanismos: intentos, espera creciente y tope, con la clave de idempotencia que hace que repetir no duplique; las rutas alternativas con su punto de reanudación; dos niveles de alerta con plantilla de mensaje y agrupación, más la alerta por silencio para cuando el flujo deja de ejecutarse; y el registro de incidencias con sus columnas.

Cierra provocando los fallos a propósito contra un destino de prueba, porque un plan de errores que no se ha probado es un documento.

## Un ejemplo

```text
Usa la skill de plan de manejo de errores de una automatización.

Tengo esto montado en n8n: cuando entra un formulario de la web,
busco la empresa en una API de enriquecimiento, le pongo una
puntuación, creo o actualizo el contacto en el CRM y aviso al
comercial en Slack.

Son unas 60 ejecuciones al mes. Te paso el export de las
ejecuciones fallidas del último mes. Si un lead no llega al CRM
nos enteramos tarde y se pierde. De guardia estoy yo y miro Slack.
```

Devuelve la tabla de puntos de fallo priorizados, la política de reintentos con la clave de idempotencia, las rutas alternativas con su punto de reanudación, el plan de alertas con la plantilla del mensaje, el esquema del registro de incidencias, el runbook de las incidencias más probables y las pruebas de fallo que hay que pasar.

## Cuándo no usarla

No diagnostica una caída que esté ocurriendo ahora ni modifica el flujo: entrega el plan y los cambios los aplica una persona en el editor.

Tampoco es el punto de partida si la automatización todavía no existe. Si estás definiendo el flujo desde cero, primero va la [especificación del workflow](/skills/spec-workflow-n8n-desde-proceso), que ya incluye una primera capa de errores, y esta skill después, cuando haya ejecuciones reales que mirar. Y si aún estás eligiendo dónde montarlo, eso lo trata [n8n, Make o código](/blog/n8n-make-o-codigo).

No sirve para un sistema que decide por sí mismo en cada ejecución. Un agente no falla con un error en un paso, falla respondiendo cualquier cosa, y eso se detecta con pruebas de respuesta, no con reintentos. Ahí encaja mejor lo que cuenta [por qué tu agente de IA falla en el mes dos](/blog/por-que-falla-tu-agente-de-ia).
