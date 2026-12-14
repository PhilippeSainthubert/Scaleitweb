---
title: "Cómo automatizar la creación de contenido con IA: skill de agentes"
description: "Skill para automatizar la creación de contenido con IA: divide la producción en agentes encadenados, con sus contratos y la revisión humana."
nombre: "Pipeline de contenido con agentes encadenados"
tema: agentes
pubDate: 2026-12-14
necesita:
  - "Qué piezas quieres producir y cuántas al mes"
  - "Cómo se hace hoy el contenido, paso a paso y quién hace cada cosa"
  - "Dónde se atasca o falla hoy"
  - "Las fuentes disponibles: guía de tono, casos, datos propios, transcripciones"
  - "Orquestador, herramienta de revisión y CMS que usas"
  - "Quién revisa y cuánto tiempo tiene a la semana"
entrega: "El diseño del pipeline: cadena de agentes con el contrato de entrada y salida de cada uno, puntos de revisión humana con su carga, estados de la pieza, orquestación y un plan de prueba antes de activarlo."
herramientas: ["n8n", "Make", "Google Docs", "CMS"]
preguntas:
  - p: "¿Se puede automatizar la creación de contenido con IA sin que nadie revise?"
    r: "Se puede, pero esta skill no lo diseña así. La revisión del brief y la revisión final antes de publicar son fijas, porque un dato inventado o un ángulo equivocado publicado con tu marca cuesta más que el tiempo que ahorras."
  - p: "¿Por qué varios agentes y no un solo prompt que lo haga todo?"
    r: "Porque con un solo prompt no sabes en qué parte falla. Con agentes separados y contratos fijos ves si el problema está en la investigación, en el brief o en la redacción, y corriges solo ese paso."
  - p: "¿Hace falta n8n o Make para usarla?"
    r: "No. El diseño sirve igual si lanzas cada agente a mano, y de hecho la skill recomienda probar la cadena así con unos pocos temas antes de automatizar el encadenado."
  - p: "¿Qué es el contrato de un agente?"
    r: "La definición de qué campos recibe, qué formato devuelve, qué campos son obligatorios y qué hace si le falta alguno. Es lo que permite que el siguiente agente trabaje sin adivinar."
---

Esta skill diseña un pipeline para automatizar la creación de contenido con IA dividiendo el trabajo en agentes especializados que se pasan la pieza en cadena: uno investiga, otro fija el brief, otro redacta, otro verifica y edita, otro adapta a cada canal y el último deja el borrador en el CMS. Para cada agente define qué recibe, qué devuelve y qué hace si le falta algo, y marca dónde tiene que revisar una persona antes de seguir.

Compensa cuando produces un volumen constante de piezas parecidas (artículos, posts, newsletter) y el tiempo se va en tareas que la IA hace bien, como ordenar fuentes, estructurar y sacar un primer borrador. Si publicas dos piezas al mes, probablemente te basta con un buen prompt.

## Para qué sirve

Lo habitual cuando alguien automatiza contenido con un prompt suelto es un único paso gigante: "escribe un artículo sobre X con nuestro tono". Sale un texto correcto en apariencia, con cifras que nadie sabe de dónde salen, un ángulo genérico y un tono que se parece a todos. Cuando algo falla, no hay forma de saber si fue la investigación, la estructura o la redacción, así que se retoca el prompt a ciegas.

El otro fallo frecuente está en la revisión. O no la hay y se publica lo que sale, o se revisa todo al final, cuando cambiar el ángulo significa rehacer la pieza entera. Y en las automatizaciones montadas deprisa en n8n o Make, los pasos se pasan "todo el contexto anterior" sin formato fijo, así que un cambio en un agente rompe el siguiente sin avisar.

## Cómo trabaja

Primero decide si el pipeline compensa. Si el cuello de botella es la falta de ideas propias o de datos, una cadena de agentes solo produce más texto intercambiable, y la skill lo dice antes de diseñar nada.

Después corta el proceso en agentes con una regla: un agente, un trabajo con una salida comprobable. Corta donde cambia el tipo de trabajo o las fuentes, y fusiona pasos que siempre van juntos sin revisión entre medias, porque cada salto pierde contexto.

El tercer paso son los contratos: campos de entrada con su origen, formato fijo de salida, campos obligatorios, criterio de aceptación y lo que el agente tiene prohibido. Por toda la cadena viajan un identificador de pieza, las fuentes aprobadas y un registro de afirmaciones con la fuente de cada dato, que es lo que el agente verificador usa para comprobar.

Luego coloca la revisión humana donde un error es caro: después del brief, porque ahí cambiar el ángulo cuesta minutos, y antes de publicar, siempre. Calcula la carga de revisión con tu volumen y el tiempo real del revisor. Si no cuadra, recorta volumen, no revisión. Para la revisión final encaja con la [skill de control de calidad de salidas de IA](/skills/revision-de-salidas-antes-de-publicar).

Termina con los estados de cada pieza, cómo se orquesta y un plan de prueba con la cadena en manual antes de encadenarla. Ese orden existe porque automatizar un proceso que todavía da piezas malas solo las produce más rápido.

## Un ejemplo

```text
Usa la skill de pipeline de contenido con agentes encadenados.

Queremos producir 8 artículos de blog al mes y sacar de cada
uno 3 posts de LinkedIn. Hoy un consultor graba una nota de voz,
una redactora escribe, el director revisa y alguien lo sube a
WordPress. El atasco es la revisión: el director tarda semanas
y corrige el enfoque cuando el artículo ya está escrito.

Tenemos guía de tono, 12 casos documentados y transcripciones
de webinars. Usamos n8n, revisamos en Google Docs y el director
puede dedicar unas 3 horas a la semana.
```

Devuelve un veredicto sobre si compensa, el diagrama de la cadena con los puntos de revisión, la tabla de agentes con entrada, salida y criterio de aceptación, el contrato detallado de cada uno, la tabla de revisiones con la carga mensual calculada sobre las 3 horas del director, los estados de la pieza, cómo orquestarlo en n8n y el plan para probarlo con unos pocos temas antes de activarlo. Lo que no se pudo confirmar queda en una lista aparte.

## Cuándo no usarla

No escribe las piezas ni define el tono. Si lo que te falta es un redactor que suene a tu marca, empieza por el [agente redactor con el tono de la marca](/skills/agente-redactor-con-tono-de-marca) y luego lo encajas como un paso de la cadena.

No monta los flujos en la herramienta ni da nombres de nodos o módulos: describe qué hace cada paso y tú lo implementas. Si aún dudas entre plataforma visual o código, mira [n8n, Make o código](/blog/n8n-make-o-codigo).

Y no sirve si nadie tiene tiempo para revisar. Un pipeline sin revisión humana publica errores con tu firma, y la skill no lo diseña sin ella.
