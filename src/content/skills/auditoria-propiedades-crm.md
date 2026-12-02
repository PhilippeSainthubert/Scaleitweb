---
title: "Skill para limpiar propiedades de HubSpot que no se usan"
description: "Cómo limpiar las propiedades del CRM que nadie usa: una skill que clasifica cada campo en conservar, fusionar, archivar o borrar, con el riesgo de cada cambio."
nombre: "Auditoría de propiedades y campos obsoletos"
tema: crm
pubDate: 2026-12-02
necesita:
  - "Export de propiedades del CRM, por objeto"
  - "Informe de relleno y, si lo hay, de último uso de cada campo"
  - "Dónde aparece cada propiedad: informes, automatizaciones, formularios, integraciones"
  - "Quién aprueba los borrados"
entrega: "El inventario de propiedades con una decisión por campo (conservar, fusionar, archivar o borrar), el motivo con su dato, el riesgo de cada cambio y el plan de limpieza por olas con las comprobaciones posteriores."
herramientas: ["HubSpot", "Salesforce", "Pipedrive", "Export de propiedades del CRM", "Informes de uso de campos", "Excel o Google Sheets"]
preguntas:
  - p: "¿Cómo sé qué propiedades de HubSpot no se usan?"
    r: "El porcentaje de relleno solo no te lo dice. Hace falta cruzarlo con el uso real: si el campo aparece en algún informe, automatización, formulario, vista o integración, y cuándo fue la última vez que alguien escribió en él. Un campo muy relleno puede llevar años sin que nadie lo mire."
  - p: "¿Es mejor archivar u ocultar un campo que borrarlo?"
    r: "Casi siempre sí, al menos durante un tiempo. Archivar quita el campo de en medio sin perder los datos y se puede deshacer; borrar normalmente no. La skill propone archivar primero y borrar solo lo que lleve semanas sin que nadie lo reclame."
  - p: "¿La skill borra los campos por mí?"
    r: "No. Entrega el plan: qué hacer con cada propiedad, por qué, con qué riesgo y en qué orden. La ejecución se queda en manos de una persona, con respaldo previo y la aprobación de quien corresponda."
  - p: "¿Cada cuánto conviene pasarla?"
    r: "Una o dos veces al año es suficiente en la mayoría de equipos, y siempre antes de migrar de CRM o de rehacer el reporting. Entre medias, lo que evita que el desorden vuelva es controlar quién puede crear propiedades nuevas."
---

Esta skill audita las propiedades de tu CRM y devuelve una decisión por cada una: conservar, fusionar, archivar o borrar. Para saber qué propiedades de HubSpot, Salesforce o Pipedrive no se usan, cruza el porcentaje de relleno con el uso real de cada campo (informes, automatizaciones, formularios, vistas e integraciones) y entrega el plan de limpieza con el riesgo de cada cambio.

Compensa cuando el CRM tiene cientos de campos heredados, cuando nadie recuerda para qué sirve la mitad y cuando el selector de propiedades tarda más en encontrarse que en rellenarse.

## Para qué sirve

Las propiedades no se acumulan de golpe. Alguien crea un campo para una campaña, una integración añade los suyos, una importación deja tres variantes del mismo dato y el proceso cambia, pero el campo se queda. Al cabo de dos años el comercial tiene una ficha con ochenta huecos, elige mal el desplegable porque hay dos que preguntan lo mismo, y los informes se montan sobre el campo equivocado. Es uno de los [síntomas de que el CRM está frenando a ventas](/blog/senales-crm-frena-ventas).

Hecho a mano, la limpieza falla por dos sitios. El primero es el criterio: se ordena por porcentaje de relleno y se borra lo que está vacío, sin mirar si ese campo alimenta una automatización viva o si está vacío porque el proceso nuevo arranca el mes que viene. El segundo es el alcance: se revisan cincuenta campos, se decide sobre veinte y el resto se queda ahí, así que dentro de seis meses el problema sigue igual.

Con un prompt suelto el riesgo cambia de sitio. El asistente clasifica rápido, propone borrar lo que parece poco útil y no distingue entre un campo que nadie consulta y un campo que lee una integración o que guarda una preferencia de comunicación. Esa segunda categoría no se puede deshacer con un ctrl+z.

## Cómo trabaja

El orden existe para que lo irreversible llegue al final.

Primero aparta lo intocable: campos de sistema, obligatorios, de consentimiento y los que leen o escriben integraciones. Contarlos como candidatos ya es un error.

Después construye la ficha de cada propiedad y cruza dos ejes, relleno y uso. Los cuatro cuadrantes dan la primera decisión, y hay uno que casi siempre se interpreta al revés: relleno bajo con uso alto no es un campo para borrar, es un campo que importa y que el proceso no está rellenando.

Antes de clasificar, agrupa los campos que guardan lo mismo. Dos épocas del mismo dato, la versión de la integración y la versión hecha a mano, el texto libre y la lista que preguntan igual. Eso no se borra, se fusiona con una equivalencia de valores.

Y al final decide y ordena por reversibilidad: archivar, normalizar valores, fusionar y, solo entonces, borrar lo que lleve semanas archivado sin que nadie lo reclame. Cada fila lleva su riesgo y su motivo con el dato que lo sostiene.

## Un ejemplo

```text
Usa la skill de auditoría de propiedades y campos obsoletos.

Adjunto el export de propiedades de contactos y empresas de
nuestro CRM: 214 campos, con nombre interno, etiqueta, tipo,
grupo, quién lo creó y porcentaje de relleno. En otra pestaña,
el informe de uso con la fecha de última modificación.

También va la lista de los 12 informes del panel de dirección y
las 9 automatizaciones activas, con los campos que tocan.
Tenemos conectados el formulario de la web y la herramienta de
facturación. Los borrados los aprueba la responsable de RevOps.
```

Lo que devuelve es el inventario con la decisión de cada campo y su motivo, los grupos de fusión con la equivalencia de valores, las listas separadas de lo que se archiva y lo que se borra, los campos intocables, el plan por olas con las comprobaciones de cada una y los supuestos que hay que verificar.

## Cuándo no usarla

Si solo tienes el export de propiedades y ningún dato de uso, la skill puede ordenar y detectar solapamientos, pero no va a proponer borrados: el techo será archivar, y lo dirá. Si lo que te sobra no son campos sino registros repetidos, el trabajo es otro y se hace con la [skill de deduplicación de contactos y empresas](/skills/deduplicar-contactos-empresas-crm). Y si estás cambiando de CRM, esta auditoría es el paso previo, no el entregable: lo que necesitas después es el [mapa de campos para migrar](/skills/mapa-campos-migracion-crm), con las equivalencias y el orden de importación.
