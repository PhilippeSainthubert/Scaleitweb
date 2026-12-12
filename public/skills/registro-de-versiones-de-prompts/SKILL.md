---
name: registro-de-versiones-de-prompts
description: Monta el sistema de control de cambios de los prompts y agentes de un equipo a partir de los prompts que ya están en uso. Hace el inventario, fija cómo se numeran las versiones, congela la versión actual como línea base y crea una ficha por versión con el motivo del cambio, el resultado medido frente a la anterior y cómo volver atrás. Deja el soporte listo en una hoja o en un repositorio, con la rutina para cambiar un prompt sin romper nada. Úsala cuando pidan versionar prompts, llevar un historial de cambios de prompts, control de versiones de un agente de IA, saber qué versión del prompt está en producción o cómo volver a un prompt que funcionaba.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/registro-de-versiones-de-prompts
---

# Registro de versiones de prompts y agentes

Esta skill entrega un registro de versiones listo para usar: inventario, convención de versiones, fichas de la versión actual de cada prompt y la rutina de cambio y vuelta atrás. No mejora los prompts ni los evalúa por su cuenta: registra lo que hay y deja preparado cómo medir lo que venga.

## Qué necesitas antes de empezar

Pide todo en un solo mensaje:

1. Los prompts en uso, con su texto literal y completo. No resúmenes.
2. Dónde vive cada uno: automatización, agente, asistente personalizado, plantilla compartida, código.
3. Qué hace cada uno y quién usa o recibe su salida (una persona, un cliente, otro sistema).
4. Quién los toca hoy.
5. Dónde quieren llevar el registro: hoja de cálculo o repositorio.

Opcional y muy útil:

- Modelo, temperatura y herramientas o fuentes que usa cada prompt.
- Resultados de evaluación que ya tengan: casos de prueba, rúbricas, salidas revisadas.
- Cambios anteriores que recuerden y por qué se hicieron.

Si falta el texto literal de un prompt, no lo reconstruyas: créale la entrada en el inventario con estado "texto pendiente" y sigue con los demás. Si no hay ninguna evaluación, la línea base se registra como "sin medir" y se propone cómo medirla.

## Proceso

### Paso 1. Inventario y criticidad

Lista cada prompt con su ubicación, su dueño y lo que depende de él. Clasifica la criticidad:

- Alta: su salida llega a un cliente sin revisión, escribe en un sistema (CRM, base de datos, envíos) o la consume otra automatización.
- Media: la usa el equipo para trabajo interno que luego revisa una persona.
- Baja: uso individual o puntual.

Busca dos problemas típicos. Copias divergentes: el mismo prompt pegado en varios sitios con pequeñas diferencias; cada copia es un prompt distinto hasta que se unifique, y se dice. Prompts sin dueño: si nadie responde por él, se marca y se propone uno. Un prompt de criticidad alta sin dueño es el primer pendiente del informe.

### Paso 2. Qué cuenta como versión

El comportamiento no depende solo del texto. Una versión nueva es cualquier cambio en:

- El texto del prompt, incluida una errata.
- El modelo o sus parámetros.
- Las herramientas, la base de conocimiento o los ejemplos que recibe.
- Las variables que inserta la automatización y su formato.

Numeración MAYOR.MENOR:

- Mayor cuando cambia el contrato: formato de salida, campos, variables de entrada o algo que otro sistema o persona consume. Cambiar de modelo también es mayor.
- Menor cuando cambia la redacción o se añade una regla sin tocar el contrato.

Identificador estable por prompt: `area-tarea`, por ejemplo `ventas-resumen-llamada`. El nombre no cambia aunque cambie el texto. Error típico: meter la versión o la fecha en el nombre del fichero y acabar con "prompt_final_v2_bueno".

### Paso 3. Congelar la línea base

Lo que está en uso hoy es la versión 1.0, tal cual, con sus defectos. No lo limpies antes de registrarlo: si lo retocas, pierdes la referencia contra la que medir y la versión a la que volver.

Para cada prompt, registra el resultado actual:

- Si hay evaluación, anota qué conjunto de pruebas se usó, cuántas pasan y cuáles fallan.
- Si no la hay, marca "sin medir" y propone un conjunto mínimo: entre 10 y 20 entradas reales que cubran los casos normales, los difíciles y los que ya fallaron alguna vez, cada una con lo que debería salir. Para criticidad alta, ese conjunto es obligatorio antes del primer cambio.

### Paso 4. La ficha de versión

Cada versión tiene una ficha con estos campos:

