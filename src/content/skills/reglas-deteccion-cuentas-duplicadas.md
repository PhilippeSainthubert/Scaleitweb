---
title: "Cómo evitar duplicados en HubSpot: skill de reglas de detección"
description: "Skill que convierte tus duplicados reales y tus vías de entrada en reglas para que HubSpot o Salesforce frenen contactos y empresas repetidos al crearse."
nombre: "Reglas para que no entren duplicados nuevos"
tema: crm
pubDate: 2026-12-13
necesita:
  - "Entre 10 y 30 ejemplos reales de duplicados"
  - "Qué CRM y qué plan o edición usas"
  - "Las vías por las que entran registros"
  - "Una muestra de registros sanos, si la tienes"
entrega: "Las reglas de detección por objeto y por vía de entrada, con campos clave, normalización, nivel de coincidencia y acción (actualizar, bloquear, avisar o revisar), probadas contra tus propios ejemplos."
herramientas: ["Ejemplos de duplicados", "Formularios web", "HubSpot", "Salesforce"]
preguntas:
  - p: "¿Esta skill limpia los duplicados que ya tengo?"
    r: "No. Se ocupa de que no entren nuevos. Para agrupar y fusionar los existentes está la skill de deduplicación de contactos y empresas; lo sensato es limpiar y poner las reglas a la vez, para que la limpieza no se deshaga en semanas."
  - p: "¿Por qué no bloquear todos los duplicados sin más?"
    r: "Porque en las vías automáticas un bloqueo duro rechaza el registro sin que nadie se entere y pierdes el lead. La skill bloquea solo en coincidencias seguras y en alta manual; en el resto actualiza el registro existente, avisa o marca para revisión."
  - p: "¿Sirve si mi CRM no tiene reglas de duplicados configurables?"
    r: "Sí. Las reglas se escriben en lógica neutra y la mayoría se aplican en la entrada: cómo importas, cómo buscan las integraciones y qué campos son obligatorios. Lo que dependa de una función concreta del CRM queda marcado para comprobar en su documentación."
---

Esta skill escribe las reglas para que tu CRM deje de crear contactos y empresas duplicados en el momento de la entrada, a partir de duplicados reales que ya tienes y de las vías por las que llegan los registros. Si te preguntas cómo evitar duplicados en HubSpot o en Salesforce, la respuesta casi nunca es una sola opción de configuración: es saber por qué vía entra cada duplicado, qué campo lo habría delatado y qué debe pasar cuando aparece.

Compensa justo después de una limpieza, para que no se deshaga, o cuando el equipo comercial ya se queja de fichas repetidas y nadie sabe de dónde salen.

## Para qué sirve

Los duplicados no aparecen solos. Los crea una importación hecha en modo crear, un conector que no busca antes de dar de alta, un formulario que llega con el email en mayúsculas o un comercial que da de alta la empresa sin dominio porque tenía prisa. Mientras esas vías sigan abiertas, cualquier limpieza dura poco. Es uno de los síntomas de [un CRM que está frenando las ventas](/blog/senales-crm-frena-ventas).

A mano, lo habitual es activar la detección que trae el CRM y darlo por resuelto. Esa detección suele mirar el email o el dominio tal cual llegan, así que no ve las variantes de formato, y no cubre las integraciones que crean registros por su cuenta.

Con un prompt suelto el problema es el contrario: sale una lista de reglas genéricas, con el nombre de empresa como clave y bloqueos en todas partes. El resultado son avisos que todo el mundo ignora a la semana y leads de formularios que se rechazan sin que nadie lo sepa.

## Cómo trabaja

Empieza por tus ejemplos, no por las reglas. Para cada duplicado averigua por qué vía entró el segundo registro, qué campo lo habría delatado y por qué el CRM no lo vio. Si una vía explica la mayoría de casos, eso es lo primero que se arregla.

Después elige los campos clave de cada objeto: email para contactos, dominio raíz o identificador fiscal para empresas, con los dominios de correo gratuito y los buzones genéricos excluidos. Define la normalización exacta de cada campo, porque comparar valores sin normalizar es la razón de que la mayoría de duplicados pasen.

Con eso escribe la lógica en tres niveles. Las coincidencias seguras actualizan el registro existente o bloquean en el alta manual; un dominio idéntico solo cuenta como seguro si además coinciden el CIF o el nombre normalizado y no hay señal de grupo, franquicia o filial. Las probables avisan o marcan para revisión. Las débiles no hacen nada, porque un aviso que salta siempre deja de leerse. Matrices y filiales, franquicias y contactos que cambian de empresa van siempre a revisión.

Luego asigna cada regla a cada vía de entrada, porque un formulario, una importación y un conector necesitan cosas distintas. Y por último prueba las reglas contra tus propios ejemplos y, si la das, contra una muestra de registros sanos, para ver qué detecta y qué marca por error.

## Un ejemplo

```text
Usa la skill de reglas para que no entren duplicados nuevos.

Usamos HubSpot. Te pego 18 pares de duplicados, contactos y
empresas, con email, nombre, empresa, dominio, teléfono, fecha
de creación y la columna de origen.

Los registros entran por el formulario de demo de la web, por
importaciones de ferias, por la integración con la herramienta
de webinars y porque ventas crea empresas a mano. Adjunto
también 400 contactos que sabemos que no están duplicados.
```

Devuelve un veredicto corto con la vía que más duplicados genera y el cambio que más evita, una tabla de diagnóstico por ejemplo, los campos clave con su normalización, la tabla de reglas con su nivel y su acción, los cambios concretos para cada vía de entrada y el resultado de la prueba: qué ejemplos habría frenado cada regla, cuáles no y cuántos registros sanos de la muestra habría marcado por error. Lo que depende de una función del CRM que no se ha podido comprobar sale en una lista aparte.

## Cuándo no usarla

Si lo que necesitas es quitar los duplicados que ya tienes, empieza por la [skill de deduplicación de contactos y empresas](/skills/deduplicar-contactos-empresas-crm) y vuelve aquí después. Si el problema está en un fichero concreto que vas a subir, con teléfonos, países y columnas mezcladas, lo que toca es [limpiar el CSV antes de importarlo](/skills/limpieza-formato-datos-importacion-csv).

Tampoco sirve de mucho sin ejemplos reales: puede proponer reglas por patrones habituales, pero las marcará como no validadas y no sabrá cuál de tus vías es la culpable. Y no configura nada por ti: entrega las reglas y los cambios, y alguien con permisos en el CRM y en los conectores tiene que aplicarlos y comprobar que funcionan.
