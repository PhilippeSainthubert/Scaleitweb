---
title: "Cómo organizar tu cartera de clientes B2B: skill de plan de cartera"
description: "Skill que segmenta las cuentas asignadas a un comercial B2B por potencial y esfuerzo, fija la cadencia de cada grupo y marca qué cuentas dejar."
nombre: "Plan de territorio y reparto de cartera"
tema: ventas
pubDate: 2026-12-18
necesita:
  - "Export de cuentas asignadas del CRM"
  - "Facturación por cuenta de los últimos 24 meses"
  - "Criterios de ICP"
  - "Horas semanales reales para la cartera"
  - "Opcional: decisores, productos comprados, incidencias, renovaciones"
entrega: "Cada cuenta en un grupo con su motivo, una cadencia de contacto por grupo comprobada contra las horas disponibles y la lista de cuentas a dejar, devolver o pasar a otro canal."
herramientas: ["Export de cuentas del CRM", "Facturación histórica", "Criterios de ICP"]
preguntas:
  - p: "¿Cómo se organiza una cartera de clientes B2B?"
    r: "Puntuando cada cuenta por lo que puede dejar en los próximos meses y por lo que cuesta atenderla, agrupándolas según esas dos medidas y dando a cada grupo una cadencia de contacto que quepa en tu tiempo real. Ordenar solo por facturación pasada deja sin atender a las cuentas con más recorrido."
  - p: "¿Cuándo conviene dejar de atender a un cliente?"
    r: "Cuando deja poco, exige mucho y no hay nada que lo justifique, como un contrato vivo, una renovación cercana o su pertenencia a un grupo mayor. Dejarlo no siempre es cerrarlo: muchas veces basta con pasarlo a atención por email o devolverlo a marketing."
  - p: "¿Cada cuánto hay que contactar a cada cliente?"
    r: "Depende del grupo y de tus horas, no de una regla general. La skill propone una frecuencia por grupo, calcula las horas que exige y, si no cabe, recorta por grupos: primero el bajo toque, después mantener y solo al final desarrollar."
---

Para organizar tu cartera de clientes B2B necesitas saber qué puede dejar cada cuenta y cuánto te cuesta atenderla, y repartir tu tiempo en función de las dos cosas. Esta skill hace ese trabajo con el export de cuentas de tu CRM, la facturación histórica y tus criterios de ICP: pone cada cuenta en un grupo, fija cada cuánto y por qué canal contactar a cada grupo y te dice qué cuentas conviene dejar.

Compensa cuando heredas una cartera, cuando te reasignan territorio, cuando preparas el año comercial o cuando notas que se te va la semana en cuentas que no compran mientras las que podrían crecer llevan meses sin una llamada.

## Para qué sirve

La mayoría de comerciales con cartera atienden por inercia: a quien llama más, a quien conocen mejor o a quien más facturó el año pasado. Así, el tiempo se va a clientes que ya están al máximo y a cuentas pequeñas que exigen mucho, y las cuentas con recorrido se quedan sin tocar porque nadie las ha marcado como prioridad.

Hecho a mano en una hoja suele fallar en los mismos puntos. Se ordena por facturación y se confunde lo que una cuenta ya compra con lo que podría comprar. Se mezclan duplicados y filiales, y la misma empresa recibe dos visitas o ninguna. Se diseña una cadencia ideal que nunca se cruza con las horas reales, y en la tercera semana ya no se cumple. Y nadie se atreve a escribir qué cuentas dejar, así que la cartera solo crece.

Con un prompt suelto el problema es distinto: el modelo devuelve una matriz bonita con frecuencias de contacto "recomendadas" que no salen de tus datos, y propone abandonar cuentas sin mirar si tienen un contrato vivo o una renovación en dos meses.

## Cómo trabaja

Primero limpia la cartera: agrupa duplicados, decide con el usuario cómo tratar las filiales y aparta las cuentas sin datos o fuera del territorio. Puntuar sobre ruido reparte mal el tiempo desde el principio.

Después puntúa el potencial de cada cuenta con tres señales: facturación y tendencia de los dos últimos años, recorrido pendiente (productos que no compra, áreas donde no estás) y encaje con el ICP. Luego puntúa el esfuerzo con lo que haya en los datos: decisores que mantener, toques necesarios para conseguir respuesta, desplazamientos e incidencias. Cada puntuación lleva su motivo, y lo que se apoya en una suposición queda marcado.

Con las dos puntuaciones reparte las cuentas en cuatro grupos: desarrollar, mantener, bajo toque y revisar. A cada grupo le asigna frecuencia, canal y minutos por contacto, y suma las horas que exige el plan. Si no caben en tus horas reales, recorta por grupos: primero espacia el bajo toque o lo pasa a marketing, después baja la frecuencia de mantener y solo al final toca desarrollar, nunca un poco de todo. Si ni así cabe, te dice cuántas cuentas sobran en tu cartera.

Por último revisa las candidatas a dejar y elige para cada una entre cambiar de modelo de atención, devolverla o cerrarla, después de comprobar contratos, renovaciones y cobros pendientes.

El orden importa: sin limpieza no hay puntuación fiable, sin puntuación no hay grupos y sin la prueba de capacidad la cadencia es una lista de buenos propósitos. Si después quieres trabajar a fondo una de las cuentas del grupo "desarrollar", el [account plan de cuenta estratégica](/skills/account-plan-cuenta-estrategica) parte de ahí.

## Un ejemplo

```text
Usa la skill de plan de territorio y cartera. Te paso el export de mis
cuentas asignadas (unas 180: clientes, exclientes y prospectos) con
sector, plantilla, último contacto y último pedido, y la facturación
por cuenta de 2025 y 2026. Nuestro ICP: industria y logística de 50 a
500 empleados en Cataluña y Aragón. Dedico unas 20 horas semanales a
cartera; el resto es prospección nueva. Visito en persona a los
clientes de Barcelona y el resto es por teléfono.
```

Lo que recibes: un resumen con cuántas cuentas entran en el análisis y cuántas quedan fuera, la tabla de cartera con potencial, esfuerzo, grupo, motivo y siguiente acción por cuenta, la cadencia de cada grupo con las horas al mes que exige, la comparación con tus horas disponibles y los recortes aplicados, la lista de cuentas a dejar con su salida y la lista de supuestos que tienes que confirmar. Las cifras del mensaje son de ejemplo.

## Cuándo no usarla

No sirve para repartir el objetivo entre varios comerciales ni para dibujar territorios nuevos desde cero: para eso está el [reparto de cuotas y territorios comerciales](/skills/calculo-cuotas-territorios). Tampoco es la herramienta para elegir qué empresas nuevas prospectar fuera de tu cartera; la [segmentación y priorización de cuentas](/skills/segmentacion-cuentas-priorizadas) puntúa cuentas objetivo por ajuste e intención de compra.

Si tu cartera tiene una docena de cuentas, no necesitas un sistema de grupos: basta con un plan por cuenta. Y si tu CRM no tiene facturación ni fechas de contacto fiables, el resultado será poco más que una ordenación por encaje con el ICP; conviene sanear antes los datos.

La skill ordena tu tiempo, no garantiza más ventas: el resultado depende de que la cadencia se cumpla y de lo que pase en cada conversación.
