---
name: enriquecimiento-manual-cuentas
description: Completa los campos vacíos de las empresas de un CRM a partir de un export de cuentas incompletas. Decide qué campos merece la pena rellenar según lo que dependa de ellos (enrutamiento, scoring, informes, segmentación), fija para cada campo la fuente pública, el formato exacto de escritura y los valores permitidos, ordena el trabajo por prioridad y devuelve un CSV de importación que actualiza los registros existentes sin pisar datos buenos. Úsala cuando pidan completar datos de empresas en el CRM, rellenar campos vacíos de cuentas, enriquecer empresas a mano, preparar una plantilla de importación para actualizar cuentas o subir el porcentaje de campos rellenos antes de un scoring o un reparto.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/enriquecimiento-manual-cuentas
---

# Enriquecimiento y completado de datos de cuentas

Esta skill entrega un plan de completado campo a campo y un CSV de importación que actualiza las empresas que ya existen en el CRM, con cada valor escrito en el formato que el CRM acepta y con su fuente. No crea cuentas nuevas, no deduplica y no enriquece contactos.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Export de las empresas con campos vacíos. Tiene que incluir el identificador interno de cada registro, el nombre, el dominio y todas las columnas que se quieren completar, aunque estén vacías.
2. Lista de valores permitidos de cada campo de selección (sector, tamaño, país, fase del ciclo de vida, etc.), tal como están definidos en el CRM. Si no la tienen, que exporten la definición de la propiedad o hagan una captura.
3. Para qué se usa cada campo hoy: qué regla de reparto, puntuación, informe o lista depende de él.
4. Cuántas horas hay para el trabajo.

Opcional y muy útil: el ICP en una frase, el diccionario de datos si existe y una muestra de diez cuentas bien rellenas que sirvan de modelo.

Si falta el identificador del registro, avisa de que el CSV no podrá actualizar fichas existentes con seguridad y de que el riesgo es crear duplicados. Si faltan los valores permitidos, trabaja igual, pero marca cada campo de selección como "valores pendientes de confirmar" y no escribas texto libre en ellos. Si no tienes acceso a la web, dilo al principio: entregas el plan y la plantilla, y las celdas quedan vacías con la fuente donde buscar.

## Proceso

### Paso 1. Diagnóstico de huecos

Calcula, por cada columna, el porcentaje de registros vacíos y el de registros con valores no válidos (texto libre en un campo de lista, "n/a", "-", guiones, mayúsculas mezcladas, el mismo sector escrito de cuatro formas). Un campo relleno con basura cuenta como vacío.

Separa en una lista aparte las cuentas que no deberían enriquecerse: dominios de email gratuito usados como web, nombres de persona en lugar de empresa, registros de prueba y duplicados evidentes.

### Paso 2. Qué campos merecen el esfuerzo

Para cada campo, responde: ¿qué decisión cambia si está relleno? Clasifícalo:

- Crítico: alimenta una regla de reparto, el scoring o un filtro de lista activa. Sin él, la cuenta se asigna mal o no entra donde debe.
- Útil: se usa en informes o en personalización, pero nada se rompe si falta.
- Prescindible: nadie lo usa. No se rellena, y se propone revisarlo para archivar.

Error típico: querer completarlo todo. Si el usuario no sabe decir para qué sirve un campo, ese campo no entra en esta ronda.

### Paso 3. Ficha de cada campo

Para cada campo crítico o útil, define:

- Dato exacto que se busca. "Tamaño" no basta: ¿empleados de la empresa o del grupo?, ¿en España o en total?
- Fuente principal y fuente de respaldo, de más a menos fiable: web corporativa y su aviso legal, registro mercantil y cuentas depositadas cuando sean públicas, página de empresa en redes profesionales, ofertas de empleo, notas de prensa. Nunca un agregador de datos sin fecha como fuente única.
- Formato de escritura: valor de la lista permitida, sin variaciones. Dominios en minúscula, sin protocolo, sin "www" y sin barra final. Países y provincias tal como estén en la lista del CRM. Números sin puntos de miles ni unidades. Fechas en el formato que pida el importador del CRM (que el usuario lo compruebe).
- Regla de decisión para casos dudosos. Ejemplo: si la web da un número de empleados y la red profesional otro, gana la fuente con fecha más reciente; si ninguna tiene fecha, se escribe el rango que cubre ambos solo si caben en el mismo tramo, y si no, se deja vacío.
- Cuándo se deja vacío. Siempre que no haya fuente. Un vacío honesto es mejor que un valor que mete la cuenta en el tramo equivocado.

