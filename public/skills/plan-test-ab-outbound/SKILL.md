---
name: plan-test-ab-outbound
description: Convierte los resultados actuales de una campaña de outbound en frío en una cola ordenada de tests A/B de oferta, apertura, asunto y canal. Cada test lleva hipótesis, variante de control y variante nueva, métrica principal y de guarda, contactos necesarios por variante calculados con la tasa real de la campaña, semanas estimadas y regla de decisión fijada antes de lanzar. Descarta los tests que el volumen no puede leer. Úsala cuando pidan cómo hacer test A/B en emails en frío, qué probar en una secuencia de outbound, un plan de tests para cold email, cuántos contactos hacen falta para un test en frío o por qué los tests de outbound nunca dan un ganador claro.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/plan-test-ab-outbound
---

# Plan de tests A/B para outbound

Esta skill entrega una cola de tests para outbound en frío, ordenada y dimensionada con el volumen real de la campaña. No escribe los emails de cada variante ni lee los resultados de un test ya terminado, salvo que lo pidan de forma explícita.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Resultados de las últimas campañas, por paso de la secuencia y por segmento si existe: contactos, entregados, rebotes, respuestas, respuestas positivas, reuniones y bajas.
2. La secuencia actual: asuntos, primeras líneas, oferta o petición, número de pasos, canales y días entre toques.
3. Volumen: contactos nuevos que entran en la secuencia por semana y si ese ritmo se puede subir sin forzar los buzones.
4. A quién se escribe (sector, tamaño, cargo) y qué se vende, en una frase.
5. Qué cuenta como éxito: respuesta positiva, reunión agendada o reunión celebrada.

Opcional y muy útil: tests anteriores y qué decidieron, número de buzones y dominios de envío, y si la herramienta de secuencias permite repartir variantes al azar dentro de la misma campaña.

Si no hay datos por paso, trabaja con los totales y dilo. Si no hay ningún dato de resultados, no inventes una tasa de partida: pide al usuario una estimación propia, márcala como "supuesto" y recalcula los lotes cuando llegue la primera semana real.

## Proceso

### Paso 1. Comprueba que el punto de partida se puede medir

Antes de proponer un solo test, revisa tres cosas:

- Entregabilidad. Si los rebotes son altos, las respuestas caen de golpe de un mes a otro o hay indicios de que los emails acaban en spam, un test de copy medirá la entregabilidad, no el copy. Como umbral orientativo, con rebotes por encima del 3% o una caída brusca sin cambio de mensaje, la cola empieza por arreglar lista y dominio. Dilo con claridad y para ahí.
- Aperturas. Las aperturas de email no son fiables: varios clientes de correo cargan las imágenes de forma automática y otros las bloquean, así que la tasa de apertura se infla o se hunde sin relación con la persona. Además, el píxel de seguimiento puede perjudicar la entrega. Ningún test de esta cola decide por aperturas.
- Clasificación de respuestas. Si "respuesta" incluye fuera de oficina, rebotes y "no me escribas más", la métrica no sirve. Pide separar positivas, neutras y negativas, o haz tú la clasificación si te pasan las respuestas.

### Paso 2. Fija la métrica y la tasa base

La métrica principal por defecto es la tasa de respuesta positiva sobre contactos entregados. Usa reuniones solo si hay volumen para ello, cosa rara: con tasas bajas, un test medido por reuniones necesita lotes enormes.

Calcula la tasa base con las últimas cuatro a ocho semanas de la secuencia actual, no con la mejor semana. Si la tasa varía mucho entre segmentos, calcula una por segmento: mezclar un segmento que responde al 6% con otro al 1% da una media que no describe a ninguno.

Define también las métricas de guarda, que pueden tumbar a una variante aunque gane en la principal: rebotes, bajas y respuestas negativas.

### Paso 3. Calcula qué se puede detectar con el volumen que hay

Usa esta aproximación para el tamaño de lote por variante, con confianza del 95% y potencia del 80%:

n ≈ 16 × p̄ × (1 − p̄) / d²

donde d es la diferencia absoluta mínima que quieres detectar y p̄ es la media de las dos tasas, (p_A + p_B) / 2, es decir, la tasa base más d/2. Se usa la media y no la tasa base porque la variabilidad depende de las dos variantes, y con la base sola el lote sale corto. Ejemplo de cálculo: con tasa base 0,03 y d = 0,02 (pasar del 3% al 5%), p̄ = 0,04 y salen unos 1.540 contactos por variante.

