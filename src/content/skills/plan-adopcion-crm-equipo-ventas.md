---
title: "Cómo conseguir que el equipo comercial use el CRM: skill"
description: "Skill que convierte las quejas del equipo, el uso real del CRM y los pasos que se saltan en un plan de adopción con rutina por rol y métricas."
nombre: "Plan de adopción del CRM por el equipo"
tema: crm
pubDate: 2026-12-14
necesita:
  - "Las quejas del equipo, lo más literales posible"
  - "El informe de uso o un export de oportunidades y actividades"
  - "El proceso comercial y los pasos que se saltan"
  - "Roles y número de personas del equipo"
  - "Informes de dirección y hojas paralelas (opcional)"
entrega: "Un plan de adopción de ocho semanas con diagnóstico, cambios a simplificar, rutina diaria por rol, formación mínima y métricas de uso con línea base y metas, más lo que queda pendiente de verificar."
herramientas: ["Notas del equipo", "Informe de uso del CRM", "Procesos internos"]
preguntas:
  - p: "¿Por qué los comerciales no actualizan el CRM?"
    r: "Casi nunca es por pereza. Lo habitual es que el CRM pida datos que nadie usa, que el comercial no reciba nada a cambio o que el responsable siga pidiendo el pipeline en una hoja aparte. La skill separa esas causas antes de proponer nada."
  - p: "¿Qué métricas sirven para medir el uso del CRM?"
    r: "Las que muestran registro real: oportunidades actualizadas en las últimas dos semanas, actividades registradas por semana, obligatorios rellenos con basura y fechas de cierre vencidas. Los accesos solos no sirven, porque se puede entrar a diario sin apuntar nada."
  - p: "¿Necesito el informe de uso para usar la skill?"
    r: "No, pero sin él las metas quedan como pendientes de línea base y la primera tarea del plan es medirla. La skill no inventa cifras de uso."
  - p: "¿La skill me dirá si tengo que cambiar de CRM?"
    r: "Solo como último recurso. Primero simplifica y mide; si después de eso las quejas de herramienta siguen y el uso no se mueve, lo plantea con esa evidencia."
---

Esta skill te dice cómo conseguir que el equipo comercial use el CRM partiendo de lo que pasa en tu equipo: sus quejas, el uso real y los pasos del proceso que se saltan. Devuelve un plan de ocho semanas con lo que hay que simplificar, la rutina diaria de cada rol, la formación mínima y las métricas para saber si mejora.

Compensa cuando el CRM lleva meses implantado y el pipeline sigue viviendo en hojas de cálculo, cuando los datos solo se actualizan el día antes de la reunión de ventas, o cuando ya hiciste una formación y a las dos semanas todo volvió a ser como antes.

## Para qué sirve

Un CRM que el equipo no usa no da previsiones fiables, no avisa de seguimientos y no deja historial cuando alguien se va. La respuesta habitual es más formación o más obligatorios, y suele empeorarlo: el comercial aprende a rellenar los campos con un guion o una "x" para poder avanzar la oportunidad.

Lo que sale mal cuando se hace a mano es tratar todas las quejas igual. "Pide demasiados campos", "no sé dónde se apunta esto" y "mi jefe me pide el Excel igualmente" tienen causas distintas y arreglos distintos. Con un prompt suelto pasa algo parecido: el asistente devuelve buenas prácticas genéricas de adopción (formación, gamificación, un champion) sin mirar tus datos y sin decir qué cambiar primero.

Si todavía no tienes claro si el CRM es parte del problema, las [señales de que tu CRM está frenando las ventas](/blog/senales-crm-frena-ventas) te ayudan a situarlo.

## Cómo trabaja

Primero clasifica cada queja por su causa: fricción de herramienta, proceso mal diseñado, falta de retorno para el comercial, gestión e incentivos, formación o herramientas duplicadas. Después lee el uso por persona y por rol, buscando patrones: si dos personas lo usan bien y el resto no, el problema no es la herramienta; si nadie rellena un campo, el problema es el campo.

Con eso mapea los pasos que se saltan y decide para cada uno si se elimina, se simplifica, se automatiza o se mantiene explicando quién usa el dato. Solo entonces define qué gana cada rol al usar el CRM, su rutina diaria con tiempos, una formación corta centrada en esa rutina y las métricas con su línea base.

El orden es deliberado: simplificar va antes que formar. Formar a alguien en un proceso que no encaja solo le enseña a esquivarlo mejor. Y las métricas van al final porque dependen de qué rutina has pedido.

Si el plan saca a la luz que sobran campos obligatorios, puedes revisarlos a fondo con la skill de [campos obligatorios por etapa](/skills/definicion-campos-obligatorios-por-etapa). Y si el CRM tiene además problemas de datos acumulados, el [plan de saneamiento en 90 días](/skills/checklist-saneamiento-crm-90-dias) cubre esa parte.

## Un ejemplo

```text
Usa la skill de plan de adopción del CRM.

Somos 9 en ventas: 4 SDR, 4 comerciales de cierre y una
directora comercial. Llevamos el CRM desde enero.

Quejas que hemos apuntado: "tardo más en apuntar la llamada
que en hacerla", "la etapa de propuesta pide cosas que aún no
sé", "Marta me pide el forecast en su Excel los lunes".

Te pego el export de oportunidades abiertas con fecha de
última modificación y el de actividades del último mes.

Proceso: 6 etapas, 14 campos obligatorios en total. Los SDR
no registran las llamadas sin respuesta y los de cierre no
rellenan el motivo de pérdida.
```

La skill devolvería un diagnóstico corto con la causa principal (por ejemplo, que el Excel de la directora hace que el CRM sea secundario), la tabla de quejas con la evidencia de los datos, la decisión sobre cada paso saltado, entre cinco y siete cambios con responsable y semana, la rutina de SDR, de cierre y de la directora, una sesión de formación por rol, las métricas con la línea base calculada del export y el calendario de ocho semanas. Los tiempos de la rutina y cualquier dato que no venga del export aparecen marcados como supuestos.

## Cuándo no usarla

No sirve para elegir CRM ni para migrar de uno a otro. Tampoco configura nada: te dice qué cambiar, y quien administra el CRM decide cómo se hace en esa herramienta.

Si el equipo son una o dos personas, un plan de ocho semanas con métricas por rol sobra: basta con acordar qué se apunta y cuándo.

Y si el problema real es que dirección no quiere dejar sus hojas de cálculo, la skill lo va a señalar, pero no lo resuelve por ti. Esa conversación tiene que darse antes de pedir nada al equipo.
