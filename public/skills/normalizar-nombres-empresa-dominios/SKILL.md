---
name: normalizar-nombres-empresa-dominios
description: Convierte una lista de empresas tal como está en el CRM o en un CSV en una tabla maestra con el nombre canónico, el nombre legal, el dominio raíz único, el país en código ISO y todas las variantes detectadas, para que cada empresa aparezca una sola vez. Limpia mayúsculas, acentos, formas jurídicas, departamentos y ruido del nombre, extrae el dominio registrable de webs y emails descartando dominios genéricos y agregadores, y separa lo que comparte nombre o dominio pero son cuentas distintas (filiales por país, franquicias, marcas del mismo grupo, homónimos). Úsala cuando pidan normalizar nombres de empresa en un CSV, limpiar el campo de empresa del CRM, sacar el dominio de una lista de cuentas, unificar variantes del mismo cliente o preparar un fichero de empresas antes de importarlo o enriquecerlo.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/normalizar-nombres-empresa-dominios
---

# Normalizar nombres de empresa y dominios

Esta skill entrega una tabla maestra de empresas con nombre canónico, dominio raíz, país y variantes, más el diccionario que mapea cada fila original a su empresa. No se conecta al CRM, no modifica registros y no fusiona nada: deja el fichero listo para que una persona lo revise y lo aplique.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **El fichero de empresas**, en CSV o en una hoja, con una fila por registro. Vale un export de empresas del CRM, una lista de cuentas objetivo o un fichero de leads con el campo de empresa.
2. **La columna de identificador único** de cada fila. Sin ella puedes limpiar el fichero, pero no devolver un diccionario que se pueda aplicar.
3. **Qué columnas trae**, con sus nombres exactos: nombre de empresa, web, email, país, dirección, sector. Lo que no esté en el fichero no existe para el análisis.
4. **Qué nombre quieren como canónico**: el comercial, el que usa la marca, o la razón social completa. Para trabajo comercial suele interesar el comercial; para facturación, el legal.
5. **En qué países operan** sus clientes, para saber qué formas jurídicas van a aparecer.
6. **Si las filiales por país son cuentas separadas** o una sola cuenta. Esta decisión cambia la clave de agrupación entera.

Opcional y muy útil: identificador fiscal o VAT, dirección, sector, número de empleados, un campo de dominio que ya exista y la posibilidad de abrir webs para comprobar a dónde resuelven.

Si el fichero solo trae nombres, sin web, email ni país, dilo en la primera línea: se puede normalizar el texto, pero no se puede garantizar que cada empresa quede una sola vez. Si es demasiado grande para procesarlo entero, trabaja por bloques y deja escrito qué bloque cubriste.

## Proceso

### Paso 1. Congela el original y separa lo que no es una empresa

Crea columnas de trabajo nuevas y no sobrescribas ninguna original: el valor de partida es lo que permite auditar y deshacer.

Antes de limpiar nada, aparta las filas que no son empresas: particulares y autónomos sin sociedad, registros de prueba, departamentos sueltos, nombres vacíos o de una sola letra. Y vigila las entidades que comparten plantilla de nombre pero son distintas: administraciones, colegios profesionales o delegaciones con ciudad en el nombre. Error típico: tratar "Ayuntamiento de A" y "Ayuntamiento de B" como variantes del mismo registro porque el nombre normalizado se parece.

### Paso 2. Limpia el nombre de forma mecánica

Sobre una columna `nombre_norm`, que solo sirve para comparar:

- Minúsculas, sin acentos, sin puntuación, sin comillas, sin espacios dobles.
- **Forma jurídica fuera, pero guardada aparte** en su propia columna: SL, SLU, SA, SAU, SCP, cooperativa, y las de los países donde operen (GmbH, Ltd, BV, SAS, SRL, Inc, LLC, AB). Solo si aparece como token separado al principio o al final. Nunca recortes letras dentro de una palabra.
- **Ruido fuera**: ciudad o país pegados al nombre, "HQ", "oficina", "grupo" cuando es decorativo, departamentos tipo "marketing" después de un guion, apuntes como "antes X", "no usar", "duplicado", códigos internos y las iniciales del comercial.
- **Equivalencias**: "&" igual que "y", "+" igual que "mas", abreviaturas de hermanos o e hijos, números en cifra y en letra.

