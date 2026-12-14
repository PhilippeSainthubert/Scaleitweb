---
title: "Plantilla de nota de prensa optimizada para IA: skill para GEO"
description: "Skill que convierte una ronda, un lanzamiento o un hito B2B en una nota de prensa con hechos fechados, citas atribuidas y boilerplate coherente para la IA."
nombre: "Nota de prensa pensada para modelos de IA"
tema: geo
pubDate: 2026-12-14
necesita:
  - "El hito y el material interno donde se cuenta"
  - "Datos publicables con su origen"
  - "Portavoces con cargo exacto y sus citas"
  - "Datos de la entidad: nombre, fundación, sede, web y perfiles"
  - "Opcional: notas anteriores y boilerplate actual"
entrega: "Una nota de prensa con bloque de datos clave y boilerplate canónico, la tabla de hechos con su fuente y el plan para que web, perfiles, medios y Wikidata digan lo mismo."
herramientas: ["Medios del sector", "Boilerplate de marca", "Wikidata"]
preguntas:
  - p: "¿En qué se diferencia una nota de prensa para IA de una normal?"
    r: "La estructura de medio es la misma. Cambia el rigor: nombre y descriptor de la empresa idénticos en todas las menciones, fechas absolutas, cifras con unidad y fecha de corte, frases que se entienden solas y un bloque de datos clave fácil de extraer."
  - p: "¿Publicar una nota de prensa hace que ChatGPT hable de mi empresa?"
    r: "No hay garantía. Una nota en tu web es una fuente propia; lo que más pesa suele ser que medios independientes recojan el hecho y que todas tus fuentes digan lo mismo. La skill trabaja esa coherencia, no promete menciones."
  - p: "¿Puedo usar la nota de prensa como referencia en Wikidata?"
    r: "Es una fuente propia, no independiente. La skill compara la nota con el elemento de Wikidata si existe, lista las discrepancias y te recuerda revisar las normas de Wikidata sobre conflicto de intereses antes de editar."
---

Una plantilla de nota de prensa optimizada para IA no es otra estructura: es la de siempre escrita con más rigor, para que un periodista y un modelo de lenguaje saquen exactamente los mismos hechos. Esta skill convierte un hito de tu empresa (una ronda, un lanzamiento, un fichaje, un acuerdo) en una nota con hechos fechados y atribuidos, citas que no inventan nada y un boilerplate idéntico al de tu web y tus perfiles.

Compensa cuando el hito cambia algo de cómo se describe tu empresa, o cuando ya has visto que los asistentes de IA dan datos viejos o contradictorios sobre ti y quieres que lo próximo que se publique no añada más ruido.

## Para qué sirve

Los asistentes de IA construyen lo que dicen de una empresa a partir de muchas fuentes: su web, sus perfiles, directorios, medios. Si cada fuente cuenta una versión distinta, el modelo mezcla. Y las notas de prensa suelen ser una de las peores: la empresa es "plataforma" en una, "consultora" en otra, la fecha de fundación cambia, las cifras dicen "más de 2 millones" sin decir de qué ni a qué fecha, y la mitad de las frases empiezan por "esto" o "la compañía".

Cuando se hace con un prompt suelto, el problema se agrava: el asistente rellena con datos plausibles, pone en boca del CEO una cita que nadie ha dicho o redacta un boilerplate nuevo que ya no coincide con el de LinkedIn. Esa nota se copia en medios y agregadores, y el error queda fijado con tu nombre.

La skill trata la nota como una fuente de datos, además de como una noticia. Cada afirmación tiene tipo, fuente y estado; cada frase se puede copiar sola sin perder el sentido; y el boilerplate es el mismo en todos los sitios. Si buscas la nota clásica con el correo para periodistas, la [skill de nota de prensa y kit para medios](/skills/nota-de-prensa-b2b) está centrada en eso.

## Cómo trabaja

1. **Separa hechos de opiniones.** Clasifica cada afirmación del material en hecho verificable, hecho propio, opinión o intención. Si no hay al menos un hecho con quién, qué, cuándo y una cifra o un nombre propio, te dice que no hay nota.
2. **Fija la entidad.** Nombre canónico, descriptor de categoría, cargos exactos y nombres de producto, comparados con tu web y tus notas anteriores. Si hay contradicciones, las señala y te pide la versión buena en lugar de elegir una.
3. **Redacta frases autocontenidas**: sujeto explícito, una afirmación por frase, fechas absolutas, cifras con unidad, periodo y origen.
4. **Monta la nota** con entradilla, cuerpo de más a menos importante y un bloque de datos clave, la parte más fácil de extraer y de comprobar.
5. **Citas atribuidas**, con los datos fuera de ellas y las propuestas marcadas como pendientes de aprobación.
6. **Boilerplate canónico** en versión larga y corta, con las cifras fechadas.
7. **Plan de coherencia**: qué cambiar en la web, los perfiles, los directorios, los medios del sector y Wikidata para que todo diga lo mismo.

El orden importa: si la entidad no está fijada antes de escribir, cada párrafo la describe de una forma distinta, y corregirlo después cuesta más que hacerlo al principio. Y el plan de coherencia va al final porque solo tiene sentido cuando el texto canónico ya está decidido. Para fijar esa ficha a fondo antes de cualquier nota, encaja la [ficha de entidad de marca para modelos](/skills/ficha-entidad-marca).

## Un ejemplo

```text
Usa la skill nota-de-prensa-para-modelos-ia. Hito: hemos
cerrado una ronda y nombramos nueva directora de operaciones.
Te pego el correo interno y la transcripción de lo que opina
el CEO. Se puede publicar el importe y el inversor principal,
no la valoración. Publicamos el día 20 sin embargo. Te paso
nuestra web, el LinkedIn de empresa, el boilerplate actual y
el enlace a nuestro elemento de Wikidata. Queremos llegar a
dos medios del sector logístico.
```

Con esto, la skill devuelve un veredicto breve, la ficha de entidad con las discrepancias que encuentre (por ejemplo, si la web y LinkedIn dan años de fundación distintos), tres titulares, la nota completa con su bloque de datos clave, el boilerplate en dos longitudes, la tabla de hechos con su fuente y estado, el plan de coherencia por sitio y la lista de lo que falta aprobar. Las citas que no estén en la transcripción saldrán marcadas como propuesta.

## Cuándo no usarla

- Si el hito no es un hecho (un cambio de logo, una "nueva etapa"), la skill te lo dirá. Mejor un post o un correo a clientes.
- No consigue cobertura: no tiene listas de periodistas ni sabe qué publica cada medio. Tampoco sabe qué fuentes lee cada asistente; para eso, revisa [los caminos para que una empresa B2B aparezca en ChatGPT](/blog/aparecer-en-chatgpt-b2b).
- No sustituye a una auditoría de cómo te describen hoy los asistentes. Si no sabes qué dicen de ti, empieza por ahí.
- Si el anuncio tiene implicaciones legales, bursátiles o regulatorias, el texto lo revisa alguien con criterio legal antes de salir.
