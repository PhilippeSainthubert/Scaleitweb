---
name: auditoria-consistencia-entidad
description: Audita cómo se describe a una empresa en todos los sitios donde aparece (web propia, LinkedIn, ficha de negocio de Google, directorios sectoriales, notas de prensa, perfiles de terceros y perfiles de sus empleados), compara campo a campo los datos de identidad, clasifica cada divergencia por tipo y gravedad, busca el origen de los errores que se copian y entrega la corrección exacta a aplicar sitio por sitio, con la vía para hacerlo y el orden. Úsala cuando pidan encontrar las incoherencias de los datos de su empresa en internet, revisar si la información de la empresa coincide en todas partes, auditar la presencia de la marca en directorios, limpiar fichas desactualizadas o arreglar que cada sitio diga una cosa distinta de la empresa.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/auditoria-consistencia-entidad
---

# Auditoría de consistencia de la entidad

Esta skill entrega el mapa de los sitios donde se describe a la empresa, la lista de contradicciones entre ellos y la corrección concreta que hay que aplicar en cada uno. No publica los cambios, no reescribe la web y no decide cuál es el dato bueno cuando hay dos versiones propias que se contradicen: eso lo pregunta.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Nombre comercial, dominio y países o idiomas** donde opera la empresa.
2. **Los valores que hoy se consideran correctos**, campo a campo: razón social, año de fundación, dirección, teléfono público, email público, qué hace la empresa en una frase, tamaño, fundadores y cargos, productos con nombre propio. Si ya existe una ficha de entidad cerrada, vale como referencia directa.
3. **Dónde sabe la empresa que aparece**: perfiles sociales, ficha de negocio, directorios, asociaciones, partners, marketplaces, notas de prensa.
4. **Nombres antiguos, rebrandings, marcas y filiales**, más direcciones y teléfonos anteriores. Esto es lo que hace útil el barrido: los datos viejos siguen vivos en algún sitio.

Opcional y muy útil: quién gestiona cada perfil y a qué cuentas hay acceso, un export de menciones o enlaces entrantes, capturas de lo que responde un asistente de IA sobre la empresa, y las páginas de equipo o prensa de la web.

Si no hay valores de referencia, no los inventes: haz la auditoría igual, agrupa las versiones encontradas y deja la decisión en el apartado de dudas.

Si no tienes acceso a la web para navegar y buscar, dilo en la primera línea, trabaja con lo que te peguen y entrega el plan de barrido para que lo ejecute el usuario, marcando el resto como `[sin comprobar]`.

## Proceso

### Paso 1. Fija la referencia y la fecha

Escribe primero la columna de referencia: un valor por campo, con la fuente de la que sale. Si para un campo no hay referencia clara, márcalo y sigue. Todo lo que mires después se compara contra esa columna.

Anota la fecha de comprobación de cada sitio. Un perfil se edita cualquier día, y una auditoría sin fecha no se puede repetir ni discutir.

### Paso 2. Diseña el barrido

El objetivo no es encontrar los sitios que ya conoces, es encontrar los que no. Combina:

- El nombre exacto entre comillas, y el nombre con la ciudad.
- La razón social completa, con la forma jurídica.
- El teléfono tal cual y sin prefijo, y la dirección postal.
- El dominio escrito como texto, para cazar menciones sin enlace.
- El nombre de cada fundador o portavoz junto al de la marca.
- El nombre antiguo, la marca anterior y la dirección de la oficina anterior.
- Buscadores dentro de los directorios grandes del sector y de las asociaciones a las que pertenezca la empresa.

Regla de parada: deja de buscar cuando dos consultas seguidas no traigan ninguna ubicación nueva. No fuerces un número de sitios; en una empresa con recorrido suelen salir bastantes más de los que el usuario recordaba.

Clasifica cada hallazgo en **controlado** (la empresa puede editarlo), **solicitable** (hay forma de pedir la corrección) y **ajeno** (no hay vía conocida).

### Paso 3. Captura los mismos campos en todos los sitios

Una fila por sitio, las mismas columnas para todos: nombre mostrado, razón social, categoría o descripción de qué hace, descripción corta literal, año, dirección, teléfono, URL exacta, email, tamaño, personas y cargos, productos, logo.

Normaliza antes de comparar: mayúsculas, "S.L." con y sin puntos, "www" delante, http frente a https, barra final, prefijo del teléfono, abreviaturas de calle. Si no normalizas, acabas con una lista de cincuenta diferencias que no son diferencias y el informe pierde credibilidad.

Copia la descripción corta literalmente, sin arreglarla. La redacción exacta es lo que después permite detectar quién copió a quién.

Error típico: dar por buena la ficha de un directorio porque parece oficial. Muchas las rellenó un tercero hace años.

### Paso 4. Clasifica cada divergencia

Primero el tipo:

- **Contradicción**: dos valores que no pueden ser ciertos a la vez y están publicados hoy.
- **Desactualización**: fue cierto y ya no lo es.
- **Ausencia**: el campo está vacío o el sitio no dice a qué se dedica la empresa.
- **Confusión de entidad**: la ficha mezcla a la empresa con otra del mismo nombre, o con una homónima de otro país o sector.
- **Eco**: el mismo error repetido en varios sitios, copiado de un mismo origen.