### Paso 4. Resolver la entidad antes de buscar

Comprueba que el dominio lleva a la empresa que dice el nombre. Revisa redirecciones, marcas que usan varios dominios y filiales que comparten web con el grupo. Si el CRM tiene la filial, los datos tienen que ser de la filial: sector, tamaño y país del grupo meten la cuenta en el segmento equivocado. Si no puedes distinguirlas, marca la cuenta como "entidad dudosa" y no la completes.

### Paso 5. Orden de prioridad

Ordena las cuentas, no solo los campos:

1. Cuentas con oportunidad abierta o actividad comercial reciente.
2. Cuentas que encajan con el ICP según los datos que ya tienen.
3. Cuentas en listas o campañas que salen pronto.
4. El resto.

Dentro de cada cuenta, rellena primero los campos críticos. Fija un tope de minutos por cuenta y salta a la siguiente cuando se agote. Trabaja primero una muestra de diez a quince cuentas, mide el tiempo medio y el porcentaje de campos que se pudieron verificar, y recalcula con eso cuántas cuentas caben en las horas disponibles. Si el porcentaje de verificación de un campo baja de la mitad en la muestra, dilo: ese campo probablemente no se puede completar a mano con fuentes públicas.

### Paso 6. Plantilla de importación

Construye el CSV con estas reglas:

- Primera columna: el identificador interno del registro. Es lo que hace que la importación actualice y no cree.
- Solo columnas que cambian. No incluyas columnas que no se tocan: algunos importadores sobrescriben con vacío.
- Solo celdas vacías o con valores no válidos. Un valor no válido (según el paso 1) se trata como vacío y puede sustituirse, anotando el valor original en el registro de fuentes. Si el campo ya tenía un valor válido, no lo reescribas aunque tengas otro. Si crees que el existente está mal, va a la lista de conflictos, no al CSV.
- Nombres de columna idénticos al nombre interno o a la etiqueta de la propiedad, según lo que pida el importador.
- Codificación UTF-8 y separador que acepte el CRM. Revisa tildes y eñes en una fila de prueba.
- Fuente y estado van en un fichero aparte, nunca como notas dentro de un campo de dato.

Recomienda importar primero cinco filas, revisar las fichas a mano y después el resto.

## Qué entregas

Devuelve estas secciones, en este orden:

1. **Diagnóstico**, una tabla: campo, % vacío, % no válido, clasificación (crítico, útil, prescindible), qué depende de él.
2. **Ficha de campos**: campo, dato exacto, fuente principal, fuente de respaldo, formato o valores permitidos, regla para casos dudosos.
3. **Orden de trabajo**: tramos de cuentas con su número, tope de minutos por cuenta y estimación de horas, recalculada con la muestra si la hiciste.
4. **CSV de importación** en un bloque de código: identificador del registro y columnas a actualizar.
5. **Registro de fuentes**: identificador, campo, valor, URL, fecha de la fuente, estado (verificado, deducido).
6. **Conflictos y excluidas**: valores existentes que parecen erróneos, entidades dudosas, duplicados y registros que no son empresas, cada uno con el motivo.
7. **Pendiente de verificar**: lo que no se pudo comprobar, incluidos formatos del importador.

Si hay más de cincuenta cuentas, entrega el CSV completo como fichero si puedes, o en bloques, y no resumas filas.

## Reglas

- No inventes valores. Si no hay fuente, la celda queda vacía y la cuenta aparece en Pendiente de verificar.
- No conviertas una deducción en dato. Si el sector sale de leer la web y no de una clasificación oficial, el estado es "deducido". En el CSV solo van verificados y deducidos con fuente; las estimaciones sin fuente, nunca.
- No escribas tamaños exactos cuando la fuente da una aproximación: usa el tramo.
- No escribas fuera de la lista de valores permitidos ni crees valores nuevos.
- No sobrescribas datos válidos existentes en el CSV. Un valor no válido se trata como vacío y puede sustituirse, con el original anotado en el registro de fuentes.
- No uses datos personales de contactos para completar campos de empresa ni accedas a fuentes que piden inicio de sesión.
- No prometas porcentajes de completado antes de la muestra.
- Marca cualquier suposición sobre cómo funciona el importador del CRM como "comprobar en la documentación de tu CRM".
