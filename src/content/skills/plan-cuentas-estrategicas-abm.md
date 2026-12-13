---
title: "Plan de cuenta ABM: plantilla y skill para una cuenta objetivo"
description: "Skill que convierte la web, las noticias y las notas del comercial sobre una cuenta objetivo en hipótesis, ángulos por persona y plan a seis semanas."
nombre: "Plan de cuenta estratégica para ABM"
tema: estrategia
pubDate: 2026-12-13
necesita:
  - "Nombre y web de la cuenta objetivo"
  - "Qué vendes y qué problema resuelves"
  - "Notas del comercial o del CRM sobre la cuenta"
  - "Personas identificadas con su cargo"
  - "Noticias recientes, si ya las tienes"
  - "Tiempo y canales disponibles para la cuenta"
entrega: "Un plan de cuenta de dos páginas: ficha de hechos con fuente, hipótesis de prioridades con su fuerza, ángulo de entrada por persona, huecos del comité y acciones de las próximas seis semanas con responsable."
herramientas: ["Web de la cuenta", "Notas de CRM", "Noticias y notas de prensa", "LinkedIn"]
preguntas:
  - p: "¿En qué se diferencia de un account plan?"
    r: "El account plan trabaja con una cuenta que ya es cliente: facturación, riesgos de perderla y expansión. Este plan es para entrar en una cuenta que todavía no te compra, así que parte de información pública y de hipótesis que hay que validar."
  - p: "¿Qué pasa si no tengo ninguna nota interna de la cuenta?"
    r: "La skill trabaja igual y asume relación cero. El plan se apoya solo en fuentes públicas y la primera fase se centra en encontrar a las personas que faltan y en calentar la cuenta antes del primer contacto."
  - p: "¿Por qué hipótesis y no prioridades directamente?"
    r: "Porque desde fuera no sabes qué le preocupa a una empresa, solo lo intuyes. Escribirlo como hipótesis, con su evidencia y la señal que la confirmaría, evita que el equipo venda sobre una suposición como si fuera un hecho."
---

Un plan de cuenta ABM es el documento que dice qué le preocupa probablemente a una empresa objetivo, cómo entrar por cada persona de su comité y qué hace cada equipo las próximas semanas. Esta skill lo monta a partir de la web de la cuenta, sus noticias públicas de los últimos meses y las notas internas del comercial, y lo devuelve en una plantilla fija de dos páginas.

Compensa cuando tienes una lista corta de cuentas que te importan de verdad y quieres que marketing y ventas trabajen cada una con la misma historia, en lugar de que cada uno escriba por su lado.

## Para qué sirve

El fallo habitual en ABM no es la falta de datos sobre la cuenta, es que nadie los convierte en decisiones. El comercial tiene notas de una llamada de hace un año, marketing tiene la lista de empresas para los anuncios y alguien ha leído una noticia sobre una financiación. Cada pieza se usa por separado y el mensaje que recibe la cuenta cambia según quién lo escriba.

Con un prompt suelto pasa otra cosa: el asistente rellena la plantilla con lo que "suele" preocupar a una empresa del sector, inventa prioridades que suenan bien y propone hablar con el director general porque es el cargo más alto. El resultado parece un plan y no aguanta la primera conversación.

Lo que casi nunca se escribe es lo que todavía no sabes: qué papeles del comité no tienen nombre, qué hipótesis se apoyan en una sola fuente y qué señal te diría que la cuenta no está en momento de comprar. Si aún no tienes claro qué cuentas merecen este trabajo, antes conviene revisar [cómo definir tu ICP en B2B sin inventártelo](/blog/definir-icp-b2b).

## Cómo trabaja

El orden va de lo comprobable a lo que hay que validar, para que cada ángulo de entrada tenga algo debajo.

Primero reúne una ficha de hechos con fuente y fecha: actividad, mercados, cambios recientes, vacantes, nombramientos. Sin interpretar. Después formula entre tres y cinco hipótesis de prioridades, cada una con su evidencia, una fuerza (fuerte, media o débil según cuántas fuentes independientes la sostienen) y la señal que la confirmaría. Las cruza con lo que vendes, y si ninguna conecta, lo dice.

Luego mapea a las personas conocidas con su papel probable en la compra y deja a la vista los huecos, sin inventar nombres. Con eso define el ángulo de entrada de cada persona: qué le preocupa, con qué idea concreta abrir, qué prueba la respalda, quién lo mueve y qué argumento evitar. Todos los ángulos tienen que contar la misma historia desde lados distintos.

El cierre es un plan de seis semanas con un máximo de ocho acciones, responsable y criterio de hecho, más las señales que hacen avanzar o parar el plan. Un plan con veinte acciones para una sola cuenta no se ejecuta.

## Un ejemplo

```text
Usa la skill de plan de cuenta estratégica para ABM.

Cuenta objetivo: una cadena de clínicas dentales con
presencia en varias comunidades. Web: [url].

Vendemos un software de agenda y recordatorios para
clínicas con varias sedes.

Notas del CRM: hace un año hablamos con la responsable
de operaciones de una sede, dijo que lo verían "más
adelante". No hay más contactos.

He visto en LinkedIn a su director de operaciones y a
una persona de sistemas. Marketing puede lanzar anuncios
a una lista de empresas y tenemos un comercial con unas
tres horas a la semana para esta cuenta.
```

Devuelve la ficha de hechos con la fuente de cada dato, las hipótesis de prioridades con su fuerza y cómo validarlas, una tabla con el ángulo de entrada para operaciones, sistemas y el papel económico que falta por identificar, y el plan de seis semanas empezando por reactivar el contacto previo. Todo lo que no sale de una fuente queda en "pendiente de verificar". Si antes del primer contacto quieres ampliar la investigación, encaja la [skill para detectar señales de compra en una cuenta](/skills/senales-de-compra), y cuando consigas la reunión, la de [preparación de reunión comercial B2B](/skills/preparacion-reunion-comercial-b2b).

## Cuándo no usarla

Si la cuenta ya es cliente, el trabajo es otro: facturación, riesgo de perderla y expansión. Para eso está el account plan de cuenta estratégica, no este.

Tampoco tiene sentido para listas largas. Este plan pide leer la web, las noticias y las notas de cada cuenta, y hacerlo para doscientas empresas produce doscientos documentos genéricos. Para volumen funciona mejor una secuencia por segmento con personalización ligera.

Y si la empresa apenas publica nada y no hay notas internas, el plan saldrá lleno de hipótesis débiles. La skill lo marcará así, pero en ese caso lo honesto es empezar por conseguir una primera conversación de diagnóstico y rehacer el plan después.
