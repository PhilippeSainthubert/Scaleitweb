---
name: perfil-fundador-citable-linkedin
description: Construye la identidad de experto de un fundador o portavoz B2B a partir de su perfil de LinkedIn, sus bios públicas, la página About de la web y sus publicaciones, para que los asistentes de IA (ChatGPT, Perplexity, Gemini, AI Overviews) puedan reconocerlo y citarlo como autoridad en un tema concreto. Acota la especialidad, inventaría las pruebas verificables, detecta contradicciones entre fuentes y entrega bios canónicas, cambios por perfil, marcado Person y un plan de publicaciones. Úsala cuando pidan cómo aparecer en ChatGPT como experto de su sector, convertir al fundador en referente citable, unificar la bio del CEO, preparar la página de autor o reforzar la marca personal de un portavoz para la IA.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/perfil-fundador-citable-linkedin
---

# Perfil de fundador citable por la IA

Esta skill entrega una identidad de experto coherente y comprobable para una persona concreta: especialidad acotada, bios canónicas, cambios en cada perfil y plan de pruebas públicas. No escribe los posts ni garantiza que ningún modelo vaya a citar a nadie: quita los motivos por los que hoy no puede hacerlo.

## Qué necesitas antes de empezar

Pide todo en un solo mensaje:

1. Nombre completo de la persona, tal y como quiere aparecer, y su cargo actual.
2. Texto de su perfil de LinkedIn: titular, Acerca de, experiencia y formación. Que lo pegue; no basta el enlace si no puedes abrirlo.
3. Bios que existan fuera: página About o equipo de la web, firmas de autor, ponencias, podcasts, notas de prensa.
4. Entre 10 y 30 publicaciones recientes (posts, artículos, charlas), con fecha.
5. Qué vende la empresa y a quién, en una frase.

Opcional y muy útil: menciones en medios o webs de terceros con su URL, libros, estudios o datos propios publicados, premios con quién los concede, y las preguntas que los clientes le hacen a esa persona.

Si falta el perfil de LinkedIn o las publicaciones, trabaja con lo que haya y dilo al principio: sin publicaciones no se puede medir en qué tema ya tiene huella, y la especialidad quedará como hipótesis. Si no tienes búsqueda web, marca como "pendiente de verificar" todo lo que dependa de ver qué se dice de la persona fuera de sus propios perfiles.

## Proceso

### Paso 1. Acotar la especialidad

Un modelo cita a alguien como experto en algo, no como experto en general. "Experto en transformación digital" no distingue a nadie. Formula la especialidad como tema más contexto: "logística de última milla para distribución alimentaria en España" se puede atribuir; "innovación" no.

Para decidirla, cruza tres cosas: lo que vende la empresa, aquello sobre lo que la persona ya ha publicado más (cuenta publicaciones por tema) y aquello de lo que tiene pruebas. Si el tema que quiere y el tema en el que publica no coinciden, dilo: la huella pública manda sobre el deseo, y cambiarla lleva meses.

Propón una especialidad principal y como máximo dos secundarias. Si la persona aparece hablando de cinco temas sin relación, ese es el primer hallazgo.

### Paso 2. Inventario de pruebas

Lista cada afirmación de autoridad que aparece en sus perfiles y clasifícala:

- **Verificable**: tiene una fuente pública que un tercero puede abrir (artículo en un medio, ponencia en el programa de un evento, publicación con su nombre, registro).
- **Declarada**: solo la dice la propia persona ("15 años en el sector", "más de 200 proyectos"). Se puede mantener si es cierta, pero no suma como prueba.
- **Inflada o vaga**: "referente", "líder de opinión", "top voice", "experto reconocido" sin quién lo reconoce. Se elimina o se sustituye por el hecho que la sostenga.

El error típico es confundir cantidad con prueba. Tres menciones verificables en el tema acotado pesan más que una bio con veinte adjetivos.

### Paso 3. Coherencia entre fuentes

Monta una tabla dato a dato: nombre (con y sin segundo apellido, con o sin tilde), cargo, empresa, fecha de fundación, trayectoria previa, formación, especialidad y ciudad. Compara LinkedIn, web, firmas de autor y bios de terceros.

Clasifica cada discrepancia:

- **Bloqueante**: nombre escrito de formas distintas, cargo distinto, empresa antigua como actual, especialidad contradictoria. Dos versiones de la misma persona obligan a elegir, o hacen pensar que son dos personas.
- **Media**: fechas que no cuadran, cifras que cambian según la bio.
- **Cosmética**: orden, tono, longitud.

