---
title: "Plantilla de plan de acción conjunto de cierre: skill de ventas"
description: "Skill que convierte la fecha objetivo y el proceso de compra del cliente en un plan conjunto hacia la firma, con hitos, responsables y fechas hacia atrás."
nombre: "Plan mutuo de cierre con el cliente"
tema: ventas
pubDate: 2026-12-07
necesita:
  - "Fecha objetivo de firma o de arranque"
  - "Notas de la oportunidad y con quién has hablado"
  - "Lo que sepas del proceso de compra del cliente"
  - "Qué vendes, importe aproximado y modalidad"
  - "Opcional: plazos de operaciones parecidas ya cerradas"
  - "Opcional: plan de implantación con su duración"
entrega: "El plan de acción conjunto hacia la firma: tabla de hitos con criterio de cierre, responsable con nombre en cada lado y fecha límite calculada hacia atrás, más el aviso de si la fecha cabe, los riesgos y la versión lista para enviar al cliente."
herramientas: ["Notas de la oportunidad", "Proceso de compra del cliente", "Calendario"]
preguntas:
  - p: "¿Qué es un plan mutuo de cierre?"
    r: "Es un calendario acordado con el cliente que recoge todo lo que tiene que pasar entre hoy y la firma, en los dos lados, con un responsable y una fecha por paso. Se llama mutuo porque el cliente lo corrige y lo asume, no solo lo recibe."
  - p: "¿Para qué tamaño de operación compensa?"
    r: "Compensa cuando hay varios pasos de aprobación o varias personas implicadas: revisión de seguridad, legal, compras o un comité. En una venta de un paso y un decisor, el plan sobra."
  - p: "¿No queda agresivo mandarle un plan al cliente?"
    r: "Queda agresivo si está escrito como presión comercial, con caducidades y fechas de tu trimestre. Escrito como un plan de proyecto conjunto, en el que tú también asumes tareas, lo normal es que el cliente agradezca la claridad."
  - p: "¿Y si el cliente no me devuelve el plan corregido?"
    r: "Eso ya es información. Un plan que nadie corrige suele indicar que no hay interés suficiente o que no estás hablando con quien decide, y conviene tratarlo como una señal de calificación, no como un fallo del documento."
---

Si buscas una plantilla de plan de acción conjunto para cerrar una venta, lo que de verdad hace falta no es la tabla: es el criterio que decide qué pasos entran, cuánto dura cada uno y si la fecha de firma cabe en los días que quedan. Esta skill reconstruye el proceso de compra del cliente, calcula las fechas hacia atrás desde la fecha objetivo, pone un responsable con nombre en cada lado y te dice, sin suavizarlo, si llegas.

Trabaja con lo que ya tienes: las notas de la oportunidad y lo que sepas de cómo compra ese cliente. Lo que no sepas no lo rellena por su cuenta: lo deja marcado y lo convierte en preguntas para la próxima conversación.

## Para qué sirve

Hay operaciones B2B que no se atascan en la negociación, sino en el calendario. Alguien dice "lo tenemos para final de mes", nadie ha contado cuánto tarda la revisión legal ni cada cuánto se reúne el comité que aprueba ese importe, y la firma se desplaza sola. El comercial lo descubre el último día.

Hecho a mano, el plan suele salir en el orden equivocado: se parte de hoy y se van sumando pasos hacia adelante, así que siempre cabe. Planificando hacia atrás desde la fecha, el desfase aparece a la primera. Y el otro fallo clásico es de contenido: el plan recoge los pasos del vendedor (enviar propuesta, hacer seguimiento) y da por hecho que el lado del cliente es "firmar".

Con un prompt suelto el problema es peor, porque el modelo se inventa el proceso interno del cliente: te coloca un departamento de compras que no existe y un plazo legal de diez días que nadie ha dicho. Esta skill separa siempre lo confirmado de lo supuesto.

## Cómo trabaja

Empieza por la fecha, no por los hitos. Antes de planificar nada comprueba de quién es esa fecha: si la justifica un evento del cliente, si es solo conveniente o si es tu cierre de trimestre disfrazado. Ese orden evita construir un calendario preciso sobre una base falsa.

Después reconstruye el lado del cliente: validación técnica, seguridad, legal, compras, aprobación de presupuesto, comité. A cada paso le pone duración de trabajo y tiempo de espera por separado, porque lo que mueve una firma casi nunca es el trabajo, es la cola. Solo entonces calcula hacia atrás y compara la cadena más larga con los días disponibles. Si no cabe, da el desfase en días y cuatro salidas: mover la fecha, recortar el alcance de la primera fase, paralelizar pasos o escalar dentro del cliente.

El cierre son dos documentos: el interno, con riesgos y calificación, y el que se comparte, escrito como plan de proyecto y con una petición explícita de corrección. Para que el plan tenga a la gente correcta antes de empezar, encaja bien después de [mapear el comité de compra de la cuenta](/skills/mapa-comite-compra), y las fechas que salen alimentan tu [previsión de ventas por ponderación y escenarios](/skills/prevision-ventas-ponderada).

## Un ejemplo

```text
Usa la skill de plan mutuo de cierre. Oportunidad: software de gestión
de flotas, 48.000 euros al año, para una empresa de logística de unos
300 empleados. Fecha objetivo: arranque el 1 de marzo, porque su
contrato actual vence el 28 de febrero. Hemos hecho discovery y una
demo con el director de operaciones y dos jefes de equipo. Nos ha dicho
que necesita el visto bueno de IT y que compras pide tres ofertas por
encima de 30.000 euros. No sé si hay revisión de seguridad ni quién
firma. Hoy es 7 de diciembre. Ellos cierran por Navidad dos semanas.
```

Lo que recibes: el veredicto sobre si el 1 de marzo cabe, la tabla de hitos con responsable y criterio de cierre, las preguntas que faltan por hacer (quién firma, si hay cuestionario de seguridad), los riesgos con su plan B y el texto del plan listo para enviar al director de operaciones.

## Cuándo no usarla

No la uses en ventas de un solo paso y un solo decisor: montar un plan conjunto para algo que se cierra en una llamada es ruido. Tampoco en una oportunidad que todavía no está calificada, porque un calendario hacia la firma sin un problema reconocido ni presupuesto es un ejercicio de ficción. Si estás en ese punto, lo anterior es [calificar la oportunidad con MEDDIC](/skills/calificacion-oportunidad-meddic).

Y no sustituye a la conversación. El plan es bueno en la medida en que el cliente lo corrige: si lo montas con supuestos y nunca lo validas con él, tendrás un documento ordenado con fechas que no significan nada.
