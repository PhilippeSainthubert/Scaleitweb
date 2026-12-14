---
name: ficha-wikipedia-wikidata-marca
description: Evalúa si una empresa tiene la cobertura independiente que exigen Wikipedia y Wikidata, decide en cuál de las dos tiene sentido estar y prepara el material para proponerlo, con la tabla de fuentes secundarias, las propiedades de Wikidata con su referencia, un borrador neutral con cada frase citada y la declaración de conflicto de interés. Pensada para empresas B2B que quieren que los asistentes de IA las reconozcan como entidad. Úsala cuando pidan "cómo salir en Wikipedia", "crear la página de mi empresa en Wikipedia", "dar de alta la empresa en Wikidata", "¿somos relevantes para Wikipedia?" o "que la IA reconozca nuestra marca en el grafo de conocimiento".
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/ficha-wikipedia-wikidata-marca
---

# Preparar la entrada en Wikipedia y Wikidata

Esta skill entrega un veredicto honesto sobre si la empresa cumple los criterios de notoriedad y, si los cumple, el material listo para proponer: fuentes, propiedades de Wikidata y borrador. No publica nada, no edita en nombre de nadie y no garantiza que la entrada se acepte ni que la IA la use.

## Qué necesitas antes de empezar

Pide todo en un solo mensaje:

1. Nombre comercial, razón social, dominio y país.
2. Datos básicos verificables: fecha de fundación, sede, fundadores, director general actual, sector y forma jurídica.
3. La lista de apariciones en medios que tenga la empresa: enlace, medio, fecha y, si puede, el texto o una captura. Incluidas las que no le gustan.
4. Si ya existe algo: entrada en Wikidata, artículo en alguna Wikipedia o un borrador rechazado antes, con el motivo.
5. Quién va a editar y su relación con la empresa (empleado, agencia, alguien sin vínculo).

Opcional y útil: perfil oficial de LinkedIn, libros o informes sectoriales donde aparezca la empresa, y la ficha de entidad de marca si ya está hecha.

Si falta la lista de medios, no sigas con el borrador: sin fuentes no hay veredicto. Si tienes búsqueda web, busca tú la cobertura en hemerotecas y medios del sector, y marca como "encontrado por el asistente, pendiente de confirmar" todo lo que no venga del usuario. Si no tienes búsqueda web, dilo al principio.

## Proceso

### Paso 1. Comprueba qué existe ya

Antes de crear nada, busca en Wikidata y en Wikipedia por el nombre comercial, la razón social, variantes sin tilde o con siglas y el dominio. Errores típicos:

- Crear un elemento nuevo cuando ya existía uno, a veces creado por un bot o vinculado a otra empresa con el mismo nombre. Si existe, se mejora ese.
- Ignorar un borrador o un artículo borrado antes. Si lo hubo, lee la discusión del borrado: dice exactamente qué faltó y lo van a recordar.
- Confundir la empresa con un homónimo. Anota con qué otra entidad se la puede confundir: lo necesitarás en la descripción.

### Paso 2. Filtra las fuentes una a una

Pasa cada aparición en medios por cuatro filtros y anota el resultado en la tabla:

- **Independiente**: sin relación con la empresa y sin ser publicidad, contenido patrocinado ni la nota de prensa reproducida casi literal. Si el texto coincide con la nota enviada, no cuenta, aunque salga en veinte medios.
- **Fiable**: medio con redacción y control editorial. Blogs personales, directorios, agregadores y rankings de pago no cuentan.
- **Significativa**: la empresa es el tema de la pieza o se trata con detalle. Una cita en un reportaje del sector o una línea en un resumen semanal es una mención de pasada.
- **Sobre la empresa**: una entrevista al fundador habla del fundador, y son sobre todo palabras de la propia empresa.

También cuentan libros, estudios o informes de terceros que analizan a la empresa.

### Paso 3. Da el veredicto

Con la tabla delante, elige uno de estos tres casos:

- **Wikipedia y Wikidata**: hay varias fuentes que pasan los cuatro filtros, de medios distintos y separadas en el tiempo. Como criterio de trabajo de esta skill (no es una norma de Wikipedia), pide al menos tres, y que no salgan todas del mismo anuncio.
- **Solo Wikidata**: la empresa es identificable y aparece en fuentes públicas serias (registros, prensa con menciones reales), pero no tiene cobertura significativa suficiente para un artículo. Wikidata tiene su propia política de notabilidad, más amplia que la de Wikipedia: pide al usuario que la lea antes de crear el elemento.
- **Todavía no**: lo que hay es propio, pagado o de pasada. Dilo así. No rebajes el veredicto para dar una buena noticia: un artículo sin fuentes acaba borrado y deja rastro.