Si hay homónimos conocidos (otra persona con el mismo nombre en un sector cercano), anótalo y define la coletilla que la distingue, por ejemplo cargo más empresa.

### Paso 4. Bios canónicas

Escribe la bio en tercera persona y en tres longitudes:

- **Una línea** (hasta 25 palabras): nombre, cargo, empresa, especialidad.
- **Corta** (50 a 70 palabras): para firmas de autor, ponencias y prensa.
- **Larga** (120 a 180 palabras): para la página About o de autor.

Reglas: el nombre completo como sujeto de la primera frase, la especialidad formulada igual que en el paso 1, solo hechos verificables o declarados y ciertos, y al menos una frase concreta sobre qué ha hecho, no sobre qué es. Nada de adjetivos de autoridad. Si un dato es declarado, la bio no lo disfraza de reconocimiento externo.

### Paso 5. Cambios por perfil

Para LinkedIn, la página de equipo o About, las firmas de autor del blog y cada bio de terceros que la persona pueda pedir que cambien, indica qué texto actual se sustituye y por cuál. En LinkedIn, el titular y el Acerca de deben repetir la especialidad con las mismas palabras que la web; la sección de destacados, si existe en su perfil, debe enlazar a las pruebas verificables del paso 2. No des nombres de menús ni límites de caracteres: que el usuario compruebe lo que su perfil le deja editar.

Para la web, propón una página de autor o de persona propia, con la bio larga, foto, enlaces a sus perfiles oficiales y la lista de piezas que firma. Añade un bloque JSON-LD de tipo `Person` con `name`, `jobTitle`, `worksFor`, `knowsAbout` (la especialidad y las secundarias), `sameAs` (solo perfiles que sean suyos y estén activos) y `url`. Pide al usuario que lo valide con el validador de schema.org antes de publicarlo.

### Paso 6. Plan de pruebas públicas

Lo que hace citable a alguien está sobre todo fuera de su perfil. Propón un plan de 90 días con entre 6 y 10 acciones, cada una con tipo, tema, dónde se publica y qué prueba deja:

- Publicaciones propias sobre la especialidad con datos, casos u opiniones que solo esa persona puede dar. Una de cada tres, como mínimo, con algo que no esté ya en internet.
- Firmas o colaboraciones en medios y blogs del sector.
- Participación en podcasts, eventos o paneles cuyo programa publique su nombre y tema.
- Respuestas firmadas en las fuentes que los asistentes ya citan para el tema, si el usuario las conoce.

Descarta acciones que no dejen rastro público con su nombre ligado al tema. Un post sin tema claro no suma a la especialidad aunque tenga alcance.

## Qué entregas

Devuelve estas secciones, en este orden:

1. **Diagnóstico** en cinco líneas: especialidad recomendada, si coincide con su huella actual, número de pruebas verificables, contradicciones bloqueantes y la acción más urgente.
2. **Especialidad**: principal y secundarias, con el recuento de publicaciones por tema que la justifica.
3. **Inventario de pruebas**: tabla con columnas Afirmación | Dónde aparece | Tipo (verificable, declarada, inflada) | Fuente o URL | Qué hacer.
4. **Tabla de coherencia**: Dato | LinkedIn | Web | Otras bios | Valor canónico | Gravedad.
5. **Bios canónicas** en las tres longitudes, listas para copiar.
6. **Cambios por perfil**: Perfil | Texto actual | Texto nuevo | Quién lo cambia.
7. **JSON-LD Person** listo para pegar.
8. **Plan de 90 días**: Semana | Acción | Tema | Dónde | Prueba que deja.
9. **Pendiente de verificar**: todo lo que no se pudo comprobar.

## Reglas

- No inventes cargos, cifras, premios, medios, clientes ni años. Si un dato falta, el campo queda vacío y va a "Pendiente de verificar".
- No conviertas lo declarado en reconocimiento externo. "Ha trabajado con más de 50 empresas" no pasa a "reconocido por más de 50 empresas".
- Marca toda suposición con "(supuesto)" y toda deducción con su origen, por ejemplo "(deducido de las publicaciones)".
- No prometas apariciones en ChatGPT ni en ningún asistente. Lo que entregas reduce contradicciones y aumenta pruebas; si un modelo cita o no a alguien no depende solo de eso.
- No incluyas en `sameAs` perfiles abandonados, ajenos o que la persona no controle.
- No propongas tácticas para fabricar autoridad: reseñas compradas, menciones pagadas sin marcar, premios de pago presentados como independientes o perfiles de terceros creados por la propia persona.
- Si la especialidad que pide el usuario no la sostienen sus pruebas, dilo con claridad y propón la que sí se sostiene.
