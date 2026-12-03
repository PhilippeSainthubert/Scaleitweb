---
title: "Qué agentes de IA crear en tu empresa: skill de catálogo"
description: "Skill que convierte tu organigrama y las tareas repetitivas de cada rol en un catálogo de agentes de IA priorizado, con las horas que libera cada uno."
nombre: "Catálogo de agentes por equipo"
tema: agentes
pubDate: 2026-12-03
necesita:
  - "Organigrama o lista de roles, con cuántas personas hay en cada uno"
  - "Tareas repetitivas de cada rol, con su frecuencia y la herramienta donde se hacen"
  - "Qué vende la empresa y a quién, en una frase"
  - "Quién decidiría y mantendría los agentes"
entrega: "Un catálogo de entre 5 y 12 agentes con las tareas que cubre cada uno y las horas netas que libera, una hoja de priorización con el orden de construcción, las fichas de los tres primeros y la lista de lo que no conviene automatizar."
herramientas: ["Listado de tareas por rol", "Estimación de horas", "Hoja de priorización", "Organigrama"]
preguntas:
  - p: "¿Qué agentes de IA conviene crear primero en una empresa?"
    r: "Los que trabajan hacia dentro, sobre datos que ya tienes y con un resultado que alguien puede revisar en un minuto: preparar fichas, resumir llamadas, clasificar entradas. La skill los prioriza por impacto, esfuerzo, riesgo y si hay un dueño que los vaya a mantener."
  - p: "¿Hacen falta datos de horas para usarla?"
    r: "No son obligatorios. Si no los tienes, la skill pide un rango por tarea y lo convierte en horas dejando el supuesto escrito a la vista, marcado como estimación en lugar de como dato."
  - p: "¿Las horas que calcula son ahorro real?"
    r: "Son horas liberadas, no euros ahorrados. La skill descuenta el tiempo de revisión humana y entrega un rango, no una cifra exacta, y avisa de que una hora solo cuenta si se dedica a otra cosa que importe."
  - p: "¿Sirve para toda la empresa o para un área?"
    r: "Funciona mejor área por área, porque las tareas y el dueño cambian mucho entre ventas, marketing y operaciones. Puedes lanzarla varias veces y juntar los catálogos después."
---

Esta skill responde a la pregunta de qué agentes de IA crear en tu empresa con un catálogo priorizado en lugar de una lluvia de ideas. Le das el organigrama y las tareas repetitivas de cada rol, y devuelve qué agentes construir, en qué orden y cuántas horas al mes libera cada uno descontando la revisión humana. Compensa cuando ya sabes que quieres usar IA en el equipo pero tienes veinte ideas sueltas, nadie se pone de acuerdo en cuál es la primera y no hay ningún número encima de la mesa.

## Para qué sirve

El problema no suele ser la falta de ideas, es que todas parecen buenas. En una reunión salen el chatbot de la web, el agente que escribe posts, el que responde emails y el que hace informes, y se elige el que más ilusión hace, no el que más tiempo libera ni el más fácil de poner en marcha. Dos meses después hay un agente a medio montar que nadie revisa.

Hecho a mano pasan tres cosas. Se listan tareas en bloque ("gestionar leads") que en realidad son cuatro tareas distintas y se automatizan de forma distinta. Se cuentan horas brutas sin descontar lo que cuesta revisar la salida, así que el ahorro sale inflado. Y se olvida la condición que más decide: si hay una persona concreta que quiere ese agente y lo va a mantener. Con un prompt suelto sale una lista de casos de uso genéricos que vale para cualquier empresa, y por eso no sirve para la tuya.

## Cómo trabaja

Primero normaliza el inventario: una línea por tarea, con rol, frecuencia, minutos, personas e herramientas de entrada y salida, partiendo las tareas que son tres. Después calcula las horas al mes de cada una y marca si el número es dato o estimación. Esto va antes que nada porque es lo que ordena la conversación: suele haber tres o cuatro tareas que se comen la mitad del tiempo.

Luego filtra con cuatro criterios: que la entrada exista en digital, que la salida se pueda verificar rápido, que el criterio de decisión se pueda escribir y que un error sea reversible. Lo que no pasa el filtro se queda fuera con su motivo, y aparte se separa lo que no necesita un agente porque una automatización normal lo resuelve mejor y más barato.

Solo entonces agrupa tareas en agentes, cuando comparten fuentes de datos, tipo de salida y responsable humano. Estima las horas netas (brutas por cobertura, menos revisión) en rango, y prioriza por impacto, esfuerzo, riesgo y existencia de dueño. El orden sale de la puntuación con una corrección deliberada: el primero debe ser interno y aburrido, aunque no sea el de más horas.

## Un ejemplo

```text
Usa la skill catalogo-de-agentes-por-equipo.

Somos una empresa de software de gestión para clínicas, 40
personas, vendemos a clínicas privadas en España.

Área a cubrir: marketing y ventas. 1 responsable de marketing,
1 persona de contenidos, 4 comerciales y 1 SDR.

Te paso la lista de tareas que me ha dado cada uno, con lo
que cree que le ocupa a la semana. Algunas están en bruto.

Quiero el catálogo de agentes y por cuál empezar.
```

Lo que recibes: el resumen con las horas repetitivas detectadas, el inventario de tareas con sus horas y si cada una es apta, el catálogo de agentes con las horas netas de cada uno en rango, la hoja de priorización con el orden, las fichas de los tres primeros, la lista de lo que no conviene automatizar y los supuestos pendientes de confirmar.

Antes de lanzarla ayuda tener claro [qué procesos conviene dar a un agente y cuáles no](/blog/que-procesos-dar-a-un-agente). Cuando ya tengas el orden, el siguiente paso es diseñar el primero a fondo con la [skill para diseñar agentes de IA](/blog/skill-disenar-agentes-de-ia), y fijar cómo vas a [medir si te ahorra dinero de verdad](/blog/medir-retorno-agente-de-ia) antes de construirlo.

## Cuándo no usarla

No la uses si ya sabes cuál es el agente que quieres y lo que necesitas es especificarlo: esto prioriza entre opciones, no diseña una. Tampoco si no hay nadie que vaya a mantener lo que salga, porque el catálogo quedará bonito y sin dueño, que es justo lo que la skill te va a decir.

Si tu lista de tareas cabe en cinco líneas, no hace falta un catálogo: habla con el equipo y elige. Y si las tareas que te pesan dependen de datos que están en papel, en cabezas o en hojas sueltas sin criterio escrito, el resultado será una lista corta de agentes y una lista larga de cosas que ordenar antes. Es información útil, pero conviene saberlo de antemano para no esperar otra cosa.
