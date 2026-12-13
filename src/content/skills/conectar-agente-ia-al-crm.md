---
title: "Cómo conectar ChatGPT con tu CRM sin romperlo: la skill"
description: "Skill que define qué lee y qué escribe un agente de IA en tu CRM, con mapeo de campos, reglas antiduplicados y registro de cambios antes de tocar datos."
nombre: "Conectar un agente de IA al CRM"
tema: agentes
pubDate: 2026-12-14
necesita:
  - "Qué va a hacer el agente, en una o dos frases"
  - "El CRM que usas"
  - "El export de campos de los objetos que tocará"
  - "De dónde salen los datos que escribe"
  - "Opcional: registros de ejemplo y workflows activos"
entrega: "Una especificación con la matriz de permisos por campo, el mapeo de escritura con formatos y valores permitidos, las reglas de deduplicación, el formato del registro de cambios y un plan de puesta en marcha por fases."
herramientas: ["HubSpot", "Pipedrive", "Salesforce", "Export de propiedades"]
preguntas:
  - p: "¿Por qué no darle al agente acceso completo y ya está?"
    r: "Porque un agente escribe rápido y en volumen: si interpreta mal un campo, el error se repite en cientos de registros y puede disparar workflows de email o de asignación. Limitar por campo y empezar en solo lectura te deja ver los fallos antes de que cuesten algo."
  - p: "¿Sirve si mi CRM solo permite dar permisos por objeto?"
    r: "Sí. La skill especifica los permisos por campo de todas formas y separa lo que hace cumplir el CRM de lo que tiene que hacer cumplir la lógica del agente, para que sepas dónde está el riesgo real."
  - p: "¿La skill monta la conexión técnica?"
    r: "No. Entrega lo que hay que decidir antes: qué toca el agente, cómo y con qué control. Con eso, quien monte la conexión en n8n, Make, un conector nativo o código sabe exactamente qué construir."
---

Si quieres conectar ChatGPT, Claude o cualquier agente de IA con tu CRM, esta skill te dice qué campos puede leer, cuáles puede escribir y bajo qué reglas, antes de que toque un solo dato real. Parte del export de campos de HubSpot, Pipedrive o Salesforce y entrega una matriz de permisos, el mapeo campo a campo, las reglas para no crear duplicados y el registro de cambios que te permite deshacer un error.

Compensa cuando ya sabes qué tarea quieres darle al agente (resumir llamadas en la oportunidad, crear contactos desde formularios, calificar leads) y estás a punto de darle acceso. Es el momento de decidir los límites, antes de que un error se repita en muchos registros.

## Para qué sirve

La parte técnica de conectar una IA a un CRM cada vez es más sencilla: conectores nativos, n8n, Make o una API con unas pocas líneas. Lo difícil es todo lo que no se decide porque nadie lo pregunta. ¿El agente puede cambiar la etapa de una oportunidad? ¿Qué pasa si el contacto ya existe con otro email? ¿Rellena el sector aunque tenga que deducirlo? ¿Pisa lo que escribió el comercial?

Cuando eso se deja al prompt, salen siempre los mismos problemas. El agente crea un contacto nuevo cada vez que no encuentra coincidencia exacta y el CRM se llena de duplicados. Inventa valores en campos de lista ("Tecnología" cuando la lista dice "Software"), lo que rompe filtros e informes. Escribe en un campo que dispara un workflow de email y un cliente recibe un correo de bienvenida por segunda vez. Y como nadie guardó el valor anterior, no hay forma limpia de volver atrás.

Si el CRM ya llega lleno de duplicados y campos a medio rellenar, ese es otro trabajo y conviene hacerlo antes: lo explicamos en [cómo montar un agente para limpiar y enriquecer el CRM](/blog/agente-ia-limpiar-crm).

## Cómo trabaja

La skill sigue seis pasos y el orden no es casual:

1. **Reduce la tarea a acciones**: buscar, leer, crear, actualizar, añadir nota, cambiar etapa. Lo que la tarea no necesita queda fuera, y borrar o fusionar quedan prohibidos por defecto.
2. **Clasifica cada campo** en cinco niveles: no lee, lee, escribe solo si está vacío, propone a una persona, o escribe. Los campos que mueven dinero, propietario, etapa, consentimiento o workflows nunca pasan de "propone".
3. **Mapea campo a campo** lo que escribe: de qué dato sale, con qué formato, qué valores de lista acepta y qué hace si el dato no aparece (dejarlo vacío, nunca inventarlo).
4. **Fija las reglas antiduplicados**: busca siempre antes de crear, con email normalizado para contactos, dominio raíz para empresas y oportunidades abiertas por empresa. Si la coincidencia es dudosa, no crea nada y deja el caso para revisión.
5. **Define el registro de cambios**: cada escritura con valor anterior, valor nuevo, origen y versión del prompt.
6. **Planifica la puesta en marcha por fases**: primero solo lectura y simulación, luego lotes pequeños, luego escritura normal con muestreo.

Primero se decide qué puede tocar el agente y después cómo, porque cada campo que no necesita escribir es un campo que no hay que mapear, vigilar ni deshacer. Y la simulación va antes que la escritura porque es la única forma de ver los duplicados y los valores inventados sin pagarlos.

Si todavía no has decidido qué herramientas tendrá el agente en general (no solo el CRM), empieza por la skill de [elección de herramientas de un agente](/skills/eleccion-de-herramientas-para-agente).

## Un ejemplo

```text
Usa la skill de conectar un agente de IA al CRM.

Tarea: después de cada llamada de ventas, el agente lee la
transcripción, añade un resumen como nota en la oportunidad
y rellena próximos pasos, decisor y presupuesto mencionado.

CRM: HubSpot.
Te pego el export de propiedades de oportunidades, contactos
y empresas, y 30 oportunidades de ejemplo sin datos personales.
Hay un workflow que avisa al director comercial cuando cambia
el importe.
```

Devuelve un resumen de lo que el agente puede y no puede hacer, la matriz de permisos solo con los campos que toca la tarea (por ejemplo, el importe marcado como "propone" por el workflow que dispara), el mapeo de cada campo con su formato y qué hacer si la llamada no menciona presupuesto, la regla para encontrar la oportunidad correcta cuando una empresa tiene varias abiertas, las columnas del registro de cambios, el plan por fases con sus criterios de paso y una lista de lo que queda pendiente de confirmar, como nombres internos que no venían en el export.

## Cuándo no usarla

Si lo que necesitas es limpiar los duplicados que ya tienes, usa la skill de [deduplicación de contactos y empresas en el CRM](/skills/deduplicar-contactos-empresas-crm). Esta solo evita que el agente cree duplicados nuevos.

No sirve para elegir entre plataformas de automatización ni para escribir el código o el flujo de la integración: da por hecho que eso lo hará alguien con la especificación en la mano.

Tampoco tiene sentido si el agente solo va a consultar el CRM para responder preguntas y nunca escribe. En ese caso basta con decidir qué campos no debe ver, y el resto de la skill sobra.

Y no sustituye la revisión de quien es dueño del CRM: los criterios para pasar de fase y los campos dudosos los decide esa persona, no el agente ni la skill.