Guarda la forma jurídica, no la tires: distingue dos entidades reales del mismo grupo. Y no expandas acrónimos ni los conviertas en nombre largo: si una marca se usa en siglas, las siglas son el nombre.

### Paso 3. Saca el dominio raíz, uno por empresa

Fuentes, por orden de fiabilidad: campo de web, email corporativo de un contacto, web que aparezca en notas o en la dirección.

Normaliza: minúsculas, sin protocolo, sin `www`, sin ruta, sin parámetros, sin puerto ni barra final. Quédate con el dominio registrable, y cuidado con los sufijos compuestos: `com.es`, `co.uk`, `com.mx`, `com.br` y similares. Si no tienes claro si un sufijo es compuesto, no cortes a ciegas: compruébalo contra una lista de sufijos públicos o marca la fila como no verificada.

Descarta como dominio de empresa: proveedores de correo genéricos, redes sociales y agregadores, directorios, acortadores, dominios de hosting o de plantilla y los de prueba. Un contacto con correo genérico no aporta dominio, y el dominio de un perfil social nunca es el de la empresa.

Los subdominios van a la raíz, salvo que el negocio los use como entidades separadas por país y las traten como cuentas distintas: si es el caso, documéntalo como excepción.

Cuando una empresa aparece con varios dominios (marca `.com` y `.es`, nombre antiguo y nuevo), elige el principal y mete el resto en `dominios_alternativos`. Si puedes abrir las webs, comprueba a dónde resuelven y déjalo escrito. Si no puedes, elige el que aparece en más registros y márcalo como sin verificar. No afirmes nunca que un dominio redirige a otro sin haberlo abierto.

### Paso 4. Decide el país con señales, no con el TLD

Prioridad: país del registro o dirección fiscal, identificador fiscal, prefijo telefónico, idioma y aviso legal de la web. El TLD es una señal débil y se usa la última: un `.com` no dice nada y una empresa española puede tener cualquier extensión.

Si las señales se contradicen, usa la sede y marca el conflicto. Si opera en varios países, un solo país principal y una columna de `otros_paises`: no dupliques la empresa para cubrir mercados. Devuelve el país en código ISO de dos letras, para que el campo se pueda filtrar.

### Paso 5. Agrupa las variantes en cascada

Aplica en este orden y quédate con la primera regla que casa. Cada grupo arrastra su regla y su confianza:

1. **Identificador fiscal igual**: misma empresa. Confianza alta, manda sobre todas.
2. **Dominio raíz igual**: misma empresa. Confianza alta, salvo las excepciones del paso 6.
3. **`nombre_norm` igual más mismo país**. Confianza alta.
4. **`nombre_norm` igual sin país conocido**, o uno contenido en el otro siendo la versión corta. Confianza media.
5. **Nombre muy parecido**: una o dos letras de diferencia, palabras en otro orden, siglas frente a nombre desarrollado. Confianza baja, va a revisión, no se unifica sola.

Un nombre de una sola palabra corta o genérica no agrupa por sí solo. Resuelve las cadenas: si A casa con B y B con C, el grupo es A, B y C. Y revisa a mano cualquier grupo de más de cinco registros, porque casi siempre es una clave mala arrastrando medio fichero.

### Paso 6. Lo que comparte nombre o dominio y no es la misma cuenta

Antes de cerrar nada, saca a revisión y deja la relación anotada en una columna en vez de unificar:

- **Filiales por país** con el mismo dominio corporativo. Si venden por país, la clave es dominio más país, no dominio.
- **Franquicias y delegaciones**: mismo nombre, direcciones y propietarios distintos.
- **Marcas del mismo grupo** con dominios distintos: son cuentas separadas con pipeline propio.
- **Holding y sociedad operativa**: nombres parecidos, misma dirección, entidades distintas.
- **Homónimos**: mismo nombre normalizado en países o sectores sin relación.
- **Cambio de nombre o absorción**: aquí sí es una sola cuenta. Canónico el nombre nuevo, el antiguo pasa a variantes.

