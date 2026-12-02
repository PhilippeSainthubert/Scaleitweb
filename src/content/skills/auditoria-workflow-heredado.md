---
title: "Skill para auditar una automatización de Make o n8n heredada"
description: "Cómo auditar una automatización de Make o n8n que montó otro: una skill que reconstruye qué hace, saca duplicados y ramas muertas y dice qué simplificar."
nombre: "Auditoría de una automatización heredada"
tema: agentes
pubDate: 2026-12-02
necesita:
  - "El export JSON del workflow, o capturas del editor con cada paso abierto"
  - "Qué se supone que hace, en una frase"
  - "Historial de ejecuciones de las últimas semanas"
  - "Los nombres del resto de automatizaciones activas"
  - "Quién depende del resultado y qué le falta si se para"
  - "Si está en producción y quién autoriza tocarlo"
entrega: "El informe completo del flujo: ficha de qué hace de verdad, tabla paso a paso con el estado de cada uno, mapa de dependencias y credenciales, duplicados y solapes, riesgos puntuados, decisión por pieza y plan de cambios ordenado por riesgo."
herramientas: ["n8n", "Make", "Export JSON del workflow", "Historial de ejecuciones"]
preguntas:
  - p: "¿Sirve si no tengo el export JSON y solo tengo capturas?"
    r: "Sí, pero con menos alcance. Sin el export no se ven los mapeos de campos ni los filtros que viven dentro de cada paso, así que esos puntos quedan marcados como no verificados en el informe en lugar de darse por buenos."
  - p: "¿Hace falta el historial de ejecuciones?"
    r: "No es obligatorio, pero cambia el resultado. Con historial se sabe qué ramas no se ejecutan nunca y dónde se concentran los fallos. Sin él, la auditoría se queda en lo que dice la estructura y toda frecuencia se marca como estimada."
  - p: "¿La skill toca el workflow o lo arregla?"
    r: "No. Termina en el informe y en el plan de cambios ordenado por riesgo. Los cambios los aplica una persona en el editor, con copia previa del export."
  - p: "¿Sirve igual para Make, n8n, Zapier o un script propio?"
    r: "Sí, porque razona sobre los pasos, las conexiones y lo que escribe cada uno, no sobre los menús de una herramienta. Lo que ofrece tu plataforma de serie lo confirmas tú en su panel."
---

Esta skill audita una automatización que ya está en marcha y que nadie documentó. Le das el export JSON del workflow, o capturas del editor, más el historial de ejecuciones, y devuelve qué hace de verdad en lenguaje de negocio, qué pasos están duplicados o muertos, por dónde puede romperse y qué conviene simplificar o apagar, con un plan de cambios ordenado por riesgo.

Compensa cuando heredas un flujo: la persona que lo montó ya no está, nadie se atreve a tocarlo porque no se sabe quién depende de él, y mientras tanto sigue escribiendo en el CRM todos los días.

## Para qué sirve

Las automatizaciones heredadas tienen un problema común: nadie sabe qué hacen. Hay un nombre en la lista de flujos activos, una vaga idea de para qué se montó y cero documentación. Cuando alguien pregunta si se puede apagar, la respuesta honesta es que no se sabe, así que se queda encendido. Y así se acumulan quince flujos, de los que tres hacen lo mismo y dos llevan meses fallando.

Lo que suele salir mal al abrirlo a mano es que te fías de lo que ves. Los nombres de los pasos mienten: una etiqueta que dice "Enviar al CRM" puede llevar meses escribiendo en una hoja porque alguien lo cambió un viernes. Las ramas muertas parecen activas. Los pasos desconectados parecen parte del flujo. Y lo más caro de todo pasa desapercibido: el flujo que termina en verde todos los días sin escribir nada porque un filtro lo para todo, y que por eso nadie mira.

Con un prompt suelto del tipo "explícame este JSON" sale un resumen correcto de la estructura y nada más: ni qué ramas no se ejecutan nunca, ni de quién son las credenciales, ni qué pasa si alguien renombra la hoja cuyo identificador está escrito a mano dentro de un paso.

## Cómo trabaja

Primero reconstruye el mapa real desde el export, mirando los parámetros de cada paso y no sus etiquetas, y buscando a propósito lo que el editor no enseña: pasos desconectados, ramas que mueren sin hacer nada, pasos desactivados a mano y salidas hacia otros flujos o webhooks.

Después escribe en una frase qué hace y la contrasta con la frase del usuario. Si no coinciden, esa diferencia abre el informe.

Luego cruza con el historial de ejecuciones, y ese orden importa: la estructura dice lo que puede pasar, el historial dice lo que pasa. Ahí aparecen las ramas que no se han ejecutado ni una vez, la tasa de fallo real y las ejecuciones que acaban bien sin hacer nada.

Solo entonces entra en lo que depende el flujo y que no está dentro de él (credenciales y su dueño, identificadores escritos a mano, webhooks, código, otros flujos), en los duplicados y solapes, y en los puntos frágiles puntuados por impacto y probabilidad.

Cierra con una decisión por pieza entre conservar, simplificar, fusionar, apagar con observación o borrar, y con los cambios repartidos en cuatro tandas: primero lo que no cambia comportamiento, luego lo que reduce riesgo, después lo que simplifica y al final lo que se apaga.

## Un ejemplo

```text
Usa la skill de auditoría de una automatización heredada.

He heredado un escenario de Make que montó el anterior responsable
de marketing. Te paso el export JSON y el historial de ejecuciones
de los últimos tres meses.

Se supone que coge los leads de los formularios de la web, los
enriquece y los mete en el CRM, pero tenemos otro flujo que también
escribe en el CRM y no sé si se pisan. Está en producción y lo usan
los dos comerciales.
```

Devuelve el veredicto en cinco líneas, la ficha del flujo, la tabla paso a paso con el estado de cada uno, el mapa de dependencias y credenciales, la tabla de duplicados y solapes con los otros flujos, los riesgos puntuados, la decisión para cada pieza y el plan de cambios por tandas.

## Cuándo no usarla

No sirve si el flujo todavía no existe. Para eso va antes la [especificación del workflow](/skills/spec-workflow-n8n-desde-proceso), que define nodos, datos y pruebas desde el proceso contado en lenguaje natural.

Tampoco diagnostica una caída que esté ocurriendo ahora ni diseña el manejo de errores en detalle. La auditoría señala los puntos frágiles y los puntúa; convertir eso en reintentos, rutas alternativas y alertas es trabajo de la [skill de plan de manejo de errores](/skills/plan-manejo-errores-automatizacion).

Y no encaja con un sistema que decide por sí mismo en cada ejecución. Un agente no se audita leyendo sus pasos, porque no siempre hace los mismos: se audita por sus respuestas. La diferencia la explica [agente de IA o automatización](/blog/agente-o-automatizacion).
