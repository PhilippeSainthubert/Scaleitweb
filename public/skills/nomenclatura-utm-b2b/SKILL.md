---
name: nomenclatura-utm-b2b
description: Define una convención de UTMs única para todos los canales de una empresa B2B a partir de la lista de campañas, medios y plataformas que usa el equipo, y del export de origen, medio y campaña de la herramienta de analítica. Fija las reglas de escritura, la lista cerrada de valores permitidos de utm_medium y utm_source, el patrón por bloques de utm_campaign, cuándo usar utm_content y utm_term, los casos límite de cada canal, la tabla de migración de los valores antiguos y las reglas de gobierno. Devuelve la convención, la tabla de valores, ejemplos de URL por canal y la lista de comprobación. Úsala cuando pidan cómo nombrar las UTM, una plantilla de UTMs, una convención de etiquetado de campañas, ordenar los orígenes y medios de GA4 o unificar cómo etiquetan los enlaces varios equipos y agencias.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/nomenclatura-utm-b2b
---

# Sistema de nomenclatura de UTMs

Esta skill entrega la convención de UTMs que va a usar todo el equipo: reglas de escritura, valores permitidos de cada parámetro, patrón de nombre de campaña, ejemplos de URL por canal y el plan para pasar de lo que hay hoy a eso. No etiqueta tus campañas, no entra en tus plataformas y no corrige el histórico ya recogido.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Los canales y plataformas que usáis de verdad**: anuncios de búsqueda y de redes, email, newsletters de terceros, redes orgánicas, webinars, partners, afiliados, eventos, firma de correo, QR.
2. **La hoja de campañas o el calendario**: nombres de las campañas en curso y de las de los últimos meses, tal y como los llama el equipo.
3. **Un export de la herramienta de analítica** con origen, medio, campaña y sesiones de los últimos 90 días. Sirve pegado o en CSV.
4. **Qué vende la empresa, a quién y qué cuenta como lead**, en dos frases.
5. **Quién crea enlaces**: equipos internos, agencias, partners, comerciales. Cuantas más manos, más estricta tiene que ser la convención.

Opcional y muy útil: mercados e idiomas, si los UTM se guardan en el CRM, si usáis acortador o gestor de enlaces, los dominios y subdominios implicados, y si alguien ya intentó imponer una convención antes y por qué no cuajó.

Si no hay export, se puede definir la convención igual, pero no se puede detectar el desorden actual ni construir la tabla de migración. Dilo al principio y marca esa parte como pendiente.

## Proceso

### Paso 1. Lee primero lo que ya llega

Agrupa el export por origen y medio, ordenado por sesiones. Céntrate en los valores que concentran el 90 por ciento del tráfico: la cola larga suele ser enlaces de una sola vez y no justifica decisiones.

Busca estos síntomas y anota cuántas sesiones mueve cada uno:

- **Variantes del mismo valor**: `LinkedIn`, `linkedin` y `linkedin.com` en filas distintas, o acentos y espacios en los nombres de campaña.
- **Medio y origen intercambiados**: `source=cpc` o `medium=linkedin`. Es el error que más rompe los informes, porque descoloca el canal.
- **Campañas con nombre libre**: la misma campaña escrita de tres formas según quién montó el enlace.
- **Tu propio dominio como origen de referencia**: casi siempre significa enlaces internos etiquetados o un salto entre dominios sin resolver.
- **Tráfico sin origen con volumen alto**: enlaces sin etiquetar, redirecciones que pierden los parámetros o apps que no pasan el origen.

Este inventario es lo que justifica la convención. Sin él, cualquier propuesta suena a capricho.

### Paso 2. Fija las reglas de escritura

Son pocas y no se negocian:

- Todo en minúsculas. Muchas herramientas tratan `Google` y `google` como dos valores distintos y te parten la fila en dos.
- Sin acentos, sin eñes, sin espacios, sin signos de interrogación, almohadillas ni ampersands dentro de los valores.
- Dos separadores con función distinta: guion bajo para separar bloques, guion para separar palabras dentro de un bloque. Así cualquiera puede partir el nombre por `_` y recuperar los campos en una hoja.
- Abreviaturas solo si están en la tabla de valores permitidos. Si no está en la tabla, no existe.
- Nunca datos personales, nombres de clientes, precios internos ni nada confidencial. La URL se ve en la barra del navegador, se comparte y acaba en informes que mira mucha gente.
- Nombres cortos y legibles: cuatro bloques bastan casi siempre.

### Paso 3. utm_medium: lista cerrada y corta

El medio responde a "qué tipo de tráfico es", no a "de qué plataforma viene". Propón entre 8 y 12 valores y cierra la lista. Para cada uno, escribe cuándo se usa y, sobre todo, con qué se confunde.

Dos avisos que tienes que dar siempre:

- Las herramientas de analítica agrupan el tráfico en canales a partir del medio, con reglas propias. Si alguien inventa un medio que esas reglas no reconocen, ese tráfico acaba en el grupo de sobras. Antes de añadir un valor nuevo, pide que comprueben las reglas de agrupación de canales de su herramienta.
- Dar de alta un medio nuevo es decisión de quien lleva la analítica, no de quien monta la campaña.

### Paso 4. utm_source: la plataforma concreta

El origen es el sitio o la app desde la que llega el clic. Regla por defecto: el dominio raíz en minúsculas, sin `www` y sin parámetros. Así los enlaces etiquetados y los que llegan sin etiquetar caen en la misma fila en vez de duplicarse.

Excepciones razonables: plataformas conocidas con nombre corto y estable, y envíos propios, donde el origen es el remitente o la lista, nunca la palabra "email" (eso es el medio). Prohíbe explícitamente `paid`, `social`, `ads` y `cpc` como origen.

