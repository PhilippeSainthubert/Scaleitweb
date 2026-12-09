---
title: "Cómo calcular el embudo de conversión B2B de web a cliente: skill"
description: "Skill que une GA4 y el CRM para calcular los ratios de paso de visita a lead, oportunidad y cliente, y señala el cuello de botella principal."
nombre: "Funnel de web a cliente cerrado"
tema: analitica
pubDate: 2026-12-10
necesita:
  - "Periodo y ciclo de venta aproximado"
  - "Visitas y formularios de GA4 por canal y mes"
  - "Export de leads web del CRM con su oportunidad y cierre"
  - "Qué cuenta como lead, oportunidad y cliente"
  - "Opcional: periodo anterior, segmento, comercial y ticket medio"
entrega: "El embudo visita, lead, oportunidad y cliente conciliado entre GA4 y el CRM, con ratios por cohorte y por canal, su fiabilidad y el cuello de botella con los clientes que hay en juego."
herramientas: ["GA4", "CRM", "Hoja de cálculo"]
preguntas:
  - p: "¿Cómo se calcula el embudo de conversión en B2B?"
    r: "Se cuentan las visitas en GA4 y los leads, oportunidades y clientes en el CRM, y se divide cada etapa entre la anterior. Con ciclos de venta largos conviene hacerlo por cohortes: seguir a los leads que entraron en una ventana y ver qué pasó con esos mismos leads, en lugar de comparar recuentos del mismo mes."
  - p: "¿Por qué no coinciden los leads de GA4 con los del CRM?"
    r: "GA4 pierde datos por consentimiento de cookies y bloqueadores, y puede contar formularios duplicados o spam que el CRM filtra. La skill compara las dos cifras mes a mes, explica la diferencia y usa el CRM como fuente de verdad para lead, oportunidad y cliente."
  - p: "¿El cuello de botella es la etapa con el ratio más bajo?"
    r: "No. Visita a lead siempre es el ratio más bajo del embudo. El cuello de botella es la etapa donde tus propios canales, segmentos o comerciales demuestran que se puede convertir mejor, y donde llegar a esa referencia sumaría más clientes."
  - p: "¿Necesito un export por registro o me valen los totales por mes?"
    r: "Valen los totales, pero los ratios salen por periodo y quedan marcados como aproximados. Con el export de leads con sus fechas de oportunidad y cierre la skill trabaja por cohortes y el resultado es bastante más fiable."
---

Para calcular el embudo de conversión B2B de verdad hay que unir dos fuentes que no se hablan: GA4 cuenta las visitas y el CRM sabe qué leads acabaron en oportunidad y en cliente. Esta skill monta ese embudo completo, de la visita al cliente cerrado, con los ratios de paso de cada etapa por cohorte y por canal, y te dice cuál es el cuello de botella principal y cuántos clientes hay en juego si lo arreglas.

Compensa cuando tienes datos en los dos sitios pero nadie ha juntado la foto entera, o cuando marketing dice que entran leads y ventas dice que no sirven y hace falta ver en qué escalón se pierde el negocio.

## Para qué sirve

El problema habitual no es la falta de datos, es que cada equipo mira su trozo. Marketing reporta visitas y formularios desde GA4, ventas reporta oportunidades desde el CRM, y el ratio de visita a cliente no lo calcula nadie o lo calcula cada uno de una forma.

Hecho a mano o con un prompt suelto, salen siempre los mismos errores. Se cuentan los leads con el evento de GA4 en lugar de con el CRM, y el embudo arrastra spam y envíos duplicados. Se mezclan leads de outbound o de ferias con los de la web, y el ratio de lead a oportunidad parece mejor de lo que es. Se dividen los clientes de un mes entre los leads del mismo mes, cuando esos clientes entraron meses antes. Y al final se señala como problema la etapa con el ratio más bajo, que casi siempre es visita a lead, aunque no sea ahí donde hay margen.

Otro fallo frecuente es dar por buenos ratios con diez casos. Con muestras pequeñas un solo cliente cambia la conclusión.

## Cómo trabaja

Primero fija qué cuenta como visita, lead, oportunidad y cliente, y qué se excluye. Sin eso, cualquier ratio posterior compara cosas distintas.

Después concilia los formularios de GA4 con los leads web del CRM mes a mes. Si la diferencia no tiene explicación, la señala antes de seguir, porque un evento duplicado o un formulario que no llega al CRM cambia el embudo entero. A partir de ahí manda el CRM, y GA4 solo aporta visitas y reparto por canal.

Luego decide si trabaja por cohortes o por periodo. Con el export por registro sigue a los leads de una ventana ya madura, excluyendo los meses más recientes que el ciclo de venta, y avisa si quedan muchas oportunidades abiertas. Calcula los ratios del total y de cada canal, y marca como orientativos los que tienen poca muestra. Si los canales de GA4 y los orígenes del CRM no casan, conviene revisar antes la [limpieza de UTMs mal etiquetadas](/skills/limpieza-utms-sucias).

El cuello de botella sale al final y por este orden: recorrido demostrado dentro de tu propia casa (un canal, segmento o comercial que ya convierte mejor con muestra suficiente), tendencia frente al periodo anterior y clientes que se ganarían si la etapa llegara a esa referencia. No usa medias del sector. Y antes de culpar a ventas comprueba si el problema viene de arriba, de la calidad del tráfico de un canal concreto.

## Un ejemplo

```text
Usa la skill de funnel de web a cliente. Periodo: enero a septiembre
de 2026. Ciclo de venta mediano: unos 75 días. Te paso dos CSV: de
GA4, sesiones y envíos de formulario por canal y mes; del CRM, todos
los leads con fecha de creación, origen, fecha de oportunidad si la
hubo, fecha de cierre, estado e importe. Lead es quien rellena el
formulario de contacto o demo; oportunidad, cuando ventas la pasa a
"Cualificada" con importe; cliente, oportunidad ganada. Tengo el
mismo export de 2025 para comparar.
```

Lo que recibes: un veredicto de tres líneas con el cuello de botella y su fiabilidad, las definiciones y exclusiones usadas, la tabla de conciliación entre GA4 y CRM, el embudo total por cohorte con la muestra de cada ratio y la comparación con el año anterior, el embudo por canal, el cálculo paso a paso de los clientes en juego, las comprobaciones que confirmarían la causa antes de actuar y un CSV con las fórmulas para tu hoja de cálculo. Todo lo que es supuesto va marcado.

## Cuándo no usarla

No la uses si el CRM no distingue qué leads vienen de la web: el embudo saldría mezclado y los ratios no significarían nada. Arregla primero el campo de origen. Tampoco tiene mucho sentido si cierras muy pocos clientes al año desde la web, porque los ratios de las últimas etapas no serán estables.

Si solo quieres saber en qué paso del formulario o de la landing abandona la gente, el trabajo es otro: lo hace el [mapa de fugas del embudo web](/skills/embudo-conversion-fugas). Y si el embudo que te interesa es el del CRM etapa por etapa, con tiempos en cada fase y todos los orígenes, usa el [análisis de conversión y fugas por etapa](/skills/analisis-conversion-por-etapa).
