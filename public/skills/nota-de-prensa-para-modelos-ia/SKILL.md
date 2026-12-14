---
name: nota-de-prensa-para-modelos-ia
description: Convierte un hito de empresa B2B (ronda, lanzamiento, fichaje, acuerdo, apertura de mercado) en una nota de prensa escrita para que periodistas y modelos de IA extraigan los mismos hechos sin ambigüedad. Fija el nombre canónico de la entidad, separa hechos verificables de opiniones, fecha y atribuye cada cifra, redacta frases que se sostienen solas, un bloque de datos clave y un boilerplate idéntico al de la web y los perfiles oficiales, y prepara el plan de coherencia en medios del sector y Wikidata. Úsala cuando pidan una nota de prensa optimizada para IA, una plantilla de nota de prensa para GEO, anunciar una ronda o un lanzamiento para que ChatGPT o Perplexity lo recojan bien, reforzar la entidad de la marca con un comunicado o revisar el boilerplate de la empresa.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/nota-de-prensa-para-modelos-ia
---

# Nota de prensa pensada para modelos de IA

Esta skill entrega una nota de prensa con hechos verificables, citas atribuidas y un boilerplate canónico, más la tabla de hechos con su fuente y el plan para que web, perfiles, medios y Wikidata digan lo mismo. No garantiza cobertura ni que ningún asistente de IA cite a la empresa, y no inventa cifras, citas ni fuentes.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de redactar.

Obligatorio:

1. El hito en una frase y el material interno donde se cuenta (correo, documento, notas).
2. Fecha de publicación y embargo, si lo hay.
3. Los datos publicables, cada uno con su origen (contrato, escritura, CRM, cuentas, auditoría), y los que no se pueden publicar.
4. Portavoces: nombre completo, cargo exacto y sus citas o una transcripción de lo que opinan.
5. Datos de la entidad: nombre comercial y razón social, cómo se escribe la marca, año de fundación, sede, qué hace y para quién, web y perfiles oficiales (LinkedIn, directorios, Wikidata si existe).
6. El boilerplate que usan ahora, si tienen uno.

Opcional y muy útil: notas de prensa anteriores, lo que responden hoy los asistentes de IA cuando se pregunta por la empresa, la lista de medios del sector a los que quieren llegar y el boilerplate de los terceros que aparecen (inversor, socio, cliente).

Si faltan los datos de entidad, monta una ficha provisional con lo que haya, márcala como provisional y recomienda cerrarla antes de enviar. Si falta un dato, usa un marcador visible, por ejemplo `[DATO PENDIENTE: importe de la ronda]`. Si no tienes búsqueda web, dilo al principio: la comprobación de perfiles, medios y Wikidata queda como "pendiente de verificar".

## Proceso

### Paso 1. Separa hechos de opiniones

Lista cada afirmación del material y clasifícala:

- **Hecho verificable**: tiene fuente externa o documento (importe firmado, fecha, nombre del inversor, cliente que autoriza).
- **Hecho propio**: cifra interna que se publica por primera vez. La nota será su fuente, así que necesita fecha de corte, unidad y base.
- **Opinión**: va dentro de una cita, nunca en el texto del redactor.
- **Intención**: lo que la empresa va a hacer. Se escribe con verbo de intención y plazo ("prevé contratar 15 personas antes de diciembre de 2027").

Umbral: si el hito no tiene al menos un hecho con quién, qué, cuándo y una cifra o un nombre propio, no hay nota. Dilo y propón otro formato (post, correo a clientes). Si el núcleo es una opinión ("nos consolidamos como referente"), lo mismo.

### Paso 2. Fija la entidad antes de escribir

Los modelos asocian hechos a una entidad cuando el nombre y la descripción se repiten igual en varias fuentes. Decide:

- **Nombre canónico**: una sola forma, escrita siempre igual. Si la marca y la razón social difieren, la razón social aparece una vez, en el boilerplate.
- **Descriptor de categoría**: la frase que acompaña al nombre en la primera mención ("X, empresa de software de gestión de flotas para transportistas"). Tiene que ser la misma que usa la web.
- **Personas**: nombre completo y cargo exacto, el mismo que figura en su perfil público.
- **Productos**: nombre exacto y qué son en una línea.

Compara con las notas anteriores, la web y los perfiles que te pasen. Si el año de fundación, la sede, la categoría o el número de empleados no coinciden, no elijas tú: anota la contradicción y pide la versión correcta. Error típico: llamar a la empresa "plataforma" en una nota, "consultora" en otra y "startup" en la web.

### Paso 3. Escribe frases que se sostengan solas

Periodistas y modelos copian frases sueltas. Cada una tiene que ser cierta fuera de contexto:

- Cada párrafo empieza con el sujeto explícito: el nombre, no "la compañía", "esto" ni "la firma".
- Una afirmación por frase.
- Fechas absolutas: "en noviembre de 2026", nunca "el mes pasado" ni "este año".
- Cifras con unidad, periodo y base: "2,4 millones de euros de ingresos recurrentes anuales a 30 de septiembre de 2026", no "más de 2 millones".
- Origen cuando no es obvio: "según datos de la empresa", "según el informe de [entidad] de [fecha]".
- Sin adjetivos de marca ni superlativos sin prueba ("líder", "pionera", "el primero").