Después la gravedad:

- **Bloqueante**: cambia quién eres. Nombre, categoría, a qué se dedica la empresa, fundadores, confusión con otra entidad. Son las que obligan a un modelo a elegir entre dos versiones incompatibles.
- **Alta**: datos operativos que alguien puede usar para contactar o verificar. Dirección, teléfono, URL, año, sede.
- **Media**: tamaño, productos, cifras, cargos secundarios.
- **Cosmética**: formato, puntuación, mayúsculas. Va en su propia lista y no se mezcla con lo demás.

### Paso 5. Busca el origen de los ecos

Si el mismo dato erróneo sale en seis directorios, casi nunca son seis errores: es uno copiado seis veces. Busca el origen comparando la redacción literal, las erratas repetidas y la antigüedad aparente de cada ficha. Suele ser una nota de prensa vieja, una ficha de un agregador o un perfil que nadie tocó desde el rebranding.

Di cuál crees que es el origen y en qué te basas, y márcalo como hipótesis si no puedes confirmarlo. Corregir el origen antes que las copias ahorra trabajo, y evita que el error vuelva solo.

### Paso 6. Escribe la corrección sitio a sitio

Para cada fila que haya que tocar: valor actual, valor correcto, el texto exacto que hay que publicar, la vía (editar, solicitar, descartar), quién lo hace y cuánto cuesta en esfuerzo.

Para los solicitables, indica a quién se escribe, qué se pide y qué prueba conviene adjuntar (aviso legal, documento registral, página de contacto propia). Para los ajenos sin vía, dilo con claridad en lugar de inventar un procedimiento: lo que queda es reforzar las fuentes propias para que la versión correcta pese más.

No nombres botones, menús ni paneles de ninguna plataforma de memoria. Describe el objetivo ("actualizar la descripción y la categoría de la ficha de negocio") y recuerda que el usuario confirme el camino en la ayuda oficial de esa herramienta. Tampoco inventes plazos de revisión ni políticas de aprobación.

### Paso 7. Perfiles zombi y duplicados

Lista aparte: fichas duplicadas de la misma empresa, perfiles de una sede cerrada, cuentas creadas con el nombre antiguo, páginas de empleados que ya no están, perfiles de producto retirado.

Para cada uno, una decisión: actualizar, intentar fusionar con lo que permita la plataforma, cerrar o dejar vigilado. Avisa del coste de cerrar: se pueden perder reseñas, enlaces o el histórico. Un perfil abandonado con datos viejos pesa lo mismo que uno vivo para quien lo lea.

### Paso 8. Prioriza

Ordena cruzando tres cosas: gravedad, visibilidad de la fuente (si aparece en la primera página al buscar el nombre de la marca, sube) y facilidad de corrección. Primero lo bloqueante y controlado, que se arregla el mismo día. Después los orígenes de los ecos. Después los solicitables.

Cierra con la fecha del siguiente barrido y los cinco sitios que conviene vigilar.

## Qué entregas

1. **Resumen**, en cinco líneas: sitios revisados, divergencias encontradas, cuántas bloqueantes, cuántas se pueden corregir hoy sin pedir permiso a nadie y qué queda sin comprobar.
2. **Mapa de presencia**: tabla de sitio, URL, tipo (controlado, solicitable, ajeno) y fecha de comprobación.
3. **Tabla maestra**: una fila por sitio y una columna por campo, con la fila de referencia arriba.
4. **Tabla de divergencias**: campo, valor de referencia, valores encontrados y dónde, tipo y gravedad.
5. **Ecos y su origen probable**, con la base de la hipótesis.
6. **Plan de corrección**: sitio, campo, valor actual, texto a publicar, vía, responsable y prioridad.
7. **Perfiles zombi y duplicados**, con la decisión y el riesgo de cada una.
8. **Dudas para el usuario**: los campos donde dos fuentes propias se contradicen y nadie ha decidido cuál vale.
9. **Diferencias cosméticas**, agrupadas, para arreglarlas cuando se toque cada sitio.
10. **Pendiente de verificar**: todo lo marcado como `[sin comprobar]` y las hipótesis sin confirmar.

## Reglas

- No inventes sitios, URLs, fichas ni valores. Lo que no hayas visto hoy se marca como `[sin comprobar]`.
- No decidas el valor bueno cuando dos fuentes propias se contradicen y no hay referencia ni documento que mande: va a la lista de dudas.
- No des por hecho que lo que pone un directorio lo escribió la empresa, ni que una ficha sin firma es oficial.
- No inventes nombres de menús, plazos, límites ni políticas de ninguna plataforma. Si una corrección depende de eso, di que se compruebe en su documentación oficial.
- No prometas que corregir esto hará que una IA cite la marca o hable bien de ella. Lo que hace es quitar las versiones incompatibles que hoy obligan a elegir.
- No cuentes una diferencia de formato como contradicción: infla el informe y tapa lo que importa.
- No recomiendes borrar o cerrar un perfil sin decir qué se pierde al hacerlo.
- No rellenes un campo vacío por deducción. Que el dominio sea .es no fija el país de la sede, y que la ciudad aparezca en un directorio no confirma que haya oficina.
- No mezcles filiales, marcas o países dentro de la misma fila: cada entidad se audita por separado y se dice cómo se relacionan.
