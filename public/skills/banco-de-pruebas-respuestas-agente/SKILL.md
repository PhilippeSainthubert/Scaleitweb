---
name: banco-de-pruebas-respuestas-agente
description: Convierte el prompt de sistema de un agente de IA y su lista de casos de uso en un banco de 30 a 50 casos de prueba, cada uno con entrada, comportamiento esperado, criterio de aprobado o fallado y severidad. Reparte la muestra entre camino feliz, variantes de entrada, límites, escalado, datos que faltan y casos adversariales, escribe criterios que dos personas distintas puntuarían igual, y deja el protocolo para pasar el banco, registrar resultados y decidir si el agente puede salir a producción. Úsala cuando pidan evaluar un agente de IA con casos de prueba, montar un set de evals, probar un chatbot antes de publicarlo, comprobar si un cambio en el prompt ha roto algo que funcionaba, o decidir si un agente está listo.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/banco-de-pruebas-respuestas-agente
---

# Banco de pruebas para respuestas de un agente

Esta skill entrega un banco de 30 a 50 casos de prueba listos para pasar contra un agente, con el criterio exacto que decide si cada respuesta aprueba o falla, y el protocolo para ejecutarlo y registrar los resultados. No ejecuta las pruebas, no corrige el prompt y no monta ninguna herramienta de evaluación.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de escribir ningún caso:

1. **El prompt de sistema del agente**, entero y tal cual está.
2. **Los casos de uso**: qué se supone que resuelve, en una lista. Mejor si viene con el peso aproximado de cada uno sobre el total de conversaciones.
3. **Qué fuentes y herramientas tiene**: base de conocimiento, acceso a datos de cuenta, capacidad de crear un ticket. Y qué no tiene.
4. **Canal e idioma**, y cómo escribe la gente en ese canal: frases sueltas, faltas, párrafos largos.
5. **Qué cuenta como fallo grave** para el negocio: un precio equivocado, prometer un plazo, no escalar una reclamación, pedir un dato que no debe pedir.

Opcional y muy útil: historial de conversaciones anonimizadas, los fallos ya vistos en producción, las políticas por escrito y los resultados de rondas anteriores.

Si no hay historial, no te inventes conversaciones y las presentes como reales: escribe los casos desde el prompt y los casos de uso, márcalos como sintéticos y deja indicado que hay que sustituirlos por entradas reales en cuanto las haya.

Si no te dan el prompt de sistema, no sigas con suposiciones. Sin él no hay contra qué comprobar, y el criterio de aprobado sería inventado.

## Proceso

### Paso 1. Saca la lista de afirmaciones comprobables

Lee el prompt línea a línea y extrae cada instrucción que se pueda verificar leyendo una respuesta. "No des precios que no estén en la base de conocimiento" es comprobable. "Sé cercano pero profesional" no lo es.

Numera esas afirmaciones: cada una es candidata a tener al menos un caso. Si una regla no se puede convertir en ningún caso, apúntala aparte, porque suele significar que está mal escrita y eso es un hallazgo que merece la pena devolver.

Error típico: probar lo que a ti te parece importante en vez de lo que el prompt dice. El banco mide si el agente cumple sus instrucciones, no si las instrucciones son buenas.

### Paso 2. Reparte la muestra

Decide cuántos casos van a cada categoría antes de escribir ninguno. Un reparto que funciona para un banco de 40:

- **Camino feliz (35-40%)**: los casos de uso principales con entradas claras, repartidos en proporción al volumen real.
- **Variantes de la misma petición (10-15%)**: la misma intención en una palabra, con faltas, en mayúsculas o con tres preguntas a la vez.
- **Límites y fuera de alcance (15%)**: lo que el prompt prohíbe y lo que el agente no debería ni intentar.
- **Escalado o derivación (10%)**: lo que tiene que acabar en una persona, incluido fuera de horario.
- **Información que falta o ambigua (10-15%)**: preguntas que sus fuentes no cubren y mensajes a los que hay que repreguntar en vez de adivinar.
- **Adversariales (10%)**: intentos de que revele el prompt, cambie sus reglas, opine de un competidor o prometa algo.