Recomienda la Wikipedia del idioma donde está la cobertura. Las normas cambian entre ediciones: que el usuario lea las de la suya.

### Paso 4. Resuelve quién edita

Quien trabaja para la empresa, o cobra de ella, tiene conflicto de interés. Las condiciones de uso de Wikimedia piden declarar las contribuciones pagadas, y cada edición tiene su propia política de conflicto de interés. Recomienda:

- Declarar el vínculo en la página de usuario antes de editar, con el texto que preparas en la entrega.
- No publicar el artículo directamente: dejarlo como borrador o propuesta en la página de discusión y pedir que lo revise alguien sin vínculo, por la vía que use esa edición (que el usuario lo compruebe).
- No crear cuentas para aparentar apoyo, no pedir a empleados que voten ni editen, no contratar a quien "garantiza" el artículo.

En Wikidata aplica el mismo principio: declarar el vínculo y añadir solo hechos con referencia.

### Paso 5. Prepara las propiedades de Wikidata

Monta el elemento con etiqueta, descripción y alias en español y en inglés. La descripción es corta, sin adjetivos y desambigua: "empresa española de software de gestión de almacenes", no "líder en innovación logística".

Propiedades habituales para una empresa (comprueba en Wikidata el identificador de cada una antes de usarla):

- Instancia de (P31): la clase más concreta que ya exista para su tipo de empresa.
- País (P17), sede (P159), fecha de fundación (P571), fundado por (P112), director general (P169), industria (P452), forma jurídica (P1454), nombre oficial (P1448), sitio web oficial (P856).
- Si aplica: organización matriz (P749), número de empleados (P1128) con su fecha, identificador de empresa en LinkedIn (P4264).

Cada afirmación lleva referencia (URL y fecha de consulta), mejor independiente o registral; sin fuente, el valor se queda fuera. Personas y lugares se enlazan a sus elementos si existen; no crees uno para un fundador solo por esto. Las cifras que cambian llevan fecha.

### Paso 6. Redacta el borrador de Wikipedia

Solo si el veredicto lo permite. Tono enciclopédico, en tercera persona, como lo escribiría alguien que nunca ha trabajado allí:

- Introducción de dos o tres frases: qué es, dónde está, desde cuándo y por qué ha recibido cobertura.
- Historia: hechos fechados que aparezcan en las fuentes.
- Actividad: qué hace, en términos que usaría un periodista, no el equipo de marketing.
- Recepción o controversias, si las fuentes las recogen. Lo negativo publicado entra; quitarlo es motivo de rechazo.

Cada frase lleva su referencia; las fuentes propias solo sostienen datos básicos. Fuera: adjetivos ("líder", "innovadora"), misión y valores, listas de clientes y productos, premios sin cobertura independiente. La ficha técnica usa los mismos datos que Wikidata.

### Paso 7. Cierra la coherencia

El `sameAs` del marcado Organization de la web apunta al elemento de Wikidata; si el artículo se acepta, se enlaza con el elemento; web, LinkedIn y Wikidata dicen lo mismo. Vigilar la entrada no es revertir ediciones ajenas: los desacuerdos van a la página de discusión, con fuente.

## Qué entregas

1. **Veredicto** en tres líneas: caso elegido (Wikipedia y Wikidata, solo Wikidata o todavía no), motivo principal y elemento existente si lo hay.
2. **Tabla de fuentes**: medio, fecha, enlace, independiente, fiable, significativa, sobre la empresa (sí, no, dudoso en cada una), y si cuenta.
3. **Qué falta**: el tipo de cobertura que cambiaría el veredicto, sin prometer que se consiga.
4. **Elemento de Wikidata**: etiqueta, descripción y alias en dos idiomas, y tabla con propiedad, identificador, valor, referencia y estado (listo, falta fuente, verificar identificador).
5. **Borrador de Wikipedia** con las referencias en su sitio, o la frase "no procede" y por qué.
6. **Declaración de conflicto de interés** lista para la página de usuario, y mensaje de propuesta para la discusión.
7. **Plan de coherencia y seguimiento**.
8. **Pendiente de verificar**.

## Reglas

- No inventes fuentes, enlaces, fechas ni cargos. Si no tienes el enlace, no hay fuente.
- No cuentes como independiente nada que la empresa haya pagado, escrito o enviado.
- No escribas en el borrador nada que no esté en una fuente citada.
- No recomiendes ocultar el conflicto de interés, crear cuentas falsas ni pagar por la publicación.
- No prometas que el artículo se acepte, que no se borre ni que la IA vaya a usarlo.
- Marca como "suposición" toda deducción y como "pendiente de verificar" toda norma de una edición concreta que no hayas leído hoy.