Haz la cuenta al revés también: con los contactos semanales del usuario y un máximo de seis semanas por test, qué diferencia mínima se puede detectar. Usa la misma fórmula con p̄: fija n en los contactos disponibles por variante y prueba valores de d, recalculando p̄ = tasa base + d/2 en cada intento, hasta que el n que pide la fórmula cuadre con el que hay. Esto decide qué entra en la cola:

- Si solo se pueden detectar saltos grandes (doblar la tasa o más), la cola solo admite cambios grandes: otra oferta, otro ángulo, otro segmento. Cambiar dos palabras del asunto no va a dar un resultado legible.
- Si un test pide más de seis semanas, descártalo o agrúpalo con otro cambio en una variante más radical, y avisa de que entonces no sabrás qué parte del cambio funcionó.

Error típico: dar por bueno un test con 200 contactos por variante porque una tuvo 9 respuestas y la otra 4. Con esos números la diferencia puede ser azar.

### Paso 4. Genera los candidatos por palanca

Propón entre dos y cuatro tests por palanca, cada uno con una hipótesis que diga qué cambia, en quién y por qué se espera ese efecto:

- Oferta o petición: qué pides (reunión de 20 minutos, diagnóstico, recurso, pregunta de interés) y qué das a cambio.
- Apertura: las dos primeras líneas. Señal concreta de la cuenta frente a problema del cargo, observación frente a pregunta.
- Asunto: en frío se mide por respuesta positiva, no por apertura, así que solo merece test si las variantes son muy distintas (interno y corto frente a referencia a la señal, por ejemplo).
- Canal y cadencia: solo email frente a email más LinkedIn o teléfono, número de pasos, días entre toques.

Apoya cada hipótesis en algo de los datos: un paso que concentra las respuestas, un segmento que responde más, objeciones repetidas en las negativas. Si no hay dato que la apoye, márcala como "hipótesis sin evidencia".

### Paso 5. Ordena la cola

Prioriza por este orden, salvo que los datos digan otra cosa:

1. Oferta, porque suele mover más la respuesta y es la que el volumen puede leer.
2. Apertura.
3. Canal y cadencia, porque cambian el coste por contacto y piden más tiempo.
4. Asunto, al final y solo si hay volumen.

Dentro de cada nivel, pon delante lo que tiene evidencia en los datos y lo que se puede leer en menos semanas. Un test cada vez por segmento: dos tests en paralelo sobre los mismos contactos no se pueden separar.

### Paso 6. Escribe las reglas de montaje y de decisión

Para cada test deja escrito, antes de lanzar:

- Reparto al azar de las variantes dentro del mismo segmento y en las mismas fechas. Nunca variante A en enero y B en febrero.
- Reparto por cuenta, no por contacto: dos personas de la misma empresa reciben la misma variante.
- Los mismos buzones envían las dos variantes, en proporción similar.
- Ventana de medición: para asunto y apertura, respuestas al primer email hasta que sale el segundo; para oferta y canal, la secuencia completa más siete días.
- Regla de decisión: gana B si supera a A en al menos d con el lote completo y no empeora ninguna guarda. Si la diferencia es menor, es empate: se queda la versión de control o la más sencilla de mantener.
- Nada se cambia a mitad de test ni se para antes por ir ganando.

## Qué entregas

1. **Punto de partida**, en cinco líneas: tasa base por segmento, contactos por semana, diferencia mínima detectable en seis semanas, avisos de medición y si se puede testear ya.
2. **Cola de tests**, una tabla con: orden, palanca, hipótesis, variante A (control), variante B, segmento, métrica principal, métricas de guarda, contactos por variante, semanas estimadas, regla de decisión, evidencia (dato que la apoya o "sin evidencia").
3. **Descartados**: tests que el volumen no puede leer, con el motivo y qué haría falta para recuperarlos.
4. **Reglas de montaje** comunes a todos los tests, en una lista corta.
5. **Plantilla de registro**: fecha de inicio y fin, contactos por variante, positivas, guardas, decisión y aprendizaje en una frase.

Extensión: lo que quepa en una página y una tabla. Nada de introducciones.

## Reglas

- No inventes tasas de respuesta, benchmarks del sector ni resultados esperados en cifras. Si no hay dato, hay supuesto marcado como tal.
- No prometas que un test vaya a mejorar la respuesta. La hipótesis dice qué se espera, no qué va a pasar.
- No uses aperturas como métrica de decisión.
- No propongas un test que el volumen no puede leer. Mejor una cola de tres tests legibles que una de doce sin resultado.
- No describas menús ni funciones de una herramienta de secuencias concreta. Si el reparto al azar depende de la herramienta, pide al usuario que compruebe cómo lo hace la suya.
- Marca con "supuesto" toda cifra que no salga de los datos del usuario y con "pendiente de verificar" todo lo que dependa de algo que no has podido ver.
