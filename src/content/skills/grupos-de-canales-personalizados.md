---
title: "Grupos de canales personalizados en GA4: skill para definirlos"
description: "Cómo montar grupos de canales personalizados en GA4: una skill que propone tu agrupación, las condiciones exactas de cada regla y cómo leer el informe."
nombre: "Grupos de canales personalizados"
tema: analitica
pubDate: 2026-12-02
necesita:
  - "Export de adquisición de 90 días con origen, medio, campaña y sesiones"
  - "Los canales en los que se invierte y quién monta los enlaces"
  - "Qué decisiones se toman con el informe de adquisición y quién lo lee"
  - "Qué vende la empresa y qué cuenta como lead"
entrega: "La agrupación de canales propuesta con la decisión que informa cada canal, las condiciones exactas de cada regla y su orden, la prueba en seco sobre tu export con el reparto resultante, la guía para leer el informe y la ficha de mantenimiento."
herramientas: ["GA4", "Export de adquisición", "Reglas de canal personalizadas"]
preguntas:
  - p: "¿Para qué sirven los grupos de canales personalizados si ya existe el predeterminado?"
    r: "El predeterminado agrupa igual para todos los negocios, así que mete en el mismo saco cosas que en B2B se gestionan por separado: el email de marketing con el outbound de los comerciales, los partners dentro de referencia, o la captación de pago con el retargeting. Un grupo propio separa lo que de verdad decide presupuesto."
  - p: "¿Un grupo de canales personalizado cambia los datos históricos?"
    r: "No reescribe nada de lo recogido: cambia cómo se agrupa en los informes. Comprueba en tu propiedad desde qué fecha se aplican los grupos nuevos y a qué informes, porque de ahí depende si puedes comparar con meses anteriores o tienes que recalcular a mano sobre exports."
  - p: "¿Cuántos canales conviene tener?"
    r: "Entre 8 y 12 suele funcionar. Por debajo de 6 no estás separando nada y por encima de 15 nadie lee la tabla entera. El criterio no es el número, sino que puedas escribir qué harías distinto si ese canal sube o baja."
  - p: "¿Qué diferencia hay con la skill de limpieza de UTMs?"
    r: "La de limpieza arregla el etiquetado cuando está roto: variantes del mismo origen, medios inventados, directo inflado. Esta decide en qué cajas quieres ver el tráfico una vez el etiquetado es fiable. Si los datos están sucios, primero la limpieza."
---

Esta skill coge tu export de adquisición de GA4 y devuelve la agrupación de canales que encaja con cómo trabajáis de verdad: qué canales merecen fila propia, la condición exacta de cada regla, en qué orden van y cómo hay que leer el informe que sale. Los grupos de canales personalizados sirven para eso, para dejar de mirar un reparto pensado para cualquier negocio y mirar el tuyo.

Compensa cuando el informe de adquisición ya no responde a lo que preguntáis en las reuniones: todo el email junto sin poder separar la newsletter del trabajo de los comerciales, los partners perdidos dentro de referencia, o la captación de pago sumada al retargeting como si fueran lo mismo.

## Para qué sirve

El grupo predeterminado está hecho para servir a todo el mundo, y en B2B eso deja fuera casi todas las distinciones que importan. Los boletines patrocinados del sector y la plataforma de reservas de reunión acaban en la misma fila de referencia. Las campañas de ABM se mezclan con prospección fría. Y la pregunta que de verdad se hace la dirección, de dónde sale el pipeline, se responde con cajas que nadie eligió.

Hecho a mano se cae por dos sitios. El primero es diseñar la taxonomía en una pizarra sin mirar el export: salen canales preciosos que luego no capturan ninguna fila porque ese etiquetado no existe. El segundo es escribir las reglas sin pensar el orden, y como manda la primera condición que encaja, acabas con un canal ancho comiéndose a los tres específicos que van después, que se quedan a cero y parecen canales muertos.

Con un prompt suelto sale la explicación genérica de qué es un grupo de canales y una lista de canales de manual, sin tus pares de origen y medio, sin decir cuántas sesiones mueve cada regla y, muchas veces, dando por hecho que el histórico se recalcula solo. Y si encima el etiquetado está sucio, la agrupación nueva solo reparte el desorden en cajas más bonitas, con la atribución apoyada en datos mal sumados, que es [por qué el último clic te miente](/blog/atribucion-ultimo-clic-miente).

## Cómo trabaja

Empieza por las decisiones, no por las condiciones. Para cada canal candidato tiene que poder escribirse la frase "si este canal sube o baja, hacemos X". Lo que no pasa ese filtro no es un canal, es una fila de curiosidad, y el informe pierde claridad con cada una.

Después inventaría lo que existe de verdad: los pares de origen y medio con volumen, dónde cae hoy cada uno y dónde debería caer. Ahí se ve enseguida si el problema es de agrupación o de etiquetado, y si es de etiquetado se dice antes de seguir.

Con eso ya se diseña la taxonomía por capas (pago por fase, orgánico, medios propios, prescripción de terceros, marca y residuo) y se aplica una regla de partición simple: un canal se parte en dos solo si las dos mitades tienen presupuesto, responsable o mensaje distinto. Luego vienen las condiciones exactas y su orden, de la más específica a la más general, con la comprobación de solapes par a par.

El paso que casi nadie da es la prueba en seco: aplicar las reglas a mano sobre el export antes de configurar nada, para ver el reparto real, qué queda sin capturar y qué canal se come a los demás. Y cierra con la guía de lectura, porque una agrupación nueva cambia todas las cifras de golpe y lo primero que hará alguien es compararlas con las del mes pasado.

## Un ejemplo

```text
Usa la skill de grupos de canales personalizados.

Te paso el export de adquisición de GA4 de los últimos 90 días
con origen, medio, campaña y sesiones, y el gasto por plataforma
del mismo periodo.

Invertimos en búsqueda de pago (marca y genérica en campañas
separadas) y en LinkedIn Ads, con captación y retargeting
aparte. Mandamos newsletter mensual, los comerciales hacen
outbound por email, patrocinamos dos boletines del sector y
tenemos tres partners que nos enlazan.

El informe lo mira dirección cada mes para decidir el reparto
de presupuesto. Vendemos software a empresas industriales y
el lead es la reunión agendada.
```

Lo que devuelve es la tabla de canales con la decisión que informa cada uno y su condición exacta, la lista ordenada de reglas con qué captura y qué no debe capturar cada una, el reparto estimado al aplicarlas sobre tu export, lo que queda sin cubrir, la comparación con el grupo predeterminado y la guía de lectura para quien abra el informe.

## Cuándo no usarla

No sirve de nada si el etiquetado está roto. Si el mismo canal aparece en cuatro filas o hay medios con nombre de plataforma, agrupar solo ordena el desorden: hay que pasar antes por la [limpieza de UTMs mal etiquetadas](/skills/limpieza-utms-sucias) y dejar escrito el [sistema de nomenclatura de UTMs](/skills/nomenclatura-utm-b2b).

No recupera tráfico perdido ni reconstruye el histórico. Reparte en cajas lo que ya hay, y lo que llegó sin información de origen sigue sin ella.

Y no resuelve la atribución. Te dice en qué canal cae cada sesión, no cuánto mérito tiene cada canal en una venta con seis meses de ciclo y cinco personas decidiendo. Para eso hacen falta informes de asistencia y datos del CRM, no una agrupación mejor.
