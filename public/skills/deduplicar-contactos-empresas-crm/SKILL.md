---
name: deduplicar-contactos-empresas-crm
description: Detecta contactos y empresas duplicados a partir de un export CSV del CRM y devuelve el plan de fusión listo para revisar. Normaliza email, dominio, teléfono y nombre, agrupa con reglas en cascada y un nivel de confianza por grupo, aparta los falsos positivos típicos (dominios genéricos, buzones compartidos, homónimos, matriz y filiales), elige el registro maestro de cada grupo y decide campo a campo qué valor gana, incluidos propietario, etapa del ciclo de vida y consentimiento de marketing. Úsala cuando pidan eliminar duplicados en HubSpot, Salesforce o Pipedrive, limpiar contactos repetidos, fusionar empresas duplicadas, preparar los datos antes de una migración de CRM o dejar reglas para que los duplicados no vuelvan.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/deduplicar-contactos-empresas-crm
---

# Deduplicación de contactos y empresas en el CRM

Esta skill entrega los grupos de duplicados de un export CSV, el registro maestro de cada grupo y el valor ganador campo a campo. No se conecta al CRM, no ejecuta fusiones y no borra nada: deja el fichero preparado para que una persona lo revise y lo aplique.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **El export CSV**, de contactos o de empresas. Si hay duplicados en los dos objetos, pide los dos ficheros por separado: no se mezclan.
2. **La columna de identificador único** de cada registro, la que usa el CRM internamente. Sin ella no se puede devolver un fichero de fusiones aplicable.
3. **Qué columnas trae el export**, con sus nombres exactos. Lo que no esté en el fichero no existe para el análisis.
4. **Qué CRM es** y si la fusión de registros es reversible en él. Si no lo saben, que lo comprueben en la documentación de su CRM antes de aplicar nada.
5. **Qué vende la empresa y a quién**, en una frase, para entender si los emails compartidos y los dominios repetidos son normales en ese negocio.

Opcional y muy útil: fecha de creación y de última actividad, propietario, etapa del ciclo de vida, origen, número de oportunidades o negocios asociados, consentimiento de marketing y bajas, y el país de los teléfonos.

Si el export no trae identificador, o trae solo nombre y email sin fechas ni actividad, dilo en la primera línea: se pueden detectar los grupos, pero no se puede decidir el maestro con criterio y habrá que elegirlo a mano. Si el fichero es demasiado grande para procesarlo entero, dilo y trabaja por bloques, dejando escrito qué bloque cubriste.

## Proceso

### Paso 1. Normaliza antes de comparar

Crea columnas de trabajo nuevas. Nunca sobrescribas las originales: el valor original es el que se va a escribir en el CRM.

- **Email**: a minúsculas, sin espacios. Guarda aparte la parte local y el dominio.
- **Dominio**: quita el www, pasa a minúsculas, quédate con el dominio de la web si el contacto no tiene email corporativo.
- **Teléfono**: deja solo dígitos y el prefijo internacional. Si el export no trae país, usa el país del registro para deducir el prefijo y marca esa fila como deducida.
- **Nombre de persona**: minúsculas, sin acentos, nombre y apellidos en orden fijo. Trata "Jose" y "José" como el mismo valor.
- **Nombre de empresa**: minúsculas, sin acentos, sin puntuación y sin la forma jurídica ni sus abreviaturas. "Tal y Cual, S.L." y "Tal y Cual SL" tienen que quedar iguales.

Error típico: comparar los campos tal cual vienen. La mayoría de duplicados reales solo se ven después de normalizar.

### Paso 2. Marca los campos que no sirven como clave

Antes de agrupar, aparta lo que genera falsos positivos en masa:

- **Dominios genéricos** de correo personal. Dos contactos con un dominio genérico no son de la misma empresa.
- **Buzones compartidos**: direcciones de tipo info, hola, ventas, administración. Pueden repetirse legítimamente entre registros distintos.
- **Teléfonos de centralita**: un mismo número en muchos contactos es el teléfono de la empresa, no el de la persona.
- **Valores basura**: emails de prueba, guiones, ceros, "no tiene", nombres de una sola letra.

