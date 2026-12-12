---
title: "Cómo escalar un agente de IA de piloto a producción: skill"
description: "Skill que evalúa el piloto de tu agente de IA y decide si ampliar, ajustar o parar, con criterios cumplidos, riesgos abiertos y despliegue por fases."
nombre: "Paso de piloto a producción de un agente"
tema: agentes
pubDate: 2026-12-12
necesita:
  - "Qué hizo el agente en el piloto: casos, usuarios y fechas"
  - "Criterios de éxito y si se fijaron antes de empezar"
  - "Métricas del piloto por tipo de caso"
  - "Salidas corregidas o descartadas a mano"
  - "Registro de incidencias con gravedad y estado"
  - "Volumen o alcance que se quiere en producción"
  - "Línea base del proceso sin agente, si existe"
entrega: "Una decisión de ampliar, ajustar o parar con su razón principal, la tabla de criterios con su estado, los riesgos abiertos ordenados por gravedad y el plan de despliegue por fases con criterios para avanzar y para volver atrás."
herramientas: ["Métricas del piloto", "Registro de incidencias", "Plan de despliegue"]
preguntas:
  - p: "¿Cómo sé si el piloto de un agente de IA ha funcionado?"
    r: "Compara cada criterio de éxito, fijado antes de empezar, con el resultado y con lo que costaba el proceso sin agente. Desglosa por tipo de caso y cuenta como fallo toda salida que un humano tuvo que corregir antes de enviarla."
  - p: "¿Qué pasa si no definimos criterios de éxito antes del piloto?"
    r: "La skill los propone a partir del objetivo del agente y los marca como fijados a posteriori. La decisión se puede tomar, pero pesa menos y lo dice en voz alta."
  - p: "¿Cuántas fases tiene un despliegue de agente a producción?"
    r: "La skill propone una fase de preparación sin usuarios nuevos y después entre dos y cuatro fases. Cada una amplía una sola cosa (volumen, usuarios o tipos de caso) para saber qué falló si algo falla."
  - p: "¿Puede recomendar parar un agente que ya ha costado dinero?"
    r: "Sí. Lo invertido no cuenta como argumento para ampliar. Si recomienda parar, indica qué se aprovecha del trabajo hecho: datos limpios, casos de prueba, documentación o el proceso ya mapeado."
---

Para escalar un agente de IA de piloto a producción, primero hay que decidir con datos si el piloto ha funcionado y después ampliar por fases, una dimensión cada vez. Esta skill hace las dos cosas: lee las métricas y el registro de incidencias de tu piloto, devuelve la decisión de ampliar, ajustar o parar, y monta el plan de despliegue con lo que tiene que cumplirse en cada fase para seguir avanzando.

Compensa cuando el piloto ya ha terminado, o está a punto, y alguien tiene que defender delante de dirección si el agente sigue, se arregla o se apaga.

## Para qué sirve

El final de un piloto suele decidirse por sensación. Los usuarios del piloto están contentos, los números globales parecen buenos y la conversación pasa directamente a cuándo se abre a todo el equipo. Lo que no se mira es si el piloto representaba lo que va a pasar en producción.

Hecho a mano o con un prompt suelto, se falla siempre en los mismos puntos. Se cuenta como acierto una salida que alguien corrigió antes de enviarla, y lo que parecía un agente fiable era una persona revisándolo todo. Se usa la media global cuando un tipo de caso concentra casi todos los fallos. Se extrapola el coste del piloto sin pensar en el volumen real. Y se ajustan los criterios a la vista de los resultados, para que el piloto apruebe.

El otro error caro es el despliegue de golpe: de cinco usuarios a toda la empresa en una semana, sin criterio de vuelta atrás ni procedimiento de apagado. Ahí empieza el patrón que describe [por qué tu agente de IA falla en el mes dos](/blog/por-que-falla-tu-agente-de-ia).

## Cómo trabaja

Empieza por fijar los criterios antes de mirar los resultados. Si se definieron antes del piloto, se usan tal cual. Si no, se proponen y se marcan como fijados a posteriori, para que nadie confunda una decisión tomada con una justificación.

Después comprueba si el piloto sirve para decidir: si hubo volumen suficiente por tipo de caso, si los usuarios y los casos eran representativos, cuánto del resultado dependía de una revisión humana que no escala y si el prompt cambió a mitad. Un piloto que no es válido solo admite una decisión: ajustar y repetirlo.

Con eso, evalúa criterio a criterio contra el umbral y contra la línea base del proceso sin agente. Para el criterio de negocio ayuda tener claro [cómo medir si un agente de IA te ahorra dinero](/blog/medir-retorno-agente-de-ia). Luego clasifica las incidencias por gravedad y estado, y añade los riesgos que no aparecieron en el piloto pero crecen con la escala.

La decisión sale de reglas explícitas, no de una impresión. Y el plan por fases va al final porque depende de todo lo anterior: una fase de preparación que no toca usuarios nuevos y después fases que amplían una sola cosa cada vez, con supervisión que baja solo cuando los datos lo justifican.

## Un ejemplo

```text
Usa la skill de paso de piloto a producción de un agente.

Hemos probado durante seis semanas un agente que redacta la
primera respuesta a los leads que entran por la web. Lo han
usado tres comerciales, que revisaban cada borrador antes de
enviarlo.

Te paso el export con cada ejecución, si el borrador se envió
tal cual, se editó o se descartó, y el tipo de lead. También
el registro de incidencias y lo que tardábamos antes en
responder.

Queremos abrirlo a los doce comerciales del equipo.
```

Lo que devuelve es la decisión en tres líneas con su alcance, por ejemplo ampliar solo a los tipos de lead donde se cumplen los criterios y dejar fuera el resto por escrito. Después, la tabla de criterios con su estado y la fuente de cada dato, la tabla de riesgos con lo que cambia al pasar de tres a doce comerciales, el plan por fases con criterios para avanzar y para volver atrás, y la lista de supuestos que alguien tiene que confirmar.

## Cuándo no usarla

No sirve antes del piloto. Si todavía estás decidiendo qué hace el agente, con qué límites y con qué herramientas, eso es trabajo de diseño, y los criterios de éxito se fijan ahí.

Tampoco mide la calidad de las respuestas por ti. Si no tienes casos de prueba con criterio de aprobado, la skill marcará la calidad como no medible y frenará la ampliación. Para tenerlos está el [banco de pruebas para respuestas de un agente](/skills/banco-de-pruebas-respuestas-agente).

Y no sustituye a quien decide. La skill ordena los datos y aplica reglas, pero el riesgo que una empresa acepta, sobre todo con clientes o datos personales de por medio, lo tiene que asumir una persona con nombre.
