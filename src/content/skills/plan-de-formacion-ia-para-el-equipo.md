---
title: "Cómo formar a tu equipo de marketing en IA: skill con el plan"
description: "Skill que convierte los roles y el nivel real de tu equipo en un plan de formación en IA por perfiles, con ejercicios sobre tareas reales y calendario."
nombre: "Plan de formación en IA para el equipo"
tema: agentes
pubDate: 2026-12-19
necesita:
  - "Roles del equipo y personas en cada uno"
  - "Nivel actual de uso de IA, o datos para medirlo"
  - "Tareas que se repiten cada semana en cada rol"
  - "Herramientas aprobadas y qué datos admiten"
  - "Horas disponibles y fechas bloqueadas"
entrega: "Un plan de formación por perfiles con módulos, ejercicios sobre tareas reales, rúbricas de evaluación, calendario de sesiones y medición de adopción, más la encuesta de nivel si no la había."
herramientas: ["Encuesta de nivel", "Casos reales del equipo", "Calendario"]
preguntas:
  - p: "¿Cómo se forma a un equipo de marketing en inteligencia artificial?"
    r: "Practicando sobre las tareas que el equipo hace cada semana, no con un curso genérico. Primero se mide el nivel real de cada persona, después se agrupa por perfil y cada sesión termina con algo que la persona usa en su trabajo al día siguiente."
  - p: "¿Cuánto tiempo hay que dedicar a formar al equipo en IA?"
    r: "Depende de las horas que el equipo pueda dedicar sin descuidar su trabajo, y la skill parte de esa cifra. Si el plan no cabe, recorta tareas por perfil en lugar de alargar sesiones."
  - p: "¿Cómo sé si la formación en IA ha funcionado?"
    r: "Con dos medidas: la rúbrica de cada ejercicio, con un umbral fijado antes, y la adopción unas semanas después, es decir, en cuántas tareas elegidas la persona usa la IA de forma habitual. La satisfacción con la sesión no lo dice."
---

Esta skill construye el plan para formar a tu equipo de marketing en inteligencia artificial a partir de lo que cada persona hace de verdad y de lo que ya sabe. Devuelve perfiles de formación, ejercicios sobre tareas reales del equipo, criterios para evaluar cada uno y un calendario de sesiones que cabe en las horas disponibles.

Compensa cuando la empresa ya ha decidido que el equipo use IA y la realidad es desigual: dos personas la usan a diario, la mayoría la abre de vez en cuando para preguntas sueltas y alguien no la ha probado. También cuando ya se hizo una formación general y, un mes después, casi nadie la usa en su trabajo.

## Para qué sirve

El fallo más común al formar en IA es enseñar la herramienta en lugar de enseñar tareas. Una sesión de "buenas prácticas de prompting" funciona bien en la sala y se olvida en cuanto la persona vuelve a su mesa, porque no ha conectado lo aprendido con el informe de los lunes, el brief de la campaña o la respuesta a un lead.

El segundo fallo es tratar a todo el equipo igual. Quien ya construye plantillas se aburre en la sesión básica y quien nunca la ha usado se pierde en la avanzada. Y el tercero es medir la formación por la encuesta de satisfacción, que dice si la sesión gustó, no si alguien cambió su forma de trabajar.

Con un prompt suelto suele salir un temario genérico: introducción, prompting, casos de uso, ética. Correcto y aplicable a cualquier empresa, que es justo el problema.

## Cómo trabaja

Empieza por las tareas, no por la herramienta. Por cada rol elige entre dos y cuatro tareas que se repiten cada semana, llevan tiempo suficiente para notar el ahorro, tienen alguien capaz de juzgar el resultado y usan datos que la política permite meter en la herramienta. Si aún no tenéis esa política escrita, la skill de [política de uso de IA para el equipo](/skills/politica-de-uso-de-ia-en-el-equipo) la deja resuelta antes.

Después mide el nivel con una encuesta de práctica, con preguntas como "¿para qué tarea la usaste la última vez y qué cambiaste del resultado?", más un ejercicio corto. La autoevaluación sola engaña, así que si encuesta y ejercicio no coinciden, manda el ejercicio. Cada persona queda en uno de cuatro niveles, de "no la usa" a "construye plantillas para otros".

Con rol y nivel forma como mucho cuatro perfiles, en grupos de cuatro a ocho personas. Diseña una base común corta y módulos por perfil, cada uno con un objetivo observable, un ejercicio con material del equipo, un entregable que la persona se lleva y práctica entre sesiones. Las rúbricas se fijan antes de las sesiones, y la adopción se mide semanas después.

El orden importa: si se diseña el temario antes de saber qué tareas y qué nivel hay, sale un curso, no un plan para tu equipo.

## Un ejemplo

```text
Usa la skill de plan de formación en IA para el equipo.

Somos una empresa B2B de software. Marketing: 6 personas
(2 contenidos, 2 paid, 1 marketing ops, 1 diseño).
Ventas: 5 SDR. Tenemos un asistente de chat con plan de
empresa aprobado; datos de clientes, solo anonimizados.

Nivel: no lo hemos medido. Sé que la persona de marketing
ops ya ha montado plantillas para el equipo.

Cada persona puede dedicar unas 2 horas a la semana entre
febrero y marzo. En la segunda quincena de marzo no se
puede: cerramos trimestre.
```

Como no hay datos de nivel, la skill entrega primero la encuesta y un plan provisional marcado como pendiente. En el plan propone perfiles como contenidos y diseño, paid y SDR, con tareas como el primer borrador de un artículo desde notas, la lectura del informe semanal de campañas o la investigación de una cuenta antes de escribir. La persona de marketing ops pasa a ayudar en las sesiones en lugar de recibir la formación básica. Cada módulo lleva su ejercicio, su rúbrica y su entregable, y el calendario salta la quincena bloqueada y cierra con una sesión de seguimiento.

## Cuándo no usarla

No imparte la formación ni prepara las diapositivas: deja definido qué preparar y quién lo hace. Tampoco elige qué herramienta de IA contratar ni compara modelos.

Si el equipo aún no sabe para qué quiere la IA, antes conviene decidir qué tareas delegar: el [catálogo de agentes por equipo](/skills/catalogo-de-agentes-por-equipo) sirve para eso. Y si lo que falta no es formación sino plantillas compartidas, empieza por una [plantilla de prompt reutilizable](/skills/plantilla-prompt-reutilizable-equipo).

No promete ahorros de tiempo. Los mide en la evaluación, con los datos de cada persona.
