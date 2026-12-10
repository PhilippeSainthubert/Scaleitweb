---
title: "Cómo completar datos de empresas en el CRM: skill de IA"
description: "Skill que completa los campos vacíos de las empresas de tu CRM: qué buscar, dónde, en qué formato y en qué orden, con el CSV listo para importar."
nombre: "Enriquecimiento y completado de datos de cuentas"
tema: crm
pubDate: 2026-12-10
necesita:
  - "Export de empresas con su ID de registro y los campos vacíos"
  - "Valores permitidos de cada campo de lista del CRM"
  - "Qué reparto, scoring o informe depende de cada campo"
  - "Horas disponibles para el trabajo"
entrega: "Un diagnóstico de huecos por campo, la ficha de cada campo con fuente, formato y regla para casos dudosos, el orden de trabajo por cuentas y un CSV que actualiza los registros existentes sin pisar datos buenos, con su registro de fuentes aparte."
herramientas: ["Export de empresas incompletas", "Fuentes públicas", "CSV de importación"]
preguntas:
  - p: "¿El CSV que devuelve crea empresas nuevas o actualiza las que ya tengo?"
    r: "Está pensado para actualizar: la primera columna es el identificador interno de cada registro y solo lleva las celdas que estaban vacías o con valores no válidos. Aun así, cada CRM importa a su manera, así que la skill te pide probar con cinco filas antes de subir el resto."
  - p: "¿Qué hace si no encuentra un dato?"
    r: "Deja la celda vacía y apunta la cuenta en la sección Pendiente de verificar con el motivo. No rellena con una estimación, porque un tamaño o un sector inventado mete la cuenta en el segmento equivocado y nadie lo detecta después."
  - p: "¿Puede corregir valores que ya están mal en el CRM?"
    r: "No los sobrescribe. Los que parecen erróneos van a una lista de conflictos con la fuente que los contradice, para que alguien decida antes de tocar un dato que quizá usa otra persona."
  - p: "¿Para cuántas empresas tiene sentido hacerlo a mano?"
    r: "Depende del tiempo por cuenta, y por eso la skill empieza con una muestra de diez a quince cuentas que mide minutos y porcentaje de datos verificados. Con ese número decides si sigues a mano o si compensa una herramienta de pago."
---

Para completar datos de empresas en el CRM con criterio, primero hay que decidir qué campos importan y en qué formato se escriben, y solo después buscar. Esta skill coge el export de tus cuentas incompletas y devuelve, campo a campo, qué dato buscar, de qué fuente pública sacarlo, cómo escribirlo para que el CRM lo acepte y en qué orden atacar las cuentas, y termina con el CSV de importación listo para subir.

Compensa cuando el reparto de leads o el scoring fallan porque faltan sector, tamaño o país, cuando vas a montar una campaña sobre una lista de cuentas y la mitad no se puede filtrar, o cuando heredas un CRM con años de fichas a medias.

## Para qué sirve

Un campo de empresa vacío casi nunca es un problema por sí solo. El problema es lo que depende de él: la regla de reparto que manda la cuenta a la cola genérica, el scoring que la puntúa a cero, el informe por sector donde aparece una fila de "sin valor" más grande que cualquier sector real.

Hecho a mano sin método, el completado suele fallar de tres formas. Se rellena todo, incluidos campos que nadie usa, y el tiempo se acaba antes de llegar a los que importan. Se escribe el mismo valor de cinco maneras ("Software", "SaaS", "software B2B"), con lo que el campo está lleno pero no filtra. Y se importa un CSV que pisa datos buenos con vacíos o con valores peores.

Con un prompt suelto aparece un cuarto fallo: el asistente devuelve una tabla completa y coherente donde una parte de los valores son suposiciones presentadas como datos. En un CRM eso es peor que un hueco, porque nadie vuelve a revisarlo.

## Cómo trabaja

La skill sigue un orden que gasta el tiempo donde cambia una decisión:

1. **Diagnóstico de huecos.** Mide por campo cuánto está vacío y cuánto está relleno con basura, que cuenta igual. Aparta duplicados, registros de prueba y fichas que no son empresas.
2. **Qué campos merecen el esfuerzo.** Cada campo se clasifica como crítico, útil o prescindible según lo que dependa de él. Si nadie sabe para qué sirve, no entra en esta ronda.
3. **Ficha de cada campo.** El dato exacto (empleados de la filial o del grupo, por ejemplo), la fuente principal y la de respaldo, el formato o la lista de valores permitidos y la regla para cuando dos fuentes no coinciden.
4. **Resolver la entidad.** Antes de buscar comprueba que el dominio corresponde a la empresa de la ficha, y separa filial de grupo. Si esto falla, todo lo demás sale coherente y equivocado.
5. **Orden de prioridad.** Primero cuentas con oportunidad abierta, después las que encajan con el ICP y las de campañas inminentes. Con un tope de minutos por cuenta y una muestra inicial que mide el tiempo real.
6. **Plantilla de importación.** Identificador del registro, solo las columnas que cambian, solo celdas que estaban vacías o con valores no válidos. Las fuentes van en un registro aparte.

El orden importa porque los pasos baratos (decidir campos, fijar formatos) evitan el trabajo caro: buscar datos que no se usan o escribirlos en un formato que luego hay que limpiar otra vez.

## Un ejemplo

```text
Usa la skill de enriquecimiento y completado de datos de cuentas.

Adjunto un export de 140 empresas del CRM con: ID de registro,
nombre, dominio, sector, número de empleados, provincia y país.
Muchas tienen sector, empleados y provincia vacíos.

El reparto de leads va por provincia y el scoring usa sector y
tramo de empleados. Adjunto también la lista de valores
permitidos de sector y de tramo de empleados.

Tengo unas seis horas esta semana.
```

Lo que devuelve es la tabla de diagnóstico con el porcentaje vacío y no válido de cada campo, la ficha de sector, tramo de empleados y provincia con su fuente y su regla para casos dudosos, el reparto de las cuentas en tramos de prioridad con la estimación de horas, el CSV con el ID y las tres columnas, el registro de fuentes con URL y fecha por cada valor, y la lista de conflictos, entidades dudosas y cuentas que se quedaron sin completar.

## Cuándo no usarla

Si el CRM está lleno de duplicados o los nombres y dominios están sucios, empieza por ahí: [deduplicar contactos y empresas](/skills/deduplicar-contactos-empresas-crm) y [normalizar nombres de empresa y dominios](/skills/normalizar-nombres-empresa-dominios) dejan la base en un estado en el que completar tiene sentido. Si lo que quieres enriquecer son leads individuales para una secuencia (cargo, email, señal), la skill adecuada es [enriquecer leads sin herramientas de pago](/skills/enriquecer-leads-manual).

Tampoco es la opción para miles de cuentas que hay que completar en días: a ese volumen el trabajo manual no llega y conviene una herramienta de enriquecimiento o un proceso automatizado. Y si el problema es que nadie sabe qué significa cada campo, lo previo es documentarlo en un diccionario de datos antes de rellenar nada.
