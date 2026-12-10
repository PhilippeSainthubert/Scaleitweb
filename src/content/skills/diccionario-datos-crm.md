---
title: "Cómo documentar los campos de un CRM: skill de diccionario"
description: "Skill que documenta cada campo del CRM con definición, responsable, momento, valores y permisos, y fija las reglas de gobierno y los obligatorios por etapa."
nombre: "Diccionario de datos y gobierno del CRM"
tema: crm
pubDate: 2026-12-10
necesita:
  - "Export de propiedades de los objetos en uso"
  - "Etapas del pipeline y estados del lead actuales"
  - "Roles que trabajan en el CRM"
  - "Integraciones que escriben en el CRM"
  - "Documentación interna, si existe"
entrega: "Un diccionario por objeto con la ficha de cada propiedad en uso, la matriz de campos obligatorios por etapa, las reglas de gobierno con responsable y la lista de preguntas pendientes."
herramientas: ["HubSpot", "Salesforce", "Pipedrive", "Export de propiedades del CRM", "Documentación interna", "Excel o Google Sheets"]
preguntas:
  - p: "¿Qué debe tener un diccionario de datos del CRM?"
    r: "Para cada campo: qué significa en el negocio, quién lo rellena, en qué momento, qué valores admite, qué herramienta manda si el dato existe en otra parte y quién puede editarlo. Sin esas columnas es un listado de campos, no un diccionario."
  - p: "¿Hay que documentar todos los campos del CRM?"
    r: "No. Se documentan los que están en uso. Los de sistema van en una línea y los que nadie usa se apartan para una limpieza posterior: documentarlos les da una legitimidad que no tienen."
  - p: "¿Cuántos campos obligatorios conviene poner por etapa?"
    r: "Pocos, y cada uno ligado a una decisión o a un informe de esa etapa. Cuando una etapa exige demasiados campos nuevos, los comerciales rellenan cualquier cosa para avanzar y el dato pierde valor."
  - p: "¿La skill cambia la configuración del CRM?"
    r: "No. Entrega el documento y las reglas. Aplicar permisos, obligatorios o cambios en las listas lo hace una persona con acceso de administrador, después de comprobar qué permite su herramienta y su plan."
---

Esta skill documenta los campos de tu CRM: para cada propiedad en uso escribe qué significa, quién la rellena, cuándo, qué valores admite y quién puede editarla. Con eso entrega también las reglas de gobierno y los campos obligatorios en cada etapa del pipeline, para que el dato se rellene igual sea quien sea quien lo toque.

Compensa cuando entra gente nueva en ventas o marketing y nadie sabe explicar qué va en cada campo, cuando dos personas leen el mismo informe y sacan conclusiones distintas, o antes de montar lead scoring, atribución o un agente que tenga que leer el CRM.

## Para qué sirve

Casi todos los CRM tienen el mismo problema: los campos existen, pero su significado vive en la cabeza de quien los creó. "Importe" es la cuota anual para un comercial y el total del contrato para otro. "Origen" lo rellena el formulario, pero el comercial lo cambia cuando el lead le dice que les conoció en un evento. La fecha de cierre es una previsión para unos y la fecha de la última llamada para otros. El informe de dirección suma todo eso como si fuera lo mismo. Es uno de los [síntomas de que el CRM está frenando a ventas](/blog/senales-crm-frena-ventas).

Hecho a mano, el diccionario suele quedarse en una hoja con el nombre de cada campo y una descripción que repite la etiqueta. Falta lo que de verdad evita errores: quién es el responsable de cada dato, en qué momento debe estar relleno y quién no debería poder tocarlo.

Con un prompt suelto pasa otra cosa: el asistente rellena las definiciones con lo que suena razonable para un campo con ese nombre. El documento parece completo, pero describe un CRM genérico, no el tuyo, y nadie sabe qué partes son ciertas.

## Cómo trabaja

Primero separa qué se documenta. Las propiedades en uso llevan ficha completa, las de sistema una línea y las que nadie usa se apartan. Así el diccionario cabe en algo que la gente va a leer.

Después escribe la definición de negocio de cada campo, con unidad, moneda o evento que la fija, y señala dónde la etiqueta dice una cosa y el uso real otra. Luego fija el origen del dato: si lo escribe una persona, un formulario o una integración, quién es el responsable único y qué herramienta manda si el dato existe en otra parte. Ese orden importa: no se pueden decidir permisos sin saber de dónde viene el dato.

Con eso ya se pueden fijar los valores permitidos de cada lista, los permisos de edición por nivel (bloqueado, restringido, del responsable o abierto) y la matriz de obligatorios por etapa. Cada obligatorio tiene que servir a una decisión de esa etapa; si no, sobra. Cierra con las reglas de gobierno: quién crea campos nuevos, cómo se cambian las listas, cada cuánto se revisa el documento.

Todo lo que no sale de tus datos va marcado como supuesto o por confirmar, y las preguntas pendientes salen ordenadas empezando por las que afectan al forecast.

## Un ejemplo

```text
Usa la skill de diccionario de datos y gobierno del CRM.

Adjunto el export de propiedades de contactos, empresas y
oportunidades, con nombre interno, etiqueta, tipo y opciones de
cada lista. También el porcentaje de relleno.

Etapas del pipeline: nuevo, discovery hecho, propuesta enviada,
negociación, ganado, perdido. Estados del lead: nuevo, MQL, SQL,
descartado.

Trabajan en el CRM dos SDR, cuatro comerciales, marketing y una
persona de RevOps. Escriben en el CRM el formulario de la web, la
herramienta de email y la de facturación. Hay un documento interno
de hace dos años con algunas definiciones, lo pego abajo.
```

Lo que devuelve es un resumen con los riesgos principales, una tabla por objeto con la ficha de cada propiedad en uso y su estado (confirmado, supuesto o por confirmar), la lista de propiedades de sistema, la matriz de obligatorios por etapa, las reglas de gobierno con su responsable, los conflictos detectados y las preguntas que tienes que responder para cerrar el documento.

## Cuándo no usarla

Si el CRM está lleno de campos muertos, limpia antes: documentar lo que sobra es trabajo perdido. Para eso está la [auditoría de propiedades y campos obsoletos](/skills/auditoria-propiedades-crm). Si las etapas del pipeline no tienen criterio de salida o no reflejan cómo vendes, la matriz de obligatorios saldrá coja; conviene antes el [rediseño de etapas del pipeline](/skills/diseno-etapas-pipeline-b2b). Y si lo que necesitas son las definiciones de MQL, SAL y SQL con sus criterios, eso es otra conversación, con marketing y ventas en la mesa.

La skill tampoco configura nada en tu herramienta ni sabe qué permite tu plan en permisos u obligatorios: eso lo compruebas tú.
