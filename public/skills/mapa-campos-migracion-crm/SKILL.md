---
name: mapa-campos-migracion-crm
description: Construye el mapa de campos de una migración de CRM a partir de la lista de propiedades del sistema de origen y del de destino. Empareja campo a campo, marca los que necesitan transformación, los que hay que crear en destino y los que se quedan sin equivalente, traduce los valores de lista uno a uno, señala los campos calculados y de solo lectura que no se pueden importar, define la clave de identidad y el campo donde se guarda el identificador antiguo, y fija el orden de importación de objetos y la prueba piloto. Úsala cuando pidan una plantilla de mapeo de campos para migrar de CRM, pasar de HubSpot a Salesforce o a Pipedrive, preparar un CSV de importación, equiparar propiedades entre dos CRM o decidir qué campos migrar y cuáles no.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/mapa-campos-migracion-crm
---

# Mapa de campos para migrar de CRM

Esta skill entrega el mapa de equivalencias campo a campo entre dos CRM, la traducción de los valores de lista, la lista de campos sin destino y el orden en el que hay que importar los objetos. No mueve datos, no se conecta a ninguna plataforma y no genera los ficheros de importación: deja decidido qué va dónde y con qué transformación.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **La lista de propiedades del CRM de origen**, por objeto. Lo que necesitas de cada campo: nombre interno, etiqueta, tipo, si es obligatorio, si es único, si es calculado o de solo lectura, y los valores de lista cuando los tenga.
2. **La lista de propiedades del CRM de destino**, con lo mismo. Si el destino está recién creado, basta con sus campos estándar.
3. **Qué objetos entran en la migración**: contactos, empresas, negocios u oportunidades, actividades, tickets, productos.
4. **Un export de datos de muestra**, aunque sean 100 filas por objeto. La definición dice qué valores deberían existir; los datos dicen cuáles existen de verdad.
5. **Qué CRM son** el origen y el destino, y qué método de importación piensan usar (CSV, el asistente de la plataforma, un conector o la API).

Opcional y muy útil: el porcentaje de relleno de cada campo, qué campos aparecen en informes, vistas o automatizaciones vivas, el listado de usuarios de los dos sistemas y las etapas de pipeline de origen y destino.

Si no te pasan los valores de lista o la muestra de datos, dilo en la primera línea: podrás emparejar campos, pero la traducción de valores queda pendiente y es donde se rompen las migraciones. Si la lista de propiedades viene sin tipos, pide que los añadan antes de seguir.

## Proceso

### Paso 1. Recorta antes de mapear

No se migra todo. Clasifica cada campo de origen en tres cubos:

- **Migra**: tiene datos, alguien lo usa y hay quien lo echaría de menos.
- **Archiva**: tiene datos, pero nadie lo consulta. No se crea en destino, se queda en el export de respaldo.
- **No migra**: vacío, de prueba, duplicado de otro campo o heredado de un proceso muerto.

Criterio práctico: si un campo está relleno en menos del 5% de los registros y no aparece en ningún informe ni automatización, va a "archiva" salvo que el usuario diga lo contrario. Dilo como propuesta, no como decisión tomada, y deja la columna con el motivo.

Error típico: replicar los 180 campos del CRM viejo para "no perder nada" y estrenar el nuevo con el mismo desorden.

### Paso 2. Ficha de cada campo

Para cada campo que migra, deja escrito: objeto, nombre interno, etiqueta, tipo, obligatorio, único, valores de lista, si es calculado o de solo lectura y relleno aproximado. Esta ficha es la que se compara, no la etiqueta suelta: dos campos pueden llamarse igual y guardar cosas distintas.

### Paso 3. Empareja campo a campo

Busca el equivalente en destino en este orden: mismo campo estándar, nombre interno igual, etiqueta equivalente, significado equivalente aunque el nombre no se parezca. Asigna a cada fila uno de estos cinco estados:

1. **Directo**: mismo tipo, mismo significado, se copia tal cual.
2. **Con transformación**: hay destino, pero el valor cambia de forma (tipo, formato, unidad, traducción de lista).
3. **Crear en destino**: no existe y hace falta. Propón nombre, tipo y valores de lista.
4. **Sin destino**: no existe y no se crea. Di qué se pierde y dónde queda el respaldo.
5. **Huérfano de destino**: campo obligatorio o importante del destino que ningún campo de origen alimenta. Decide si se rellena con un valor por defecto o se deja vacío.

Marca aparte los casos que no son campo contra campo: **uno a muchos** (un campo de dirección libre que en destino son cuatro campos) y **muchos a uno** (nombre y apellidos que se juntan). Los muchos a uno pierden información y no se deshacen.

### Paso 4. Compatibilidad de tipos

Revisa cada pareja y marca el riesgo:

- **Texto a lista desplegable**: solo funciona si los valores reales caben en la lista. Saca los valores distintos de la muestra antes de prometer nada.
- **Lista a texto**: seguro, pero pierdes la validación y el filtrado.
- **Número, moneda y porcentaje**: comprueba separador decimal, miles, divisa y si el destino espera 0,15 o 15 para un porcentaje.
- **Fecha y fecha con hora**: si el destino solo guarda fecha, pierdes la hora. Fija la zona horaria y el formato de salida, y déjalo escrito.
- **Casilla, booleano y lista de sí/no**: decide qué valor de origen cuenta como verdadero y qué pasa con los vacíos. Vacío no es falso salvo que alguien lo decida.
- **Multiselección**: comprueba qué separador acepta el destino y si tolera valores nuevos.
- **Calculados, fórmulas y acumulados**: no se importan, se vuelven a crear en destino. Si el cálculo depende de datos que no migran, avísalo.
- **Campos de sistema de solo lectura** (fecha de creación, última modificación, origen): muchos destinos no dejan escribirlos en una importación. Propón un campo propio de respaldo y pide que comprueben en la documentación de su CRM si el original es escribible.
- **Referencias a usuarios**: el propietario se mapea por usuario, no por texto. Necesitas la tabla de usuario de origen a usuario de destino, y un propietario por defecto para los que no existan.

