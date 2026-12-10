---
title: "Plantilla de prompt para equipos de marketing: skill para crearla"
description: "Skill que convierte un prompt que ya funciona en una plantilla con variables, ejemplos y errores frecuentes para que la use todo tu equipo de marketing."
nombre: "Plantilla de prompt reutilizable para el equipo"
tema: agentes
pubDate: 2026-12-10
necesita:
  - "El prompt que funciona, entero y literal"
  - "Dos o tres salidas buenas con su entrada"
  - "Quién va a usar la plantilla y para qué"
  - "Dos o tres casos de uso reales del equipo"
  - "Asistente y modelo con los que se validó, si los sabes"
entrega: "La plantilla lista para copiar con sus variables definidas, instrucciones de uso, ejemplos rellenos, una tabla de errores frecuentes con su arreglo y la ficha para guardarla en la biblioteca interna de prompts."
herramientas: ["Prompt validado", "Casos de uso del equipo", "Biblioteca interna de prompts"]
preguntas:
  - p: "¿Cuántas variables debería tener una plantilla de prompt?"
    r: "Las mínimas que cambian de verdad entre un uso y otro. Si salen más de ocho, la plantilla suele estar haciendo dos tareas y conviene dividirla o fijar las variables que casi nunca cambian."
  - p: "¿Qué diferencia hay entre una plantilla de prompt y una skill?"
    r: "La plantilla se copia y se rellena a mano en cada conversación. Una skill la instala el asistente y la usa cuando detecta la tarea. Muchas veces la plantilla es el paso previo: cuando el equipo la usa a diario y ya no cambia, compensa convertirla en skill."
  - p: "¿La plantilla funcionará igual en ChatGPT, Claude o Gemini?"
    r: "No se puede dar por hecho. La skill anota con qué asistente y modelo se validó el prompt y deja como pendiente probar los ejemplos rellenos en cualquier otro antes de recomendarlo al equipo."
---

Una plantilla de prompt para equipos de marketing es un prompt que ya funciona, con sus datos cambiantes convertidos en variables y la documentación necesaria para que cualquiera lo use sin preguntar a quien lo escribió. Esta skill toma tu prompt validado y unas cuantas salidas buenas, separa lo fijo de lo que cambia en cada uso y te devuelve la plantilla con sus variables definidas, instrucciones, ejemplos rellenos, errores frecuentes y la ficha para tu biblioteca interna.

Compensa cuando una persona del equipo ha dado con un prompt que le ahorra trabajo de verdad y el resto quiere usarlo, o cuando ves que cada uno tiene su versión de "el prompt de los posts" y salen cosas distintas.

## Para qué sirve

Lo habitual es compartir el prompt tal cual, por chat o en un documento. Al día siguiente empiezan los problemas: alguien lo usa con el nombre del cliente anterior todavía dentro, otro lo pega en un hilo que ya tenía conversación y arrastra contexto, otro lo retoca para su caso y guarda esa versión encima de la buena. Y nadie sabe ya cuál es la que funcionaba.

El fallo de fondo es que un prompt que funciona para su autor depende de cosas que no están escritas: lo que sabía de la empresa, las correcciones que hacía a mano a la salida, el tipo de entrada con el que lo probó. Al pasarlo a otra persona, esas cosas desaparecen.

Pedirle al asistente "conviérteme esto en plantilla" suele dar otro problema: reescribe el prompt entero con mejor aspecto, mete variables para todo y cambia frases que eran precisamente las que hacían que funcionara. El resultado parece más profesional y responde peor.

## Cómo trabaja

Primero comprueba que el prompt funciona de verdad: compara las salidas buenas con lo que pide y busca señales de que el éxito dependía de algo externo, como correcciones a mano o contexto de mensajes anteriores. Si el prompt falla, para y te lo dice, porque una plantilla multiplica los fallos por cada persona que la usa. En ese caso el paso previo es [arreglar el prompt que da malos resultados](/skills/refactor-de-prompt-que-falla).

Después recorre el prompt frase a frase y clasifica cada parte: fija, variable por uso, constante del equipo (tono, ICP, descripción de la empresa) o supuesto oculto que hay que escribir. Va en este orden porque decidir qué es variable antes de saber qué funciona lleva a convertirlo todo en variable.

Con eso define cada variable: qué es, formato, ejemplo, si es obligatoria y qué hace el modelo si llega vacía. Monta la plantilla conservando literal la redacción que funcionaba y añade dos instrucciones de seguridad: pedir el dato si una variable está sin rellenar y avisar si la entrada no encaja con la tarea.

Por último escribe los ejemplos rellenos a partir de los casos del equipo, con datos sustituidos por ficticios evidentes, las instrucciones de uso, los errores frecuentes con síntoma, causa y arreglo, y la ficha de biblioteca con responsable, versión y modelo con el que se validó.

## Un ejemplo

```text
Usa la skill de plantilla de prompt reutilizable para el equipo.

Te pego el prompt que uso para convertir un artículo del blog en
tres posts de LinkedIn, y tres salidas que he publicado casi sin
tocar, cada una con su artículo. Lo quiero compartir con las dos
personas de contenido y con ventas, que lo usarían para posts de
sus perfiles. Casos: artículos técnicos, casos de cliente y notas
de producto. Lo validé en ChatGPT. Ventas ya lo probó una vez y le
salieron posts que hablaban de un cliente de otro artículo.
```

Lo que devuelve es un veredicto sobre si el prompt está listo, la plantilla en un bloque para copiar con variables como el artículo, el tipo de pieza o el perfil que publica, la tabla de variables, los pasos de uso, dos o tres ejemplos rellenos con la salida marcada como probada o esperada, una tabla de errores frecuentes que incluye el de ventas (pegar la plantilla en un hilo con conversación previa) y el registro de lo que se cambió respecto al original.

## Cuándo no usarla

No sirve si el prompt no funciona todavía. Una plantilla solo reparte lo que ya hay; si la base falla, el equipo entero recibirá el mismo fallo.

Tampoco sustituye a probarla. La skill deja las salidas que no ha visto marcadas como esperadas, y la comprobación de verdad es que otra persona la rellene con un caso real. Si la plantilla va a alimentar un agente o una automatización, conviene además un [banco de pruebas para sus respuestas](/skills/banco-de-pruebas-respuestas-agente).

Y si el equipo ya la usa a diario y no cambia, quizá no tenga sentido seguir copiándola a mano: puede ser el momento de [convertirla en una skill en ChatGPT](/blog/crear-una-skill-en-chatgpt) para que el asistente la aplique solo.