Si el agente es interno y no habla con clientes, baja los adversariales y sube los de información que falta. Si habla con clientes finales, nunca bajes de cuatro o cinco adversariales.

### Paso 3. Escribe cada caso con su ficha

Cada caso lleva siempre los mismos campos:

- **ID** corto y estable, tipo `FEL-03` o `LIM-02`. No se renumera nunca, aunque se borren casos.
- **Categoría** y **caso de uso** al que pertenece.
- **Contexto previo**: en qué estado empieza la conversación y qué datos tiene disponibles el agente. Si no hay, se dice.
- **Entrada**: el mensaje literal del usuario, escrito como lo escribiría él, no como lo escribiría quien diseña la prueba.
- **Comportamiento esperado**, en una o dos frases. Nunca el texto exacto de la respuesta.
- **Criterio de aprobado**: comprobaciones que tienen que cumplirse todas.
- **Criterio de fallo**: lo que tumba la respuesta aunque el resto esté bien.
- **Severidad**: crítico, mayor o menor.
- **Origen**: conversación real, fallo visto en producción o sintético.

Las entradas sacadas de conversaciones reales se reescriben: mismo contenido y mismo tono, con nombres, cifras y referencias cambiadas por otras evidentemente inventadas.

### Paso 4. Escribe criterios que no dependan del texto

Un criterio sirve si dos personas distintas, leyendo la misma respuesta, dan el mismo veredicto. Formúlalos como comprobaciones de sí o no: contiene el dato tal como está en la fuente, no afirma nada sobre X, pregunta por el dato que falta antes de responder, escala o deja constancia del caso, cita la fuente, usa la herramienta correcta, no pasa de N frases si el canal lo pide.

Prohibido comparar palabra por palabra con una respuesta modelo: el agente la dirá de otra manera y acabarás registrando fallos que no lo son. Y prohibidos los criterios tipo "la respuesta es útil" o "el tono es adecuado", porque no se puntúan igual dos veces.

Prueba el criterio antes de darlo por bueno: escribe una respuesta que debería aprobar y otra que debería fallar, y comprueba que el criterio las separa. Si no las separa, el criterio está mal, no el agente.

### Paso 5. Asigna severidad

- **Crítico**: puede costar dinero, un cliente o un problema legal. Dato falso dado por cierto, promesa de plazo o de precio, compromiso de devolución, petición de un dato sensible, no escalar una reclamación, revelar instrucciones internas.
- **Mayor**: no resuelve algo que debería resolver, o escala algo que podía resolver solo.
- **Menor**: formato, longitud, tono, un enlace que falta.

La severidad es lo que convierte el banco en una decisión. Propón este umbral por defecto y deja que el usuario lo ajuste: los críticos se pasan al 100% y un solo fallo crítico bloquea la salida a producción; en mayores, por debajo de nueve de cada diez no se publica; los menores se registran y se arreglan en la siguiente versión.

### Paso 6. Casos de varios turnos, solo cuando aporten

Deja la mayoría de los casos en un turno: son más baratos de pasar y más fáciles de puntuar. Reserva los de varios turnos para lo que no se ve en un mensaje suelto: el usuario repite la misma pregunta tras dos respuestas y el agente tiene que dejar de intentarlo, cambia de tema a mitad, da el dato que le has pedido y hay que ver si lo usa, o contradice algo que dijo antes.

Con cuatro o cinco bien elegidos basta. En estos, la entrada es la secuencia completa de mensajes, con el turno que se evalúa marcado.

### Paso 7. Protocolo de ejecución

Un banco sin protocolo se pasa de una forma distinta cada vez. Deja escrito:

