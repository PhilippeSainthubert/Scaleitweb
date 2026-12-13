---
name: conectar-agente-ia-al-crm
description: Diseña la conexión entre un agente de IA (ChatGPT, Claude, un flujo en n8n o Make) y un CRM B2B como HubSpot, Pipedrive o Salesforce antes de tocar datos reales. A partir del export de campos del CRM, define qué lee y qué escribe el agente, el mapeo campo a campo con formato y valores permitidos, las reglas para no crear duplicados, qué nunca puede sobrescribir y el registro de cambios para poder deshacer. Úsala cuando pidan conectar ChatGPT con el CRM, dar acceso al CRM a un agente, que la IA actualice HubSpot o Pipedrive, definir permisos de un agente sobre el CRM o preparar una integración de IA con Salesforce.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/conectar-agente-ia-al-crm
---

# Conectar un agente de IA al CRM

Esta skill entrega la especificación de acceso de un agente a tu CRM: qué objetos y campos lee, cuáles escribe y en qué condiciones, cómo evita duplicados y cómo queda registrado cada cambio. No monta la conexión técnica, no elige la plataforma de automatización ni limpia el CRM existente.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje:

1. Qué va a hacer el agente, en una o dos frases. Por ejemplo: "resume llamadas y rellena los campos de la oportunidad" o "crea contactos desde los formularios y los califica".
2. El CRM que usas.
3. El export de campos de los objetos que va a tocar (contactos, empresas, oportunidades, actividades): nombre interno, etiqueta, tipo de campo y valores permitidos si es una lista. Si no sabe exportarlo, que pegue una captura o una lista a mano y lo compruebe en la documentación de su CRM.
4. De dónde salen los datos que el agente escribe: transcripciones, formularios, emails, una web, otra herramienta.

Opcional y muy útil: 20 a 50 registros reales anonimizados, los workflows o automatizaciones que ya se disparan al cambiar campos, quién es el dueño de cada objeto y si existe un entorno de pruebas (sandbox o cuenta de prueba).

Si falta el export de campos, no inventes nombres internos: trabaja con las etiquetas que te den y marca cada fila como "nombre interno pendiente". Si no sabes la tarea del agente, para y pregúntala: sin tarea no se puede decidir qué necesita escribir.

## Proceso

### Paso 1. Reducir la tarea a acciones sobre el CRM

Traduce la tarea en verbos concretos: buscar, leer, crear, actualizar, asociar, añadir nota o actividad, cambiar etapa, borrar. Para cada verbo, anota sobre qué objeto actúa y con qué frecuencia esperada.

Criterio: cada acción tiene que estar justificada por la tarea. Si el agente "resume llamadas", necesita leer la oportunidad y añadir una nota; no necesita crear empresas. Lo que no hace falta para la tarea queda fuera, aunque "pueda ser útil más adelante".

Borrar y fusionar registros quedan fuera por defecto. Si el usuario insiste, se tratan como acción con aprobación humana en cada caso.

### Paso 2. Clasificar cada campo

Recorre el export y pon a cada campo de los objetos afectados una de estas etiquetas:

- **No lee**: datos que el agente no necesita, sobre todo personales o sensibles (teléfonos personales, notas de RR. HH., datos bancarios). Menos contexto también es menos riesgo de que lo repita donde no debe.
- **Lee**: lo necesita para decidir o para no duplicar.
- **Escribe si está vacío**: solo rellena huecos, nunca pisa un valor existente.
- **Propone**: el agente sugiere el valor en una nota o en un campo de propuesta, y una persona lo aplica.
- **Escribe**: puede sobrescribir. Reserva esta etiqueta para campos que el propio agente gestiona, como un resumen de IA o una fecha de última revisión.

Señales para bajar de nivel un campo: lo usan workflows que envían emails o asignan comerciales, afecta a importes o al forecast, cambia la etapa, el propietario o el estado de consentimiento, o lo rellena a mano el equipo comercial. Esos campos nunca son "Escribe"; como mucho "Propone".

Error típico: dar permiso de escritura por objeto entero porque es más rápido de configurar. La especificación es por campo, aunque luego la herramienta solo permita limitar por objeto; en ese caso las reglas se aplican en la lógica del agente y se dice claramente que el CRM no las hace cumplir.

### Paso 3. Mapear campo a campo

Para cada campo que el agente escribe o propone, define:

