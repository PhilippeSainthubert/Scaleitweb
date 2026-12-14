---
title: "Cómo calcular el ROI de la IA en marketing: skill de caso de negocio"
description: "Skill que convierte un proceso manual con volúmenes y tiempos en el caso de negocio de un agente de IA: horas ahorradas, costes y punto de equilibrio."
nombre: "Caso de negocio de un agente de IA"
tema: agentes
pubDate: 2026-12-14
necesita:
  - "El proceso paso a paso y qué parte haría el agente"
  - "Volumen mensual y tiempo por unidad"
  - "Quién lo hace y su coste por hora"
  - "Coste previsto de montaje, uso y mantenimiento"
  - "Qué se hará con las horas liberadas"
  - "Datos de un piloto, si los hay"
entrega: "Un caso de negocio con resumen para dirección, supuestos con su origen, horas ahorradas, costes, escenarios bajo, base y alto, punto de equilibrio, riesgos y, si hace falta, el plan del piloto con sus umbrales."
herramientas: ["Hoja de cálculo", "Datos de volumen del proceso"]
preguntas:
  - p: "¿Cómo se calcula el ROI de un agente de IA en marketing?"
    r: "Se parte del coste actual del proceso (volumen por tiempo por coste por hora), se resta lo que sigue siendo humano con el agente, como revisar y tratar excepciones, y se comparan esas horas ahorradas con el coste de montarlo, usarlo y mantenerlo. El resultado útil no es un porcentaje, sino los meses que tarda en recuperarse la inversión."
  - p: "¿Las horas ahorradas cuentan como ahorro de dinero?"
    r: "Solo si dejan de salir euros: una contratación que no se hace, un servicio externo que se reduce. Si el equipo simplemente gana tiempo, es capacidad liberada y la skill la presenta en horas salvo que haya un destino concreto para ella."
  - p: "¿Qué pasa si no tengo datos de tiempos?"
    r: "La skill te propone cronometrar entre 15 y 20 casos reales antes de calcular. Si sigues sin ellos, trabaja con tu estimación pero la marca como supuesto en cada tabla, y el caso sale con rangos más amplios."
  - p: "¿Sirve si el resultado es que no compensa?"
    r: "Sí, y es uno de los resultados más valiosos. La skill no maquilla un caso negativo: dice qué tendría que cambiar, alcance, coste o volumen, para que saliera."
---

Esta skill calcula el ROI de un agente de IA en marketing a partir de un proceso que hoy se hace a mano: con sus volúmenes, sus tiempos y su coste por hora, devuelve las horas que de verdad se ahorran, lo que cuesta el agente y en cuántos meses se recupera la inversión. Lo entrega como un caso de negocio listo para presentar a dirección, con escenarios, riesgos y una recomendación de seguir, pilotar o no hacerlo.

Compensa cuando ya tienes elegido un proceso candidato (cualificar leads, preparar informes, investigar cuentas, enriquecer el CRM) y alguien tiene que aprobar el presupuesto o el tiempo del equipo para montarlo.

## Para qué sirve

La pregunta de cómo calcular el ROI de la IA en marketing suele responderse con una multiplicación optimista: tantas tareas al mes, tantos minutos cada una, por el coste de la hora, y sale una cifra que parece imposible de rechazar. Dirección la mira, desconfía y pide más datos.

Los fallos son casi siempre los mismos. Se supone que el agente hace el cien por cien de los casos y que nadie revisa lo que produce. Se olvida el mantenimiento, como si un agente en producción no necesitara un responsable. Se cuenta el tiempo liberado como dinero ahorrado, aunque el equipo siga cobrando lo mismo y nadie sepa a qué dedicará esas horas. Y se ignora que los primeros meses el agente no rinde a pleno.

Con un prompt suelto pasa algo parecido: el asistente rellena los huecos con porcentajes de mejora genéricos y precios de memoria, y el caso queda redondo y frágil. Cuando alguien pregunta de dónde sale una cifra, no hay respuesta.

## Cómo trabaja

Empieza por la línea base: cuánto cuesta hoy el proceso, paso a paso, y de dónde sale cada tiempo. Sin esa foto no hay nada que comparar, y es donde más se exagera.

Después separa qué hace el agente solo, qué hace con revisión humana y qué sigue siendo humano. De ahí salen las dos cifras que deciden el caso: la cobertura, qué parte de los casos puede tratar, y el tiempo residual, lo que una persona sigue dedicando a cada uno.

Solo entonces traduce horas a dinero, separando ahorro de caja, capacidad liberada y efecto en ingresos, que no se suman sin avisar. Luego reúne los costes completos (montaje, uso, mantenimiento y cambio) y calcula el beneficio neto mensual, el punto de equilibrio con una rampa de arranque y tres escenarios. Para el coste de uso puedes apoyarte en la skill de [coste y límites de un agente](/skills/coste-y-limites-de-un-agente), que lo calcula por ejecución.

La cifra que más ayuda a decidir es la cobertura de equilibrio: el porcentaje mínimo de casos que el agente tiene que resolver para recuperar la inversión en el plazo que dirección acepta. Convierte una discusión de opiniones en algo que un piloto puede medir en pocas semanas. Por eso los riesgos y el plan de piloto van al final: dependen de saber qué supuesto sostiene el caso.

## Un ejemplo

```text
Usa la skill de caso de negocio de un agente de IA.

Proceso: cada lead del formulario lo revisa una persona de
marketing, busca la empresa en su web y en LinkedIn, rellena
sector y tamaño en el CRM y decide si pasa a ventas.

Volumen: unos 300 leads al mes, más en meses de feria.
Tiempo: cronometramos 20 casos, te pego la tabla.
Lo hace una persona de marketing, te paso su salario bruto.

El agente lo montaría un proveedor externo, te paso su
presupuesto. El uso mensual aún no lo tenemos calculado.

La idea es no contratar a la segunda persona que pedía el
equipo. Dirección quiere recuperar la inversión en un año.
```

Devuelve un resumen de un párrafo para dirección, la tabla de supuestos con el origen de cada dato, la línea base por paso, el antes y después con los minutos que quedan para revisar, los costes con la celda del uso mensual marcada como pendiente y el importe máximo que podría tener sin romper el caso, los tres escenarios con sus meses hasta recuperar, la cobertura de equilibrio, los riesgos y las fórmulas para replicarlo en tu hoja de cálculo. Las cifras salen de tus datos; las que no, aparecen como supuestos.

## Cuándo no usarla

No sirve para elegir qué proceso automatizar. Si todavía estás en esa fase, primero conviene decidir [qué procesos dar a un agente de IA y cuáles no](/blog/que-procesos-dar-a-un-agente).

Tampoco mide el retorno de un agente que ya funciona. Para eso hacen falta datos reales de uso, no supuestos, y el método está en la guía sobre [cómo medir si un agente de IA te ahorra dinero](/blog/medir-retorno-agente-de-ia).

Y si el proceso no tiene volumen, porque ocurre unas pocas veces al mes, el cálculo casi siempre saldrá negativo o muy incierto. La skill lo dirá, pero quizá no necesites el caso completo para saberlo.
