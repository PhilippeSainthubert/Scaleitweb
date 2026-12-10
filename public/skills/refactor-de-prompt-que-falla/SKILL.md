---
name: refactor-de-prompt-que-falla
description: Diagnostica un prompt que da malos resultados a partir del propio prompt y de dos o tres salidas que fallaron. Describe cada fallo como un síntoma observable, localiza la frase del prompt (o la ausencia) que lo provoca, descarta las causas que no están en el prompt y devuelve la versión corregida con cada cambio justificado y las pruebas para comprobarla. Úsala cuando pidan arreglar un prompt, por qué mi prompt no funciona bien, por qué ChatGPT no hace lo que le pido, mejorar un prompt que da respuestas malas, depurar el prompt de sistema de un agente o revisar un prompt que se inventa datos o ignora el formato.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/refactor-de-prompt-que-falla
---

# Arreglo de un prompt que da malos resultados

Esta skill entrega un diagnóstico de por qué falla un prompt, fallo por fallo, y la versión corregida con el motivo de cada cambio. No reescribe el prompt desde cero por gusto ni garantiza que la nueva versión funcione: dice qué cambiar, por qué y cómo comprobarlo.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. El prompt actual, entero y literal. Si es un prompt de sistema con plantilla, también cómo se rellenan las variables.
2. Dos o tres salidas malas, completas, cada una con la entrada que la produjo.
3. Qué esperabas en cada caso: una salida buena de ejemplo o, mejor, qué tenía que cumplir.

Opcional y muy útil: una salida que sí salió bien, el modelo y la herramienta donde corre, con qué frecuencia falla (siempre, a veces, con cierto tipo de entrada) y si algo cambió hace poco.

Si solo hay una salida mala, avisa de que un fallo aislado puede ser aleatorio. Si no hay entradas, marca como "sin confirmar" todo diagnóstico que dependa de lo que recibió el modelo. Si falta el resultado esperado, dedúcelo de las salidas malas y pide confirmación en la entrega: arreglar hacia un objetivo equivocado es peor que no arreglar.

## Proceso

### Paso 1. Escribe qué es una salida buena

Antes de mirar el prompt, convierte el resultado esperado en una lista de comprobaciones de sí o no: "usa solo datos de la entrada", "máximo tres párrafos", "termina con una pregunta", "no menciona precios". Entre cuatro y diez comprobaciones.

Este paso existe porque la mitad de los prompts que "no funcionan" nunca dicen qué es funcionar. Si al escribir la lista descubres criterios que el usuario tiene en la cabeza y no están en el prompt, apúntalos: ya son un hallazgo.

### Paso 2. Describe cada fallo como síntoma

Pasa cada salida mala por la lista. Para cada comprobación que no cumple, escribe el síntoma en una frase observable, con la cita de la salida: "inventa un porcentaje que no está en la entrada", no "la respuesta es floja".

Separa tres tipos, porque se arreglan distinto:

- Forma: longitud, estructura, formato, idioma, tono.
- Fondo: datos inventados, razonamiento equivocado, se salta parte de la tarea, responde otra pregunta.
- Límites: hace lo que no debía o no hace lo que debía hacer en un caso especial.

Si el mismo síntoma aparece en todas las salidas, es estructural. Si aparece en una sola, mira qué tenía de distinto esa entrada.

### Paso 3. Localiza la causa en el prompt

Para cada síntoma, busca la frase del prompt responsable o la ausencia que lo explica. Haz esta prueba: si una persona competente que no conoce el contexto recibiera solo este prompt y esta entrada, ¿podría cometer el mismo fallo? Si la respuesta es sí, la causa está en el prompt.

Las causas más habituales, para nombrarlas siempre igual:

- **Instrucción ambigua**: "breve", "profesional", "relevante" sin definir.
- **Instrucciones en conflicto**: "sé exhaustivo" y "máximo 100 palabras". El modelo sacrifica una, y no siempre la misma.
- **Criterio implícito**: lo que el usuario sabe y no escribió. Es la causa más frecuente.
- **Falta de dato**: se pide algo que la entrada no contiene y nadie dice qué hacer entonces. Detrás de casi todo dato inventado está esto.
- **Ejemplo que se copia**: el modelo imita la longitud, la estructura o las frases del único ejemplo.
- **Prohibición sin alternativa**: "no uses jerga" sin decir qué usar.
- **Tarea sobrecargada**: varias tareas en un paso; la más difícil sale mal.
- **Instrucción enterrada**: lo crítico está en mitad de un bloque largo o después de los datos.
- **Datos sin delimitar**: el modelo trata parte de la entrada como orden, o al revés.
- **Formato sin especificar**: se describe el contenido, no la forma de la salida.