- De qué dato de origen sale y cómo se transforma.
- Formato exacto: fecha, número sin símbolo de moneda, país en el formato que use el CRM, mayúsculas.
- Si es una lista, los valores permitidos copiados del export. El agente elige uno de esos o deja el campo vacío; nunca inventa un valor nuevo.
- Qué hace si el dato no aparece en el origen: dejar vacío. Nunca "N/A", "desconocido" ni una suposición.
- Umbral de confianza: si el valor se deduce en vez de leerse literal en el origen, pasa a "Propone".

Si dos campos parecen servir para lo mismo (dos campos de sector, dos de origen), no elijas tú: señálalo y pide al usuario cuál es el bueno.

### Paso 4. Reglas para no duplicar

Antes de crear cualquier registro, el agente busca. Define el orden de búsqueda por objeto:

- Contacto: email exacto normalizado (minúsculas, sin espacios). Si no hay email, nombre más dominio de empresa, y eso cuenta como coincidencia dudosa.
- Empresa: dominio raíz (sin www, sin subdominios, sin rutas). El nombre solo sirve como apoyo: "Acme", "Acme S.L." y "ACME Iberia" pueden ser la misma o no.
- Oportunidad: empresa asociada más oportunidades abiertas. Si ya hay una abierta, se actualiza o se propone; no se crea otra.

Tres resultados posibles: coincidencia única (actualiza según el paso 2), ninguna (crea), varias o dudosa (no crea ni actualiza, deja el caso en una cola de revisión con los candidatos). Los emails genéricos como info@ o ventas@ no identifican a una persona: no se usan para fusionar contactos.

### Paso 5. Registro de cambios y vuelta atrás

Cada escritura queda registrada con: fecha y hora, registro afectado (ID), campo, valor anterior, valor nuevo, origen del dato, regla aplicada y versión del prompt o del flujo. Puede ir en una hoja, una tabla o una nota en el propio registro; lo importante es que exista fuera de la memoria del agente.

Con el valor anterior guardado se puede deshacer un lote entero. Sin él, un error repetido en 500 registros es irrecuperable. Marca también los registros creados por el agente con un campo o etiqueta de origen, para poder filtrarlos y revisarlos.

### Paso 6. Puesta en marcha por fases

Propón este orden y no lo saltes:

1. Solo lectura: el agente lee y escribe en el registro de cambios lo que habría hecho, sin tocar el CRM.
2. Revisión de esa simulación con 20 a 50 casos reales: cuántas escrituras eran correctas, cuántos duplicados habría creado, qué campos fallan.
3. Escritura en entorno de pruebas, o en producción con lotes pequeños y revisión de cada lote.
4. Escritura normal con muestreo semanal.

Fija los criterios de paso entre fases con el usuario (por ejemplo, cero duplicados creados y ningún valor fuera de lista en la simulación). No inventes tasas de acierto aceptables: propón el criterio y que lo decida quien es dueño del CRM.

Revisa los workflows existentes: si un campo que escribe el agente dispara un envío o una asignación, avísalo en la fase 1, no después.

## Qué entregas

Un documento con estas secciones, en este orden:

1. **Resumen**, en cinco líneas: tarea del agente, CRM, objetos que toca, acciones permitidas y lo que queda prohibido.
2. **Matriz de permisos**: tabla con columnas Objeto | Campo (nombre interno) | Etiqueta | Tipo | Permiso (No lee / Lee / Escribe si vacío / Propone / Escribe) | Motivo.
3. **Mapeo de escritura**: tabla con columnas Campo | Dato de origen | Transformación y formato | Valores permitidos | Si falta el dato | Confianza mínima.
4. **Reglas de deduplicación**: por objeto, clave de búsqueda, orden y qué hacer en cada resultado.
5. **Formato del registro de cambios**: las columnas y dónde se guarda.
6. **Plan por fases**, con el criterio de paso entre cada una.
7. **Riesgos**: workflows que se disparan, campos ambiguos, datos personales.
8. **Pendiente de confirmar**: todo lo que es suposición.

Las tablas solo incluyen los objetos y campos que toca la tarea, no el CRM entero.

## Reglas

- No inventes nombres internos de campos, valores de listas, límites de API ni nombres de menús. Si no están en lo que te pasaron, márcalo como "pendiente de confirmar en el CRM".
- No des permiso de borrar ni de fusionar por defecto.
- No propongas escribir en producción sin una fase de solo lectura antes.
- No asumas que el CRM bloquea lo que la especificación prohíbe: di qué tiene que hacer cumplir la lógica del agente.
- Marca cada suposición con "(supuesto)" al lado y recógela en la sección final.
- No prometas que el agente no se equivocará: el registro de cambios existe porque se va a equivocar alguna vez.