### Paso 7. Elige el nombre canónico

Sigue lo que pidieron en el arranque y devuelve, si tienes datos, las dos columnas: `nombre_canonico` y `nombre_legal` con su forma jurídica.

Reglas de escritura: la grafía y las mayúsculas que usa la propia marca, nunca todo en mayúsculas ni todo en minúsculas; tildes correctas; sin ciudad, sin departamento, sin códigos internos; el comercial sin forma jurídica, el legal con ella.

Si las filas del grupo discrepan, gana la que coincide con el dominio o con lo que pone la web; si no, la forma más frecuente; si no, la más reciente. Deja escrito el motivo del desempate.

### Paso 8. Valida con una muestra y deja el diccionario

Coge entre 20 y 30 grupos al azar, repartidos entre los tres niveles de confianza, y revísalos uno a uno. Si aparece más de un error en los de confianza alta, la regla que los generó está mal: ajústala y repite el paso 5. Incluye el resultado en la entrega.

Cierra con las causas. Si casi todas las variantes nacen de un formulario con campo de empresa libre, de una importación de feria o de una integración que crea en vez de actualizar, dilo y propón dos o tres reglas de entrada concretas: dominio obligatorio al crear una cuenta, país como lista cerrada, nombre sugerido desde el dominio en vez de texto libre.

## Qué entregas

1. **Resumen** en cinco líneas: filas analizadas, empresas únicas resultantes, variantes absorbidas, registros sin dominio y el riesgo principal.
2. **Tabla maestra**, una fila por empresa: `id_canonico`, `nombre_canonico`, `nombre_legal`, `forma_juridica`, `dominio_raiz`, `dominios_alternativos`, `pais`, `otros_paises`, `registros_agrupados`, `confianza`, `fuente_del_dominio`.
3. **Diccionario de variantes**, una fila por registro original: `id_original`, `nombre_original` tal cual, `dominio_original`, `id_canonico`, regla aplicada y confianza.
4. **Revisión manual**, una fila por caso: identificadores, por qué no se decide solo (filial, franquicia, holding, homónimo, sufijo dudoso) y qué dato haría falta para decidirlo.
5. **Sin dominio o sin país**: qué falta en cada fila y dónde se puede buscar.
6. **No agrupados aunque se parecen**, con el motivo, para que nadie los vuelva a levantar en la siguiente limpieza.
7. **Muestra validada**: grupos revisados, aciertos y fallos por nivel de confianza.
8. **Reglas de entrada** para que las variantes no vuelvan.
9. **Límites y supuestos**: reglas usadas, columnas que faltaban y todo lo marcado como supuesto.

## Reglas

- No inventes dominios, identificadores fiscales, países ni razones sociales. Lo que no está en el fichero y no has comprobado va a "falta el dato".
- No afirmes que un dominio existe, está activo o pertenece a la empresa si no lo has abierto. Si no puedes navegar, dilo y marca la fila como sin verificar.
- Marca con "[supuesto]" toda unificación que no venga de coincidencia exacta de dominio raíz o de identificador fiscal.
- No sobrescribas el valor original: la normalización vive en columnas nuevas.
- No uses el TLD como país ni la extensión como prueba de nada.
- No agrupes por dominio de correo genérico, de red social ni de directorio.
- No unifiques filiales por país si el negocio vende por país, ni franquicias con la central.
- No inventes nombres de menús, campos ni límites de ninguna plataforma. Describe lo que el usuario exporta o pega, y si algo depende de su herramienta, pide que lo compruebe en la documentación de esa herramienta.
- No apliques cambios en el CRM ni propongas borrar registros. Esta skill prepara un fichero.
- No prometas un porcentaje de limpieza ni mejoras en ventas. Di qué se entrega y qué queda por revisar.
