---
title: "Skill para eliminar duplicados en HubSpot y otros CRM"
description: "Cómo eliminar duplicados en HubSpot, Salesforce o Pipedrive: una skill que agrupa contactos y empresas repetidos y elige el registro maestro de cada grupo."
nombre: "Deduplicación de contactos y empresas en el CRM"
tema: crm
pubDate: 2026-12-01
necesita:
  - "Export CSV de contactos o de empresas"
  - "La columna de identificador único de cada registro"
  - "Qué CRM es y si su fusión se puede deshacer"
  - "Fechas, propietario, actividad y consentimiento, si el export los trae"
entrega: "El fichero de fusiones con los grupos de duplicados, el registro maestro de cada grupo y el valor ganador campo a campo, más la lista de grupos que hay que revisar a mano y las reglas para que los duplicados no vuelvan."
herramientas: ["HubSpot", "Salesforce", "Pipedrive", "Export CSV de contactos y empresas", "Excel o Google Sheets"]
preguntas:
  - p: "¿Por qué no usar directamente la herramienta de duplicados del CRM?"
    r: "Porque suele mirar coincidencias de email o nombre y te deja decidir pareja a pareja, sin criterio sobre qué registro debe sobrevivir ni qué valor gana en cada campo. Esta skill prepara esa decisión en bloque y marca aparte lo que no se debe fusionar."
  - p: "¿La skill fusiona los registros por mí?"
    r: "No. Entrega un fichero de fusiones con el maestro y el campo ganador de cada grupo, para que lo revises y lo apliques en tu CRM. En la mayoría de plataformas una fusión no se deshace, así que la ejecución se queda en manos de una persona."
  - p: "¿Qué pasa con dos empresas del mismo grupo o con dos personas que se llaman igual?"
    r: "Van a la lista de revisión manual, no a la de fusiones. Matriz y filiales, franquicias, homónimos y contactos que han cambiado de empresa comparten señales con los duplicados reales, y fusionarlos rompe el pipeline y el historial."
  - p: "¿Sirve para preparar una migración de CRM?"
    r: "Sí, y es uno de los mejores momentos para pasarla. Deduplicar antes de importar evita arrastrar el problema a la plataforma nueva y multiplicarlo con los registros que cree la propia migración."
---

Esta skill detecta contactos y empresas duplicados en un export CSV del CRM y devuelve el plan de fusión: qué registros forman cada grupo, cuál debe sobrevivir y qué valor gana en cada campo. Funciona con un export de HubSpot, Salesforce, Pipedrive o de cualquier CRM que deje sacar los registros con sus columnas, porque trabaja sobre el fichero y no sobre la plataforma.

Compensa cuando el comercial se encuentra tres fichas de la misma persona, cuando los informes cuentan la misma empresa dos veces o justo antes de migrar de CRM.

## Para qué sirve

El duplicado no molesta por estar ahí, molesta por lo que rompe. Un contacto repetido recibe la secuencia dos veces. Una empresa repetida parte el historial de actividad en dos fichas, así que nadie ve la conversación entera. Y el reporte de pipeline cuenta oportunidades que en realidad son la misma. Hay más síntomas de esto en [las señales de que tu CRM está frenando las ventas](/blog/senales-crm-frena-ventas).

Hecho a mano, la limpieza se cae por dos sitios. El primero es la detección: se compara el email tal cual viene y se dan por buenos los registros que no coinciden, cuando la mayoría de duplicados solo aparecen después de normalizar mayúsculas, acentos, formas jurídicas y prefijos de teléfono. El segundo es la fusión: se elige el registro que parece más completo y se pierde la fecha de creación original, el origen del lead o, peor, una baja de marketing.

Con un prompt suelto sale algo más rápido y más peligroso. El asistente agrupa por nombre parecido, mete en el mismo saco a la matriz y a sus filiales, junta a dos personas que comparten el teléfono de centralita y devuelve una lista que, aplicada, no se puede deshacer.

## Cómo trabaja

El orden existe para que los errores caros no lleguen a la lista final.

Primero normaliza en columnas nuevas, sin tocar los valores originales, que son los que acabarán escritos en el CRM. Después aparta lo que no puede servir como clave: dominios de correo genéricos, buzones compartidos tipo info, teléfonos de centralita y valores basura. Saltarse este paso es lo que produce grupos de treinta registros que no tienen nada que ver.

Solo entonces agrupa, con reglas en cascada y un nivel de confianza por grupo: email normalizado, dominio, teléfono más apellido, nombre más empresa. Lo que solo coincide en el nombre no se fusiona, se revisa.

Antes de elegir maestro, saca los falsos positivos conocidos: matriz y filiales, franquicias, homónimos y el contacto que simplemente cambió de empresa.

Y al final decide dos cosas distintas. El maestro, por actividad y oportunidades antes que por completitud. Y el valor ganador campo a campo, con tres reglas que mandan sobre todo lo demás: el consentimiento más restrictivo gana siempre, la etapa del ciclo de vida nunca retrocede y la fecha de creación es la más antigua.

## Un ejemplo

```text
Usa la skill de deduplicación de contactos y empresas.

Adjunto el export de contactos de nuestro CRM, 8.400 filas. La
columna de identificador es Record ID. Trae email, teléfono,
nombre, empresa, propietario, fecha de creación, última actividad,
etapa del ciclo de vida y estado de suscripción.

Vendemos software de mantenimiento industrial a fabricantes
españoles. Sospechamos que la importación de la feria de marzo
duplicó medio CRM.
```

Lo que devuelve es el fichero de fusiones con una fila por registro (grupo, maestro o duplicado, regla y confianza), la tabla de campos ganadores con los valores descartados, la lista de grupos que requieren una persona y por qué, los descartados con su motivo, el resultado de una muestra revisada a mano y las dos o tres reglas que evitan que la próxima importación vuelva a hacer lo mismo.

## Cuándo no usarla

Si el export no trae identificador, fechas ni actividad, la skill puede agrupar pero no puede decidir el maestro con criterio: lo dirá y tendrás que elegirlo tú. Si lo que te preocupa no son los registros repetidos sino los campos vacíos o desactualizados, el problema es de enriquecimiento y limpieza continua, y se parece más a [montar un agente que mantenga el CRM al día](/blog/agente-ia-limpiar-crm). Y si lo que quieres es entender por qué el pipeline no avanza, eso se diagnostica con datos de pipeline, no con un fichero de contactos: para eso está la [skill de CRM para diagnosticar el pipeline](/blog/skill-crm-revops-para-ia).
