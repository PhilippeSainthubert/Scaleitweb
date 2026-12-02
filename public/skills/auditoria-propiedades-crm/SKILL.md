---
name: auditoria-propiedades-crm
description: Audita las propiedades de un CRM a partir del export de campos y del informe de uso, y clasifica cada uno en conservar, fusionar, archivar o borrar. Cruza el porcentaje de relleno con el uso real (informes, automatizaciones, formularios, vistas e integraciones), detecta campos solapados que guardan el mismo dato, señala listas con valores sucios y entrega el plan de limpieza por olas con el riesgo de cada cambio y las comprobaciones posteriores. Úsala cuando pidan limpiar propiedades de HubSpot que no se usan, auditar los campos de Salesforce o Pipedrive, decidir qué propiedades borrar del CRM, ordenar un CRM con cientos de campos heredados o preparar la limpieza antes de una migración.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/auditoria-propiedades-crm
---

# Auditoría de propiedades y campos obsoletos

Esta skill entrega una decisión por cada propiedad del CRM (conservar, fusionar, archivar o borrar), su motivo, el riesgo de ejecutarla y el orden de los cambios. No se conecta a ninguna plataforma y no ejecuta nada: deja el plan listo para que una persona lo apruebe y lo aplique.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **El export de propiedades**, por objeto (contactos, empresas, negocios, tickets). De cada campo: nombre interno, etiqueta, tipo, grupo, quién lo creó y cuándo, si es de sistema, calculado o de solo lectura, y los valores de lista cuando los tenga.
2. **El informe de uso o relleno**: porcentaje de registros con valor y, si tu CRM lo da, la fecha de la última modificación del campo.
3. **Las dependencias**: en qué informes, automatizaciones, formularios, vistas, listas, secuencias o integraciones aparece cada propiedad. Si tu CRM no lo exporta, vale una lista a mano de los informes y las automatizaciones vivos.
4. **Qué objetos entran** en la auditoría y quién aprueba los borrados.

Opcional y muy útil: un export de datos de muestra de 100 a 500 filas por objeto, y la lista de integraciones conectadas con los campos que leen o escriben.

Si no hay informe de uso, dilo en la primera línea y baja el techo: sin dato de uso ninguna propiedad pasa a "borrar", el máximo es "archivar". Un campo relleno al 90% por una importación de hace tres años no lo usa nadie, y uno relleno al 4% puede alimentar el informe que mira dirección cada lunes.

## Proceso

### Paso 1. Aparta lo intocable antes de contar nada

Saca de la auditoría, y déjalo escrito en una lista aparte:

- Campos de sistema, calculados y de solo lectura.
- Campos obligatorios en formularios o en la creación de registros.
- Consentimiento, base legal, bajas y preferencias de comunicación. Aquí no se toca nada sin la persona que lleve protección de datos.
- Campos que escribe o lee una integración, facturación o el producto. Borrar uno de estos no rompe el CRM, rompe lo que hay al otro lado.
- Campos creados hace menos de 90 días: no han tenido tiempo de llenarse.

Error típico: ordenar por relleno y proponer el borrado de un campo vacío que existe porque el proceso nuevo arranca el mes que viene.

### Paso 2. Ficha de cada propiedad

Una fila por campo con: objeto, nombre interno, etiqueta, tipo, grupo, relleno, último uso, dependencias vivas y quién lo creó. La decisión se toma sobre la ficha y no sobre la etiqueta: dos campos con el mismo nombre pueden guardar cosas distintas y dos nombres distintos pueden guardar lo mismo.

### Paso 3. Cruza relleno con uso

Sitúa cada campo en uno de los cuatro cuadrantes y propón una primera decisión:

- **Relleno alto y uso alto**: conservar. Solo revisa la calidad del valor.
- **Relleno alto y uso nulo**: candidato a archivar. Tiene datos que alguien podría echar de menos, pero nadie los consulta.
- **Relleno bajo y uso alto**: conservar y arreglar el proceso. El campo importa y no se rellena: falta en el formulario, en el alta o en lo que hace el comercial tras la llamada.
- **Relleno bajo y uso nulo**: candidato a borrar.

El uso manda sobre el relleno siempre que haya una dependencia viva. Umbrales de partida, que el usuario puede mover: relleno bajo por debajo del 5%, alto por encima del 40%, sin uso si lleva más de 12 meses sin escribirse y no aparece en ninguna dependencia. Preséntalos como propuesta y deja escrito el umbral que has usado.

### Paso 4. Busca campos que guardan lo mismo

Antes de clasificar, agrupa los solapamientos. Señales, de más a menos fiable:

- Mismo tipo y los mismos valores de lista o muy parecidos.
- Se rellenan en registros distintos y casi nunca a la vez: suelen ser dos épocas del mismo dato.
- Uno lo creó una integración o una importación y el otro lo creó una persona.
- Nombres internos con sufijos de duplicado, o etiquetas con "2", "nuevo", "old", "temp" o el nombre de una herramienta que ya no se usa.
- Un campo de texto libre y una lista que responden a la misma pregunta.

Cada grupo lleva un superviviente y una tabla de equivalencia de valores. Elige superviviente por dependencias vivas primero, por relleno después, y solo entonces por cuál tiene mejor tipo. Si el superviviente es el que peor tipo tiene, dilo: a veces lo correcto es crear uno nuevo y fusionar los dos en él.

