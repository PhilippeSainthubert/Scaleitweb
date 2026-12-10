---
title: "Skill para arreglar un prompt que no funciona bien"
description: "Por qué tu prompt no funciona bien: una skill que diagnostica cada fallo con tus salidas malas y devuelve el prompt corregido con cada cambio justificado."
nombre: "Arreglo de un prompt que da malos resultados"
tema: agentes
pubDate: 2026-12-10
necesita:
  - "El prompt actual, entero y literal"
  - "Dos o tres salidas malas con la entrada que las produjo"
  - "Qué esperabas que saliera en cada caso"
  - "Una salida buena, si la tienes"
  - "Modelo, herramienta y frecuencia del fallo, si los sabes"
entrega: "Un diagnóstico en tabla con el síntoma, la causa y la frase del prompt responsable de cada fallo, el prompt corregido listo para copiar, el registro de cambios con su motivo y las pruebas para comprobar que funciona y que no se ha roto nada."
herramientas: ["Prompt actual", "Ejemplos de salida", "Resultado esperado"]
preguntas:
  - p: "¿Por qué mi prompt funciona unas veces y otras no?"
    r: "Los modelos no responden igual dos veces con la misma entrada, y un prompt ambiguo deja más margen a esa variación. Si el fallo es intermitente, primero hay que concretar las instrucciones que admiten varias lecturas y después medir sobre varias ejecuciones, no sobre una."
  - p: "¿Sirve poner las instrucciones en mayúsculas o añadir \"muy importante\"?"
    r: "Casi nunca arregla la causa. Si el modelo se salta una instrucción, suele ser porque es ambigua, choca con otra o está enterrada en un bloque largo. La skill corrige eso en vez de subir el volumen."
  - p: "¿Cuántos ejemplos de salidas malas necesita?"
    r: "Dos o tres, cada uno con la entrada que lo produjo. Con uno solo no se distingue un fallo del prompt de una respuesta aleatoria, y sin la entrada no se puede saber si el problema estaba en los datos que recibió el modelo."
  - p: "¿Sirve para el prompt de sistema de un agente?"
    r: "Sí, siempre que le pases las conversaciones que fallaron. Si el agente usa herramientas o una base de conocimiento, la skill señala cuándo el fallo viene de ahí y no del prompt."
---

Cuando un prompt no funciona bien, casi siempre es por algo concreto que se puede señalar: una instrucción ambigua, dos que chocan, un criterio que tú tienes en la cabeza y no está escrito, o una tarea que no dice qué hacer cuando falta un dato. Esta skill toma tu prompt y dos o tres salidas malas, nombra la causa de cada fallo con la frase responsable y te devuelve la versión corregida con el motivo de cada cambio.

Compensa cuando ya has probado a retocar el prompt a ojo varias veces y cada arreglo rompe otra cosa, o cuando un prompt que se usa a diario en una automatización o un agente da resultados que alguien tiene que corregir a mano.

## Para qué sirve

El arreglo habitual de un prompt que falla es añadir. Se ve una salida mala y se añade una regla; aparece otra y se añade otra; al final hay tres "IMPORTANTE" en mayúsculas, el prompt ha doblado su tamaño y las salidas siguen fallando, solo que en otros sitios.

Hacerlo con un prompt suelto del tipo "mejora este prompt" tiene el problema contrario: el asistente lo reescribe entero, con mejor pinta, sin haber mirado por qué fallaba. A veces acierta. Otras cambia partes que funcionaban, y como no hay registro de qué se tocó ni por qué, no hay manera de saber qué cambio arregló algo y cuál rompió otra cosa.

Hay un tercer fallo frecuente: culpar al prompt de lo que no es suyo. Una variable que llega vacía desde la automatización, un texto truncado o una tarea que pide cálculos exactos sin herramienta no se arreglan reescribiendo instrucciones.

## Cómo trabaja

Empieza por escribir qué es una salida buena, en comprobaciones de sí o no. Va primero porque buena parte de los prompts que "no funcionan" nunca han dicho qué es funcionar, y sin esa lista no hay forma de medir si la versión nueva es mejor.

Después pasa cada salida mala por esa lista y describe cada fallo como un síntoma observable, citando la salida. Separa forma (longitud, formato, tono), fondo (datos inventados, partes de la tarea olvidadas) y límites, porque cada tipo se arregla de una manera.

Con los síntomas claros, busca en el prompt la frase que provoca cada uno, o la ausencia que lo explica, y nombra la causa con una lista cerrada de tipos. Antes de corregir nada, comprueba si alguna causa está fuera del prompt: en la entrada, en el modelo o en la aleatoriedad. Luego agrupa los síntomas que comparten causa, porque tres fallos suelen salir de dos problemas.

Solo entonces corrige, con un cambio por causa y tocando lo mínimo. Cierra con las pruebas: las entradas que fallaron y dos o tres nuevas para comprobar que el arreglo no ha roto lo que iba bien. Si quieres convertir esas pruebas en algo que se repita con cada cambio, el paso siguiente es un [banco de pruebas para las respuestas de un agente](/skills/banco-de-pruebas-respuestas-agente).

## Un ejemplo

```text
Usa la skill de arreglo de un prompt que da malos resultados.

Este prompt resume llamadas comerciales para pegarlas en el CRM.
Te pego el prompt, tres transcripciones y los tres resúmenes
que salieron. Problemas: a veces se inventa el presupuesto del
cliente, los resúmenes salen larguísimos y en uno puso como
próximo paso algo que nadie dijo en la llamada.

Lo que quiero: un resumen de 5 a 8 líneas, solo con lo que se
dijo, y los campos de presupuesto y próximo paso vacíos si no
se mencionaron. Corre en una automatización con un modelo de
OpenAI.
```

Lo que devuelve es la lista de comprobaciones que define un buen resumen, la tabla de diagnóstico con cada fallo, su causa y la frase del prompt que lo provoca, una nota sobre lo que conviene revisar fuera del prompt (por ejemplo, si la transcripción llega completa a la automatización), el prompt corregido listo para pegar, el registro de cambios con el antes y el después de cada uno y las entradas con las que comprobar la nueva versión.

## Cuándo no usarla

No sirve para escribir un prompt desde cero. Si todavía no tienes la pieza de instrucciones, empieza por ahí; para un agente de atención, con la skill de [prompt de sistema para agente de soporte](/skills/prompt-de-sistema-agente-soporte).

No garantiza que la versión corregida funcione. Diagnostica y propone, pero la prueba de verdad es pasar el prompt nuevo con entradas reales, y esa la haces tú o la deja preparada si el asistente no puede ejecutarlo.

Tampoco arregla problemas de diseño. Si el fallo es que le estás pidiendo a un solo prompt lo que debería ser un proceso con varios pasos, herramientas y revisión humana, el problema es del agente entero, y eso es lo que cuenta [por qué tu agente de IA falla en el mes dos](/blog/por-que-falla-tu-agente-de-ia).