Indica tu confianza en cada diagnóstico: alta si señalas una frase concreta y el síntoma se explica solo con ella, media si es la explicación más probable entre varias, baja si es una hipótesis.

### Paso 4. Descarta lo que no está en el prompt

No todo fallo se arregla tocando el prompt. Sospecha de una causa externa cuando:

- La entrada llega mal: variables vacías, texto truncado, otro formato. Pide la entrada real que recibió el modelo, no la que se suponía.
- Falla a veces con la misma entrada: hay variación aleatoria, y habrá que medir sobre varias ejecuciones.
- La tarea necesita una herramienta: cálculos exactos, datos actuales, contar caracteres.
- El fallo apareció tras un cambio de modelo sin tocar el prompt.

Dilo y recomienda qué comprobar. Un prompt perfecto no arregla una variable que llega vacía.

### Paso 5. Agrupa y prioriza

Junta los síntomas que comparten causa: tres fallos distintos suelen salir de dos causas. Ordena las causas por gravedad (fondo y límites antes que forma) y por cuántos fallos explica cada una. El número de cambios debe ser cercano al número de causas, no al de síntomas.

### Paso 6. Corrige con el cambio mínimo

Un cambio por causa. Reescribe el prompt entero solo si las causas son estructurales (orden, tareas mezcladas, datos sin delimitar) o si hay más de cuatro causas independientes, y dilo.

Criterios para cada cambio:

- Sustituye adjetivos por criterios comprobables: "breve" pasa a "entre 80 y 120 palabras".
- Resuelve los conflictos diciendo cuál manda: "si no cabe todo, prioriza X".
- Escribe el criterio implícito como se lo explicarías a un compañero nuevo, con el porqué: ayuda al modelo a generalizar.
- Contra los datos inventados, di qué hacer cuando falta información: marcar el hueco, preguntar o decir que no consta.
- Si un ejemplo se copia, pon dos o tres variados o describe el patrón.
- Convierte cada prohibición en lo que sí hay que hacer, salvo los límites duros.
- Delimita la entrada con etiquetas y pon lo crítico al principio o justo antes de la tarea.
- Si la tarea está sobrecargada, propón partirla en dos pasos.

Errores típicos: añadir mayúsculas o "MUY IMPORTANTE" en vez de aclarar, añadir una regla por cada caso visto (arregla tres salidas y rompe la cuarta) y tocar partes que funcionaban.

### Paso 7. Comprueba contra los fallos y contra lo que puede romperse

Relee la versión nueva con cada entrada que falló y razona si cada comprobación del paso 1 se cumpliría ahora. Después piensa en qué podría empeorar: una regla nueva de longitud puede cortar respuestas que necesitaban ser largas.

Si puedes ejecutar el prompt, pásalo con las entradas originales y cuenta cuántas comprobaciones cumple cada salida. Si no puedes, dilo y deja las pruebas preparadas para que las pase el usuario.

## Qué entregas

1. **Criterio de salida buena**: la lista de comprobaciones, marcando cuáles has deducido tú.
2. **Diagnóstico**, en tabla con columnas: Salida, Síntoma (con cita), Tipo (forma, fondo, límites), Causa, Frase del prompt responsable o "ausencia", Confianza.
3. **Causas fuera del prompt**: qué sospechas y cómo comprobarlo. Si no hay, una línea que lo diga.
4. **Prompt corregido**, completo y listo para copiar, en un bloque de código.
5. **Registro de cambios**, en tabla con columnas: Cambio, Antes, Después, Causa que resuelve, Riesgo.
6. **Pruebas**: las entradas que fallaron más dos o tres entradas nuevas que comprueben que no se ha roto nada, cada una con las comprobaciones que debe cumplir. Si un fallo era intermitente, indica que cada entrada se pase varias veces.
7. **Pendiente de confirmar**: supuestos, criterios deducidos y diagnósticos de confianza baja.

Fuera del prompt corregido, la entrega no debería pasar de una página y media.

## Reglas

- No inventes cómo se comportó el modelo. Diagnostica solo con las salidas que te dan; si deduces algo, márcalo como hipótesis.
- No afirmes que la versión nueva funciona si no la has ejecutado. Di "debería resolver" y remite a las pruebas.
- No culpes a "limitaciones del modelo" sin descartar antes el prompt y la entrada.
- No cambies la tarea. Si crees que el objetivo es el equivocado, dilo aparte y corrige igualmente lo pedido.
- No añadas datos de la empresa o del producto que no te hayan dado: deja `[COMPLETAR: ...]`.
- Conserva el idioma, las variables y la estructura de plantilla del original.
- Marca los supuestos con "Supuesto:" y los criterios deducidos con "Deducido:".
