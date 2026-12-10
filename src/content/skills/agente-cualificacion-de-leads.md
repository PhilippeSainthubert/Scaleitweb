---
title: "Agente de IA para cualificar leads: skill con criterios y respuestas"
description: "Skill que define un agente de IA para cualificar leads entrantes: tramo, motivo, siguiente paso y respuesta según el cliente ideal de tu negocio B2B."
nombre: "Agente de cualificación de leads entrantes"
tema: agentes
pubDate: 2026-12-10
necesita:
  - "Qué vende la empresa, a quién y en qué países"
  - "Tu criterio de cliente ideal, aunque esté a medias"
  - "Entre 20 y 40 leads históricos con lo que acabó pasando"
  - "Campos del formulario y canales por los que entran leads"
  - "Quién atiende cada tipo de lead y en qué plazo, si está definido"
entrega: "La definición completa del agente: tipos de entrada, criterios legibles en el lead, tramos con su siguiente paso, plantillas de respuesta, formato de salida por lead y prompt de sistema listo para pegar. Más una calibración contra tus leads históricos con los fallos revisados uno a uno."
herramientas: ["Formularios de contacto", "Correo entrante", "Criterio de cliente ideal", "CRM"]
preguntas:
  - p: "¿Puede un agente de IA cualificar leads sin que nadie los revise?"
    r: "Puede clasificarlos y proponer la respuesta, pero al principio conviene que una persona apruebe los borradores. La skill recomienda automatizar primero solo las entradas que no son leads, como proveedores o candidatos, y ampliar cuando la calibración con históricos lo respalde."
  - p: "¿Por qué tramos y no una puntuación de 0 a 100?"
    r: "Porque con el texto de un formulario el agente no tiene precisión para distinguir un 62 de un 68. Los tramos A, B, C y D, más un campo de confianza, llevan a una acción distinta cada uno, que es lo que necesita ventas."
  - p: "¿En qué se diferencia de un modelo de lead scoring?"
    r: "Un modelo de lead scoring mide qué atributos del CRM predicen oportunidad usando muchos registros. Este agente lee cada lead nuevo, uno a uno, interpreta lo que escribe la persona y propone qué hacer y qué contestar. Se complementan."
  - p: "¿Qué pasa si el lead deja casi todo en blanco?"
    r: "Queda en el tramo sin datos, que no es lo mismo que un lead malo. El siguiente paso es responder con la pregunta que más información aporta, en lugar de descartarlo."
---

Un agente de IA para cualificar leads lee cada formulario de contacto o correo que entra y devuelve un tramo de puntuación, el motivo con la frase del lead que lo justifica, el siguiente paso y un borrador de respuesta. Esta skill define ese agente a partir del criterio de cliente ideal de tu negocio y lo calibra con leads que ya pasaron por tu equipo, para que sepas cuánto se parece su criterio al de ventas antes de dejarle trabajar.

Compensa cuando entran suficientes leads como para que alguien pierda horas separando proveedores, candidatos y curiosos de los que de verdad podrían comprar, o cuando los buenos esperan días a que alguien los mire.

## Para qué sirve

El problema no es puntuar, es puntuar con lo que el lead realmente dice. Un formulario trae cuatro campos y un mensaje de dos líneas, y el criterio de cliente ideal suele estar escrito para otra cosa: habla de presupuesto aprobado o de decisor identificado, datos que solo aparecen en una llamada.

Hecho a mano, cada persona aplica su propio criterio y el mismo lead acaba en manos distintas según quién mire el buzón. Con un prompt suelto del tipo "puntúa este lead del 1 al 10" pasan tres cosas. El modelo puntúa también a los proveedores que quieren venderte algo, porque escriben desde empresas del sector. Penaliza lo que falta, así que un correo de Gmail o un mensaje corto se va al fondo aunque sea el cliente que buscas. Y da un número con una precisión que no tiene, sin decir de dónde sale.

La skill obliga a que cada motivo cite el texto del lead, a separar lo que no consta de lo que es negativo y a decidir qué se hace con cada tramo. Si quieres ver el problema con más contexto, en [un agente que califica leads: cómo montarlo bien](/blog/agente-para-calificar-leads) está explicado desde el lado del montaje.

## Cómo trabaja

Primero separa qué es un lead y qué no: clientes actuales con una incidencia, proveedores, candidatos a un empleo, prensa y spam salen por su lado con su etiqueta. Solo se puntúa lo que queda, y por eso va lo primero.

Después convierte tu cliente ideal en criterios que se puedan comprobar con lo que trae el lead, y los divide en excluyentes, que cierran el paso al tramo alto, y puntuables, que suman. Para cada uno define qué hacer cuando no consta. Si tu criterio de cliente ideal todavía está verde, la skill de [definir el ICP y buyer persona B2B](/skills/definir-icp-b2b) es el paso previo.

Luego lee la intención en el texto: pedir precio o demo, nombrar una fecha o describir un problema concreto pesan más que un "quiero información". Con encaje e intención asigna un tramo, A, B, C, D o sin datos, más una confianza. Cada tramo lleva su siguiente paso y su plantilla de respuesta, con reglas como contestar primero a lo que preguntaron o no mencionar precios que no estén en la información facilitada.

El orden importa en el cierre: la calibración va antes del prompt final. Pasa tus leads históricos por los criterios sin mirar el resultado y compara. Los leads que acabaron en cliente y el agente habría descartado se revisan uno a uno, porque un lead bueno mal clasificado no vuelve. Solo cuando los criterios aguantan esa prueba se redacta el prompt de sistema.

## Un ejemplo

```text
Usa la skill de agente de cualificación de leads.

Vendemos un software de planificación de turnos para
cadenas de clínicas y residencias en España y Portugal.
Nuestro cliente tiene al menos tres centros y quien nos
contacta suele ser dirección de operaciones o RR. HH.

Te pego 30 formularios del último semestre con lo que pasó
con cada uno: cliente, oportunidad perdida, descartado o
sin respuesta. El formulario pide nombre, empresa, correo,
número de centros y mensaje.

Los leads buenos los atiende el equipo comercial. No tenemos
definido quién contesta a los que no son leads.
```

Lo que devuelve es la tabla de tipos de entrada con su destino, la tabla de criterios con lo que cuenta y lo que hacer si no consta, los tramos con su siguiente paso, las plantillas de respuesta, el formato de salida que el agente rellena por cada lead y el prompt de sistema completo. Al final van la tabla de calibración con cada fallo comentado y los pendientes, aquí por ejemplo quién responde a proveedores y candidatos.

## Cuándo no usarla

No monta la automatización. Deja el agente definido, pero conectar el formulario, el correo y el CRM es otro trabajo, y repartir los leads cualificados entre comerciales también: para eso está la skill de [reglas de enrutamiento y reparto de leads](/skills/reglas-enrutamiento-leads).

No sustituye a un modelo de puntuación estadístico si tienes miles de leads con su historial de comportamiento en el CRM. Ahí conviene medir qué atributos predicen oportunidad antes de pedirle a un agente que lea textos.

Si entran pocos leads a la semana, probablemente te compensa más que una persona los lea con la tabla de criterios delante. La tabla sale igual de esta skill; el agente puede esperar.

Y no garantiza que conviertas más. Lo que puede decirte la calibración es cuánto coincide el agente con lo que tu equipo ya decidió en el pasado, no cuántas ventas va a traer.