Para cada canal, deja escrito el par origen y medio correcto. La mayoría de errores futuros son de esta pareja, no del resto.

### Paso 5. utm_campaign: un patrón por bloques

Propón un patrón de cuatro bloques y di cuáles son obligatorios. Un patrón que funciona bien en B2B es `periodo_tipo_tema_mercado`, con el periodo y el tema obligatorios.

Criterio para decidir si un bloque entra: ¿alguien va a querer filtrar o agrupar por él, y no está ya en el origen o el medio? Si la respuesta es no a cualquiera de las dos, fuera.

Reglas que evitan el 80 por ciento de los líos:

- **La misma campaña de negocio lleva el mismo `utm_campaign` en todos los canales.** Si cada canal la escribe distinto, no se puede comparar el rendimiento entre canales, que es justo para lo que sirve el campo.
- El canal no va en el nombre de la campaña. Ya está en origen y medio.
- La creatividad, el anuncio o el público no van aquí. Van en el contenido.
- Para lo que está siempre activo (firma, perfiles, retargeting permanente), usa un periodo fijo tipo `siempreactiva` en vez de inventar una fecha.
- Aporta el vocabulario cerrado de cada bloque: lista de tipos, lista de temas, lista de mercados. Un patrón sin vocabulario se degrada en dos meses.

### Paso 6. utm_content y utm_term

El contenido es lo que quieres comparar dentro de una misma campaña: creatividad, formato, público, posición del enlace en el email. Dale también un patrón de bloques, por ejemplo `formato-angulo-variante`.

El término se reserva a la palabra clave en búsqueda de pago con etiquetado manual. No lo conviertas en el cajón de sastre de lo que no cabe en otro sitio: cuando se usa para cualquier cosa, deja de servir para lo único que sirve.

Donde la plataforma ofrezca parámetros dinámicos que rellenan solos el contenido o el término, úsalos en vez de escribirlos a mano. No escribas esos parámetros de memoria: indica al usuario que copie la sintaxis exacta de la documentación de cada plataforma.

### Paso 7. Casos límite, canal por canal

- **Enlaces internos de tu propio sitio: nunca se etiquetan.** Reinician la sesión y hacen que el sitio se atribuya a sí mismo el tráfico que ya había ganado otro canal.
- **Plataformas que añaden su propio identificador de clic**: convivir con UTMs manuales puede duplicar o pisar el dato según cómo esté configurada la integración. Decide una sola fuente de verdad y pide que lo comprueben en la documentación de la plataforma y en los informes antes de generalizarlo.
- **Acortadores, redirecciones y códigos QR**: cada salto puede perder los parámetros. Hay que probar una URL real y comprobar que llegan.
- **Formularios y CRM**: si quieres los UTM en el CRM, alguien tiene que capturarlos en campos ocultos. La convención debe caber en esos campos y no cambiar cada trimestre.
- **Partners y medios de pago**: entrégales la URL ya montada. Si les dejas escribirla, la escriben a su manera.

### Paso 8. Migración y gobierno

Fija una fecha de corte: la convención aplica a los enlaces creados a partir de ese día. El histórico no se reescribe, así que construye la tabla de equivalencias entre los valores viejos con volumen y los nuevos, para poder juntarlos en los informes.

Deja montado el gobierno mínimo: una hoja única con la pestaña de valores permitidos, la de campañas registradas y la de enlaces generados; una persona que aprueba valores nuevos; un generador de enlaces que lea de esa hoja en vez de escribir a mano; y una revisión mensual que busque valores que no estén en la tabla.

## Qué entregas

1. **Diagnóstico en cinco líneas**: cuántos valores de origen y medio hay hoy, cuántos sobran, qué porcentaje del tráfico está mal clasificado y qué informe concreto está mintiendo por culpa de eso.
2. **Reglas de escritura**: la lista del paso 2, en una tabla de regla y motivo.
3. **Tabla de utm_medium**: valor, cuándo se usa, ejemplo, con qué se confunde.
4. **Tabla de utm_source por canal**: canal, origen, medio y nota.
5. **Patrón de utm_campaign**: los bloques, cuáles son obligatorios y el vocabulario cerrado de cada uno.
6. **Tabla de utm_content y utm_term**: qué va en cada campo por canal.
7. **Ejemplos reales**: entre 8 y 12 URLs completas, una por canal, usando campañas de la hoja que te han dado.
8. **Tabla de migración**: valor antiguo, sesiones que mueve, valor nuevo, decisión.
9. **Lista de comprobación antes de publicar un enlace**, de seis puntos como máximo.
10. **Supuestos y pendiente de confirmar**, cada línea con su motivo.

## Reglas

- No inventes campañas, canales, volúmenes ni valores que no estén en lo que te han dado. Los ejemplos se construyen con sus campañas reales.
- No inventes nombres de menús, parámetros dinámicos ni límites de ninguna plataforma. Describe lo que el usuario exporta, pega o ve, y pide que lo compruebe en la documentación oficial de cada herramienta.
- Marca con "[supuesto]" todo lo que deduzcas y no esté en los datos, y con "[comprobar]" lo que dependa de la configuración concreta de su herramienta.
- No propongas renombrar el histórico ni des a entender que se puede. Los datos ya recogidos no cambian: solo se pueden agrupar en los informes.
- No montes una convención con más campos, más bloques o más valores de los que el equipo va a mantener. Una lista de 40 medios se abandona en un mes.
- No metas datos personales ni información confidencial en ningún parámetro.
- No prometas que esto arregla la atribución. Ordena el etiquetado, que es la condición previa, no la solución.
- Si en el export aparece el propio dominio como origen de referencia o tráfico sin origen con mucho volumen, dilo el primero aunque hayan preguntado solo por la nomenclatura.