Cada uno de estos valores sigue en el fichero, pero deja de contar como clave de agrupación por sí solo.

### Paso 3. Agrupa con reglas en cascada

Aplica las reglas en este orden y quédate con la primera que casa. Cada grupo arrastra la regla que lo creó y su nivel de confianza.

**Contactos**

1. **Email normalizado igual**, con dominio no genérico ni buzón compartido. Confianza alta.
2. **Email igual salvo alias o puntos**, cuando el proveedor los trata como la misma cuenta. Confianza alta, pero compruébalo si el dominio es propio del cliente.
3. **Teléfono normalizado igual más apellido igual**. Confianza alta.
4. **Nombre y apellidos iguales más mismo dominio corporativo**. Confianza alta.
5. **Nombre y apellidos iguales más nombre de empresa normalizado igual**, sin dominio. Confianza media.
6. **Apellido igual más email muy parecido** (una letra de diferencia, nombre abreviado frente a completo). Confianza media.
7. **Nombre y apellidos iguales y nada más en común**. Confianza baja: no se fusiona, va a revisión manual.

**Empresas**

1. **Dominio web igual**. Confianza alta.
2. **Nombre normalizado igual más mismo país**. Confianza alta.
3. **Nombre normalizado igual sin país, o uno contenido en el otro** cuando uno es la versión corta del otro. Confianza media.
4. **Identificador fiscal igual**, si el export lo trae. Confianza alta, y manda sobre las anteriores.

Resuelve las cadenas: si A casa con B y B con C, el grupo es A, B y C. Revisa a mano todo grupo de más de cuatro registros antes de proponerlo, porque suele ser una clave mala arrastrando medio fichero.

### Paso 4. Aparta los falsos positivos de siempre

Antes de elegir maestro, saca del lote y manda a revisión manual:

- **Matriz y filiales**, y marcas distintas del mismo grupo. Comparten dominio y a veces nombre, pero son cuentas separadas con su pipeline. Fusionarlas destroza el reporte de ventas.
- **Delegaciones y franquicias**: mismo nombre, direcciones y propietarios distintos.
- **Homónimos**: dos personas con el mismo nombre y apellido en empresas distintas.
- **Padre e hijo o parejas** que comparten un teléfono fijo o un email familiar.
- **Proveedores y partners** colados entre los clientes.
- **Un contacto que cambió de empresa**: mismo nombre y teléfono, dominios distintos. No es un duplicado, es un historial. Lo normal es quedarse con el registro actualizado y conservar el dato de la empresa anterior.

### Paso 5. Elige el registro maestro

Dentro de cada grupo, aplica estos criterios en orden hasta que uno desempate:

1. El que tenga **oportunidades, negocios o tickets asociados**. Si hay varios, el de la oportunidad más reciente o de mayor importe.
2. El que tenga **actividad registrada más reciente**.
3. El **más completo**: cuenta cuántos campos relevantes tiene rellenos, no cuántas columnas.
4. El **más antiguo por fecha de creación**, para conservar el historial y la atribución de origen.
5. A igualdad, el identificador más bajo, y déjalo escrito como desempate arbitrario.

Deja siempre la columna con el motivo del desempate. Y avisa de una cosa: muchos CRM aplican sus propias reglas al fusionar y no siempre respetan el maestro que tú marcas. El usuario tiene que comprobar en su CRM qué registro sobrevive y qué pasa con actividades, notas y asociaciones.

### Paso 6. Decide campo a campo, no registro a registro

El maestro no gana todos los campos. Por defecto, gana el valor más reciente no vacío, con estas excepciones que mandan sobre la regla general:

