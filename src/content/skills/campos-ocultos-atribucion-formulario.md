---
title: "Campos ocultos y UTM en formularios para atribución: skill"
description: "Skill que define los campos ocultos, UTM y datos de origen de tu formulario, cómo se guardan hasta el envío y a qué campo del CRM va cada uno."
nombre: "Campos ocultos y atribución en formularios"
tema: cro
pubDate: 2026-12-13
necesita:
  - "Qué formularios hay y con qué herramienta están hechos"
  - "Campos de origen que ya existen en el CRM"
  - "Canales de pago activos"
  - "Dominios y subdominios del recorrido"
  - "Duración del ciclo de venta"
entrega: "La tabla de campos ocultos con su fuente, limpieza, campo del CRM y regla de escritura, las reglas de persistencia de primer y último toque y un plan de pruebas con el valor esperado en cada caso."
herramientas: ["Formularios web", "Parámetros UTM", "Campos del CRM"]
preguntas:
  - p: "¿Por qué mis leads llegan al CRM sin UTM si las campañas están etiquetadas?"
    r: "Lo más habitual es que el visitante entre con UTM en una página y envíe el formulario en otra, donde la URL ya no lleva parámetros. Sin guardar los valores en el navegador al entrar, el formulario no tiene nada que leer. Las redirecciones que quitan parámetros y los formularios en iframe son las otras dos causas frecuentes."
  - p: "¿Tengo que guardar el primer toque, el último o los dos?"
    r: "Los dos, en campos separados. El último toque suele ser una búsqueda de marca o una visita directa; el primero es el que dice qué canal abrió la relación. El primer toque se escribe una vez y no se sobrescribe nunca."
  - p: "¿Los campos de UTM en el CRM deben ser listas desplegables?"
    r: "Mejor texto libre. Una lista desplegable rechaza o vacía cualquier valor que no esté previsto, y esos valores raros son justo los que delatan un etiquetado mal hecho. La normalización se hace después, con una regla o con una limpieza periódica."
  - p: "¿Guardar las UTM en una cookie requiere consentimiento?"
    r: "Puede requerirlo según cómo esté planteado y cómo lo interprete tu asesoría legal. La skill no lo da por resuelto: lo marca como pendiente de validar y define qué pasa con la captura si el visitante rechaza las cookies."
---

Esta skill define qué campos ocultos tiene que llevar tu formulario para que cada lead llegue al CRM con su origen: parámetros UTM, página de entrada, referente, fechas e identificadores de clic si haces campañas de pago. También fija cómo se conservan esos valores hasta el envío y a qué campo del CRM va cada uno, con la regla de cuándo se sobrescribe y cuándo no. Compensa cuando vas a montar o rehacer formularios, cuando abres canales de pago nuevos o cuando el CRM se llena de leads con el origen vacío o como "directo".

## Para qué sirve

El problema típico no es que falten UTM en las campañas, es que se pierden por el camino. La persona entra desde un anuncio a un artículo, pasa a la página de servicios y rellena el formulario de contacto. Esa última URL ya no tiene parámetros, el campo oculto se envía vacío y el lead entra sin fuente.

Cuando esto se resuelve a mano o con un prompt suelto suelen pasar varias cosas. Se captura solo el último toque, así que el canal que abrió la relación desaparece del informe. Los campos del CRM se crean como listas desplegables y los valores no previstos se pierden sin avisar. Un flujo del CRM rellena el origen por su cuenta y pisa lo que trajo el formulario. Alguien pone UTM en un enlace interno del blog y convierte visitas de pago en una campaña que no existe. Y nadie prueba el recorrido completo: se comprueba que el formulario se envía, no qué queda guardado en el registro.

## Cómo trabaja

La skill empieza por las preguntas que el equipo va a hacer al CRM: de dónde vino la persona la primera vez, qué la trajo al convertir y qué anuncio hay detrás. Solo después lista campos, porque cada campo que no responde a una de esas preguntas es mantenimiento sin uso.

Luego decide de dónde sale cada valor y en qué orden de prioridad: primero los parámetros de la URL, después el referente externo traducido a origen y medio con una tabla de dominios, y por último directo. Define la limpieza antes de guardar, para que "LinkedIn" y "linkedin" no acaben siendo dos fuentes.

El paso central es la persistencia, porque es donde se rompe casi todo: dónde se guardan los valores en el navegador, si hace falta que sobrevivan al paso entre subdominios, cuánto duran según tu ciclo de venta y qué pasa si el visitante rechaza las cookies. Revisa uno por uno los puntos de rotura habituales: redirecciones, iframes, webs que cambian de página sin recargar y enlaces internos etiquetados.

Con eso cerrado, monta el mapeo al CRM con su regla de escritura (el primer toque solo si el campo está vacío, el último en cada envío) y sin pisar el origen que el CRM ya calcule. Termina con un plan de pruebas cuyo resultado se comprueba en el registro del CRM, no en el formulario.

Si los datos que ya tienes en el CRM están desordenados, el paso previo es [la auditoría de origen del lead y atribución](/skills/auditoria-atribucion-origen-lead). El porqué de guardar más de un toque está explicado en [por qué el último clic te miente](/blog/atribucion-ultimo-clic-miente).

## Un ejemplo

```text
Usa la skill campos-ocultos-atribucion-formulario. Tenemos dos
formularios, demo y contacto, hechos con el formulario del CRM
incrustado en la web. La web está en el dominio principal y el blog
en un subdominio. Hacemos Google Ads y LinkedIn Ads y queremos subir
conversiones offline más adelante. El CRM tiene un campo "Fuente" que
rellena un flujo y nada más. El ciclo de venta ronda los tres meses.
Dime qué campos ocultos ponemos, cómo se guardan y adónde van.
```

Lo que devuelve: un resumen con el modelo de primer y último toque y los riesgos principales (en un caso así, el paso entre subdominios y el flujo que ya escribe en "Fuente"), la tabla de campos con fuente, limpieza, campo de destino propuesto y regla de escritura, la tabla de referentes, las reglas de persistencia con la ventana propuesta marcada como decisión de negocio, el estado de cada punto de rotura y los casos de prueba con el valor esperado en el CRM. Los nombres de campo que no existen todavía salen marcados como propuesta.

## Cuándo no usarla

No escribe el código de implementación ni configura tu herramienta de formularios: entrega la especificación para quien lo haga. Tampoco limpia el histórico de leads ya guardados con el origen mal; eso es otra tarea.

No resuelve los canales sin clic. Un evento, un podcast o una recomendación no dejan UTM, y para eso existe [la atribución autoreportada en formularios](/skills/encuesta-atribucion-autoreportada). Y si tu volumen de leads es muy bajo, quizá te baste con preguntar en la primera llamada antes de montar todo esto.
