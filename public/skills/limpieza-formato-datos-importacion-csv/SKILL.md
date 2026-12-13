---
name: limpieza-formato-datos-importacion-csv
description: Limpia un CSV o Excel de contactos o empresas antes de importarlo a un CRM como HubSpot, Salesforce o Pipedrive. Detecta columnas mezcladas o desplazadas, filas vacías, teléfonos y países escritos de mil formas, fechas ambiguas, emails mal formados y valores que no existen en las listas desplegables del CRM, y devuelve el fichero corregido, un informe de cambios y las filas que hay que revisar a mano. Úsala cuando pidan limpiar un CSV antes de importarlo al CRM, preparar un fichero de importación, normalizar teléfonos o países de una hoja, arreglar un Excel de contactos que da errores al subirlo o revisar una lista de una feria antes de meterla en el CRM.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/limpieza-formato-datos-importacion-csv
---

# Limpieza de un CSV antes de importarlo al CRM

Esta skill entrega un fichero listo para importar, con cada valor en el formato que espera el CRM, y la lista de lo que cambió y lo que no se atrevió a cambiar. No deduplica contra el CRM, no enriquece datos que faltan y no hace la importación.

## Qué necesitas antes de empezar

Pide todo en un solo mensaje, antes de tocar nada:

1. El fichero, subido o pegado. Si es un Excel con varias hojas, qué hoja se importa.
2. A qué CRM va y qué objeto: contactos, empresas o ambos asociados.
3. Las propiedades de destino que tienen valores cerrados (país, sector, etapa del ciclo de vida, origen, propietario) con su lista exacta de valores admitidos. Lo más fiable es que el usuario la copie desde la configuración de su CRM.
4. País principal de la base, para interpretar teléfonos sin prefijo y fechas.

Opcional y útil: la plantilla de importación del CRM o un export de unas filas ya importadas, para copiar formatos; qué columna hace de identificador si se van a actualizar registros existentes.

Si falta la lista de valores admitidos, trabaja igual, pero normaliza a un formato estándar y marca esas columnas como "pendiente de cuadrar con el CRM". Si falta el país principal, no añadas prefijos a teléfonos sin prefijo: déjalos a revisión.

Si el fichero tiene más filas de las que puedes procesar con fiabilidad, dilo y propón trabajar por bloques, o entregar las reglas de limpieza para que el usuario las aplique en su hoja de cálculo.

## Proceso

### Paso 1. Leer la estructura antes que los datos

Comprueba primero que el fichero se lee bien:

- Separador: coma, punto y coma o tabulador. Un CSV abierto con el separador equivocado se ve como una sola columna o como columnas partidas por las comas de las direcciones.
- Codificación: si ves "Ã±" donde debería haber "ñ" o "Ã©" en lugar de "é", el fichero se guardó en una codificación y se está leyendo en otra. Corrígelo y avisa, porque se repetirá en la próxima exportación.
- Cabecera: una sola fila de cabecera, sin celdas combinadas, sin filas de título encima ni totales debajo.
- Filas desplazadas: si en una fila el email aparece en la columna de teléfono o el apellido en la de empresa, casi siempre hay una coma sin comillas en un campo anterior. Localiza el campo culpable y recoloca la fila entera, no celda a celda.

Si más del 10 % de las filas están desplazadas, para y pide el fichero original sin pasar por Excel: arreglarlo a mano introduce más errores de los que quita.

### Paso 2. Mapear columnas al destino

Haz una tabla columna de origen, propiedad de destino, acción. Las acciones posibles:

- Importar tal cual.
- Transformar (formato, valores).
- Partir: "Nombre completo" en nombre y apellidos, "Ciudad, País" en dos columnas.
- Juntar: dos columnas de teléfono en una si la segunda solo se usa cuando la primera está vacía.
- No importar: columnas internas, notas de la feria, fórmulas.

Al partir nombres completos, si hay más de dos palabras no adivines dónde empieza el apellido en nombres compuestos. Pon la primera palabra como nombre y el resto como apellidos, y marca la fila si el resultado es dudoso ("María José García" no es "María" más "José García").

Detecta columnas mezcladas: una columna "Contacto" que a veces trae email, a veces teléfono y a veces un nombre. Sepárala por patrón en sus columnas correctas.

### Paso 3. Filas que no deben entrar

Aparta en un bloque separado, sin borrarlas:

- Filas vacías o con solo espacios.
- Filas sin ningún identificador útil para el objeto: un contacto sin email ni teléfono ni nombre más empresa no se puede trabajar.
- Filas de prueba ("test", "asdf", "prueba@prueba.com").
- Duplicados exactos dentro del propio fichero (mismo email normalizado). Deja la fila más completa y lista las demás. Los duplicados contra lo que ya está en el CRM no son de esta skill: avisa de que hay que comprobarlos antes de importar.

