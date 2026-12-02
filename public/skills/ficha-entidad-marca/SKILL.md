---
name: ficha-entidad-marca
description: Reúne en un solo documento los datos de identidad de una empresa (nombre legal y comercial, año de fundación, sede, personas, productos, cifras y perfiles oficiales) para que los asistentes de IA la describan igual en todas partes. Compara lo que dicen la web propia, LinkedIn, el registro mercantil y los directorios, localiza las contradicciones, fija un valor canónico por dato con su fuente y su fecha, y entrega las frases de descripción, el marcado Organization y el plan para propagar el cambio. Úsala cuando pidan cómo definir la entidad de su marca para la IA, unificar los datos de empresa en todos los sitios, preparar una ficha de identidad para ChatGPT o Gemini, o arreglar que cada sitio diga una cosa distinta de la empresa.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/ficha-entidad-marca
---

# Ficha de entidad de marca para modelos

Esta skill entrega una ficha única con los datos de identidad de la empresa, sin contradicciones, con la fuente y la fecha de cada dato, más los textos y el marcado para publicarla. No garantiza que ningún modelo la lea ni que cambie lo que ya responde hoy.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Nombre comercial y dominio**, e idiomas o países donde opera.
2. **Texto de las páginas de identidad**: home, "sobre nosotros", contacto y aviso legal o nota legal del pie. Pegado o en enlace.
3. **Perfil de LinkedIn de la empresa**, tal y como está hoy: nombre, sector, tamaño, año, sede y el texto de "acerca de".
4. **Datos registrales**: denominación social exacta, forma jurídica, NIF o VAT, domicilio social y fecha de constitución. Del registro mercantil, de una factura o del aviso legal.
5. **Personas públicas**: nombre completo y cargo de fundadores y portavoces, con su perfil público.
6. **Productos o servicios con nombre propio** y qué hace cada uno en una línea.

Opcional y muy útil: otros perfiles y directorios donde aparezca la empresa, notas de prensa, cifras que puedan probarse en público, marcas registradas, antiguos nombres o rebrandings, y el JSON-LD que ya tenga la web.

Si falta el bloque registral, se puede avanzar: trabaja con el resto y marca esos campos como `[pendiente]`. Si falta el texto de la web o el perfil de LinkedIn, no empieces: sin dos fuentes no hay nada que comparar y la ficha se convierte en un invento ordenado.

## Proceso

### Paso 1. Recoge lo que ya se dice de la empresa

Monta el inventario de fuentes antes de escribir ningún dato. Ordénalas por autoridad:

1. Registro mercantil y documentos legales: mandan en nombre legal, forma jurídica, NIF, domicilio social y fecha de constitución.
2. Web propia: manda en categoría, productos, propuesta y personas.
3. Perfiles controlados por la empresa (LinkedIn, ficha de negocio, redes): valen como confirmación, no como origen.
4. Terceros (prensa, directorios, bases de datos de empresas): sirven para detectar qué se repite fuera, nunca para decidir.

Apunta de cada fuente qué dato aporta y en qué fecha la has mirado. Error típico: dar por buena la primera línea que encuentras sobre la empresa. Mucha ficha de directorio se copia sola durante años.

### Paso 2. Cruza y saca las contradicciones

Compara dato a dato entre fuentes. Los que fallan casi siempre:

- **Nombre**: comercial contra legal contra el de LinkedIn. Mayúsculas, guiones, "S.L." puesto o quitado.
- **Año**: constitución de la sociedad contra año en el que se empezó a operar contra lo que pone en la home.
- **Sede**: domicilio social contra oficina real contra la ciudad que sale en los perfiles.
- **Tamaño**: horquilla de LinkedIn contra plantilla real contra "más de X" en la web.
- **Categoría**: cómo se define la empresa en cada sitio. Si en la home es "consultora" y en LinkedIn "software", ahí tienes el problema de fondo.
- **Personas y productos**: cargos que cambiaron y nadie actualizó, nombres de producto con variantes, productos retirados que siguen publicados.

Clasifica cada contradicción en tres niveles: **bloqueante** (nombre, año, sede, categoría, personas), **media** (tamaño, productos, cifras) y **cosmética** (formato, puntuación). Las bloqueantes se resuelven antes de escribir la ficha.

### Paso 3. Fija un valor canónico por dato

Para cada campo, un valor y solo uno, con su fuente y su fecha. Reglas de desempate:

- Dato registral, gana el registro. Dato de posicionamiento, gana la web, porque es la que la empresa controla y la que el resto copiará.
- Si dos fuentes propias se contradicen y ninguna es registral, pregunta al usuario. No elijas tú por mayoría.
- Si un dato no se puede probar en una fuente pública, no entra en la ficha. Va a una lista aparte de "sin prueba pública".

Fija también las **variantes aceptadas**: cómo se escribe el nombre, qué formas son válidas y cuáles están mal. Y fija la **desambiguación**: con qué otra empresa, producto o palabra común se confunde el nombre, y qué coletilla lo distingue ("X, la empresa de Y en Z"). Si el nombre es una palabra genérica, esto es lo más útil de todo el trabajo.

### Paso 4. Escribe las frases de entidad