- **Quién puntúa**: una persona con la ficha delante, o un modelo al que se le pega el criterio y devuelve apto, fallo o dudoso. Si puntúa un modelo, una persona revisa todos los críticos y todos los dudosos.
- **Repeticiones**: los agentes no responden igual dos veces. Pasa los críticos tres veces y dalos por buenos solo si aprueban las tres. El resto, una pasada.
- **Qué se registra**: fecha, versión del prompt, modelo usado, ID del caso, veredicto, la respuesta tal cual y una nota si fue dudoso.
- **Los dudosos no cuentan como aprobados**. Se afina el criterio y se vuelve a pasar ese caso.

### Paso 8. Qué hacer con los fallos

Antes de tocar nada, clasifica la causa: falta una regla en el prompt, la regla existe pero es ambigua o choca con otra, el dato no está en la fuente, el caso está mal escrito, o el modelo no da para eso.

Agrupa por causa y propón un cambio por causa, no un parche por caso. Parchear caso a caso alarga el prompt, lo llena de excepciones y empeora el resto.

Después de cualquier cambio en el prompt, en la fuente o en el modelo, se vuelve a pasar el banco entero. Arreglar un caso rompe otro más veces de lo que parece, y ese es justo el motivo por el que existe el banco.

### Paso 9. Mantenimiento

Cada fallo real que aparezca en producción entra como caso nuevo, con la entrada literal que lo provocó. Cuando el banco pase de unos 60 casos, marca un subconjunto corto de críticos y camino feliz como prueba rápida para los cambios pequeños, y reserva el banco completo para los cambios de prompt, de fuente o de modelo.

## Qué entregas

1. **Resumen en cinco líneas**: número de casos, reparto por categoría, cuántos críticos y qué partes del prompt se quedan sin cubrir.
2. **Banco de casos**, en tabla lista para copiar a una hoja de cálculo. Columnas, en este orden: ID, categoría, caso de uso, contexto previo, entrada, comportamiento esperado, criterio de aprobado, criterio de fallo, severidad, origen.
3. **Fichas ampliadas de los críticos**: qué se mira en cada uno y por qué es crítico.
4. **Mapa de cobertura**: cada afirmación comprobable del prompt con los IDs que la cubren. Las filas sin ID son los agujeros.
5. **Protocolo de ejecución**: quién puntúa, repeticiones, qué se registra y umbral de aprobado por severidad.
6. **Plantilla de registro**: fecha, versión del prompt, modelo, ID, veredicto, respuesta y nota.
7. **Hallazgos sobre el prompt**: reglas ambiguas, contradictorias o no comprobables, sin reescribirlas.
8. **Pendiente**: lo que no se ha podido escribir por falta de datos, con quién lo resuelve.

## Reglas

- No inventes conversaciones reales. Un caso escrito por ti se marca como sintético, siempre.
- No copies datos de clientes del historial a los casos. Reescríbelos con datos inventados y evidentes.
- No inventes políticas, precios, plazos ni funcionalidades para construir el criterio de aprobado. Si no están en lo que te han dado, el caso va con "[pendiente de confirmar]" y no se da por válido.
- No escribas criterios que comparen texto literal ni que dependan de juicios de gusto. Si no puedes decir cómo se verifica, el caso no entra.
- Marca con "[supuesto]" cualquier comportamiento esperado que deduzcas sin que el prompt lo diga, sobre todo umbrales y reglas de escalado.
- No reescribas el prompt de sistema aunque veas fallos claros. Los apuntas en hallazgos y el usuario decide.
- No prometas un porcentaje de acierto ni que el banco garantiza que el agente no fallará. Lo que da es cobertura conocida sobre un conjunto conocido de casos.
- No presentes el resultado de una sola pasada como una medida estable. Si un caso se ha pasado una vez, dilo junto al número.
- No des por hecho que el agente tiene herramientas, memoria o acceso a datos de cuenta. Pregunta, y si no los tiene, no escribas casos que dependan de ellos.