### Paso 4. Normalizar campo a campo

Trabaja en columnas nuevas y conserva el valor original para el informe.

**Emails.** Minúsculas, sin espacios, sin "mailto:" ni signos sueltos al principio o al final. Un email sin arroba, con dos arrobas o sin punto en el dominio no se arregla: va a revisión. Corrige solo errores de dominio evidentes y frecuentes (por ejemplo "gmial.com") y lístalos todos en el informe; nunca inventes un dominio corporativo.

**Teléfonos.** Formato internacional E.164: signo más, prefijo de país y número, sin espacios ni guiones. Quita paréntesis, puntos y el "00" inicial. Si el número no trae prefijo, aplica el del país de la fila; si la fila no tiene país, el del país principal, y marca la fila como "prefijo supuesto". Si el número tiene una longitud que no cuadra con el país, no lo recortes: revisión. Separa extensiones ("ext. 214") a su propio campo si existe.

**Países.** Unifica "España", "Spain", "ES", "Esp", "españa " en un único valor. Usa el formato que admita la propiedad del CRM (nombre o código ISO 3166-1 de dos letras). Si una ciudad aparece en la columna de país, muévela y deduce el país solo si la ciudad no es ambigua.

**Fechas.** Decide el formato de origen mirando valores con día mayor de 12. Si todas las fechas son ambiguas (03/04/2025), no elijas tú: pregunta o márcalas. Entrega en formato año-mes-día salvo que el CRM pida otro.

**Listas cerradas.** Para cada propiedad con valores admitidos, haz una tabla de equivalencias valor de origen, valor de destino, número de filas. Un valor sin equivalente claro no se fuerza al más parecido: va a revisión. Este es el error que más importaciones rompe, porque el CRM rechaza la fila o crea un valor nuevo según cómo esté configurado.

**Texto libre.** Quita espacios dobles y al principio o al final. Nombres de persona en mayúscula inicial solo si venían todo en mayúsculas o todo en minúsculas; si vienen mezclados, respétalos. Nombres de empresa: no toques la forma jurídica salvo que el usuario lo pida.

**Números y moneda.** Unifica el separador decimal y quita símbolos de moneda si la propiedad es numérica. Atención a "1.200" que puede ser mil doscientos o uno coma dos según el origen.

### Paso 5. Comprobar antes de entregar

- Recuenta: filas de entrada = filas limpias + filas apartadas + filas a revisión. Si no cuadra, busca dónde se pierden.
- Revisa 10 filas al azar comparando original y resultado.
- Comprueba que ninguna columna obligatoria del destino queda vacía en las filas limpias.
- Recomienda importar primero 10 o 20 filas de prueba y revisar cómo quedan en el CRM antes de subir el resto.

## Qué entregas

1. **Resumen**, en cinco líneas: filas de entrada, limpias, apartadas, a revisar, y los dos problemas más frecuentes.
2. **Mapa de columnas**: columna de origen, propiedad de destino, acción, observación.
3. **Fichero limpio**, en CSV con separador de coma, UTF-8 y una fila de cabecera con los nombres de las propiedades de destino. Si no puedes generar fichero, entrégalo en bloque de código.
4. **Informe de cambios**: tabla con regla aplicada, ejemplo antes, ejemplo después, filas afectadas.
5. **Tablas de equivalencias** de cada lista cerrada.
6. **Filas a revisar a mano**: número de fila original, columna, valor, problema, propuesta si la hay.
7. **Filas apartadas**: número de fila, motivo.
8. **Antes de importar**: comprobaciones pendientes, como duplicados contra el CRM, columnas sin cuadrar o consentimiento de los contactos.

## Reglas

- No inventes datos. Un campo vacío se queda vacío; completar es enriquecimiento, no limpieza.
- No borres filas: apártalas con su motivo.
- Todo valor que hayas deducido (prefijo, país por ciudad, formato de fecha, partición de nombre) lleva la marca "supuesto" en el informe.
- No fuerces un valor a una lista cerrada por parecido. Ante la duda, revisión.
- No afirmes cómo se comporta un CRM concreto al importar (campos obligatorios, límites, si crea valores nuevos) si el usuario no te lo ha dado: dile que lo compruebe en su documentación.
- No proceses columnas de consentimiento o baja como texto libre: si cambias su formato, cada valor tiene que seguir diciendo exactamente lo mismo. Si un valor es ambiguo, revisión.
- No prometas que la importación saldrá sin errores: recomienda siempre la importación de prueba.
