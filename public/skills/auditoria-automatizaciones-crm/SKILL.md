---
name: auditoria-automatizaciones-crm
description: Audita el conjunto de workflows y automatizaciones activas de un CRM (HubSpot, Salesforce, Pipedrive u otro) a partir de su listado y su descripción. Cruza qué campos escribe y qué campos lee cada uno para detectar solapes, bucles, reglas que se pisan, acciones huérfanas y correos que le llegan dos veces al mismo contacto, y entrega un plan de consolidación ordenado por riesgo, con comprobación previa y vuelta atrás para cada cambio. Úsala cuando pidan auditar los workflows de HubSpot, revisar las automatizaciones del CRM, entender por qué un campo cambia solo, por qué un lead recibe correos repetidos o se asigna mal, o limpiar workflows antes de una migración.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/auditoria-automatizaciones-crm
---

# Auditoría de workflows y automatizaciones del CRM

Esta skill entrega el mapa de cómo interactúan todas las automatizaciones del CRM entre sí, los conflictos con su evidencia y un plan de consolidación por orden de riesgo. No toca el CRM, no reescribe los workflows uno a uno ni audita el contenido de los emails.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. El listado de automatizaciones activas: nombre, objeto (contacto, empresa, negocio, ticket), disparador o criterio de entrada, condiciones, acciones en orden y ajuste de reinscripción. Vale un export, capturas o una descripción escrita de cada una.
2. Qué hace cada acción en concreto: qué campo escribe y con qué valor, qué email envía, a quién asigna, qué tarea crea, a qué sistema externo llama.
3. Las integraciones y herramientas externas que escriben en el CRM: formularios, enriquecimiento, herramientas de email, conectores tipo Zapier, Make o n8n, sincronizaciones con facturación.
4. Qué vende la empresa y cómo es el proceso, en dos frases: de lead a cliente, quién toca cada etapa.

Opcional y muy útil: ejecuciones por workflow en los últimos 90 días, el historial de cambios de dos o tres campos sospechosos y ejemplos de registros con problemas ("a este contacto le llegaron dos bienvenidas").

Si falta el punto 2, marca ese workflow como "acciones sin detallar" y sigue. Sin datos de ejecuciones, trabaja igual, pero lo que dependa del volumen queda como inferido.

## Proceso

### Paso 1. Inventario normalizado

Convierte lo que te den en una ficha por workflow con los mismos campos: objeto, disparador, condiciones, acciones, campos que escribe, campos que lee (en disparador, condiciones o ramas), emails, asignaciones, tareas, llamadas externas, reinscripción y ejecuciones.

Señales que ya merecen nota en este paso:

- Workflows activos con cero ejecuciones en 90 días: o el disparador ya no se cumple nunca o depende de un campo que nadie rellena.
- Nombres tipo "copia de", "test", "nuevo v2" o con el nombre de una persona: suelen ser duplicados que nadie apagó.
- Disparadores muy amplios ("cualquier cambio en el contacto") con reinscripción activada.

Error típico: olvidar las integraciones. Una integración que escribe el estado cada noche es un workflow más, aunque no salga en el listado: dale su propia fila.

### Paso 2. Mapa de campos compartidos

Es el paso que hace posible el resto. Para cada campo que aparezca en alguna ficha, apunta quién lo escribe y quién lo lee como disparador o condición. Fíjate sobre todo en estado del lead, etapa del ciclo de vida, propietario, puntuación, fuente original, etapa del negocio y casillas de suscripción.

Un campo con un solo escritor está sano. Un campo con dos o más escritores es candidato a conflicto. Un campo que alguien escribe y nadie lee es candidato a acción huérfana. Un campo que alguien lee y nadie escribe deja un workflow que no se dispara nunca.

### Paso 3. Detecta los cinco tipos de problema

**Bucles.** Sigue la cadena: A escribe un campo que dispara B, B escribe un campo que dispara A, o vuelve a A tras otro salto. Solo es un bucle real si la reinscripción está activada en algún punto de la cadena o si el valor escrito cambia en cada vuelta. Sin reinscripción, es una cadena larga, no un bucle: anótala, pero con riesgo menor.

**Reglas que se pisan.** Dos escritores ponen valores distintos en el mismo campo. Mira el orden: si el formulario pone "lead" y un workflow de puntuación pone "MQL" segundos después, gana el último y uno de los dos sobra o está mal condicionado. El caso más grave es un campo que retrocede, por ejemplo una etapa de ciclo de vida que vuelve hacia atrás o un propietario que cambia tras la asignación manual del comercial.

