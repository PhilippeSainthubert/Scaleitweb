---
title: "Skill para eliminar duplicados en el CRM cruzando cuentas y contactos"
description: "Skill que cruza tus exports de empresas y contactos del CRM, confirma duplicados con los emails y reasigna contactos a su cuenta maestra."
nombre: "Deduplicación cruzada de contactos y cuentas"
tema: analitica
pubDate: 2026-12-14
necesita:
  - "Export de empresas con identificador, nombre, web y CIF si lo hay"
  - "Export de contactos con email y la empresa asociada"
  - "Resultado de una deduplicación previa por objeto, si la tienes"
  - "Export de oportunidades, si quieres medir el impacto en el pipeline"
entrega: "Los dos ficheros marcados con la cuenta maestra de cada registro y las asociaciones que cambian, las reglas de fusión del cruce y una tabla con cuántas cuentas, contactos y pipeline cambian tras la limpieza."
herramientas: ["CRM", "Export CSV de empresas y contactos", "Hoja de cálculo"]
preguntas:
  - p: "¿En qué se diferencia de deduplicar empresas y contactos por separado?"
    r: "La deduplicación por objeto agrupa registros por sus propias claves y decide qué valor gana en cada campo. Esta skill usa los contactos para confirmar o desmentir los grupos de empresas, encuentra contactos colgados de la ficha equivocada y saca los repetidos que estaban partidos entre dos fichas. Puede partir del resultado de la otra."
  - p: "¿Dos empresas con el mismo dominio son siempre un duplicado?"
    r: "No. Filiales, marcas comerciales y gestorías que llevan varias empresas comparten dominio con razones sociales o CIF distintos. La skill no las fusiona: las aparta para una revisión de jerarquía de cuentas."
  - p: "¿La skill fusiona los registros en el CRM?"
    r: "No. Devuelve los ficheros marcados y las reglas de fusión para que alguien las apruebe y las aplique. Antes de fusionar conviene exportar una copia completa y comprobar en la documentación del CRM si la fusión se puede deshacer."
---

Para eliminar duplicados en el CRM sin romper nada, hay que usar cada objeto para comprobar el otro: los emails de los contactos dicen si dos fichas de empresa son la misma, y las empresas dicen qué contactos están colgados donde no toca. Esta skill cruza el export de empresas con el de contactos, confirma o desmiente cada grupo de empresas duplicadas, reasigna los contactos a su cuenta maestra y te dice cuánto cambian tus números después de la limpieza.

Compensa cuando no sabes cuántas cuentas reales tienes, cuando el pipeline de un cliente aparece repartido entre dos fichas o cuando hay contactos asociados a la empresa equivocada, o a ninguna.

## Para qué sirve

Un CRM con empresas duplicadas cuenta mal casi todo: número de cuentas, contactos por cuenta, oportunidades por cliente, cobertura de las cuentas objetivo. El comercial abre una ficha, no ve la conversación que hay en la otra y escribe como si fuera la primera vez.

Deduplicar cada objeto por su lado deja tres huecos. Dos fichas de empresa con la misma razón social pueden ser dos sedes distintas, y solo los contactos lo delatan. Un contacto con el email de una empresa puede estar asociado a otra, y ninguna regla de contactos lo detecta. Y dos registros de la misma persona colgados de dos fichas de la misma empresa no se ven hasta que esas fichas se unifican.

Con un prompt suelto, el asistente suele mezclar los dos ficheros sin criterio, fusionar por dominio aunque el CIF sea distinto y devolver una lista sin decir qué informes van a cambiar cuando la apliques.

## Cómo trabaja

Prepara las claves de cruce en columnas nuevas, sin tocar los originales: dominio de la empresa, dominio del email, razón social normalizada y CIF. Aparta los dominios que no identifican a nadie, como el correo gratuito.

Después fija los grupos candidatos de empresas. Si ya hiciste una deduplicación por objeto, como la de la [skill de deduplicación de contactos y empresas en el CRM](/skills/deduplicar-contactos-empresas-crm), parte de sus grupos; si no, genera candidatos por CIF, dominio y razón social. Las empresas que comparten dominio con distinta razón social no se tocan: son materia de [jerarquía de cuentas y grupos de empresa](/skills/jerarquia-cuentas-grupos-empresa).

El paso central es el contraste: cada grupo queda confirmado, desmentido o sin evidencia según los dominios de email de sus contactos. De ese mismo cruce salen los contactos mal asociados y los huérfanos. Con la cuenta maestra elegida, cada contacto pasa a su cuenta y, solo entonces, se buscan los contactos repetidos que estaban partidos entre fichas. Ese orden es la razón de ser de la skill: al revés, esos duplicados no aparecen.

Cierra con las reglas de fusión por escrito, el orden de ejecución y una tabla de antes y después de cuentas, contactos y pipeline. Qué valor gana en cada campo no se decide aquí, y para que no vuelvan a entrar duplicados están las [reglas para frenar duplicados nuevos](/skills/reglas-deteccion-cuentas-duplicadas).

## Un ejemplo

```text
Usa la skill de deduplicación cruzada de contactos y cuentas.

Adjunto dos exports del CRM: empresas (ID, nombre, web, CIF en
parte de los registros, país, propietario, fecha de creación,
número de oportunidades) y contactos (ID, email, nombre, apellidos,
ID de empresa asociada, estado de suscripción, última actividad).
También el export de oportunidades abiertas con su ID de empresa.

Vendemos servicios de prevención de riesgos a empresas
industriales en España.
```

La respuesta abre con un resumen de cinco líneas. Después vienen los dos ficheros con columnas nuevas (grupo, rol, identificador de la maestra, regla, veredicto de contactos y confianza, y en contactos la cuenta maestra y si cambia la asociación), la tabla de reglas de fusión para aprobar, una tabla de antes y después con cuentas, contactos y pipeline abierto partido entre fichas, y la lista de casos que tiene que decidir una persona, por ejemplo dos fichas con la misma razón social cuyos contactos usan dominios distintos.

## Cuándo no usarla

Si solo tienes el export de un objeto, no hay cruce posible: lo que necesitas es una deduplicación de contactos o de empresas por separado. Si los contactos no traen la empresa asociada, la skill la deduce por dominio y lo marca, pero el cruce pierde buena parte de su valor. Si lo que quieres es ordenar filiales bajo su matriz, eso no es deduplicar. Y si el problema son campos vacíos o desactualizados, no registros repetidos, necesitas enriquecimiento, no esta limpieza.
