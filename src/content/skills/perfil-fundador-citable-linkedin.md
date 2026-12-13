---
title: "Cómo aparecer en ChatGPT como experto de tu sector: skill"
description: "Skill que convierte el LinkedIn, las bios y los posts de un fundador o portavoz en una identidad de experto coherente y verificable que la IA pueda citar."
nombre: "Perfil de fundador citable por la IA"
tema: geo
pubDate: 2026-12-13
necesita:
  - "Nombre completo y cargo actual de la persona"
  - "Texto de su perfil de LinkedIn: titular, Acerca de, experiencia"
  - "Bios que existan: About de la web, firmas de autor, ponencias, prensa"
  - "Entre 10 y 30 publicaciones recientes con fecha"
  - "Qué vende la empresa y a quién, en una frase"
entrega: "Una especialidad acotada, el inventario de pruebas de autoridad clasificadas, la tabla de contradicciones entre perfiles, bios canónicas en tres longitudes, los cambios por perfil, el JSON-LD Person y un plan de pruebas públicas a 90 días."
herramientas: ["LinkedIn", "Bios públicas", "About del sitio", "Schema.org"]
preguntas:
  - p: "¿Cómo consigo que ChatGPT me mencione como experto de mi sector?"
    r: "Nadie lo puede garantizar. Lo que sí está en tu mano es que tu especialidad sea concreta, que todos tus perfiles digan lo mismo y que haya pruebas públicas con tu nombre ligadas a ese tema fuera de tu propio LinkedIn. Esta skill ordena esas tres cosas."
  - p: "¿Sirve para cualquier persona del equipo o solo para el fundador?"
    r: "Sirve para cualquier portavoz que vaya a firmar contenido o hablar en nombre de la empresa: CEO, director técnico, responsable de producto. Lo que pide es que esa persona tenga algo publicado y algún hecho comprobable sobre su trabajo."
  - p: "¿Qué diferencia hay con optimizar el perfil de LinkedIn para vender?"
    r: "Optimizar para vender escribe pensando en el cliente que visita tu perfil. Esta skill escribe pensando en que tu identidad sea la misma en todas partes y en que cada afirmación de autoridad tenga una fuente que otro pueda abrir."
---

Esta skill convierte el perfil de LinkedIn, las bios y las publicaciones de un fundador o portavoz en una identidad de experto que los asistentes de IA puedan reconocer y citar. Si te preguntas cómo aparecer en ChatGPT como experto de tu sector, la respuesta corta es: una especialidad concreta, perfiles que no se contradigan y pruebas públicas con tu nombre fuera de tus propios canales, y eso es lo que la skill deja ordenado.

Compensa cuando la empresa ya tiene a alguien que publica y da la cara, pero su LinkedIn, la página de equipo y las bios de eventos cuentan versiones distintas, o cuando esa persona habla de todo y no se la asocia a nada.

## Para qué sirve

Un asistente que responde "quién sabe de esto en España" necesita poder ligar un nombre a un tema con algo más que la palabra del interesado. El problema habitual no es la falta de presencia, es la dispersión: el titular de LinkedIn dice una cosa, la web otra, la bio de la última ponencia es de hace tres años y la empresa que aparece como actual ya no lo es. Encima, las afirmaciones de autoridad son adjetivos: "referente", "experto reconocido", "líder de opinión", sin quién lo reconoce.

A mano suele salir mal por tres sitios. Se reescribe el LinkedIn y se olvida el resto, así que la contradicción sigue viva fuera. Se elige una especialidad por aspiración, sin mirar sobre qué ha publicado de verdad la persona. Y se suben las cifras para sonar más sólido, con lo que la bio queda menos creíble justo para quien la contrasta.

Con un prompt suelto es peor: el asistente devuelve una bio brillante con logros deducidos o inventados, y eso es exactamente lo que no quieres que se repita por internet con tu nombre.

## Cómo trabaja

Empieza por acotar la especialidad, porque todo lo demás se escribe alrededor de ella. Cruza lo que vende la empresa, el tema sobre el que la persona ya ha publicado más y aquello de lo que tiene pruebas. Si lo que quiere y lo que muestra su huella no coinciden, lo dice.

Después inventaría cada afirmación de autoridad y la clasifica en verificable, declarada o inflada. Las verificables se refuerzan, las declaradas se mantienen si son ciertas sin disfrazarlas, y las infladas se quitan o se cambian por el hecho que las sostiene.

Con eso claro, compara dato a dato LinkedIn, la web, las firmas de autor y las bios de terceros, y separa las contradicciones bloqueantes (nombre, cargo, empresa, especialidad) de las cosméticas. Solo entonces escribe las bios canónicas en tres longitudes, los cambios por perfil y el marcado `Person` para la página de autor.

Cierra con un plan de 90 días de acciones que dejan rastro público ligado al tema, porque lo que hace citable a alguien está sobre todo fuera de su perfil. Es el mismo razonamiento que la [ficha de entidad de marca](/skills/ficha-entidad-marca), aplicado a una persona en vez de a la empresa.

## Un ejemplo

```text
Usa la skill de perfil de fundador citable por la IA.

Es para nuestra CEO. La empresa vende software de planificación
de turnos para cadenas de hostelería en España.

Te pego su titular y Acerca de de LinkedIn, la bio de la página
de equipo, la de un congreso del año pasado y 20 posts recientes
con su fecha. Tiene dos artículos firmados en medios del sector,
te paso los enlaces.
```

Devuelve un diagnóstico breve con la especialidad recomendada y si coincide con lo que ya publica, la tabla de pruebas con lo que se sostiene y lo que sobra, la tabla de contradicciones entre perfiles, tres bios listas para copiar, el texto nuevo de cada perfil, el JSON-LD para la página de autor y un calendario de acciones con el tema y la prueba que deja cada una. Lo que no pudo comprobar va en una lista aparte.

## Cuándo no usarla

No mide si la IA ya te menciona: para eso está [la auditoría de menciones de marca en IA](/skills/auditoria-menciones-ia-marca), y conviene hacerla antes para tener línea base. Tampoco sustituye el trabajo de que la empresa aparezca en las fuentes que se citan; el mapa general está en [cómo puede una empresa B2B aparecer en ChatGPT](/blog/aparecer-en-chatgpt-b2b).

No la uses si la persona no ha publicado nada ni tiene ningún hecho comprobable: saldrá una bio limpia y un plan, pero no hay identidad de experto que ordenar todavía. Y no esperes un efecto rápido ni medible a la semana: el resultado es que, cuando alguien busque quién sabe de ese tema, encuentre una sola versión de esa persona y pruebas que la respalden.
