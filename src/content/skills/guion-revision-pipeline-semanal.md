---
title: "Cómo preparar la reunión semanal de pipeline: skill de IA"
description: "Skill que convierte tu export de oportunidades y el objetivo del trimestre en el guion de la reunión semanal de pipeline, con preguntas y compromisos."
nombre: "Guion de reunión semanal de pipeline"
tema: crm
pubDate: 2026-12-14
necesita:
  - "Export de oportunidades abiertas con importe, etapa, fecha de cierre, comercial y última actividad"
  - "Objetivo del trimestre y lo ya cerrado ganado"
  - "Fecha y duración de la reunión"
  - "Etapas del embudo y qué significa cada una"
  - "Opcional: compromisos de la semana anterior y el export de la semana pasada"
entrega: "El guion de la reunión: situación frente al objetivo, orden del día cronometrado, oportunidades a revisar con preguntas y decisión según respuesta, notas por comercial y la tabla de compromisos para cerrar antes de salir."
herramientas: ["Export de oportunidades", "Objetivo de ventas", "CRM"]
preguntas:
  - p: "¿Cuántas oportunidades hay que revisar en una reunión semanal de pipeline?"
    r: "Las que caben en el tiempo, no todas. Con tres a cinco minutos por oportunidad, una reunión de una hora da para unas diez. El resto va en una lista rápida o en una limpieza aparte."
  - p: "¿Qué preguntas conviene hacer a cada comercial?"
    r: "Las que salen de un hueco concreto de los datos y piden algo comprobable: cuál es la siguiente reunión con el cliente, quién firma, qué ha dicho el cliente que justifique la nueva fecha. Las preguntas de opinión, como qué probabilidad le das, no cambian ninguna decisión."
  - p: "¿En qué se diferencia de la revisión de pipeline y forecast?"
    r: "La revisión de pipeline y forecast analiza cada operación para comprometerse con una cifra del periodo. Esta skill prepara la reunión semanal en sí: qué se habla, en qué orden, cuánto tiempo y qué compromisos salen."
---

Si quieres saber cómo preparar la reunión semanal de pipeline, empieza por decidir qué no se va a hablar. Esta skill coge tu export de oportunidades abiertas y el objetivo del trimestre y devuelve el guion de la reunión: el orden del día con minutos, las oportunidades que se revisan una por una con dos o tres preguntas para cada comercial, y la tabla de compromisos que hay que cerrar antes de que nadie se levante.

Compensa cuando la reunión semanal se ha convertido en un repaso de toda la lista por orden de importe, se alarga, y la semana siguiente vuelven las mismas oportunidades con las mismas fechas movidas.

## Para qué sirve

Resuelve la preparación de una reunión que se repite cada semana y que casi nadie prepara. Lo habitual es abrir el CRM en pantalla y recorrerlo de arriba abajo. Pasan tres cosas: las primeras oportunidades se llevan media hora, las que tienen problemas reales quedan para el final y no se tocan, y la reunión termina sin que nadie sepa qué se ha comprometido a hacer.

Con un prompt suelto el fallo es distinto: el modelo resume el pipeline, inventa probabilidades por etapa y propone preguntas genéricas. Quien dirige la reunión necesita otra cosa: a qué oportunidad dedicar cinco minutos y qué preguntar exactamente.

La skill también se ocupa de lo que más se olvida: repasar los compromisos de la semana anterior contra lo que dice el export. Un compromiso que no deja rastro en el CRM se pregunta; uno que falla dos semanas seguidas convierte esa oportunidad en tema de la reunión.

## Cómo trabaja

Primero sitúa la semana: hueco frente al objetivo y cobertura del pipeline que cierra dentro del trimestre. Esa cifra decide si la reunión puede limitarse a revisar o tiene que dedicar tiempo a qué se puede crear o adelantar. No aplica umbrales de cobertura de manual: si no le das tu tasa de cierre, da la cifra sin juicio.

Después repasa los compromisos anteriores, porque condicionan qué oportunidades entran. Luego calcula cuántas oportunidades caben en el tiempo disponible y las elige por peso en el hueco, señales de riesgo en los datos (fechas pasadas o movidas, sin próximo paso, sin actividad), cambios de etapa y compromisos fallidos. Lo que está sano va a una lista rápida.

Con la lista cerrada escribe las preguntas, cada una atada a un hueco de los datos, y para cada oportunidad qué respuesta llevaría a qué decisión. Agrupa por comercial y solo añade una pregunta de cartera si hay un patrón real. Al final monta el orden del día con tiempos que suman la duración exacta y deja la tabla de compromisos preparada, con oportunidad, acción, responsable, fecha y cómo se sabrá que está hecho.

El orden importa porque cada paso recorta el siguiente: sin saber el hueco no puedes priorizar, y sin la lista cerrada las preguntas se escriben para todo y no sirven para nada.

Si antes de la reunión el export tiene demasiados campos vacíos para elegir bien, primero toca la [revisión de higiene del pipeline abierto](/skills/higiene-pipeline-oportunidades). Y si lo que necesitas es comprometerte con una cifra de cierre de trimestre, eso lo hace la [revisión de pipeline y forecast](/skills/revision-pipeline-y-forecast).

## Un ejemplo

```text
Usa la skill de guion de reunión semanal de pipeline. Te paso el export
de oportunidades abiertas (cuenta, importe, etapa, fecha de cierre,
comercial, última actividad, próximo paso y su fecha) y los compromisos
que apuntamos el lunes pasado. Etapas: Cualificada, Discovery, Propuesta,
Negociación. La reunión es el lunes, dura 60 minutos, somos cuatro
comerciales y quedan siete semanas de trimestre. Te paso también el
objetivo del trimestre y lo cerrado hasta hoy, total y por comercial.
```

Lo que recibes: la situación en tres líneas, un orden del día en tabla con minutos y quién habla, los compromisos de la semana pasada marcados como cumplidos, no cumplidos o sin evidencia en el export, una tabla con las oportunidades a revisar en el orden en que se van a hablar, con el motivo de entrada, las preguntas y la decisión según la respuesta, la lista rápida de lo que no se discute, notas breves por comercial y la plantilla de compromisos.

## Cuándo no usarla

No sirve si tu equipo tiene un solo comercial y cinco oportunidades abiertas: ahí la reunión es una conversación y el guion sobra. Tampoco si el CRM no se actualiza entre reuniones, porque la skill elige oportunidades y escribe preguntas a partir de las fechas y la actividad; si esos campos no significan nada, el guion tampoco.

No es una herramienta de evaluación de comerciales. Señala datos de oportunidades y, si un comercial acumula alertas, propone hablarlo aparte, no exponerlo en la reunión. Y no decide por ti cerrar oportunidades como perdidas: te da la pregunta que lo decide. Para las que llevan meses paradas y no entran en la reunión, el trabajo aparte es la [reactivación de oportunidades paradas](/skills/reactivacion-oportunidades-paradas).
