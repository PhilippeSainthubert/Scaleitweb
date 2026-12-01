---
title: "Skill para evaluar un agente de IA con casos de prueba"
description: "Cómo evaluar un agente de IA con casos de prueba: una skill que convierte tu prompt de sistema en un banco de 30 a 50 casos con criterio de aprobado."
nombre: "Banco de pruebas para respuestas de un agente"
tema: agentes
pubDate: 2026-12-01
necesita:
  - "El prompt de sistema del agente, entero"
  - "La lista de casos de uso que debe resolver"
  - "Qué fuentes y herramientas tiene disponibles"
  - "Canal e idioma en los que responde"
  - "Historial de conversaciones anonimizadas, si lo tienes"
entrega: "Un banco de 30 a 50 casos de prueba en tabla, con entrada, comportamiento esperado, criterio de aprobado, criterio de fallo y severidad, más el mapa de cobertura del prompt y el protocolo para pasarlo y registrar los resultados."
herramientas: ["Prompt de sistema", "Hoja de cálculo", "Historial de conversaciones"]
preguntas:
  - p: "¿Cuántos casos de prueba hacen falta para evaluar un agente?"
    r: "Entre 30 y 50 cubre bien un agente con un puñado de casos de uso. Lo que decide la calidad no es el número, sino el reparto: si el 90% son del camino feliz, el banco aprueba siempre y no sirve para nada. Hay que meter límites, escalado, preguntas sin respuesta posible y casos adversariales."
  - p: "¿Puede puntuar las respuestas otro modelo en vez de una persona?"
    r: "Sí, si el criterio de aprobado está escrito como comprobaciones de sí o no. Lo que no conviene es dejarle el veredicto final de los casos críticos: esos los revisa una persona, igual que todos los que el modelo marque como dudosos."
  - p: "¿Cada cuánto se vuelve a pasar el banco?"
    r: "Cada vez que cambias el prompt, la base de conocimiento o el modelo. Entero, no solo los casos que tocaste: arreglar un fallo rompe otro con más frecuencia de la que parece, y detectarlo es justo para lo que existe el banco."
  - p: "¿Sirve si el agente todavía no está construido?"
    r: "Sirve en cuanto tengas el prompt de sistema escrito, aunque no haya nada montado. De hecho es mejor orden: los casos te enseñan los agujeros del prompt antes de que te los enseñe un cliente."
---

Esta skill convierte el prompt de sistema de un agente de IA y su lista de casos de uso en un banco de 30 a 50 casos de prueba, cada uno con su entrada, el comportamiento esperado y el criterio exacto que decide si la respuesta aprueba o falla. Es la forma de evaluar un agente sin depender de probar cuatro cosas a mano y decir que parece que va bien.

Compensa cuando ya tienes el agente escrito y tienes que decidir si sale a producción, o cuando lo tocas a menudo y no sabes qué se rompe por el camino.

## Para qué sirve

Casi nadie prueba un agente de verdad. Se escriben cuatro o cinco mensajes, se ve que contesta bien y se publica. Los problemas no están ahí: están en la pregunta rara, en el dato que no está en la base de conocimiento, en el usuario enfadado que exige una devolución y en el que escribe en tres palabras y sin acentos.

Cuando se hace a mano hay tres fallos habituales. El primero es probar solo el camino feliz, con lo que el banco aprueba siempre y no informa de nada. El segundo es escribir el resultado esperado como un texto modelo y comparar palabra por palabra: el agente dirá lo mismo de otra manera y acabas apuntando fallos que no lo son. El tercero es no tener criterio escrito, así que cada ronda la puntúa una persona distinta con un listón distinto y los números no se pueden comparar entre semanas.

Sin esto, pasa lo que cuenta [por qué tu agente de IA falla en el mes dos](/blog/por-que-falla-tu-agente-de-ia): el agente funciona en la demo y nadie sabe explicar, cuando llega el caso real, por qué ha contestado lo que ha contestado ni si eso ya pasaba antes.

## Cómo trabaja

Primero lee el prompt de sistema y extrae las afirmaciones comprobables: las instrucciones que se pueden verificar leyendo una respuesta. Esa lista es la que marca qué hay que probar, para no acabar midiendo lo que a uno le parece importante en vez de lo que el agente tiene mandado hacer. Las reglas que no se pueden convertir en ningún caso se devuelven como hallazgo, porque suelen estar mal escritas.

Después reparte la muestra antes de escribir nada: camino feliz en proporción al volumen real, variantes de la misma petición mal escrita, límites, escalado, preguntas que sus fuentes no cubren y casos adversariales. Decidir el reparto primero es lo que evita un banco lleno de preguntas fáciles.

Luego escribe cada caso con su ficha y, sobre todo, con un criterio formulado como comprobaciones de sí o no, de las que dos personas distintas resolverían igual. Cada caso lleva severidad, y la severidad es lo que convierte el resultado en una decisión: un fallo crítico bloquea la salida, uno menor se apunta para la siguiente versión.

Al final, el protocolo: quién puntúa, cuántas veces se repiten los críticos (los modelos no responden igual dos veces), qué se registra y qué se hace con los fallos, que es agruparlos por causa y cambiar una cosa por causa en vez de parchear caso a caso.

## Un ejemplo

```text
Usa la skill de banco de pruebas para respuestas de un agente.

Te pego el prompt de sistema de nuestro agente de soporte,
que va en el chat de la web en español. Resuelve estado de
pedido, dudas de uso del producto y cambios de plan, y escala
cobros y bajas al equipo. Consulta el centro de ayuda y puede
mirar el estado del pedido.

Adjunto 40 conversaciones anonimizadas del último mes.
Queremos saber si está listo para quitarle la supervisión.
```

Lo que devuelve es la tabla con los casos listos para copiar a una hoja de cálculo, las fichas ampliadas de los críticos, el mapa de cobertura que enseña qué reglas del prompt no está probando nadie, el protocolo de ejecución con el umbral por severidad y la plantilla donde registrar cada ronda.

## Cuándo no usarla

No ejecuta las pruebas ni puntúa respuestas: entrega el banco y el protocolo, y la pasada la haces tú o la automatiza quien lleve el agente.

Tampoco arregla el prompt. Si lo que te falta es la pieza de instrucciones en sí, el orden correcto es antes, con la skill de [prompt de sistema para agente de soporte](/skills/prompt-de-sistema-agente-soporte), y luego montar el banco contra lo que haya salido.

Y no mide negocio. Que un agente apruebe 45 de 48 casos no dice nada sobre si compensa tenerlo: eso es otra pregunta, la de [si un agente de IA te ahorra dinero](/blog/medir-retorno-agente-de-ia).
