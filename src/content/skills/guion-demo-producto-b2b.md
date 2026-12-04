---
title: "Cómo preparar el guion de una demo de producto: skill"
description: "Skill que convierte tu lista de funcionalidades y tu perfil de comprador en el guion de una demo grabada, escena a escena, con los cortes y los datos de demo."
nombre: "Guion de demo de producto grabada"
tema: contenido
pubDate: 2026-12-04
necesita:
  - "Lista de funcionalidades con su nombre real"
  - "Perfil de comprador y cómo hace hoy ese trabajo"
  - "Para qué es la demo y dónde se va a ver"
  - "Qué entorno de demo y qué datos tienes"
  - "Qué se puede afirmar y qué está en desarrollo"
entrega: "El guion de la demo escena a escena, con lo que se dice, lo que se ve y se clica, el texto en pantalla, la duración y el punto de corte de cada una. Añade la criba de funcionalidades, la lista de datos de demo que hay que preparar y el checklist de grabación."
herramientas: ["Lista de funcionalidades", "Perfil de comprador o ICP", "Demo grabada anterior", "Entorno de demo con datos de prueba", "Grabador de pantalla"]
preguntas:
  - p: "¿Cuánto debe durar una demo de producto grabada?"
    r: "La skill calcula la duración desde el número de tareas, no al revés: de 60 a 90 segundos por tarea completa, más arranque y cierre, y entre una y tres tareas. Si te piden tres minutos y hay cinco tareas, te dice que sobran tareas en lugar de acelerarlo todo."
  - p: "¿Sirve para una demo en directo con un prospecto?"
    r: "No del todo. Está pensada para una demo grabada, donde puedes cortar, acelerar y controlar la pantalla. En directo hay preguntas, interrupciones y descubrimiento, y eso pide otro guion."
  - p: "¿Cómo decide qué funcionalidades enseñar?"
    r: "Con una criba: cada funcionalidad se evalúa por si cambia una decisión de compra de ese perfil, si se entiende en pantalla sin explicar tres conceptos antes y si se puede enseñar con el entorno que tienes. Lo que no se ve se menciona en una frase o pasa a otro vídeo."
  - p: "¿También dice qué datos poner en la cuenta de demo?"
    r: "Sí, y va antes de escribir la voz. Entrega la lista de empresas y personas de prueba, el volumen creíble para cada pantalla y el estado inicial de cada escena, con la regla de no enseñar nunca datos reales de clientes."
---

Esta skill convierte tu lista de funcionalidades y tu perfil de comprador en el guion de una demo de producto grabada: escena a escena, con lo que se dice, lo que aparece en pantalla, el recorrido de clics, el texto de apoyo, la duración y el punto exacto donde se corta. Antes de eso hace la parte incómoda, que es decidir qué funcionalidades entran y cuáles se quedan fuera.

Compensa cuando ya tienes el producto y la pantalla, pero la grabación se te va a ocho minutos de recorrido por el menú. También cuando necesitas la misma demo contada para dos roles distintos del comité de compra, o cuando quieres enviar una demo asíncrona a una cuenta sin montar otra llamada.

## Para qué sirve

La demo mala casi nunca falla por la calidad del vídeo. Falla porque está organizada por el producto y no por el trabajo de quien la ve. Se abre el menú, se recorre módulo a módulo, se explica cada ajuste y, cuando llega la pantalla que de verdad importa, ya han pasado cuatro minutos y nadie sigue mirando.

El segundo fallo es enseñarlo todo. Si has construido cuarenta funcionalidades, cuesta dejar treinta fuera. Pero una demo que lo enseña todo no demuestra nada: el comprador no se lleva una idea clara de qué cambia en su semana.

El tercero es el entorno. Cuentas vacías con tres registros, nombres tipo "Prueba 1", notificaciones saltando, pestañas con datos de un cliente real. Eso rompe la credibilidad de la demo mucho más rápido que cualquier carencia del producto.

Y un prompt suelto del tipo "hazme el guion de una demo de mi producto" devuelve párrafos bonitos sin pantallas, sin clics, sin cortes y sin tiempos, que es justo lo que hace falta para grabar.

## Cómo trabaja

El orden importa, porque cada paso recorta el siguiente:

1. **Qué demo es**: vídeo público, envío asíncrono a una cuenta, demo por rol o anuncio de funcionalidad. De ahí sale el tono y el techo de duración.
2. **La tarea, no el tour**: entre una y tres tareas del comprador, cada una con un verbo y un resultado.
3. **La criba**: tabla de funcionalidades con decisión de entrar, mencionarse en una frase o pasar a otro vídeo.
4. **El entorno y los datos**, antes de escribir la voz, porque el guion depende de lo que haya en la cuenta.
5. **Los primeros quince segundos**: el resultado final primero, y después cómo se llega.
6. **El guion por escenas**: lo que se dice, lo que se ve y se clica, el rótulo, la duración.
7. **Los cortes**: qué se salta, qué se acelera y qué se graba entero y en tiempo real.
8. **Cierre, acompañamiento y ensayo**: una sola acción, capítulos con tiempos y el recorrido probado en el producto antes de grabar.

La criba va antes que el guion porque escribir primero y recortar después siempre acaba en una demo de ocho minutos. Y los datos van antes que la voz porque no puedes decir "mira cómo se filtra" en una cuenta donde no hay nada que filtrar.

## Un ejemplo

```text
Usa la skill guion-demo-producto-b2b.

Funcionalidades: te pego la lista de las 34 del plan Pro, con su
nombre tal cual aparece en el producto.
Comprador: responsable de operaciones en empresas industriales de
50 a 300 empleados. Hoy lleva los partes de trabajo en Excel y los
pasa a mano al ERP los viernes.
Tipo de demo: vídeo para la página de producto, público, sin voz
de comercial y sin nombres de cliente.
Duración: máximo 2 minutos y medio.
Entorno: tenemos una cuenta de demo con datos inventados, pero
está casi vacía.
Pendiente: la integración con el ERP se lanza en marzo.
```

Te devuelve la ficha con la tarea elegida, la tabla de las 34 funcionalidades con qué entra y qué no (y por qué), la lista de datos que hay que cargar en la cuenta de demo antes de grabar, el guion por escenas con los clics y los rótulos, la lista de cortes y el checklist de grabación. La integración que se lanza en marzo queda fuera del guion, y lo que no sepa cómo se llama exactamente en el producto lo marca para que lo confirmes.

Si el perfil de comprador todavía no está claro, encaja antes [definir el ICP y buyer persona B2B](/skills/definir-icp-b2b). Y para la conversación previa a la demo, la parte de preguntas la cubre [el guion de discovery consultivo](/skills/guion-discovery-consultivo).

## Cuándo no usarla

- **Si la demo es en directo.** Con preguntas y descubrimiento en medio, el guion cerrado estorba. Ahí sirve más el discovery.
- **Si lo que quieres es un vídeo corto para el feed.** Otro formato y otro criterio: encaja mejor [el guion de vídeo corto para LinkedIn](/skills/guion-video-corto-b2b).
- **Si no tienes entorno de demo.** Sin una cuenta con datos creíbles no hay nada que grabar, y la skill te devolverá antes la lista de lo que falta que un guion.
- **Si el producto todavía cambia cada semana.** Grabar pantallas que van a quedar obsoletas en un mes es trabajo que se tira.
- **Si el problema es que nadie llega a ver la demo.** Eso no lo arregla el guion, lo arregla lo que hay delante.
