---
title: "Skill para normalizar nombres de empresa y dominios en un CSV"
description: "Cómo normalizar nombres de empresa en un CSV: una skill que devuelve el nombre limpio, el dominio raíz único, el país y las variantes de cada cuenta."
nombre: "Normalizar nombres de empresa y dominios"
tema: crm
pubDate: 2026-12-01
necesita:
  - "Export de empresas del CRM o CSV de cuentas"
  - "La columna de identificador único de cada fila"
  - "Qué columnas trae: nombre, web, email, país, dirección"
  - "Si quieres el nombre comercial o la razón social"
  - "Si las filiales por país son cuentas separadas"
entrega: "Una tabla maestra con el nombre canónico, el nombre legal, el dominio raíz, el país en código ISO y las variantes de cada empresa, más el diccionario que mapea cada fila original a su empresa y la lista de casos a revisar a mano."
herramientas: ["Export de empresas del CRM", "CSV", "Google Sheets", "Excel"]
preguntas:
  - p: "¿En qué se diferencia de deduplicar el CRM?"
    r: "Esta skill va antes. Normaliza el nombre, el dominio y el país para que las variantes del mismo cliente sean comparables y cada empresa quede una sola vez. La deduplicación decide después qué registro sobrevive y qué valor gana campo a campo."
  - p: "¿Qué pasa con las filiales de un grupo que comparten dominio?"
    r: "Depende de cómo vendas. Si cada país es una cuenta con su pipeline, la clave pasa a ser dominio más país y la skill no las unifica. Si no lo son, van a una sola empresa con el país de la sede y una columna de otros países."
  - p: "¿Puede sacar el dominio si el fichero solo trae el nombre?"
    r: "No de forma fiable. Puede limpiar el nombre y agrupar variantes, pero sin web, email ni país no se garantiza que cada empresa aparezca una vez. Lo dice al principio y deja esas filas en la lista de datos que faltan."
  - p: "¿Modifica algo en mi CRM?"
    r: "No. Devuelve ficheros: la tabla maestra, el diccionario de variantes y la lista de casos dudosos. Aplicar los cambios y decidir los dudosos sigue siendo trabajo de una persona."
---

Esta skill convierte una lista de empresas tal como está en tu CRM o en un CSV en una tabla limpia: nombre canónico, nombre legal, dominio raíz único, país en código ISO y todas las variantes con las que esa empresa aparecía. El objetivo es simple y concreto: que cada empresa figure una sola vez y que el dominio sirva como clave para cruzar ficheros.

Compensa antes de importar cuentas, antes de enriquecer una lista, antes de cruzar leads de campañas con el CRM y siempre que el campo de empresa se haya rellenado a mano durante meses.

## Para qué sirve

El campo de nombre de empresa es el más sucio de cualquier CRM porque casi siempre es texto libre. La misma cuenta entra como "Tal y Cual, S.L.", "TAL Y CUAL SL", "Tal&Cual", "Tal y Cual España" y "talycual.com", y cada una vive su vida. El resultado se nota en tres sitios: el comercial no ve el historial completo, el informe cuenta la misma empresa varias veces y cualquier cruce con otro fichero falla porque no hay clave común. Es uno de los síntomas clásicos de [un CRM que frena las ventas](/blog/senales-crm-frena-ventas).

A mano, la limpieza se cae por el dominio. Se arregla el texto del nombre con buscar y reemplazar, pero se deja el dominio como venía: con www, con subdominio, con la ruta pegada, con el perfil de LinkedIn en el campo de web o con un correo genérico tomado como dominio corporativo. Sin dominio raíz no hay clave única, y la lista vuelve a ensuciarse a la semana siguiente.

Con un prompt suelto aparece el otro error, el caro: el asistente unifica por parecido de nombre y mete en la misma fila a la matriz y a sus filiales, a dos franquicias con propietarios distintos o a dos empresas homónimas de países diferentes. Eso no es limpiar, es perder cuentas.

## Cómo trabaja

El orden está pensado para que lo irreversible llegue al final y para que nada se decida por parecido de texto si hay una señal mejor.

Primero congela los valores originales y aparta lo que no es una empresa: particulares, pruebas, departamentos sueltos y entidades que comparten plantilla de nombre, como administraciones de ciudades distintas.

Después limpia el nombre en una columna de trabajo, guardando la forma jurídica aparte en vez de tirarla, porque distingue dos entidades reales del mismo grupo.

Luego saca el dominio registrable de la web o del email corporativo, con cuidado con los sufijos compuestos tipo `com.es` o `co.uk`, y descartando correos genéricos, redes y directorios. Cuando una empresa tiene varios dominios, uno es el principal y el resto quedan como alternativos.

El país sale de la dirección, el identificador fiscal o el teléfono, nunca del TLD, y se devuelve en código ISO para que se pueda filtrar.

Solo entonces agrupa las variantes en cascada, con una confianza por grupo: identificador fiscal, dominio raíz, nombre más país, nombre sin país, parecido. Lo que solo se parece no se unifica, se revisa.

Y antes de cerrar, separa lo que comparte nombre o dominio pero no es la misma cuenta, y valida una muestra de grupos para comprobar que las reglas de confianza alta no estaban fallando.

## Un ejemplo

```text
Usa la skill de normalizar nombres de empresa y dominios.

Adjunto el export de empresas de nuestro CRM, 3.100 filas. La
columna de identificador es Record ID. Trae nombre de empresa,
sitio web, país, ciudad, sector y propietario. No hay NIF.

Queremos el nombre comercial como canónico. Vendemos en España,
Portugal y Francia, y cada filial de un grupo la llevamos como
cuenta separada porque el comercial es distinto.
```

Lo que devuelve es la tabla maestra con una fila por empresa, el diccionario que lleva cada fila original a su empresa canónica con la regla y la confianza aplicadas, la lista de casos que necesitan una persona con el dato que falta en cada uno, las filas sin dominio o sin país, el resultado de la muestra revisada y las reglas de entrada para que el campo no se vuelva a ensuciar.

## Cuándo no usarla

Si el fichero solo trae nombres, sin web, email ni país, la skill limpia el texto pero no puede garantizar unicidad, y lo dirá en la primera línea. Si lo que tienes son contactos repetidos y necesitas decidir qué registro sobrevive y qué valor gana en cada campo, eso es otra tarea: la [skill de deduplicación de contactos y empresas](/skills/deduplicar-contactos-empresas-crm). Y si el problema no es la suciedad acumulada sino que entra sucia cada semana, el arreglo no es un fichero, es [un agente que mantenga el CRM limpio y enriquecido](/blog/agente-ia-limpiar-crm).