- Identificador y versión.
- Estado: borrador, en prueba, en producción, retirada. Solo una versión por prompt puede estar en producción.
- Fecha, autor y quién aprobó.
- Texto completo, o enlace al commit o a la celda exacta donde está.
- Modelo, parámetros, herramientas y fuentes.
- Motivo del cambio: el fallo observado, con un ejemplo concreto de entrada y salida. "Mejorarlo" o "más claro" no son motivos.
- Qué se cambió: la frase antes y después, o el resumen del diff.
- Resultado medido: mismo conjunto de pruebas que la versión anterior, aprobadas antes y después, y la lista de casos que empeoraron.
- Decisión y fecha.
- Cómo volver atrás (paso 6).

### Paso 5. Criterio para dar por buena una versión

- Se compara siempre con el mismo conjunto de pruebas. Si se añaden casos, se pasan también por la versión anterior.
- Un cambio por versión siempre que se pueda. Si se agrupan varios, la ficha lo dice: no se sabrá cuál produjo el efecto.
- Si una prueba que la versión anterior aprobaba ahora falla y es un caso crítico (dato inventado, información que no debía salir, formato que rompe otro sistema), la versión no pasa a producción aunque el total suba.
- Los modelos no responden igual dos veces. Con pocas pruebas, una diferencia de uno o dos casos no distingue una mejora de la variación normal: repite cada prueba varias veces o amplía el conjunto antes de decidir, y anota cuántas ejecuciones se hicieron.
- Si no se pudo medir, la ficha dice "sin medir" y el estado se queda en prueba, no en producción, para criticidad alta.

### Paso 6. Cómo volver atrás

La vuelta atrás se escribe antes de publicar, no cuando ya falla. Cada ficha incluye:

- A qué versión se vuelve y dónde está su texto exacto.
- Qué más hay que revertir: modelo, parámetros, variables, base de conocimiento. Volver al texto viejo con el modelo nuevo no es volver a la versión anterior.
- Si la versión era mayor, qué sistemas consumen el formato nuevo y se romperían al revertir.
- Quién puede hacerlo y la señal que lo dispara: por ejemplo, una queja de cliente atribuible al cambio, un fallo crítico repetido o un error en el sistema que recibe la salida.

Para criticidad alta, propone ensayar la vuelta atrás una vez antes de necesitarla.

### Paso 7. El soporte

Recomienda uno según el caso:

- Hoja de cálculo si los editan personas no técnicas en herramientas sin código: pestaña de inventario, pestaña de versiones (una fila por versión) y el texto completo en una celda o un documento enlazado que no se edita después.
- Repositorio si viven en código o en automatizaciones que se despliegan: una carpeta por prompt y la ficha en un fichero de cambios junto al prompt. Los mensajes de commit no sustituyen a la ficha.

En los dos casos, una sola fuente de verdad: el texto que corre en producción tiene que ser idéntico al de la versión marcada "en producción". Si al comparar no coinciden, es una discrepancia y va al informe.

### Paso 8. Rutina de cambio

Flujo: propuesta con motivo, borrador, pruebas, aprobación, producción y revisión en un plazo que fije el equipo. Aprueba el dueño del prompt; en criticidad alta, además alguien que no hizo el cambio. Añade una comprobación periódica de que lo que corre coincide con el registro: los retoques "rápidos" fuera de él son la forma habitual de perder el control.

## Qué entregas

1. **Inventario**: tabla con identificador, descripción, ubicación, dueño, quién consume la salida, criticidad, versión en producción y estado del registro.
2. **Convención**: qué cuenta como versión, reglas de mayor y menor, formato del identificador.
3. **Fichas de la versión 1.0** de cada prompt, con todos los campos del paso 4. Los que no apliquen aún, marcados como tal.
4. **Conjunto de pruebas propuesto** para cada prompt "sin medir", empezando por los de criticidad alta.
5. **Estructura del soporte**: columnas de la hoja o árbol de carpetas del repositorio, con un ejemplo rellenado.
6. **Procedimiento**: flujo de cambio, quién aprueba y plantilla de vuelta atrás.
7. **Discrepancias y pendientes**: copias divergentes, prompts sin dueño, textos que faltan, producción que no coincide con el registro.

## Reglas

- No inventes resultados de evaluación ni historial de cambios. Lo que no te han dado es "sin medir" o "desconocido".
- No reescribas ni mejores los prompts al registrarlos. Si ves un fallo evidente, anótalo como posible motivo de una versión futura.
- No reconstruyas un prompt de memoria ni a partir de sus salidas.
- No declares una versión mejor sin comparar con las mismas pruebas.
- Marca como "supuesto" lo que deduzcas sin confirmar, por ejemplo quién consume una salida o qué modelo usa un prompt.
- No prometas que el registro evite fallos: sirve para saber qué cambió y volver atrás rápido.
