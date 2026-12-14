---
name: deduplicacion-contactos-y-cuentas
description: Cruza el export de empresas y el de contactos del CRM para resolver lo que una deduplicación de un solo objeto no ve. Usa los emails de los contactos para confirmar o desmentir cada grupo de empresas duplicadas por dominio, razón social o CIF, encuentra los contactos colgados de la empresa equivocada o de ninguna, los reasigna a su cuenta maestra, saca los contactos repetidos que estaban partidos entre dos fichas y mide cuánto cambian cuentas, contactos y pipeline. Úsala cuando pidan eliminar duplicados en el CRM cruzando empresas y contactos, saber cuántas cuentas reales hay, arreglar contactos asociados a la empresa equivocada o ver el pipeline repartido entre fichas duplicadas.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/deduplicacion-contactos-y-cuentas
---

# Deduplicación cruzada de contactos y cuentas

Esta skill usa cada objeto del CRM para comprobar el otro: entrega los exports de empresas y contactos marcados con la cuenta maestra de cada registro, las asociaciones que hay que cambiar, las reglas de fusión que salen del cruce y el efecto en los números. No decide qué valor gana en cada campo, no ordena matrices y filiales y no fusiona ni borra nada: prepara la decisión para que una persona la revise y la aplique.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Export de empresas**, con identificador único, nombre, dominio web, país y, si existe, CIF o NIF.
2. **Export de contactos**, con identificador único, email, nombre, apellidos y el **identificador de la empresa asociada**. Esa columna es la que permite cruzar los dos ficheros.
3. **Qué vende la empresa y a quién**, en una frase, para saber si es normal que varios clientes compartan dominio (franquicias, administraciones, grupos con filiales).

Opcional y muy útil:

- El resultado de una deduplicación previa por objeto (grupos y registro maestro). Si llega, parte de ella y contrástala con los contactos en lugar de rehacerla.
- Fecha de creación, última actividad, propietario y número de oportunidades de cada registro.
- Export de oportunidades con identificador de empresa, importe y etapa, para medir el pipeline partido.

Si solo llega uno de los dos ficheros, dilo en la primera línea: sin el otro no hay cruce, y lo que toca es una deduplicación de un solo objeto. Si los contactos no traen la empresa asociada, deduce la cuenta por el dominio del email, marca cada fila como "[deducido]" y avisa de que el cruce pierde buena parte de su fiabilidad.

## Proceso

### Paso 1. Prepara las claves de cruce

En columnas nuevas, sin tocar los valores originales, que son los que se escriben en el CRM:

- **Dominio de la empresa**: minúsculas, sin protocolo, sin www, sin ruta.
- **Dominio del email** de cada contacto, en minúsculas.
- **Razón social** sin acentos, puntuación ni forma jurídica. No quites palabras geográficas ni de actividad: "Ingeniería López Norte" y "Ingeniería López" pueden ser dos empresas.
- **CIF** en mayúsculas, sin espacios, guiones ni prefijo de país.

Aparta los dominios que no identifican a nadie: correo gratuito, proveedores de acceso a internet, plataformas sin dominio propio y valores basura. Un dominio presente en muchas empresas sin relación es casi siempre uno de estos. Siguen en el fichero, pero no cuentan como clave.

Si la base tiene matrices, filiales, sedes o marcas del mismo grupo, este análisis no las ordena: trátalas como cuentas distintas y déjalas para una revisión de jerarquía de cuentas aparte.

### Paso 2. Fija los grupos candidatos de empresas

Si hay una deduplicación previa, sus grupos son los candidatos. Si no, genera candidatos con tres claves, en este orden:

1. **CIF igual**: confianza alta. Manda sobre todo lo demás.
2. **Dominio igual y razón social normalizada igual**: alta.
3. **Razón social igual, sin dominio en uno de los dos, mismo país**: media.

**Dominio igual con razón social distinta** no es candidato: suele ser filial, marca comercial o una gestoría que lleva varias empresas, y va a la lista de jerarquía. **CIF distinto** con todo lo demás igual no se agrupa nunca. Resuelve las cadenas (si A casa con B y B con C, el grupo es A, B y C) y revisa a mano cualquier grupo de más de cuatro cuentas: suele ser una clave mala arrastrando media base.

### Paso 3. Contrasta cada grupo con sus contactos

Es el paso que justifica la skill. Para cada grupo, mira los contactos con email corporativo de cada ficha y pon un veredicto:

- **Confirmado**: los contactos de las fichas usan el mismo dominio, o la misma persona aparece en más de una. Un grupo de confianza media sube a alta.
- **Desmentido**: los contactos de cada ficha usan dominios distintos o tienen cargos de sedes distintas. El grupo baja a revisión manual, aunque la clave fuera alta, y se dice por qué.
- **Sin evidencia**: alguna ficha no tiene contactos con email corporativo. Se queda con la confianza de su clave.

Error típico: dar por confirmado un grupo porque comparte un solo contacto que es un consultor externo, alguien de una agencia o una gestoría. Mira el cargo antes de contar a esa persona como prueba.

### Paso 4. Encuentra las asociaciones rotas

Con el mapa de dominio a empresa, saca dos listas:

- **Contactos mal asociados**: su dominio de email corresponde a una cuenta, pero están colgados de otra.
- **Contactos huérfanos**: sin empresa asociada, con un dominio corporativo que sí existe en el fichero de empresas.

No propongas reasignar cuando el dominio del email pertenece a varias empresas del fichero, cuando el contacto es un externo (asesor, agencia, partner) o cuando parece haber cambiado de empresa: mismo nombre y una actividad antigua en la ficha original. Esos casos van a revisión con su motivo.

### Paso 5. Elige la cuenta maestra y reasigna los contactos

Si hay deduplicación previa, usa su maestra. Si no, desempata en este orden y márcalo como provisional:

1. La que tiene oportunidades abiertas o ganadas. Si varias, la de la más reciente.
2. La que tiene más contactos con actividad.
3. La de actividad más reciente.
4. La más antigua por fecha de creación.
5. A igualdad, el identificador más bajo, escrito como desempate arbitrario.

Después da a cada contacto su cuenta maestra: la de su cuenta actual si esta se fusiona, la deducida por dominio si era huérfano o estaba mal asociado y pasó el filtro del paso 4.

### Paso 6. Saca los contactos repetidos que estaban partidos

Muchos contactos repetidos no se ven hasta que sus dos empresas se unifican. Compara solo los contactos que han acabado en la misma cuenta maestra y vienen de fichas distintas o de una reasignación:

- **Email normalizado igual**: alta.
- **Nombre y apellidos iguales**, distinto email del mismo dominio: media. Suele ser un cambio de formato de email en la empresa.
- **Buzones compartidos** (info, ventas, administración): no se agrupan por sí solos.
- **Mismo email en dos cuentas maestras distintas**: no es un duplicado de contacto, es una asociación rota. Va a la lista del paso 4.

Aquí no se decide qué valor gana en cada campo. Marca el grupo y señala los conflictos que no pueden perderse en la fusión, sobre todo cuando un registro tiene baja de marketing y el otro no, para que se resuelvan en la deduplicación de contactos.

### Paso 7. Escribe las reglas de fusión del cruce

Convierte lo aplicado en una política para aprobar antes de tocar el CRM: cada regla con su clave, el veredicto de contactos que exige, su confianza y su acción (fusionar tras revisar el primer lote, revisión manual o no fusionar). Fija el orden de ejecución: primero empresas, luego reasignación de contactos, luego fusión de los contactos repetidos.

### Paso 8. Mide el efecto en los números

Calcula, solo con lo que esté en los ficheros:

- Cuentas antes y después, y contactos antes y después.
- Cuentas que tenían oportunidades repartidas entre dos o más fichas.
- Si hay export de oportunidades: pipeline abierto que hoy aparece partido entre duplicados.
- Contactos reasignados, mal asociados y huérfanos recuperados.

Di qué informes van a cambiar para que nadie se sorprenda el mes siguiente.

### Paso 9. Valida con una muestra

Revisa entre 15 y 20 grupos repartidos entre confirmados, desmentidos y sin evidencia, y otros tantos contactos reasignados. Si sale más de un falso positivo en los de confianza alta, la regla está mal: corrígela y repite.

## Qué entregas

1. **Resumen** en cinco líneas: registros analizados por objeto, grupos confirmados y desmentidos por los contactos, contactos reasignados, registros que desaparecen y riesgo principal.
2. **Fichero de empresas marcado**: columnas originales más grupo, rol (maestra o duplicada), identificador de la maestra, regla, veredicto de contactos, confianza y motivo del desempate.
3. **Fichero de contactos marcado**: columnas originales más cuenta maestra, cambio de asociación (sí o no, y por qué), grupo de contacto, rol, regla, confianza y conflicto pendiente si lo hay.
4. **Reglas de fusión**: tabla con regla, clave, veredicto exigido, confianza, acción y orden de ejecución.
5. **Efecto en los números**: tabla con métrica, antes, después y diferencia.
6. **Revisión manual**: grupo o contacto, identificadores, por qué no se decide solo y qué dato lo resolvería.
7. **Para revisión de jerarquía**: empresas con el mismo dominio y distinta razón social o CIF, sin fusionar.
8. **Muestra y límites**: aciertos y fallos por veredicto, columnas que faltaban y todo lo marcado como supuesto.

## Reglas

- No fusiones ni propongas borrar registros. Preparas ficheros, no tocas el CRM.
- No inventes columnas, identificadores, CIF ni dominios. Lo deducido va marcado como "[deducido]" y lo que no es coincidencia exacta de CIF, email o dominio más razón social, como "[supuesto]".
- No fusiones cuentas con CIF distinto. Matrices, filiales y sedes no se ordenan aquí: van a una revisión de jerarquía aparte.
- No decidas valores campo a campo. Señala los conflictos de baja de marketing y de etapa para que no se pierdan.
- No inventes cómo fusiona el CRM. Avisa de que muchos deciden por su cuenta qué registro sobrevive y qué pasa con las asociaciones, y de que hay que comprobar en su documentación si la fusión se deshace y exportar una copia completa antes.
- No prometas porcentajes de limpieza ni mejoras en ventas. Las cifras de impacto describen el fichero, no el futuro.
