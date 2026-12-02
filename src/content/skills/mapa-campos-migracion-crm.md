---
title: "Skill con la plantilla de mapeo de campos para migrar de CRM"
description: "Plantilla de mapeo de campos para migrar de CRM: una skill que empareja propiedades, traduce los valores de lista y fija el orden de importación."
nombre: "Mapa de campos para migrar de CRM"
tema: crm
pubDate: 2026-12-02
necesita:
  - "Lista de propiedades del CRM de origen, por objeto"
  - "Lista de propiedades del CRM de destino"
  - "Qué objetos entran en la migración"
  - "Un export de muestra de los datos reales"
  - "Listado de usuarios y etapas de pipeline de los dos sistemas, si los tienes"
entrega: "El mapa de equivalencias campo a campo con su transformación y su riesgo, las tablas de traducción de valores de lista, los campos que hay que crear y los que se quedan sin destino, y el orden de importación de objetos con su prueba piloto."
herramientas: ["HubSpot", "Salesforce", "Pipedrive", "Export de propiedades en CSV", "Excel o Google Sheets"]
preguntas:
  - p: "¿Sirve para cualquier par de CRM?"
    r: "Sí, porque trabaja sobre las dos listas de propiedades y no sobre la plataforma. Da igual si vas de HubSpot a Salesforce, de Pipedrive a HubSpot o a un CRM menos conocido: lo que necesita es el nombre, el tipo y los valores de lista de cada campo."
  - p: "¿La skill hace la migración o genera el CSV de importación?"
    r: "No. Entrega el mapa de equivalencias y las reglas de transformación para que tú o tu equipo preparéis los ficheros y los subáis. La carga la ejecuta una persona, con su copia de respaldo y su piloto."
  - p: "¿Por qué hace falta un export de datos y no basta con la lista de campos?"
    r: "Porque la definición de un campo dice qué valores debería tener y los datos dicen cuáles tiene. Los valores de lista sucios, las fechas con formatos mezclados y los campos libres llenos de variantes solo aparecen mirando filas reales."
  - p: "¿Cuándo conviene deduplicar, antes o después de migrar?"
    r: "Antes. Si importas duplicados, los multiplicas en el sistema nuevo y luego los arrastras a sus asociaciones y a sus informes."
---

Esta skill convierte la lista de propiedades de tu CRM actual y la del CRM al que te vas en un mapa de campos listo para ejecutar la migración: qué campo va a qué campo, con qué transformación, qué valores de lista hay que traducir, qué se queda por el camino y en qué orden se importan los objetos. Es la plantilla de mapeo que normalmente se improvisa en una hoja de cálculo a mitad del proyecto.

Compensa en cuanto el cambio de CRM pasa de idea a fecha, y también cuando fusionas dos instancias del mismo CRM después de una compra o de una reorganización comercial.

## Para qué sirve

Una migración rara vez se rompe en la carga. Se rompe después, cuando alguien abre un informe y los importes no cuadran, cuando media base aparece en la primera etapa del pipeline porque el valor de origen no existía en destino, o cuando los comerciales descubren que la fecha de creación de todos sus contactos es la del día de la importación y han perdido la antigüedad de su cartera.

Hecho a mano, el mapa falla por sitios conocidos. Se emparejan campos por el parecido de la etiqueta sin mirar el tipo. Se da por hecho que un texto libre cabe en una lista desplegable, y la mitad de los valores reales se quedan fuera. Se copian los campos calculados como si fueran datos. Se olvida el campo donde guardar el identificador antiguo, que es lo único que te deja volver a importar y cuadrar conteos cuando algo sale mal. Y se importan los contactos antes que las empresas, así que las asociaciones nacen huérfanas.

Con un prompt suelto sale una tabla de dos columnas bonita y sin criterio: empareja nombres, no avisa de lo que pierde precisión y no dice nada de los valores de lista, que es donde está el trabajo de verdad.

## Cómo trabaja

El orden está pensado para que las decisiones irreversibles se tomen a la vista.

Primero recorta: clasifica cada campo en migra, archiva o no migra, porque replicar 180 campos para no perder nada es estrenar el CRM nuevo con el desorden del viejo. Luego ficha cada campo con su tipo, su obligatoriedad y sus valores, que es lo que se compara de verdad.

Solo entonces empareja, con cinco estados posibles: directo, con transformación, crear en destino, sin destino y campo del destino que nadie alimenta. Después revisa la compatibilidad de tipos uno a uno, que es donde aparecen las fechas sin hora, los porcentajes con la escala cambiada, los calculados que no se importan y los campos de sistema que el destino puede no dejar escribir.

La traducción de valores de lista va aparte, con una fila por valor y el recuento de la muestra, y con pipeline y ciclo de vida en su propia tabla porque arrastran informes y automatizaciones.

Al final define la clave de identidad, el campo donde se guarda el identificador de origen, el enlace de cada asociación y el orden de importación, que sale de las dependencias: nadie se importa antes que aquello a lo que apunta.

## Un ejemplo

```text
Usa la skill de mapa de campos para migrar de CRM.

Nos vamos de nuestro CRM actual a uno nuevo en enero. Adjunto el
export de propiedades de los dos: contactos, empresas y negocios.
En origen hay 212 propiedades entre los tres objetos.

Adjunto también 100 filas de muestra por objeto y la lista de
usuarios de los dos sistemas. Las etapas de nuestro pipeline son
siete y en destino queremos dejarlas en cinco.
```

Lo que devuelve es el mapa campo a campo con la transformación y el riesgo de cada fila, la lista de campos que hay que crear en destino antes de importar, los que se quedan sin equivalente y qué se pierde con cada uno, las tablas de traducción de valores de lista con los valores sucios contados, el mapa de usuarios, el orden de importación de objetos y el guion del piloto con las comprobaciones de después.

## Cuándo no usarla

Si todavía no sabes a qué CRM te vas, no hay nada que mapear: eso es una decisión de selección, no de migración. Si lo que tienes delante son contactos repetidos, conviene pasar antes la [skill de deduplicación de contactos y empresas](/skills/deduplicar-contactos-empresas-crm), y si el problema son los nombres de empresa escritos de quince formas distintas, la de [normalizar nombres de empresa y dominios](/skills/normalizar-nombres-empresa-dominios). Y si tu sospecha es que el CRM no está frenando el proyecto sino las ventas, mira primero [las señales de que tu CRM está frenando las ventas](/blog/senales-crm-frena-ventas): cambiar de plataforma no arregla un proceso que no existe.
