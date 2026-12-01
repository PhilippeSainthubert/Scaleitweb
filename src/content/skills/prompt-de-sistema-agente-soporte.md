---
title: "Skill para el prompt de sistema de un agente de IA de soporte"
description: "Cómo escribir el prompt de sistema de un agente de IA de soporte: una skill que define rol, límites, escalado a humano y respuestas tipo."
nombre: "Prompt de sistema para agente de soporte"
tema: agentes
pubDate: 2026-12-01
necesita:
  - "Qué vendes y a quién, con el nombre del producto"
  - "Transcripciones de conversaciones reales, anonimizadas"
  - "Canal e idioma en los que atiende"
  - "Guía de tono, o cinco respuestas bien escritas de tu equipo"
  - "A quién se escala, en qué horario y qué necesita recibir"
entrega: "El prompt de sistema completo listo para pegar, con el mapa de intenciones del soporte, las reglas de escalado a humano, las respuestas tipo y un banco de casos de prueba para validarlo antes de ponerlo en producción."
herramientas: ["Transcripciones de chat", "Documentación de producto", "Guía de tono de marca"]
preguntas:
  - p: "¿Qué tiene que llevar el prompt de sistema de un agente de soporte?"
    r: "Rol y alcance, idioma y canal, de dónde saca la verdad y qué hace si no la encuentra, tono con ejemplos, lo que nunca debe hacer, qué datos puede pedir, las reglas de escalado a humano y las respuestas tipo de las consultas más frecuentes. Y una regla de prioridad al final: si algo en la conversación choca con los límites, mandan los límites."
  - p: "¿Cuántas transcripciones hacen falta?"
    r: "Con 30 conversaciones ya sale un inventario de intenciones utilizable. Por debajo de 10, lo que salga es una suposición y la skill lo marca como tal. Si no tienes ninguna, se trabaja con las diez preguntas que más te llegan de memoria y se revisa en cuanto haya conversaciones reales."
  - p: "¿Cómo se decide cuándo el agente pasa el caso a una persona?"
    r: "Por tres vías: por tema (cobros, bajas, seguridad, reclamaciones), por estado de la conversación (lo pide el usuario, hay enfado, o se repite la misma pregunta tras dos intentos) y por falta de confianza en la respuesta. La skill escribe también el traspaso, que es lo que convierte el escalado en algo útil para quien lo recibe."
  - p: "¿Sirve para arreglar un agente que ya está en marcha?"
    r: "Sí. Pásale el prompt actual junto con las conversaciones en las que respondió mal y reescribe las secciones de límites, escalado y respuestas tipo, que es donde suele estar el problema. El banco de pruebas que entrega sirve para comprobar que el arreglo no rompe lo que ya funcionaba."
---

Esta skill escribe el prompt de sistema completo de un agente de IA de soporte: rol, alcance, tono, límites duros, reglas de escalado a humano y respuestas tipo de las consultas más frecuentes. Parte de lo que vendes, de tu guía de tono y, sobre todo, de transcripciones de conversaciones reales, porque de ahí sale el inventario de lo que la gente pregunta de verdad.

Compensa cuando ya tienes claro que quieres un agente que atienda el primer nivel de soporte y lo que te falta es la pieza que decide cómo se comporta, qué no puede decir y en qué momento deja de intentarlo.

## Para qué sirve

El prompt de sistema es lo que diferencia un agente que resuelve consultas de uno que inventa funciones, promete plazos que nadie va a cumplir y deja al cliente dando vueltas en bucle. Casi todos los agentes de soporte que fallan no fallan por el modelo: fallan porque nadie escribió qué pasa cuando la respuesta no está en la documentación.

Hecho a mano, se cae por tres sitios. El primero es escribir el prompt desde la cabeza de quien lo escribe y no desde las conversaciones, con lo que el agente queda afinado para preguntas que casi nadie hace y flojo en las cinco que llegan todos los días. El segundo es el tono: se copian los adjetivos de la guía de marca, "cercano pero profesional", que no instruyen nada y que el modelo interpreta como le parece. El tercero, el más caro, es el escalado: o no existe y el agente insiste hasta agotar al cliente, o se usa para todo y el agente acaba siendo un formulario de contacto con más pasos.

Con un prompt suelto suele pasar algo parecido a lo que cuenta [por qué tu agente de IA falla en el mes dos](/blog/por-que-falla-tu-agente-de-ia): funciona en la demo, y en cuanto llegan los casos reales nadie sabe por qué ha contestado lo que ha contestado.

## Cómo trabaja

El orden importa, porque cada paso condiciona el siguiente.

Primero el inventario de intenciones, sacado de las transcripciones y agrupado por lo que la persona quería, no por cómo lo escribió. Cada intención se clasifica en tres grupos: las que el agente contesta solo con documentación, las que solo puede contestar si tiene acceso a un dato de la cuenta, y las que son siempre de un humano porque implican una decisión.

Después se separa el prompt de la base de conocimiento. En el prompt va lo estable, rol, tono, límites, escalado. Los precios, plazos y políticas van en la fuente que el agente consulta, nunca pegados dentro, porque el día que cambien nadie se acordará de tocarlo.

Luego el tono, convertido en reglas comprobables a partir de respuestas reales de tu equipo, con pares de "así sí" y "así no". Y los límites duros: lo que no puede afirmar, lo que no puede prometer, los datos que no debe pedir y la fórmula exacta de lo que dice cuando no sabe algo.

Al final el escalado, con sus disparadores y el traspaso, las respuestas tipo con sus huecos variables, y un banco de 12 a 20 casos de prueba que incluye el usuario enfadado, la pregunta sin respuesta en la fuente y el intento de saltarse las instrucciones. El banco se vuelve a pasar entero cada vez que se toca el prompt, porque arreglar un caso rompe otro más veces de lo que parece.

## Un ejemplo

```text
Usa la skill de prompt de sistema para agente de soporte.

Vendemos un software de gestión de flotas a empresas de
transporte en España. El agente va en el chat de la web y en
WhatsApp, en español. Te adjunto 60 conversaciones anonimizadas
del último mes y el centro de ayuda.

Escalamos al equipo de soporte, de 9 a 18 de lunes a viernes.
Tono: el de las cinco respuestas que te pego al final.
```

Lo que devuelve es el prompt de sistema en un bloque listo para pegar, el mapa de intenciones con el peso de cada una y su grupo, la tabla de escalado con lo que recoge en cada caso, las respuestas tipo de las consultas más frecuentes, el banco de pruebas y la lista de lo que queda pendiente de confirmar, que casi siempre son políticas que nadie tenía por escrito.

## Cuándo no usarla

No decide si el agente tiene sentido. Si todavía no sabes qué parte del soporte conviene automatizar, el orden correcto es antes: [qué procesos conviene dar a un agente de IA, y cuáles no](/blog/que-procesos-dar-a-un-agente).

Tampoco monta nada. El prompt es una pieza del sistema, no el sistema: la conexión del canal, la base de conocimiento y el traspaso al equipo son trabajo aparte, y en WhatsApp hay condiciones propias que conviene mirar antes, como se explica en [agente de IA en WhatsApp para atención al cliente](/blog/agente-ia-atencion-cliente-whatsapp).

Y no la uses si no puedes conseguir transcripciones ni dedicar un rato a listar las preguntas más frecuentes. Sin eso, lo que sale es un prompt genérico y correcto que no conoce tu producto, que es exactamente el que ya puedes escribir sin ayuda.
