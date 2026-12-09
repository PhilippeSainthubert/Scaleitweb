---
title: "Cómo revisar el pipeline de ventas: plantilla y skill de IA"
description: "Skill que revisa tu export de pipeline operación a operación, marca fechas irreales, etapas inconsistentes y riesgos ocultos, y entrega el forecast por escenarios."
nombre: "Revisión de pipeline y forecast"
tema: ventas
pubDate: 2026-12-09
necesita:
  - "Export del pipeline abierto con importe, etapa, fechas y comercial"
  - "Objetivo del periodo y lo ya cerrado ganado"
  - "Las etapas del embudo en orden y qué significa cada una"
  - "Histórico de operaciones resueltas de 12 meses"
  - "Opcional: notas, próximos pasos y el forecast de la revisión anterior"
entrega: "La revisión de las operaciones que deciden el periodo con su categoría de forecast justificada, el forecast en escenario bajo, base y alto frente al objetivo, y la lista de lo que hay que verificar con dueño, fecha y consecuencia."
herramientas: ["Export de pipeline del CRM", "Histórico de cierres", "Etapas del embudo", "Hoja de cálculo"]
preguntas:
  - p: "¿Cómo se revisa el pipeline de ventas paso a paso?"
    r: "Primero se acota qué operaciones deciden el periodo, luego se pasa un filtro de datos que no necesita hablar con nadie (fechas en el pasado, etapas inconsistentes, estancamiento), después se comprueba qué evidencia falta en cada operación y solo entonces se asigna categoría y se calcula el forecast. Hacerlo en otro orden convierte la reunión en una ronda de opiniones."
  - p: "¿Cada cuánto conviene hacer la revisión de pipeline?"
    r: "Depende de tu ciclo de venta. Si el ciclo mediano es de tres meses, una revisión semanal solo mueve fechas; una mensual, con una más corta al cierre del trimestre, suele dar suficiente. La regla práctica es que entre dos revisiones hayan podido pasar cosas de verdad en las operaciones."
  - p: "¿En qué se diferencia de una previsión de ventas ponderada?"
    r: "La previsión ponderada aplica la probabilidad de cada etapa al pipeline y devuelve una cifra. Esta skill mira operación a operación qué evidencia hay detrás antes de contarla, y de ahí salen los escenarios. Una responde cuánto saldría si el pipeline fuese cierto, y la otra si lo es."
  - p: "¿Qué hace que una operación pueda estar en compromiso?"
    r: "Que el cliente reconozca un problema con una consecuencia, que alguien haya hablado con quien aprueba el gasto, que el proceso de compra y sus fechas estén claros y que haya un siguiente paso agendado. La etapa del CRM no es un argumento."
---

Si buscas cómo revisar el pipeline de ventas, el problema no suele ser la plantilla, es que la reunión se hace sobre datos que nadie ha comprobado. Se repasan las operaciones por orden de importe, cada comercial cuenta cómo lo ve, la fecha de cierre se mueve una semana más y la previsión sale de sumar lo que a todos les gustaría que pasase.

Esta skill hace la revisión antes de la reunión. Coge tu export de pipeline, acota las operaciones que de verdad deciden el periodo, marca las fechas irreales y las etapas que no cuadran con los datos, busca el riesgo oculto en forma de evidencia que falta, asigna a cada operación una categoría de forecast justificada y devuelve la previsión en escenario bajo, base y alto, con la lista de lo que hay que verificar antes de la siguiente revisión.

## Para qué sirve

Sirve para el momento en que hay que comprometerse con una cifra: cierre de mes, de trimestre, consejo, o una previsión que va a condicionar contrataciones. Lo que se pone en juego no es la precisión del número, es qué se hace con las dos o tres semanas que quedan.

Hecho a mano, falla casi siempre por lo mismo. La fecha de cierre se usa como si fuera un dato del cliente cuando es una estimación del comercial. Una etapa avanzada se lee como probabilidad alta, aunque dentro no haya nadie que firme. Las operaciones que llevan meses sin actividad siguen sumando porque nadie quiere ser quien las cierra como perdidas. Y el forecast sale como un número único, sin decir qué parte se apoya en algo confirmado y qué parte es confianza. Si lo que te preocupa es el estado general de los datos antes de mirar operación a operación, ese trabajo lo hace la [revisión de higiene del pipeline abierto](/skills/higiene-pipeline-oportunidades).

Con un prompt suelto aparece otro fallo: el modelo asigna probabilidades de sector a tus etapas, las multiplica y devuelve una previsión con dos decimales que no se apoya en ninguna operación concreta.

## Cómo trabaja

El orden importa y es deliberado. Primero el perímetro, porque revisar todo el pipeline abierto diluye la revisión en operaciones que no van a decidir nada. Después el filtro de datos, que se pasa sin hablar con nadie: fechas de cierre en el pasado, fechas que no dejan margen para el ciclo mediano de su etapa, estancamiento medido contra tu propia cadencia de toques, importes sospechosos y fechas ya movidas varias veces.

Solo cuando los datos están marcados tiene sentido mirar el riesgo, y el riesgo se define como evidencia ausente, no como corazonada: problema reconocido por el cliente, acceso a quien aprueba el gasto, proceso de compra con fechas y consecuencia de no hacer nada. Cada una se marca como confirmada, declarada por el comercial o ausente, y esa distinción es la que sostiene todo lo demás.

La categoría sale de la evidencia, nunca de la etapa, y el forecast sale de las categorías. Al final, dos controles que suelen cambiar la conversación: cuánto del escenario base depende de las tres operaciones mayores y qué ha cambiado desde la revisión anterior. Y cada hueco se convierte en una verificación con dueño, fecha y consecuencia escrita, porque una lista sin consecuencia se repite idéntica al mes siguiente. Para ordenar los pasos hacia la firma de las operaciones que sí tienen evidencia, encaja después el [plan mutuo de cierre](/skills/plan-mutuo-de-cierre).

## Un ejemplo

```text
Usa la skill de revisión de pipeline y forecast. Te paso el export de
oportunidades abiertas (id, cuenta, importe, etapa, fecha de cierre,
fecha de creación, última actividad, comercial, próximo paso) y el
histórico de operaciones resueltas de los últimos 18 meses. Nuestras
etapas son: Cualificada, Discovery, Propuesta, Negociación, Cierre.
Objetivo del trimestre: 450.000 euros, quedan cinco semanas y llevamos
180.000 cerrados. Quiero saber con qué me puedo comprometer.
```

Lo que recibes: el perímetro revisado, la tabla de incidencias de datos con lo que hay que corregir y quién, la revisión operación a operación con categoría propuesta y evidencia que falta, los tres escenarios con su composición y el hueco frente al objetivo, el peso de las tres operaciones mayores, la lista de verificación y las preguntas concretas para cada operación en la reunión.

## Cuándo no usarla

No la uses si lo que buscas es una cifra de previsión rápida a partir de probabilidades por etapa: eso es más corto y lo hace la [previsión de ventas por ponderación y escenarios](/skills/prevision-ventas-ponderada). Tampoco si tu pipeline tiene cuatro operaciones abiertas, porque entonces la revisión es una conversación, no un análisis.

Y si el CRM está tan desactualizado que las fechas y las etapas no significan nada, la skill te va a devolver una tabla de incidencias larga y poco más. Eso también es información útil, pero el trabajo que toca antes es arreglar el registro, no revisar el forecast.
