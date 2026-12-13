---
title: "Cómo pasar datos de GA4 al CRM: skill de mapa de campos"
description: "Skill que cruza tus eventos de GA4 con las propiedades del CRM y devuelve el mapa campo a campo con transformaciones, valores por defecto y huecos."
nombre: "Mapa de eventos web a campos de CRM"
tema: analitica
pubDate: 2026-12-13
necesita:
  - "Eventos de GA4 con sus parámetros"
  - "Propiedades del CRM con nombre interno, tipo y objeto"
  - "Cómo entra hoy un lead desde la web"
  - "Para qué se usará cada dato en el CRM"
  - "Opcional: valores reales de ejemplo y otras integraciones"
entrega: "Una tabla de correspondencia campo a campo con regla de transformación, política de escritura y valor por defecto, más las propiedades a crear, las tablas de equivalencias y los casos de prueba."
herramientas: ["GA4", "HubSpot", "Pipedrive", "Salesforce"]
preguntas:
  - p: "¿Se pueden pasar datos de GA4 al CRM directamente?"
    r: "No contacto a contacto desde los informes de GA4, porque dan datos agregados. Lo habitual es capturar el dato en la web en el momento del envío, con campos ocultos en el formulario, o cruzar el export de GA4 a BigQuery con el CRM mediante una clave común."
  - p: "¿Qué datos de la web merece la pena llevar al CRM?"
    r: "Los que alguien va a usar dentro del CRM para filtrar, repartir, puntuar o informar: origen y campaña de primer y último toque, página de conversión y lo que el lead declara en el formulario. El resto del comportamiento suele quedarse mejor en GA4."
  - p: "¿Por qué se pierde la fuente original del lead en el CRM?"
    r: "Casi siempre porque un segundo envío de formulario sobrescribe la propiedad de origen. La skill fija para cada campo si se escribe solo cuando está vacío, se sobrescribe o se suma."
  - p: "¿Esta skill configura la integración?"
    r: "No. Entrega la especificación para que quien tenga acceso a la web, al gestor de etiquetas o al CRM la monte y la pruebe con los casos que incluye."
---

Para pasar datos de GA4 al CRM primero hay que decidir qué dato va a qué campo, transformado cómo y escrito cuándo; la conexión técnica viene después. Esta skill toma tu lista de eventos y parámetros de GA4 y la lista de propiedades de tu CRM, y te devuelve el mapa campo a campo con reglas de transformación, valores por defecto y las propiedades que faltan.

Compensa cuando vas a montar o rehacer la integración entre la web y HubSpot, Pipedrive o Salesforce, cuando ventas se queja de que no sabe de dónde viene cada lead o cuando quieres que el origen del lead llegue bien al CRM antes de medir campañas contra él.

## Para qué sirve

El problema no suele ser la herramienta, sino que nadie ha escrito el contrato entre la web y el CRM. Cada formulario manda cosas distintas, las UTMs llegan con diez formas de escribir "linkedin", y la propiedad de origen se pisa en cada nuevo envío, así que el lead que entró por un artículo hace seis meses aparece como si hubiera llegado por el anuncio de ayer.

Hecho a mano, se falla en tres sitios. Se emparejan campos por el nombre y no por el significado. Se olvida la política de escritura, que es justo lo que decide si conservas el primer toque. Y se rellenan los huecos con "Directo" u "Orgánico", que convierte un fallo de medición en un canal inventado.

Con un prompt suelto sale una tabla razonable que no tiene en cuenta los tipos de campo de tu CRM, las opciones reales de tus listas desplegables ni las otras integraciones que ya escriben en las mismas propiedades. Parece terminada hasta que la integración empieza a descartar valores.

## Cómo trabaja

Primero fija por dónde viaja el dato y con qué clave se une al contacto: campos ocultos en el formulario, el seguimiento del propio CRM o un cruce desde el export de GA4. Sin clave de cruce no hay mapa posible, y conviene saberlo antes de dedicar una tarde a la tabla.

Después criba los eventos: solo pasa al CRM lo que alguien va a usar allí. Cada dato se clasifica como atributo, momento fijo, último estado, contador o solo analítica. Con esa criba empareja con tus propiedades por significado, comprueba tipo y objeto, y marca cada fila como directa, con transformación, en conflicto o sin destino.

Luego escribe las reglas: tablas de equivalencias para cada lista desplegable, tratamiento de URLs, fechas y zona horaria, y la política de escritura de cada propiedad. Termina con los valores por defecto, las propiedades a crear con su justificación y unos casos de prueba de principio a fin.

El orden va de lo que bloquea a lo que se pule. Si la clave de cruce no existe, las transformaciones no sirven de nada. Si los eventos no se criban antes, la tabla se llena de filas que nadie mirará. Si aún no tienes claro qué eventos medir, empieza por el [plan de medición GA4 para B2B](/skills/plan-medicion-ga4-b2b).

## Un ejemplo

```text
Usa la skill de mapa de eventos web a campos de CRM.

Te pego los eventos personalizados de GA4 con sus
parámetros (generate_lead, demo_request, download_ebook,
pricing_view) y el export de propiedades de contacto y
de negocio de HubSpot, con nombre interno, tipo y opciones.

Hoy los leads entran por formularios de HubSpot incrustados
en la web, sin campos ocultos. Queremos repartir leads por
producto de interés y saber primera y última fuente.
Además, la integración de LinkedIn Ads también escribe
en la propiedad de fuente.
```

Devuelve un resumen con la vía recomendada (en este caso, campos ocultos con UTMs, página de conversión e identificador de GA4) y los riesgos principales, como el choque con la integración de anuncios en la propiedad de fuente. Después, la tabla de correspondencia con su regla y política de escritura por fila, las tablas de equivalencias de las listas, los eventos que se quedan en GA4 con su motivo, las propiedades a crear, los conflictos, los casos de prueba con el valor esperado y lo pendiente de comprobar en el CRM.

## Cuándo no usarla

Si vas a cambiar de CRM y lo que necesitas es emparejar los campos del sistema viejo con los del nuevo, la skill indicada es el [mapa de campos para migrar de CRM](/skills/mapa-campos-migracion-crm). Esta parte de la web, no de otro CRM.

Tampoco ordena el caos de origen que ya está dentro del CRM. Si los contactos existentes tienen fuentes y campañas mezcladas, primero conviene la [auditoría de origen del lead y atribución](/skills/auditoria-atribucion-origen-lead), y después aplicar este mapa a lo que entra nuevo.

Y no sustituye a quien implementa. La skill no ve tu web ni tu CRM: trabaja con lo que le pasas y deja marcado lo que depende del comportamiento concreto de tu plataforma, como límites de campo o cómo trata los valores que no encajan en una lista.
