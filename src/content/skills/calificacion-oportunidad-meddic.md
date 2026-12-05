---
title: "Cómo calificar oportunidades con MEDDIC: skill y plantilla"
description: "Skill que califica una oportunidad con MEDDIC desde tus notas de discovery: marca cada criterio como cubierto, débil o ausente y da las preguntas que faltan."
nombre: "Calificación de oportunidad con marco MEDDIC"
tema: ventas
pubDate: 2026-12-05
necesita:
  - "Notas o transcripción de las llamadas de discovery, con fecha"
  - "Ficha de la oportunidad: etapa, importe y fecha de cierre"
  - "Qué vendes y a quién, en dos frases"
  - "Opcional: emails, organigrama y competidor conocido"
entrega: "La calificación de la oportunidad criterio a criterio, con la evidencia literal que sostiene cada uno, el riesgo de la fecha de cierre y las preguntas concretas para cerrar cada hueco, con a quién hacerlas y cuándo."
herramientas: ["Notas de discovery", "Transcripciones de llamada", "Ficha de oportunidad del CRM"]
preguntas:
  - p: "¿Qué significa MEDDIC exactamente?"
    r: "Es un marco de calificación de oportunidades B2B con seis criterios: métricas, comprador económico, criterios de decisión, proceso de decisión, dolor identificado y champion. MEDDPICC añade dos más, el proceso de firma y la competencia."
  - p: "¿La skill decide si voy a ganar la operación?"
    r: "No. Mide cuánto sabes de la operación y con qué evidencia, no la probabilidad de cierre. Una puntuación alta significa que la conoces bien, no que esté ganada."
  - p: "¿Sirve si mis notas son un par de párrafos sueltos?"
    r: "Sí, pero saldrán muchos criterios ausentes, y eso también es un resultado útil. La skill te dirá qué preguntar en la siguiente llamada en vez de rellenar los huecos a ojo."
  - p: "¿Puedo usarla para calificar todo el pipeline de golpe?"
    r: "No está pensada para eso: trabaja una oportunidad cada vez, porque la calificación depende de leer las notas. Para revisar el pipeline entero hay otra skill."
---

Para calificar una oportunidad con MEDDIC necesitas dos cosas: una vara fija para los seis criterios y la disciplina de no dar por bueno lo que nadie de la cuenta te ha confirmado. Esta skill hace las dos. Le pasas tus notas de discovery y la ficha de la oportunidad, y devuelve cada criterio marcado como cubierto, débil o ausente, con la frase concreta que lo sostiene y las preguntas que te faltan por hacer.

Funciona con MEDDIC de base y con MEDDPICC si quieres añadir proceso de firma y competencia. No necesita acceso al CRM: lee lo que le pegas y devuelve la ficha de calificación más el siguiente paso.

## Para qué sirve

Las operaciones que se caen en el último momento casi nunca se caen por el precio. Se caen porque apareció un decisor que nadie había visto, porque el proyecto no tenía fecha propia dentro del cliente, o porque el contacto entusiasta no tenía ninguna influencia real. Calificar sirve para que eso salga a la luz en la semana dos y no en la semana doce.

Hecho a mano, el ejercicio se degrada rápido. El comercial rellena los campos de MEDDIC en el CRM desde lo que recuerda y desde lo que le gustaría que fuera verdad: "presupuesto aprobado" porque le dijeron que hay interés, "champion identificado" porque alguien le responde rápido los emails. La ficha queda verde y no mide nada.

Con un prompt suelto el problema es otro. El modelo te explica qué significa cada letra de MEDDIC y te da consejos genéricos, o peor, completa los huecos con lo que suena razonable para una empresa de ese sector. Lo que hace falta es justo lo contrario: una clasificación estricta de la evidencia, donde lo que dijo el cliente puntúa, lo observable puntúa, y lo que cree el comercial se anota aparte.

## Cómo trabaja

Primero separa evidencia de relato. Cada afirmación de las notas cae en dicho por el cliente, observado o supuesto del comercial, con fecha y autor. Este orden importa: si puntúas antes de clasificar, acabas justificando la puntuación en vez de medirla.

Después aplica a cada criterio su propia vara, con el listón explícito de qué cuenta como cubierto. Una métrica es cubierta cuando hay una cifra del negocio del cliente; un champion lo es cuando alguien ha hecho algo por ti sin que se lo pidieras, no cuando te contesta rápido.

Luego cruza la puntuación con la etapa, porque lo que se le exige a una oportunidad en discovery no es lo mismo que en negociación, y un criterio ausente que esa etapa exigía es un hallazgo grave, no una tarea pendiente. Si al revisar ves que el problema es de todo el embudo y no de este deal, la skill de [revisión de higiene del pipeline abierto](/skills/higiene-pipeline-oportunidades) va por ese otro lado.

Termina convirtiendo cada hueco en preguntas redactadas tal cual se dirían, con destinatario y momento, y marcando las dos o tres que cambiarían el veredicto. Para preparar la conversación donde las vas a hacer encaja bien el [guion de discovery consultivo](/skills/guion-discovery-consultivo), y si el hueco está en quién decide, el [mapa del comité de compra](/skills/mapa-comite-compra).

## Un ejemplo

```text
Califica esta oportunidad con MEDDIC. Te pego mis notas de las tres
llamadas (fechas y asistentes incluidos) y la ficha: empresa de logística,
etapa Propuesta, 48.000 euros, cierre previsto el 31 de enero, última
actividad hace 12 días. Vendemos software de planificación de rutas a
operadores de última milla, ticket habitual entre 30.000 y 60.000 al año.
Hay un competidor en la mesa, pero no sé cuál.
```

Lo que recibes: la cabecera de la operación, el veredicto con su puntuación y el motivo en una frase, la tabla con los seis criterios y la cita que sostiene cada uno, los riesgos con el dato que los respalda, el bloque de preguntas por criterio con a quién hacerlas, el siguiente paso con fecha y la lista de lo que era suposición y no evidencia.

## Cuándo no usarla

No la uses sin notas reales. Si solo tienes la ficha del CRM, la calificación saldrá casi entera en ausente y el ejercicio se convierte en una lista de deberes, útil pero pobre.

Tampoco es la herramienta para revisar cincuenta oportunidades de una sentada ni para calcular un forecast ponderado: la puntuación mide cuánto sabes, no la probabilidad de cierre, y mezclarlas te da un número falso con aspecto de dato. Y si tu venta es transaccional, de ciclo corto y un solo interlocutor, MEDDIC te va a sobrar: ahí basta con un criterio de calificación de tres preguntas.