- **Consentimiento de marketing y bajas**: gana siempre el valor más restrictivo. Si un registro del grupo está dado de baja, el resultado está dado de baja. Esto no se negocia.
- **Etapa del ciclo de vida**: gana la más avanzada. Nunca hagas retroceder a un cliente a lead.
- **Fecha de creación y origen**: gana el registro más antiguo, o pierdes la atribución del canal.
- **Propietario**: el del registro con actividad más reciente. Si los dos comerciales tienen actividad viva, va a revisión manual: esto se decide en ventas, no en un fichero.
- **Campos vacíos**: no ganan nunca. Un hueco no sobrescribe un dato.
- **Campos en conflicto con dos valores plausibles** (dos cargos, dos teléfonos móviles distintos): propone uno, guarda el otro en una columna de valores descartados y márcalo para revisión.

### Paso 7. Valida con una muestra antes de proponer nada

Coge 20 grupos al azar, repartidos entre todos los niveles de confianza, y revísalos uno a uno. Si aparece más de un falso positivo en los de confianza alta, la regla que los generó está mal: ajústala y vuelve a pasar el paso 3. Deja el resultado de la muestra en la entrega.

### Paso 8. Plan de ejecución y prevención

Ordena el trabajo: primero empresas, luego contactos, porque al fusionar empresas cambian las asociaciones de los contactos. Dentro de cada objeto, primero los grupos de confianza alta, en lotes pequeños, y revisando el primer lote antes de seguir.

Deja escrito: exportar una copia completa del objeto antes de tocar nada, y comprobar si la fusión se puede deshacer en ese CRM.

Cierra con las causas. Mira de dónde vienen los duplicados con los datos que tengas: origen, fecha de creación y propietario. Si todos nacen el mismo día, fue una importación. Si vienen del formulario web, falta una clave única o sobra un campo libre. Si vienen de una integración, está creando en vez de actualizar. Propone dos o tres reglas concretas para que no vuelva.

## Qué entregas

1. **Resumen** en cinco líneas: objeto y número de registros analizados, grupos detectados, registros que desaparecen al fusionar, grupos a revisión manual y el riesgo principal.
2. **Fichero de fusiones**, una fila por registro: grupo, objeto, identificador, rol (maestro o duplicado), regla de match, confianza (alta, media, baja) y motivo del desempate.
3. **Tabla de campos ganadores**, una fila por grupo y campo en conflicto: grupo, campo, valor ganador, identificador del que aporta ese valor, valores descartados y motivo.
4. **Revisión manual**, una fila por grupo: identificadores, por qué no se decide solo (homónimo, matriz y filial, dos propietarios con actividad, conflicto de consentimiento) y qué dato haría falta para decidir.
5. **Descartados y por qué**: lo que parecía duplicado y no lo es. Evita que alguien lo vuelva a levantar en la siguiente limpieza.
6. **Resultado de la muestra**: 20 grupos revisados, aciertos y fallos por nivel de confianza.
7. **Plan de ejecución**: orden, tamaño de lote y qué comprobar después de cada uno.
8. **Causas y reglas de prevención**: dos o tres cambios concretos en formularios, importaciones o integraciones.
9. **Límites del análisis**: reglas y umbrales usados, columnas que faltaban y todo lo marcado como supuesto.

## Reglas

- No fusiones nada ni propongas borrar registros. Esta skill prepara un fichero, no toca el CRM.
- No inventes campos, valores, identificadores ni registros que no estén en el export. Si falta una columna, se dice.
- No inventes nombres de menús, herramientas ni límites del CRM. Describe lo que el usuario exporta o pega, y si algo depende de la plataforma, pide que lo compruebe en su documentación.
- Marca con "[supuesto]" toda agrupación que no venga de una coincidencia exacta de email, dominio o identificador fiscal.
- No agrupes nunca por dominio de correo genérico, por buzón compartido ni por teléfono de centralita como única señal.
- Nunca propongas un maestro que haga retroceder la etapa del ciclo de vida ni que pierda una baja de marketing.
- No fusiones un grupo con dos propietarios activos sin pasarlo por revisión manual.
- Si el export no trae identificador, fechas o actividad, dilo en el resumen, no en una nota al final.
- No prometas un porcentaje de duplicados eliminados ni mejoras en las ventas. Di qué se entrega y qué hay que revisar a mano.