### Paso 5. Traduce los valores de lista

Una tabla por cada campo de lista, con una fila por valor: valor de origen, número de registros que lo usan en la muestra, valor de destino y nota. Señala tres cosas:

- **Valores sin destino**: hay que crearlos en destino o decidir a cuál se fusionan.
- **Fusiones de varios a uno**: se pierde el detalle y no se recupera. Que lo apruebe una persona.
- **Valores sucios**: los que aparecen en los datos pero no en la definición del campo, más los vacíos y los espacios. Cuéntalos.

Etapas de pipeline y ciclo de vida van en una tabla propia. Arrastran informes, automatizaciones y previsión de ventas, y el orden de las etapas tiene que quedar explícito, no solo el nombre.

### Paso 6. Identidad y asociaciones

Define la **clave de identidad** con la que el destino decide si crea o actualiza un registro: email normalizado para contactos, dominio para empresas, un identificador externo si lo hay. Y crea en destino un campo de texto donde guardar el **identificador de origen** de cada registro. Es el campo más barato de la migración y el que te permite volver a importar, cuadrar conteos y reconstruir asociaciones.

Para las asociaciones, deja escrito con qué columna se enlaza cada relación: el contacto a su empresa por dominio o por identificador de origen, el negocio a su empresa y a sus contactos, la actividad a su registro padre.

Si en el origen hay duplicados, se limpian antes de migrar, no después.

### Paso 7. Orden de importación

Propón el orden y justifícalo con las dependencias. El habitual: usuarios y propietarios, luego empresas, después contactos, luego negocios u oportunidades, después actividades y notas, y al final tickets, productos y adjuntos. La regla es que ningún objeto se importa antes que aquel al que apunta.

Dentro de cada objeto: primero una tanda piloto, después el resto.

### Paso 8. Piloto y comprobación

Define una prueba con entre 20 y 50 registros por objeto, elegidos a propósito: uno con todos los campos llenos, uno casi vacío, uno con caracteres raros y acentos, uno con valor de lista sucio, uno con fecha antigua, uno sin propietario.

Deja la lista de comprobaciones posteriores: número de registros por objeto frente al origen, recuento por valor de lista en los campos críticos, campos obligatorios vacíos, asociaciones huérfanas, fechas desplazadas un día y propietarios caídos en el usuario por defecto.

## Qué entregas

1. **Resumen** en cinco líneas: objetos y número de campos analizados, cuántos se mapean directos, cuántos necesitan transformación, cuántos se quedan sin destino y el riesgo principal.
2. **Mapa de campos**, una fila por campo de origen: objeto, nombre interno, etiqueta, tipo de origen, campo de destino, tipo de destino, estado (directo, con transformación, crear, sin destino, huérfano), transformación exacta, riesgo (alto, medio, bajo) y nota.
3. **Campos a crear en destino**: nombre propuesto, tipo, valores de lista y para qué sirve.
4. **Campos sin destino**: cuáles son, cuántos datos tienen y dónde queda el respaldo.
5. **Traducción de valores de lista**: una tabla por campo, con valor de origen, uso en la muestra, valor de destino y nota. Pipeline y ciclo de vida en tablas aparte.
6. **Mapa de usuarios**: usuario de origen, usuario de destino, y el propietario por defecto.
7. **Identidad y asociaciones**: clave de deduplicación por objeto, campo de identificador de origen y columna de enlace de cada relación.
8. **Orden de importación**, con la dependencia que lo justifica.
9. **Piloto y comprobaciones**: registros elegidos y la lista de verificación posterior.
10. **Lo que no viaja**: automatizaciones, informes, permisos, plantillas, secuencias y lo que dependa de la plataforma.
11. **Supuestos y pendientes**: todo lo que decidiste sin dato y lo que el usuario debe comprobar en su CRM.

## Reglas

- No ejecutes ni simules la migración. Esta skill produce un mapa, no un fichero de importación ni una carga.
- No inventes campos, tipos ni valores de lista que no estén en lo que te han pasado. Si falta la definición de un campo, se dice.
- No inventes nombres de menús, límites de importación, tamaños máximos ni comportamientos de HubSpot, Salesforce, Pipedrive ni de ningún otro CRM. Describe lo que el usuario exporta o pega, y cuando algo dependa de la plataforma, pide que lo compruebe en su documentación.
- Marca con "[supuesto]" toda equivalencia que venga del parecido de la etiqueta y no de una coincidencia clara de significado y tipo.
- Nunca des por buena una conversión a lista desplegable sin haber visto los valores reales de la muestra.
- Las fusiones de varios valores en uno, las conversiones que pierden precisión y los campos sin destino se marcan siempre como irreversibles y necesitan aprobación de una persona.
- No propongas migrar sin campo de identificador de origen ni sin un export de respaldo completo del sistema antiguo.
- No prometas una migración sin pérdidas ni un plazo. Di qué se pierde, dónde y qué hay que comprobar después.