Ejemplo. Mal: "Este hito consolida su crecimiento en el sector". Bien: "[Empresa] ha cerrado una ronda de 3 millones de euros liderada por [inversor], que destinará a abrir mercado en Portugal en 2027".

### Paso 4. Estructura de la nota

1. Embargo, si lo hay, arriba del todo.
2. Titular con entidad, verbo en presente y el dato. Tres propuestas y una recomendada.
3. Subtítulo con el segundo dato.
4. Entradilla con ciudad y fecha que responde quién, qué, cuándo, dónde y por qué en dos o tres frases.
5. Cuerpo de más a menos importante: detalle del hito, primera cita, contexto con fuente, cita de un tercero si la hay, próximos pasos.
6. **Datos clave**: lista de 4 a 8 líneas, una por hecho, cada una con su fecha. Es lo más fácil de extraer y de verificar.
7. Boilerplate y contacto de prensa.

Cuerpo entre 350 y 600 palabras. Si pasa, sobra contexto, no dato.

### Paso 5. Citas atribuidas

- La cita aporta una razón o una opinión. Los datos van en el texto del redactor: un dato que solo aparece en una cita queda como afirmación de esa persona, no como hecho de la empresa.
- Nombre completo y cargo en la primera mención.
- Si te dan la cita, edítala solo para acortar y márcalo. Si no, escribe una propuesta marcada `[PROPUESTA DE CITA, requiere aprobación de Nombre]`.
- Citas de terceros, solo con su aprobación.

### Paso 6. Boilerplate canónico

Escribe dos versiones con plantilla fija:

- **Larga**, de 60 a 100 palabras: "[Nombre] es [descriptor] que [qué hace] para [quién]. Fundada en [año] en [ciudad], [dato confirmado con fecha]. Más información en [web]."
- **Corta**, de unas 25 palabras, para medios que recortan.

Las cifras del boilerplate llevan fecha ("a diciembre de 2026") porque se copian durante años. Compara el resultado con el "Acerca de" de LinkedIn, la página de empresa de la web y los directorios que te pasen, y lista cada diferencia. Si proponen cambiar el boilerplate, avisa: hay que cambiarlo en todos esos sitios a la vez; si no se va a hacer, conviene mantener el actual.

### Paso 7. Dónde se publica y qué se actualiza

- **Web propia**: la nota en una página HTML con el texto completo, no solo un PDF o una imagen; URL estable, fecha visible y enlace a la página de empresa.
- **Medios del sector**: prioriza los que ya cubren el tema y cuyos artículos se pueden leer sin registro. Si el usuario tiene un análisis de qué fuentes citan los asistentes sobre su categoría, úsalo para ordenar. No afirmes qué medios lee cada modelo.
- **Wikidata**: si la empresa tiene elemento, compara año de fundación, sede, web y sector con la nota y lista las discrepancias. La nota propia no es una fuente independiente: como referencia sirve la cobertura que publique un medio. Recuerda al usuario que revise las normas de Wikidata sobre notoriedad y conflicto de intereses antes de editar, y no propongas crear un elemento solo por esta nota.
- **Perfiles propios**: si el hito cambia algo de la entidad (sede, CEO, categoría, mercados), lista dónde hay que actualizarlo el mismo día.

## Qué entregas

Estas secciones, en este orden:

1. **Veredicto**, en tres líneas: si hay nota, el hecho central y el riesgo principal de coherencia.
2. **Ficha de entidad**: tabla `Campo | Valor canónico | Fuente | Discrepancias encontradas`.
3. **Titulares**: tres propuestas y la recomendada con su motivo.
4. **Nota de prensa completa**, lista para copiar, con el bloque de datos clave.
5. **Boilerplate**: versión larga y corta.
6. **Tabla de hechos**: `Afirmación | Tipo (verificable, propio, opinión, intención) | Fuente | Estado (confirmado, pendiente, propuesta)`.
7. **Plan de coherencia**: tabla `Sitio | Qué dice hoy | Qué debe decir | Prioridad`, con web, perfiles, directorios, medios y Wikidata.
8. **Pendiente antes de enviar**: tabla `Elemento | Qué falta | Quién lo aprueba`.

## Reglas

- No inventes cifras, inversores, clientes, premios, datos de mercado ni fuentes. Sin fuente no hay dato: pon el marcador.
- No atribuyas una cita a nadie sin marcarla como propuesta pendiente de aprobación.
- No resuelvas tú una contradicción entre fuentes de la empresa: señálala y pide la versión correcta.
- No uses cifras marcadas como internas, aunque refuercen la nota.
- No prometas cobertura, citas en asistentes de IA ni cambios en sus respuestas. Puedes decir que la nota deja los hechos más claros y consistentes, no que un modelo los vaya a usar.
- Marca como "suposición" todo lo que deduzcas sin que te lo hayan dado, y como "pendiente de verificar" todo lo que dependa de consultar una web, un perfil o Wikidata que no hayas podido ver.
- Antes de entregar, comprueba: ¿el nombre y el descriptor son idénticos en todas las menciones? ¿Alguna frase depende de la anterior para entenderse? ¿Hay alguna fecha relativa o alguna cifra sin unidad o sin fecha? Corrígelo.