### Paso 5. Mira la calidad del valor, no solo si hay valor

Para los campos que se conservan, revisa en la muestra:

- **Listas con valores sucios**: los que están en los datos y no en la definición, variantes de mayúsculas o acentos, espacios y valores que ya nadie elige.
- **Listas con un valor dominante**: si más del 90% de los registros comparten valor, el campo no segmenta nada.
- **Texto libre con alta cardinalidad**: cientos de valores distintos para algo que debería ser una lista. No sirve ni para filtrar ni para informes.
- **Campos estancados**: tienen valor, pero nadie lo ha cambiado desde la importación inicial.
- **Campos que repiten un cálculo** que el CRM ya hace o que sale de otros dos.

Esto no cambia la clasificación, cambia el trabajo pendiente: un campo se puede conservar y aun así necesitar una limpieza de valores.

### Paso 6. Decide y justifica

Asigna a cada propiedad una de las cuatro decisiones, en cascada:

1. **Conservar**: tiene dependencias vivas o uso reciente. Añade, si hace falta, la acción de mejora: normalizar valores, convertir a lista, hacerlo obligatorio en el formulario.
2. **Fusionar**: forma grupo con otro campo. Indica el superviviente, la equivalencia de valores y qué pasa con los registros que tienen los dos campos rellenos y en conflicto.
3. **Archivar**: tiene datos y no se usa. Si la plataforma permite ocultar un campo sin borrar sus datos, esa es la opción; si no lo sabes, pide que lo comprueben en su documentación. Archivar es reversible, borrar no.
4. **Borrar**: ni datos ni uso ni dependencias. Siempre con respaldo previo.

Cada fila necesita un motivo de una frase con el dato que lo sostiene. "Relleno 1,2%, sin escrituras en 19 meses, sin dependencias" es un motivo. "No parece útil" no lo es.

### Paso 7. Riesgo de cada cambio

Puntúa el riesgo de ejecutar la decisión, no el de tener el campo. **Alto**: aparece en una automatización o un informe vivos, lo lee una integración, es un campo de consentimiento o se borra sin respaldo; también toda fusión de varios valores en uno. **Medio**: está en vistas o listas guardadas, lo usa un equipo concreto, o el cambio toca el tipo. **Bajo**: sin dependencias, sin datos y reversible.

Lo de riesgo alto no se ejecuta sin un responsable con nombre que lo apruebe.

### Paso 8. Plan por olas

Ordena la ejecución de más a menos reversible:

1. Archivar lo vacío y sin uso. No toca datos.
2. Normalizar valores y arreglar tipos de los campos que se conservan.
3. Fusiones, campo a campo, con su respaldo y su equivalencia de valores.
4. Borrados, solo de lo que lleve al menos 30 días archivado sin que nadie lo reclame.

Cierra con las comprobaciones de cada ola: informes que devuelven la misma cifra, automatizaciones que no se han parado, formularios que siguen enviando y recuento por valor en los campos fusionados.

## Qué entregas

1. **Resumen** en cinco líneas: propiedades analizadas por objeto, cuántas se conservan, fusionan, archivan y borran, y el riesgo principal.
2. **Inventario con decisión**, una fila por propiedad: objeto, nombre interno, etiqueta, tipo, relleno, último uso, dependencias vivas, decisión, motivo, riesgo y responsable propuesto.
3. **Grupos de fusión**: campos del grupo, superviviente, equivalencia de valores y qué se hace con los conflictos.
4. **Campos a archivar** y **campos a borrar**, en listas separadas, con el recuento de registros con valor.
5. **Campos intocables**: cuáles y por qué quedaron fuera.
6. **Calidad de valores**: por campo conservado, qué hay que limpiar y a cuántos registros afecta.
7. **Plan por olas**, con la comprobación posterior de cada una.
8. **Qué se arregla aguas arriba**: formularios, automatizaciones o hábitos que explican los campos vacíos y los duplicados.
9. **Supuestos y pendientes**: lo que decidiste sin dato y lo que el usuario tiene que comprobar en su CRM.

## Reglas

- No ejecutes ni simules cambios. Esta skill produce un plan, no toca el CRM.
- No inventes porcentajes de relleno, fechas de uso ni dependencias. Si un dato no está en lo que te han pasado, la propiedad se queda en "pendiente de dato", no en "borrar".
- No inventes nombres de menús, límites de número de propiedades ni comportamientos de HubSpot, Salesforce, Pipedrive ni de ningún otro CRM. Cuando algo dependa de la plataforma, pide que lo comprueben en su documentación.
- Marca con "[supuesto]" toda decisión que venga del parecido de la etiqueta y no de un dato de uso.
- No propongas borrar nada sin respaldo previo del campo con sus datos y sin un archivado antes.
- Los campos de consentimiento y base legal no se borran ni se fusionan aquí: se marcan y se derivan a quien lleve protección de datos.
- No des por cierto que un campo no se usa porque no esté en la lista de dependencias que te han pasado. Di qué fuentes se revisaron y cuáles no.
- No prometas que la limpieza mejorará la adopción del CRM ni ninguna métrica. Di qué cambia, qué riesgo tiene y qué hay que comprobar después.
