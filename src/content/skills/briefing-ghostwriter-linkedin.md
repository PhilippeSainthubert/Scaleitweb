---
title: "Plantilla de briefing para ghostwriter de LinkedIn: skill"
description: "Skill que convierte la entrevista o los audios de un directivo en un briefing para su ghostwriter de LinkedIn: temas, historias, posturas, voz y límites."
nombre: "Briefing para redactor de LinkedIn"
tema: linkedin
pubDate: 2026-12-12
necesita:
  - "Transcripción de una entrevista o de notas de voz"
  - "Cargo, empresa y a quién quiere llegar"
  - "Para qué publica en LinkedIn"
  - "Temas, clientes o cifras vetados"
  - "Posts escritos por la persona, si los hay"
entrega: "Un briefing de tres o cuatro páginas con temas, banco de historias, posturas con su cita, voz y vocabulario, límites y las preguntas para la siguiente entrevista."
herramientas: ["Transcripción de entrevista", "Perfil del directivo", "Lista de temas vetados"]
preguntas:
  - p: "¿Qué debe incluir un briefing para un ghostwriter de LinkedIn?"
    r: "Los temas que la persona domina, historias con detalle suficiente para contarlas, las posturas que defiende con su cita literal, cómo habla y qué no se publica. Sin las historias y los límites, el redactor rellena con generalidades o se mete en terreno delicado."
  - p: "¿En qué se diferencia de una guía de voz?"
    r: "Una guía de voz describe cómo escribe alguien. El briefing añade de qué puede hablar, con qué material y hasta dónde: es el documento de trabajo del redactor, y la voz es solo una de sus secciones."
  - p: "¿Cuánta entrevista hace falta?"
    r: "Depende de lo que cuente la persona, no de los minutos. Si la transcripción da pocas historias o posturas, la skill entrega un briefing corto con los huecos marcados y las preguntas para completarlo en la siguiente sesión."
  - p: "¿Sirve si el ghostwriter es una IA?"
    r: "Sí. El briefing funciona igual como contexto fijo para un asistente que escriba los posts, y las reglas para el redactor le dicen qué hacer cuando falta material en lugar de inventarlo."
---

Esta skill convierte la transcripción de una entrevista o de unas notas de voz de un directivo en un briefing de contenido para que otra persona escriba LinkedIn en su nombre. Si buscas una plantilla de briefing para un ghostwriter de LinkedIn, aquí no rellenas una plantilla vacía: la skill la llena con lo que la persona ha dicho de verdad, con sus temas, sus historias, sus posturas, su vocabulario y sus límites.

Compensa cuando un CEO, un fundador o un director comercial quiere publicar con regularidad, no tiene tiempo para escribir y el trabajo lo va a hacer otra persona: alguien del equipo, un freelance, una agencia o un asistente de IA. También cuando cambias de redactor y no quieres empezar de cero.

## Para qué sirve

El fallo típico del ghostwriting en LinkedIn no está en la redacción, está en lo que recibe el redactor. Suele recibir una llamada de media hora, unas notas sueltas y un "escribe como él". Con eso hace lo que puede: elige temas que suenan bien aunque el directivo no tenga nada propio que decir de ellos, convierte una anécdota vaga en una historia con detalles que no ocurrieron y endurece las opiniones para que el post funcione.

Al tercer mes el directivo ya no se reconoce en lo que firma, corrige cada post o deja de revisar, que es peor. Y a veces sale publicado algo que dijo en confianza durante la entrevista.

Pedirle a un asistente "hazme un briefing con esta transcripción" tampoco lo resuelve: sin un método, mezcla lo que dijo el entrevistador con lo que dijo el entrevistado, resume las citas y pierde justo el vocabulario que hacía reconocible a la persona.

## Cómo trabaja

La skill sigue siete pasos:

1. Separa lo que dice la persona de lo que pregunta el entrevistador, para no atribuirle ideas que solo asintió.
2. Clasifica los temas en los que domina, en los que opina sin detalle y en los que menciona de pasada, y se queda con tres a cinco.
3. Monta un banco de historias reutilizables, cada una con su cita literal, lo que no se puede contar y lo que falta para usarla.
4. Recoge las posturas discutibles con la intensidad máxima permitida, para que el redactor no las exagere.
5. Saca el vocabulario y la forma de explicar, con ejemplos literales y palabras prohibidas.
6. Junta los límites: los que da el usuario, los que pidió la persona en la entrevista y los que propone por riesgo, separados.
7. Convierte los huecos en preguntas concretas para la siguiente entrevista.

El orden va de lo que hay a lo que falta. Primero se fija qué material existe y de quién es; solo después se decide qué puede escribir el redactor con él. Si se empieza por los temas que conviene tratar, el briefing acaba pidiendo posts sobre cosas de las que la persona no ha dicho nada.

Si la persona ya tiene posts escritos por ella, puedes complementar la sección de voz con la [guía de voz y estilo para LinkedIn](/skills/voz-y-estilo-linkedin). Y cuando el briefing esté listo, la skill de [posts de LinkedIn para un directivo](/skills/post-linkedin-perfil-directivo) escribe el lote a partir de ese material.

## Un ejemplo

```text
Usa la skill de briefing para redactor de LinkedIn.

Es el fundador de una consultora de ciberseguridad para
industria. Quiere llegar a directores de planta y de IT en
fabricantes medianos de España, sobre todo para que le
conozcan antes de una licitación. Te pego la transcripción
de una entrevista de 40 minutos y cuatro posts que escribió
él. No se nombra a ningún cliente ni se habla de incidentes
reales con detalle. El briefing es para una redactora
freelance que empieza el mes que viene.
```

Devuelve una ficha rápida con el nivel de confianza del briefing, la tabla de temas, el banco de historias con las que están listas y las que hay que completar, las posturas con su cita y hasta dónde se pueden llevar, la sección de voz con frases literales, los límites separados por origen y una lista de preguntas para la próxima entrevista. Si en la transcripción hay algo que el fundador pidió no publicar, aparece en límites aunque no estuviera en tu lista de vetos.

## Cuándo no usarla

Si no hay entrevista ni audios, la skill no puede hacer el briefing: solo te devuelve el guion de preguntas para conseguir el material. Tampoco define la estrategia de contenido: a qué pilares dedica la persona su perfil y con qué frecuencia publica se decide aparte, por ejemplo con la skill de [pilares de contenido de LinkedIn](/skills/pilares-contenido-linkedin). No escribe los posts. Y no sustituye la revisión de la persona: el briefing recoge lo que dijo, pero los límites propuestos y el material sensible los tiene que confirmar ella antes de que el redactor los use.