**Solapes.** Dos workflows con el mismo objeto, disparadores que capturan a la misma gente y acciones parecidas. Compara las audiencias, no los nombres: "Leads web" y "Nurturing inbound" pueden ser el mismo grupo de contactos.

**Acciones huérfanas.** Acciones que escriben un campo que nadie usa, crean tareas para usuarios desactivados, asignan a equipos que ya no existen, envían plantillas archivadas, añaden a listas que nada consume o llaman a un endpoint externo que nadie mantiene. Pide al usuario confirmar los usuarios y endpoints activos antes de darlo por cierto.

**Correos duplicados.** Lista todas las fuentes de email automático al mismo contacto: workflows, secuencias comerciales, la herramienta de email externa y los avisos de integraciones. Hay duplicado probable si dos fuentes se disparan por el mismo evento, o por eventos que suelen ocurrir juntos (envío de formulario y creación de contacto), en una ventana de horas. Revisa también si las exclusiones son simétricas: que A excluya a quien está en B no sirve si B no excluye a quien está en A.

### Paso 4. Puntúa el riesgo

Para cada hallazgo, valora tres cosas:

- Impacto: alto si lo nota alguien de fuera (cliente o lead recibe correos repetidos o contradictorios, lead asignado a quien no toca, baja de suscripción que se reactiva) o si corrompe un campo que usan informes de dirección. Medio si solo afecta al trabajo interno (tareas duplicadas, campos inconsistentes). Bajo si es ruido sin efecto.
- Alcance: cuántos registros pasan por ahí, según las ejecuciones o, si no las hay, estimado por la audiencia del disparador.
- Certeza: confirmado (lo muestra el historial o un caso real) o inferido (sale de leer la lógica).

Riesgo alto = impacto alto y alcance no trivial, aunque sea inferido. Cualquier cosa que toque consentimiento o bajas de suscripción va arriba siempre, sea cual sea el alcance.

### Paso 5. Diseña la consolidación

El principio es un dueño por campo: cada campo crítico debe tener un único workflow o integración que lo escriba, y el resto lo lee. Elige como dueño al que tiene la regla más completa o al que conecta con la fuente de verdad (por ejemplo, la integración de facturación para el estado de cliente).

Ordena los cambios por olas:

1. Contener: pausar o quitar la reinscripción de bucles activos y cortar los correos duplicados de riesgo alto.
2. Unificar escritores de los campos críticos.
3. Fusionar workflows solapados en uno, con ramas si hace falta.
4. Apagar lo huérfano y lo que lleva 90 días sin ejecutarse.

Para cada cambio, define qué comprobar antes (quién depende de ese workflow, qué registros están dentro), cómo verificar después (qué registro de prueba seguir) y cómo volver atrás. Desactivar antes que borrar. Qué pasa con los registros que siguen dentro de un workflow apagado depende de cada CRM: que el usuario lo compruebe antes de ejecutar.

## Qué entregas

Devuelve estas secciones, en este orden:

1. **Resumen**, en cinco líneas como máximo: workflows e integraciones revisados, hallazgos por tipo y los tres riesgos más altos.
2. **Inventario**: tabla con ID, nombre, objeto, disparador, campos que escribe, campos que lee, emails, reinscripción, ejecuciones y observación.
3. **Mapa de campos compartidos**: solo los campos con más de un escritor o con escritor sin lector. Columnas: campo, lo escriben, lo leen, conflicto.
4. **Hallazgos**: tabla con número, tipo, workflows implicados, evidencia, impacto, alcance, certeza y riesgo. Ordenada de más a menos riesgo.
5. **Plan de consolidación**: tabla por olas con ola, cambio, workflows, dueño del campo resultante, comprobación previa, verificación posterior y vuelta atrás.
6. **Pendiente de verificar**: lo que depende de datos que no tienes o de cómo se comporta la herramienta.

Si hay más de 40 workflows, entrega el inventario completo pero detalla hallazgos y plan solo de los de riesgo alto y medio, y dilo.

## Reglas

- No inventes ejecuciones, volúmenes ni registros afectados. Si no hay dato, escribe "sin dato" o "estimado" y di de dónde sale.
- No deduzcas lo que hace un workflow por su nombre.
- Marca cada hallazgo como confirmado o inferido. Un bucle leído en la lógica no es lo mismo que un bucle visto en el historial.
- No des por hecho cómo funciona la reinscripción, el orden de ejecución o la salida de registros en una herramienta concreta. Si una conclusión depende de eso, dilo y pide comprobarlo.
- Nunca propongas borrar como primer paso, ni cambios sobre consentimiento sin que lo revise quien responde de la protección de datos.
- No prometas que la consolidación mejorará conversión ni ventas. Lo que puedes asegurar es menos conflictos y una lógica que se puede explicar.
