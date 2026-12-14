---
title: "Plantilla de briefing para automatizar con IA: skill de formulario"
description: "Skill que diseña el formulario de briefing mínimo para que un agente de IA trabaje sin repreguntar, con campos, validaciones y su mapeo al prompt."
nombre: "Formulario de briefing que alimenta a un agente"
tema: agentes
pubDate: 2026-12-14
necesita:
  - "Qué hace el agente y qué entrega"
  - "El prompt del agente o los pasos que sigue"
  - "Quién rellena el formulario"
  - "De tres a cinco encargos reales con las repreguntas que hubo"
  - "La herramienta de formularios y el flujo intermedio, si los hay"
entrega: "El formulario campo a campo con tipo, validación y texto de ayuda, la tabla de mapeo de cada respuesta a su variable del prompt con qué hacer si llega vacía, el bloque de datos listo para pegar y los envíos de prueba."
herramientas: ["Typeform", "Google Forms", "Tally", "n8n"]
preguntas:
  - p: "¿Cuántos campos debe tener un formulario de briefing para un agente?"
    r: "Los que cambian la salida y nada más. La skill descarta lo que es igual en todos los encargos y lo que se puede sacar del CRM o de la web, y si quedan más de diez obligatorios lo trata como señal de que el formulario mezcla dos tareas."
  - p: "¿Monta el formulario en Typeform, Tally o Google Forms?"
    r: "No. Entrega el diseño y el mapeo, y deja marcadas como pendientes de comprobar las validaciones y la lógica condicional que dependen de cada herramienta. Montarlo con el diseño delante es mecánico."
  - p: "¿Qué pasa si alguien rellena mal el formulario?"
    r: "Cada campo lleva definido qué hace el agente si llega vacío o contradictorio: usar un valor por defecto y decirlo, trabajar sin él y señalarlo, o parar y devolver el formulario. La idea es que el agente nunca rellene el hueco con una suposición callada."
---

Una plantilla de briefing para automatizar con IA funciona si cada campo existe porque el agente lo necesita para decidir algo, y si cada respuesta llega al prompt en un sitio concreto. Esta skill diseña ese formulario mínimo a partir de lo que hace tu agente y de encargos reales, y entrega el mapeo de cada campo a su variable del prompt, con qué hacer cuando llega vacía.

Compensa cuando ya tienes un agente o un prompt que funciona bien en tus manos, pero falla en cuanto el encargo lo rellena otra persona: un cliente, un comercial, alguien de otro equipo.

## Para qué sirve

El problema habitual no es el modelo, es lo que le llega. Un agente con un buen prompt y un briefing pobre devuelve algo genérico o, peor, rellena los huecos con suposiciones que nadie detecta. Y si el agente está pensado para preguntar, la ida y vuelta se come el tiempo que se quería ahorrar.

Hecho a mano, el formulario suele salir de dos maneras. Una, demasiado largo: se copian las preguntas de un briefing de agencia de toda la vida, con campos que el agente no usa y que la gente rellena con prisa, de modo que bajan la calidad de los que sí importan. Otra, demasiado abierto: tres cajas de texto libre que el agente interpreta como puede.

Con un prompt suelto pasa algo parecido: sale una lista de preguntas razonable, pero sin decir qué variable alimenta cada una, en qué parte del prompt entra ni qué hace el agente si falta. Es ahí donde se rompe en producción. Si quieres ver por qué estos fallos aparecen semanas después y no el primer día, está explicado en [por qué falla tu agente de IA en el mes dos](/blog/por-que-falla-tu-agente-de-ia).

## Cómo trabaja

Empieza por el agente, no por el formulario. Recorre el prompt o la tarea y apunta cada dato que cambia la salida. Luego clasifica cada uno: constante (va fijo en el prompt), obtenible (lo saca el flujo del CRM o de la web), inferible (lo deduce el agente) o hay que preguntarlo. Solo lo último llega al formulario.

Después prueba la lista contra encargos reales. Cada repregunta que hubo que hacer en el pasado es un campo que falta o uno mal formulado, y cada dato que se pidió y nadie usó es un campo que sobra. Si las variantes de la tarea cambian media lista, propone dos formularios o una pregunta inicial que abra ramas.

Con la lista cerrada, decide tipo y validación según el uso: campo cerrado cuando el agente toma un camino u otro, texto libre solo donde hace falta matiz y con un ejemplo en la ayuda, y una opción "No lo sé" donde sea realista no saberlo, para que nadie marque cualquier cosa.

Por último, el mapeo: nombre de variable común en formulario, flujo y prompt, transformación previa, posición en un bloque de datos separado de las instrucciones, y conducta si llega vacía. El orden importa porque cada paso recorta el anterior: si diseñas las preguntas antes de saber qué necesita el agente, acabas justificando campos en vez de quitarlos.

## Un ejemplo

```text
Usa la skill de formulario de briefing que alimenta a un agente.

Tenemos un agente que escribe la propuesta de un webinar para
clientes: título, enfoque, agenda y tres emails de invitación.
Lo rellenan los account managers después de hablar con el cliente.
Te pego el prompt del agente y cuatro encargos de los últimos
meses, con las preguntas que tuvimos que hacer después de cada uno.

Usaremos Tally y n8n en medio. El nombre del cliente, su sector y
su web ya están en el CRM.
```

Devuelve el formulario campo a campo, con la pregunta tal como la verá el account manager, su tipo, la validación y el texto de ayuda; la tabla que lleva cada respuesta a su variable del prompt; el bloque de datos listo para pegar; la lista de lo que no se pregunta porque ya está en el CRM; los campos descartados con su motivo y cuatro envíos de prueba, uno de ellos mal rellenado a propósito.

## Cuándo no usarla

No sirve si la tarea del agente todavía no está clara. Un formulario no decide qué tiene que hacer el agente; si estás en ese punto, antes toca saber [qué procesos conviene dar a un agente](/blog/que-procesos-dar-a-un-agente).

Tampoco es para formularios de captación de leads en la web. Ahí el objetivo es que la gente convierta, no que un agente tenga contexto, y el equilibrio entre preguntar y perder envíos es otro.

No monta el formulario ni el flujo. Si lo que falta es la automatización que recoge la respuesta y llama al agente, el paso siguiente es la [especificación de workflow en n8n](/skills/spec-workflow-n8n-desde-proceso). Y no garantiza que el agente acierte: reduce las repreguntas, pero la salida hay que seguir revisándola.
