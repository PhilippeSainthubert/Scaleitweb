---
title: "Limpiar un CSV antes de importarlo al CRM con IA: skill"
description: "Skill que limpia tu CSV o Excel de contactos antes de importarlo al CRM: teléfonos, países, columnas mezcladas y valores no válidos, con informe de cambios."
nombre: "Limpieza de un CSV antes de importarlo al CRM"
tema: crm
pubDate: 2026-12-13
necesita:
  - "El CSV o Excel de contactos o empresas"
  - "A qué CRM y a qué objeto va"
  - "Los valores admitidos de las propiedades con lista cerrada"
  - "El país principal de la base"
entrega: "El fichero corregido y listo para importar, con un informe de cada regla aplicada, las tablas de equivalencias de valores y la lista de filas que hay que revisar a mano o que se apartaron, con su motivo."
herramientas: ["CSV o Excel de importación", "HubSpot", "Salesforce", "Pipedrive"]
preguntas:
  - p: "¿La skill elimina también los duplicados?"
    r: "Solo los duplicados exactos dentro del propio fichero, y los aparta en vez de borrarlos. Los duplicados contra los registros que ya tienes en el CRM se resuelven aparte, con una deduplicación que compara ambos lados."
  - p: "¿Qué hace con un teléfono sin prefijo de país?"
    r: "Le pone el prefijo del país de la fila o, si no lo tiene, el del país principal que le indicas, y lo marca como supuesto en el informe. Si no le das país principal, deja esos teléfonos a revisión en lugar de adivinar."
  - p: "¿Puedo usarla con un fichero muy grande?"
    r: "Depende del asistente y de cuánto fichero admita. Si no puede procesarlo entero con fiabilidad, la skill lo dice y propone trabajar por bloques o entregarte las reglas para aplicarlas tú en la hoja de cálculo."
---

Esta skill limpia un CSV o Excel de contactos o empresas antes de importarlo al CRM: arregla columnas desplazadas, teléfonos, países, fechas, emails y valores que no encajan en las listas desplegables de HubSpot, Salesforce, Pipedrive o cualquier otro CRM. Te devuelve el fichero corregido, un informe de lo que cambió y las filas que una persona tiene que mirar antes de subirlas.

Compensa cada vez que entra un fichero que no ha salido de tu propio CRM: la lista de una feria, un export de otra herramienta, la base de un comercial que se incorpora o el Excel que lleva años circulando por el equipo.

## Para qué sirve

Un fichero mal preparado no siempre falla al importarse. A veces el CRM rechaza filas y te devuelve un informe de errores; otras veces las acepta y el daño es peor: veinte formas distintas de escribir "España" que rompen cualquier filtro por país, teléfonos que el marcador no reconoce, fechas de alta con el día y el mes cambiados o un sector que se queda vacío porque el valor no existía en la lista. Todo eso acaba en segmentos que no cuadran y en reglas de asignación que mandan leads a quien no toca, que es una de [las señales de que tu CRM está frenando las ventas](/blog/senales-crm-frena-ventas).

Hecho a mano en la hoja de cálculo, el error típico es arreglar celda a celda lo que salta a la vista y no ver lo sistemático: una coma sin comillas que ha desplazado doscientas filas una columna a la derecha, o una codificación mal leída que convierte cada eñe en dos caracteres raros.

Con un prompt suelto el riesgo cambia de lado. El asistente limpia con ganas: completa campos vacíos con lo que le parece probable, encaja cada valor en la opción más parecida de la lista y borra filas que no le gustan. El fichero queda bonito y nadie sabe qué datos son reales.

## Cómo trabaja

La skill sigue un orden que va de lo estructural a lo fino, porque cada paso depende del anterior.

Primero comprueba que el fichero se lee bien: separador, codificación, cabecera y filas desplazadas. Si esto falla, cualquier limpieza posterior se hace sobre datos que están en la columna equivocada.

Después mapea cada columna de origen a su propiedad de destino y decide si se importa, se transforma, se parte, se junta o se descarta. Así detecta las columnas mezcladas, como un campo "Contacto" que a veces trae email y a veces teléfono.

Luego aparta, sin borrar, las filas vacías, las de prueba y los duplicados exactos dentro del fichero. Solo entonces normaliza campo a campo: emails, teléfonos en formato internacional, países unificados, fechas sin ambigüedad y una tabla de equivalencias para cada lista cerrada del CRM.

Todo lo que deduce, como un prefijo telefónico o el país a partir de la ciudad, queda marcado como supuesto. Y lo que no encaja con seguridad no se fuerza: va a la lista de revisión manual. Termina cuadrando el recuento de filas y recomendando una importación de prueba pequeña antes de subir el resto.

## Un ejemplo

```text
Usa la skill de limpieza de un CSV antes de importarlo al CRM.

Adjunto el Excel con los contactos que recogimos en una feria,
hoja "Leads". Va a contactos de HubSpot, asociados a empresa.
País principal: España, aunque hay algunos de Portugal y México.

Valores admitidos de "Sector": Industria, Logística, Retail,
Servicios profesionales, Otro.
Valores de "Origen del lead": Feria, Web, Outbound, Referido.

No sé si las fechas están en formato día/mes o mes/día.
```

Lo que devuelve es un resumen con el recuento de filas limpias, apartadas y a revisar, el mapa de columnas con la acción de cada una, el CSV corregido en UTF-8, el informe de reglas con un ejemplo de antes y después, las tablas de equivalencias de sector y origen, y la lista de filas que necesitan una persona: teléfonos que no cuadran con su país, sectores sin equivalente claro o nombres compuestos que no se pueden partir con seguridad. Sobre las fechas, si ninguna permite saber el formato, te lo pregunta en lugar de elegir por ti.

## Cuándo no usarla

Si lo que tienes son registros repetidos dentro del CRM, el trabajo es otro: agrupar y fusionar con criterio, como hace la [skill de deduplicación de contactos y empresas](/skills/deduplicar-contactos-empresas-crm). Si el problema es que faltan datos, sector, tamaño o cargo, eso es enriquecimiento y no limpieza. Si vas a migrar de CRM entero, antes de limpiar ficheros necesitas decidir qué campo va a dónde, con un [mapa de campos para la migración](/skills/mapa-campos-migracion-crm). Y si recibes ficheros así cada semana, compensa más automatizar la limpieza en la entrada, con algo parecido a [un agente que mantenga el CRM al día](/blog/agente-ia-limpiar-crm).
