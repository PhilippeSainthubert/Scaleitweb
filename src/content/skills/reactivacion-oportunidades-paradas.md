---
title: "Cómo reactivar oportunidades frías: skill de ventas B2B"
description: "Skill que revisa tus oportunidades paradas, deduce el motivo del parón, decide cuáles seguir o cerrar y escribe el mensaje de reactivación de cada una."
nombre: "Reactivación de oportunidades paradas"
tema: ventas
pubDate: 2026-12-09
necesita:
  - "Export de oportunidades abiertas del CRM"
  - "Qué vendéis, a quién y duración del ciclo"
  - "Histórico de correos de los casos dudosos"
  - "Notas de llamadas y motivos de pérdida"
entrega: "Una tabla de triaje con el motivo probable del parón y la decisión de cada oportunidad, y para las que merecen seguir, el mensaje de reactivación con su seguimiento y su cierre de archivo."
herramientas: ["Export de pipeline (HubSpot, Salesforce, Pipedrive)", "Histórico de correos", "Notas de CRM"]
preguntas:
  - p: "¿Cuántos días sin actividad convierten una oportunidad en parada?"
    r: "Depende de tu ciclo de venta, no de un número universal. La skill calcula el umbral como un tercio de la duración del ciclo, o como el doble de la mediana de días entre actividades de las operaciones que sí avanzaron."
  - p: "¿Puedo usarla sin pasarle los correos antiguos?"
    r: "Sí, pero solo para el triaje. Sin el histórico no se sabe quién habló el último ni qué prometió el cliente, y los mensajes salen genéricos. Con el export decides qué seguir y qué cerrar, y luego le pasas los hilos de las que se quedan."
  - p: "¿Qué hace con las oportunidades que no merece la pena seguir?"
    r: "Propone cerrarlas con un motivo de pérdida escrito en el vocabulario de tu CRM, o aparcarlas con una fecha concreta de despertar y la señal que las adelantaría."
  - p: "¿Es lo mismo que una campaña de reactivación de contactos inactivos?"
    r: "No. Esto son oportunidades abiertas con nombre, importe y conversación previa, y se trabajan una a una con un mensaje de persona a persona. Una campaña de inactivos es un envío masivo a una base de contactos."
---

Esta skill coge tu listado de oportunidades abiertas sin movimiento y te dice, una por una, por qué se pararon, cuáles merecen seguir vivas y qué escribirle exactamente a cada contacto. No es un generador de correos de seguimiento: primero decide, y solo escribe para las que han pasado el filtro. El resultado es una tabla de triaje con el motivo probable del parón y la decisión, más las fichas con el mensaje, el seguimiento y el cierre de archivo de las que se reactivan.

## Para qué sirve

El pipeline de casi cualquier equipo B2B acumula operaciones que nadie ha tocado en semanas. Nadie las cierra porque cerrar duele y porque la previsión del trimestre se queda coja, así que siguen ahí, inflando el número y robando atención. Cuando por fin alguien se decide a atacarlas, suele pasar una de estas dos cosas: se envía el mismo "¿sigues interesado?" a cuarenta cuentas, o se reactivan las fáciles y se dejan las grandes, que son justo las que más sentido tenían.

Hacerlo a mano falla porque el trabajo de verdad no es escribir, es decidir. Hay que releer hilos de hace dos meses, recordar quién prometió qué, distinguir un silencio tras tres seguimientos tuyos de un compromiso incumplido por el cliente, y aceptar que una parte de la lista está muerta. Un prompt suelto se salta todo eso y va directo al correo, que es la parte que menos importa.

La skill separa esas dos capas. Si lo que necesitas antes es ordenar el pipeline entero, con fechas irreales e importes dudosos incluidos, la [revisión de higiene del pipeline abierto](/skills/higiene-pipeline-oportunidades) hace ese trabajo previo.

## Cómo trabaja

Primero fija el umbral de parón con tu ciclo de venta o con la mediana de tu propio export, y lo ajusta por tramo de importe: una operación de 60.000 euros aguanta un silencio que una de 3.000 no. Después reconstruye quién habló el último, que es lo que más cambia el mensaje, y clasifica el motivo probable del parón dentro de una lista cerrada, apuntando siempre la señal concreta que lo sostiene. Si ninguna señal encaja, el motivo queda como sin determinar.

Con eso ya puede puntuar cada oportunidad en encaje, dolor comprobado, acceso y desencadenante vigente, y repartirlas en tres salidas: reactivar, aparcar con fecha o cerrar perdida. Solo entonces escribe, y el ángulo lo marca el motivo: a quien se quedó sin presupuesto no se le escribe lo mismo que a quien nunca llegó al decisor, y a quien dejaste colgado se le empieza reconociendo el fallo. El orden importa porque el mensaje es la consecuencia del diagnóstico, no al revés.

Cada reactivación sale con una secuencia corta: mensaje, un seguimiento con ángulo distinto y un cierre de archivo. Sobre cuántos toques tiene sentido dar antes de parar, está [este artículo](/blog/cuantos-toques-en-outbound).

## Un ejemplo

```text
Usa la skill de reactivación de oportunidades paradas.

Te paso el export de oportunidades abiertas de nuestro CRM (adjunto el CSV,
62 filas con cuenta, contacto, cargo, etapa, importe, fecha de cierre
prevista, última actividad y propietario).

Vendemos software de gestión de flotas a empresas de transporte de 50 a 500
vehículos en España. Ticket medio 18.000 euros al año, el ciclo normal es de
cuatro a cinco meses.

Para las 15 oportunidades de más importe te pego al final los últimos correos
de cada hilo y las notas de las llamadas. Del resto solo tengo el export.
```

Devuelve el resumen con cuánto importe hay en cada grupo, la tabla de triaje fila a fila, y las fichas de las que se reactivan con el mensaje completo. Para las que llegan sin correos, marca el estado como desconocido y avisa de que el diagnóstico es más débil. También señala patrones: si "falta acceso al decisor" aparece en media lista, el problema no está en los seguimientos sino en cómo se cualifica antes. Si quieres fundamentar los mensajes con algo que haya cambiado en la cuenta, encaja bien con la skill de [detectar señales de compra](/skills/senales-de-compra).

## Cuándo no usarla

No sirve para reactivar una base de contactos de marketing que nunca llegó a ser oportunidad: eso es otro trabajo y otro tipo de envío. Tampoco es útil si tu CRM no registra actividad real y los campos de última interacción están vacíos o los llenan tareas automáticas, porque entonces el umbral de parón no mide nada; conviene arreglar eso antes.

Si lo que buscas es una secuencia de prospección en frío, aquí no hay nada que reconstruir: el valor de esta skill está en el histórico previo. Y si tu pipeline tiene menos de diez oportunidades abiertas, probablemente te salga más a cuenta releer los hilos tú mismo que montar el triaje.
