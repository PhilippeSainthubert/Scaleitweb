---
title: "Cómo auditar los workflows de HubSpot: skill de IA"
description: "Skill que audita los workflows de tu CRM: detecta bucles, solapes, reglas que se pisan y correos duplicados, y ordena la limpieza por riesgo."
nombre: "Auditoría de workflows y automatizaciones"
tema: crm
pubDate: 2026-12-10
necesita:
  - "El listado de workflows activos con disparador, condiciones y acciones"
  - "Qué campos escribe, qué emails envía y a quién asigna cada uno"
  - "Las integraciones que escriben en el CRM"
  - "Opcional: ejecuciones por workflow y casos de registros con problemas"
entrega: "El inventario normalizado, el mapa de campos que escriben varios workflows, los hallazgos con su evidencia y su riesgo, y un plan de consolidación por olas con comprobación previa y vuelta atrás para cada cambio."
herramientas: ["Listado de workflows", "HubSpot", "Salesforce", "Pipedrive"]
preguntas:
  - p: "¿Cómo sé si dos workflows de HubSpot se están pisando?"
    r: "Busca los campos que escriben dos o más workflows o integraciones. Si ponen valores distintos en el mismo campo, gana el último que se ejecuta, y el historial de cambios de ese campo en un registro concreto suele confirmarlo."
  - p: "¿Sirve para Salesforce o Pipedrive, o solo para HubSpot?"
    r: "Sirve para cualquier CRM, porque trabaja con la descripción de cada automatización y no con la herramienta. Lo que cambia según el CRM es cómo funcionan la reinscripción y la salida de registros, y eso la skill te pide comprobarlo antes de cambiar nada."
  - p: "¿La skill apaga o modifica los workflows?"
    r: "No. Entrega el diagnóstico y el plan, con qué comprobar antes de cada cambio y cómo deshacerlo. La ejecución la hace una persona en el CRM, empezando por desactivar y no por borrar."
---

Auditar los workflows de HubSpot, o de cualquier CRM, consiste en mirar todas las automatizaciones a la vez y ver cómo se cruzan: qué campos escribe cada una, cuáles los leen y quién manda un email al mismo contacto. Esta skill lo hace con el listado y la descripción de tus automatizaciones activas, detecta solapes, bucles, reglas que se pisan, acciones huérfanas y correos duplicados, y te devuelve un plan de consolidación ordenado por riesgo.

Compensa cuando el CRM lleva años acumulando workflows de distintas personas, cuando un campo cambia "solo" y nadie sabe por qué, o antes de una migración, para no llevarte el desorden al sistema nuevo.

## Para qué sirve

Cada workflow, por separado, suele tener sentido. El problema aparece entre ellos. Marketing monta uno que pone el lead en MQL cuando llega a cierta puntuación, ventas monta otro que lo devuelve a lead si no hay actividad, y una integración reescribe el estado cada noche. Tres reglas razonables que juntas producen un campo que va y viene, un propietario que cambia tras la asignación manual o un contacto que recibe dos bienvenidas el mismo día. Son de las [señales de que el CRM está frenando a ventas](/blog/senales-crm-frena-ventas) que más cuesta rastrear.

Hecho a mano, la revisión suele ir workflow por workflow: se abre uno, se entiende, se pasa al siguiente. Así no se ven los conflictos, porque están en la relación entre dos fichas que nadie compara. Y las integraciones externas casi nunca entran en la revisión, aunque escriban en los mismos campos.

Con un prompt suelto el fallo es otro: el asistente opina sobre cada automatización por su nombre, propone borrar lo que parece repetido y no distingue un bucle real de una cadena larga que se ejecuta una sola vez.

## Cómo trabaja

Primero normaliza el inventario: una ficha por workflow con los mismos campos, incluidas las integraciones como si fueran workflows.

Después construye el mapa de campos compartidos: quién escribe y quién lee cada campo. Es el paso del que depende todo lo demás. Un campo con varios escritores es un posible conflicto, uno que se escribe y nadie lee apunta a una acción huérfana, y uno que se lee y nadie escribe deja un workflow que nunca se dispara.

Con ese mapa busca los cinco tipos de problema: bucles, reglas que se pisan, solapes de audiencia, acciones huérfanas y correos que se duplican entre workflows, secuencias y herramientas de email externas. Cada hallazgo se marca como confirmado o inferido y se puntúa por impacto y alcance, con lo que toca a consentimiento siempre arriba.

Al final propone la consolidación con un principio sencillo, un dueño por campo, y la ordena por olas: contener lo que afecta a clientes, unificar escritores, fusionar solapes y apagar lo huérfano. El orden va de lo urgente a lo cosmético y de lo reversible a lo que cuesta deshacer.

## Un ejemplo

```text
Usa la skill de auditoría de workflows y automatizaciones.

Adjunto el listado de los 34 workflows activos de nuestro CRM,
con disparador, condiciones, acciones y si permiten reinscripción.
En otra pestaña van las ejecuciones de los últimos 90 días.

Escriben en el CRM: el formulario de la web, una herramienta de
enriquecimiento y una sincronización con facturación por Make.
Vendemos software de gestión a despachos profesionales; el lead
pasa por marketing, un SDR y un comercial de cuenta.

Casos raros: hay leads que vuelven de MQL a lead sin motivo y
algunos contactos reciben dos emails de bienvenida.
```

Lo que devuelve es un resumen con los riesgos más altos, el inventario de los 34 workflows y las integraciones, el mapa de los campos con más de un escritor, la tabla de hallazgos con su evidencia, certeza y riesgo, el plan de consolidación por olas con qué comprobar antes y cómo deshacer cada cambio, y la lista de lo que queda pendiente de verificar en el CRM.

## Cuándo no usarla

Si quieres revisar una sola automatización de Make o n8n por dentro, nodo a nodo, la [auditoría de una automatización heredada](/skills/auditoria-workflow-heredado) va más al grano. Si lo que te preocupa es el rendimiento de tus flujos de email (qué emails no se pulsan, dónde se cae la gente), usa la [revisión de flujos ya montados](/skills/revision-flujos-existentes). Y si solo tienes los nombres de los workflows, sin saber qué hace cada acción, la skill podrá ordenarlos pero casi todo quedará como pendiente de detalle: merece la pena sacar antes la descripción de las acciones.
