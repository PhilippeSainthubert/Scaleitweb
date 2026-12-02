---
title: "Skill para definir la entidad de tu marca para la IA"
description: "Cómo definir la entidad de tu marca para la IA: una skill que cruza web, LinkedIn y registro, resuelve las contradicciones y fija una ficha única."
nombre: "Ficha de entidad de marca para modelos"
tema: geo
pubDate: 2026-12-02
necesita:
  - "Nombre comercial, dominio y países donde operas"
  - "Texto de home, sobre nosotros, contacto y aviso legal"
  - "Perfil de LinkedIn de la empresa tal y como está hoy"
  - "Datos registrales: denominación social, NIF, domicilio y fecha de constitución"
  - "Fundadores y portavoces con su cargo, y los productos con nombre propio"
entrega: "Una ficha canónica con un valor por dato, su fuente y su fecha, la tabla de contradicciones que había entre tus fuentes, las frases de descripción en tres longitudes, el bloque JSON-LD de Organization y el plan para propagar el cambio sitio por sitio."
herramientas: ["Web propia", "LinkedIn", "Registro mercantil", "Wikidata", "Schema.org"]
preguntas:
  - p: "¿Qué es la entidad de una marca para la IA?"
    r: "Es el conjunto de datos que identifican a tu empresa de forma inequívoca: nombre legal y comercial, fundación, sede, personas, productos y perfiles oficiales. Cuando esos datos coinciden en todas las fuentes, un modelo puede describirte sin elegir entre versiones; cuando se contradicen, elige una y no sueles poder saber cuál."
  - p: "¿Esto hace que ChatGPT hable bien de mi marca?"
    r: "No. Quita las contradicciones que hoy le obligan a decidir por su cuenta y deja escrito en tu web lo que quieres que se cite. Que un modelo lo lea y lo use no te lo puede garantizar nadie, y conviene desconfiar de quien lo prometa."
  - p: "¿Hace falta crear una entrada en Wikidata?"
    r: "Solo si la empresa tiene cobertura independiente que lo sostenga, y siguiendo las normas de esa comunidad. Crear una entrada promocional sin fuentes de terceros se acaba revirtiendo, así que la skill lo plantea como una opción a valorar, no como un paso obligatorio."
  - p: "¿Cada cuánto hay que revisar la ficha?"
    r: "Cada vez que cambie el nombre, la sede, el equipo, la oferta o una cifra pública, y al menos dos veces al año. La ficha sirve mientras siga siendo cierta: una desactualizada reintroduce justo el problema que vino a resolver."
---

Esta skill reúne los datos de identidad de tu empresa en un solo documento sin contradicciones, para que los asistentes de IA la describan igual en todas partes. Cruza lo que dicen tu web, tu LinkedIn, tus datos registrales y los directorios donde apareces, saca a la luz dónde se contradicen, fija un valor canónico por dato con su fuente y su fecha, y entrega los textos y el marcado para publicarlo.

Compensa cuando ya has comprobado que la IA te menciona mal, te confunde con otra empresa o se inventa a qué te dedicas, y cuando llevas años acumulando fichas, perfiles y notas de prensa que nadie ha vuelto a tocar.

## Para qué sirve

El problema no suele ser que no haya información sobre tu empresa, sino que hay demasiadas versiones. La home dice que sois una consultora, LinkedIn dice software, el aviso legal tiene una razón social que no se parece al nombre comercial, el año de fundación cambia según dónde mires y en dos directorios sigue la dirección de hace tres oficinas. Un modelo que se encuentra eso tiene que elegir, y elige sin avisarte.

Hecho a mano falla por tres sitios. El primero es que se arregla la web y se deja todo lo demás, con lo que la contradicción sigue viva fuera. El segundo es que se aprovecha para redondear: "más de 50 clientes", "referentes del sector", cifras que nadie puede comprobar y que no aguantan una pregunta. Y el tercero es que no queda registro de qué se decidió ni por qué, así que el siguiente que escriba una bio vuelve a inventarse el año.

Con un prompt suelto es peor todavía: el asistente te devuelve una ficha preciosa con campos rellenados por deducción, y lo deducido se publica como si fuera un dato registral.

## Cómo trabaja

El orden importa porque cada paso depende de haber cerrado el anterior.

Primero recoge las fuentes y las ordena por autoridad: lo registral manda en nombre legal, fecha y domicilio; tu web manda en categoría, productos y personas; los perfiles confirman; los terceros solo sirven para ver qué se repite fuera.

Después cruza dato a dato y clasifica cada discrepancia en bloqueante, media o cosmética. Las bloqueantes (nombre, año, sede, categoría, personas) se resuelven antes de escribir nada, porque son las que hacen que dos respuestas sobre ti sean incompatibles.

Luego fija el valor canónico de cada campo con su fuente y su fecha, y añade dos cosas que casi nadie documenta: las variantes de nombre aceptadas y la desambiguación, es decir, con qué otra empresa o palabra común te confunden y qué coletilla te distingue.

Solo entonces escribe las frases de entidad, en tres longitudes, en tercera persona y con el nombre como sujeto explícito, incluyendo siempre una frase de lo que no hacéis. Cada afirmación pasa por una última criba: verificable con fuente pública, declarado y marcado como tal, o fuera.

Y cierra con lo que convierte el documento en un cambio real: el marcado Organization, la lista de perfiles oficiales y el plan de propagación sitio por sitio, con quién lo cambia y en qué orden.

## Un ejemplo

```text
Usa la skill de ficha de entidad de marca para modelos.

Somos ejemplo.com, vendemos software de gestión de almacén a
empresas industriales en España y Portugal. Te pego el texto de
la home, el de "sobre nosotros" y el aviso legal, y el "acerca de"
de nuestro LinkedIn.

Del registro: la razón social y la fecha de constitución las tengo,
el domicilio social te lo confirmo mañana.
```

Lo que devuelve es el resumen de contradicciones bloqueantes, la tabla de qué dice cada fuente sobre cada dato con el valor elegido y el motivo, la ficha canónica campo a campo con fuente y fecha, las variantes de nombre, las tres frases listas para copiar, la tabla de hechos y afirmaciones, el JSON-LD para pegar y validar, y el plan de propagación con lo que podéis editar y lo que no.

## Cuándo no usarla

No sirve para medir si la IA te menciona: eso va antes y es otro trabajo, el de [auditar las menciones de tu marca en IA](/skills/auditoria-menciones-ia-marca). Esta skill es lo que haces después, cuando ya sabes que lo que se dice de ti no cuadra.

Tampoco arregla que tu web no responda las preguntas de tu comprador. Si el diagnóstico es ese, el trabajo está en el contenido y en los sitios donde la IA se informa: [cómo aparecer en ChatGPT siendo una empresa B2B](/blog/aparecer-en-chatgpt-b2b). Y si lo que quieres es facilitar la lectura del sitio entero, eso es otro fichero: [generar el llms.txt](/skills/generar-llms-txt).

No la uses si no puedes conseguir los datos registrales ni el texto de la web: con una sola fuente no hay nada que cruzar y la ficha se queda en una bio bien escrita. Y no la uses esperando un efecto medible a la semana. Lo que consigue es que, el día que alguien te lea, no tenga que elegir entre dos versiones tuyas.