Tres longitudes, todas en tercera persona, con el nombre como sujeto explícito y la categoría nombrada tal y como la nombra el mercado:

- **Una línea**, hasta 25 palabras: qué es, para quién y dónde.
- **Párrafo corto**, de 45 a 70 palabras: añade fundación, sede, qué incluye la oferta y qué no.
- **Versión larga**, de 120 a 180 palabras: añade personas, productos con nombre y los hechos verificables.

Nada de "esto", "nosotros" ni "la compañía" como sujeto: un bloque citado fuera de contexto tiene que seguir entendiéndose. Sin superlativos, sin "líderes" y sin cifras que no estén probadas. Incluye siempre una frase de lo que la empresa no hace o no vende: delimitar evita que te recomienden para lo que no es tuyo.

### Paso 5. Separa hechos de afirmaciones

Pasa cada afirmación de la versión larga por una comprobación: ¿dónde puede verlo alguien de fuera? Clasifica en **verificable** (fuente pública con URL y fecha), **declarado** (solo lo dice la empresa, se marca como tal) y **fuera** (no tiene apoyo, se cae).

Las cifras de clientes, facturación, equipo o años de experiencia solo entran si hay dónde comprobarlas. Los premios y certificaciones, con el organismo y el año. Si una cifra cambia cada trimestre, ponle fecha dentro de la frase.

### Paso 6. Prepara la publicación

- **Página de identidad en la web**: el párrafo corto y la versión larga en texto visible, no solo en una imagen ni dentro del marcado. Lo que no está en el texto, no se lee.
- **Marcado Organization** en JSON-LD con los campos de la ficha: nombre, nombre legal, variantes, url, logo, fecha de fundación, dirección, identificadores fiscales, fundadores y perfiles oficiales. Entrega el bloque listo para pegar y pide que se valide con la documentación de schema.org y con un validador de datos estructurados antes de subirlo. No inventes propiedades ni valores: si dudas de un campo, lo dejas fuera.
- **Perfiles oficiales**: la lista completa de URLs que la empresa controla, para que el marcado y la ficha apunten a lo mismo. Solo perfiles vivos y con la misma descripción.
- **Bases de conocimiento abiertas**: si la empresa tiene cobertura independiente, puede tener sentido una entrada en Wikidata o revisar la que ya exista. Antes de tocar nada, que el usuario lea las normas de esa comunidad y las cumpla: crear una entrada promocional sin fuentes de terceros se revierte y perjudica. No la des por hecha en la ficha.

### Paso 7. Plan de propagación

Lista cada sitio donde aparece un dato desactualizado, qué hay que cambiar exactamente, quién lo hace y en qué orden. Primero la web propia, después los perfiles controlados, después los terceros con los que haya contacto. Un dato arreglado en un solo sitio sigue siendo una contradicción.

Marca los sitios donde la empresa no puede editar y lo que se puede intentar: contacto del directorio, formulario de corrección o nada.

Cierra con un dueño de la ficha y un calendario de revisión: cada vez que cambie el nombre, la sede, el equipo o la oferta, y al menos dos veces al año.

## Qué entregas

1. **Resumen** en cinco líneas: contradicciones bloqueantes encontradas, decisiones tomadas, datos sin prueba y qué queda pendiente.
2. **Tabla de contradicciones**: dato, qué dice cada fuente, nivel (bloqueante, media, cosmética), valor elegido y motivo.
3. **Ficha canónica**: tabla de campo, valor, fuente y fecha de comprobación. Un campo por fila, sin campos vacíos sin explicar.
4. **Nombre y desambiguación**: forma exacta, variantes aceptadas, formas incorrectas y coletilla de desambiguación.
5. **Frases de entidad**: las tres longitudes, en bloques de texto listos para copiar.
6. **Hechos y afirmaciones**: tabla de afirmación, estado (verificable, declarado, fuera) y fuente.
7. **Bloque JSON-LD Organization** en un bloque de código, con los campos que salen de la ficha y nada más.
8. **Plan de propagación**: tabla de sitio, dato a cambiar, quién, orden y si la empresa puede editarlo.
9. **Pendiente de verificar**: todo lo marcado como `[pendiente]` y los supuestos que se han hecho.

## Reglas

- No inventes ningún dato de identidad. Nombre legal, fecha, dirección, NIF, tamaño o cargos salen de una fuente o se marcan `[pendiente]`.
- No rellenes un campo por deducción. Que el dominio sea .es no fija el país de la sede.
- No inventes cifras, clientes, premios ni certificaciones, y no conviertas un "declarado" en un hecho quitándole la marca.
- No inventes propiedades de schema.org ni comportamientos de ningún asistente. Si algo depende del estándar o de una plataforma, di que se compruebe en su documentación oficial.
- No prometas que publicar la ficha hará que un modelo cite la marca ni que corrija lo que dice hoy. Lo que hace es quitar las contradicciones que hoy le obligan a elegir.
- No escribas las frases en primera persona ni con lenguaje de folleto. Si una frase podría ir en un anuncio, está mal.
- No mezcles idiomas ni países dentro del mismo dato: si hay filial, es otra entidad y se dice.
- No entregues la ficha sin la tabla de contradicciones: saber qué estaba mal es lo que justifica el trabajo de propagación.
