---
title: "Plan para limpiar y ordenar un CRM desordenado: skill de 90 días"
description: "Skill que convierte el diagnóstico de tu CRM en un plan de saneamiento de 90 días con responsable, horas y métrica por actuación, y un panel de higiene."
nombre: "Plan de saneamiento del CRM en 90 días"
tema: crm
pubDate: 2026-12-13
necesita:
  - "Diagnóstico de problemas de datos, procesos y adopción"
  - "Exports de contactos, empresas y oportunidades"
  - "Notas de entrevistas con quien usa el CRM"
  - "Personas disponibles y horas por semana"
  - "Fecha de inicio y CRM que usáis"
entrega: "Una tabla de actuaciones repartidas en tres bloques de 30 días, con tipo, responsable, horas, dependencia, reversibilidad y métrica de control, más la línea base medida con tus exports y el panel de higiene permanente con umbrales y dueños."
herramientas: ["Exports del CRM", "Notas de entrevistas internas", "Documento de plan"]
preguntas:
  - p: "¿Por dónde se empieza a limpiar un CRM desordenado?"
    r: "Por cortar lo que sigue ensuciándolo: formularios sin validación, integraciones que duplican, automatizaciones que escriben mal. Si limpias el stock antes, en pocas semanas vuelves a estar igual."
  - p: "¿Necesito un diagnóstico previo para usar la skill?"
    r: "Sí, aunque sea una lista de problemas en notas sueltas. Sin diagnóstico la skill no inventa hallazgos: propone dedicar las dos primeras semanas a hacerlo y deja el resto del plan como estructura."
  - p: "¿La skill borra o fusiona registros?"
    r: "No. Ordena lo que hay que hacer y exige copia del export y prueba en una muestra antes de cualquier borrado o fusión masiva. La ejecución la haces tú en tu CRM."
  - p: "¿Qué es el panel de higiene permanente?"
    r: "Entre 6 y 10 indicadores, como duplicados, campos clave vacíos u oportunidades sin actividad, con su umbral, su dueño y qué hacer cuando se pone en rojo. Es lo que evita que el CRM se vuelva a ensuciar cuando acaba el plan."
---

Esta skill te da un plan para limpiar y ordenar un CRM desordenado en 90 días, partiendo del diagnóstico que ya tienes. Reparte las actuaciones en tres bloques de 30 días, cada una con responsable, horas, dependencia y una métrica que dice si está hecha y si ha funcionado, y deja montado el panel de higiene que mantiene el CRM limpio después.

Compensa cuando ya sabes qué falla (duplicados, oportunidades zombis, campos que nadie rellena, comerciales que trabajan en una hoja aparte) y lo que te falta es decidir qué va primero, quién lo hace y cómo saber el día 90 si ha servido. Sirve igual con HubSpot, Salesforce, Pipedrive o cualquier CRM del que puedas sacar exports.

## Para qué sirve

Un CRM desordenado no se arregla con una limpieza de fin de semana. Los síntomas suelen estar claros, y si no, el artículo sobre [las señales de que tu CRM está frenando las ventas](/blog/senales-crm-frena-ventas) ayuda a ponerles nombre. El problema es que los arreglos se mezclan: unos son de datos, otros de proceso y otros de que el equipo no usa la herramienta como se pensó.

Hecho a mano o con un prompt suelto, falla por sitios previsibles. Se deduplica la base mientras los formularios y las integraciones siguen creando duplicados nuevos. Se borra en masa sin copia y sin probar en una muestra. Se responde a la falta de uso con más campos obligatorios, cuando el campo estaba mal diseñado. Todo se asigna a "ventas" y nadie es responsable de nada. Y no se mide el punto de partida, así que al final no hay forma de saber si ha mejorado algo.

## Cómo trabaja

Primero mide la línea base con tus exports: porcentaje de duplicados, registros sin propietario, campos clave vacíos, oportunidades con fecha de cierre pasada o sin actividad. Solo lo que los datos permiten calcular; lo demás queda como pendiente de medir.

Después convierte cada problema del diagnóstico en actuaciones concretas y las clasifica en datos, proceso o adopción. Las entrevistas internas sirven para distinguirlos: una hoja paralela casi siempre señala un informe o una vista que el CRM no da. Cada actuación recibe impacto, esfuerzo en horas y si es reversible o no.

El orden sigue una regla: primero se cierra el grifo, luego se limpia el stock y al final se asegura el uso. Los primeros 30 días fijan definiciones, validaciones y copia de seguridad; los siguientes limpian por lotes, con deduplicación y normalización (para la parte de duplicados encaja la skill de [deduplicación de contactos y empresas en el CRM](/skills/deduplicar-contactos-empresas-crm)); los últimos se dedican a formación, rutinas y dueños de cada campo. Ese orden evita limpiar dos veces.

Luego cuadra la carga con las horas reales de cada persona, con margen, y saca del plan lo de menor impacto si no cabe. Cada bloque termina con un criterio de paso al siguiente, y el plan termina con el panel de higiene permanente. Si además quieres documentar qué significa cada campo y quién lo mantiene, el [diccionario de datos y gobierno del CRM](/skills/diccionario-datos-crm) es el complemento natural del tercer bloque.

## Un ejemplo

```text
Usa la skill de plan de saneamiento del CRM en 90 días.

Somos una empresa de software para despachos profesionales,
usamos HubSpot. Te paso el diagnóstico que hicimos el mes
pasado, los exports de contactos, empresas y oportunidades
de esta semana y las notas de seis entrevistas con comerciales
y marketing.

Personas: la responsable de operaciones comerciales, 5 horas
por semana y es administradora; un analista de marketing,
4 horas por semana; el director comercial, 1 hora por semana
para decisiones. Empezamos el 12 de enero.
```

Devuelve un resumen de cinco líneas, la tabla de línea base con cada indicador y su denominador, la tabla de actuaciones con tipo, hallazgo de origen, bloque, responsable, horas, dependencia, reversibilidad y métrica, una ficha por bloque con su criterio de paso, la carga semanal de cada persona, el panel de higiene con umbrales y dueños, lo que queda fuera del plan y los supuestos. Es un ejemplo ilustrativo: el plan depende de tu diagnóstico, tus datos y tus horas.

## Cuándo no usarla

No sustituye al diagnóstico. Si todavía no sabes qué falla en tu CRM, el plan saldría como una lista genérica de buenas prácticas con fechas, y eso no ayuda a decidir.

Tampoco ejecuta la limpieza: no fusiona registros, no cambia configuraciones ni reescribe automatizaciones. Te dice qué hacer, en qué orden y quién.

Si vas a cambiar de CRM en los próximos meses, no compensa sanear a fondo el actual: limpia solo lo que vayas a migrar y planifica la migración. Y no esperes que el plan prometa más ventas. Mide si se ha ejecutado y cómo están los datos; el efecto en el negocio depende de muchas otras cosas.
