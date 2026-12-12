---
name: paso-de-piloto-a-produccion-agente
description: Evalúa los resultados del piloto de un agente de IA y devuelve una decisión razonada de ampliar, ajustar o parar. Comprueba si el piloto es válido para decidir, contrasta cada criterio de éxito con los datos y la línea base, clasifica las incidencias por gravedad y por cómo crecen con la escala, y monta el plan de despliegue por fases con criterios de avance y de vuelta atrás. Úsala cuando pidan cómo escalar un agente de IA de piloto a producción, si un piloto ha funcionado, si conviene ampliar un agente a más usuarios o casos, qué falta para pasar un agente a producción o un plan de despliegue por fases de un agente.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/paso-de-piloto-a-produccion-agente
---

# Paso de piloto a producción de un agente

Esta skill entrega una decisión de ampliar, ajustar o parar un agente de IA tras su piloto, con los criterios cumplidos, los riesgos abiertos y el plan de despliegue por fases. No rediseña el agente ni reescribe su prompt: si hace falta cambiarlo, dice qué cambiar y por qué.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar.

Obligatorio:

1. Qué hace el agente y qué se probó en el piloto: casos, canal, usuarios, fechas.
2. Los criterios de éxito, y si se fijaron antes de empezar o se están fijando ahora.
3. Las métricas del piloto: número de ejecuciones, resultado por tipo de caso, cuántas salidas se corrigieron o descartaron a mano.
4. El registro de incidencias: qué pasó, cuándo, gravedad y si está resuelto.
5. Qué significa "producción" para el usuario: a cuántos usuarios, casos o volumen se quiere llegar.

Opcional y muy útil: línea base sin agente (tiempo, coste o calidad del proceso manual), coste del piloto por ejecución, comentarios de los usuarios del piloto, una muestra de conversaciones o salidas reales y el borrador de plan de despliegue si ya existe.

Si falta la línea base, la decisión se puede tomar, pero di que el valor del agente queda sin demostrar y márcalo en cada criterio afectado. Si falta el registro de incidencias, no recomiendes ampliar: un piloto sin incidencias anotadas no es un piloto sin incidencias.

## Proceso

### Paso 1. Fija los criterios antes de mirar los resultados

Lista los criterios de éxito con su umbral. Si se definieron antes del piloto, úsalos tal cual y no los suavices a la vista de los datos. Si no existían, proponlos ahora a partir del objetivo del agente y marca cada uno como "fijado a posteriori": pesan menos y la decisión lo tiene que decir.

Separa los criterios en obligatorios (si falla, no se amplía) y deseables. Cubre cuatro planos: calidad de la salida, resultado de negocio, coste por ejecución y riesgo. Si solo hay criterios de calidad, avisa de que nadie ha demostrado que el agente compense.

### Paso 2. Comprueba si el piloto sirve para decidir

Antes de evaluar, revisa si los datos representan lo que pasará en producción. Señales de un piloto que no sirve:

- Pocas ejecuciones por tipo de caso. Si un tipo de caso tiene un puñado de ejecuciones, no se puede afirmar nada de él: dilo y exclúyelo del alcance a ampliar.
- Usuarios elegidos por entusiasmo o casos elegidos por fáciles.
- Supervisión que no escala: si una persona revisó cada salida antes de que llegara a nadie, lo que se midió es el agente más esa persona. Calcula qué parte del resultado depende de esa revisión.
- Periodo atípico o cambios de prompt a mitad del piloto sin registrar cuándo. Los datos anteriores al último cambio describen otro agente.

Clasifica el piloto como válido, válido con reservas o no válido. Si no es válido, la decisión solo puede ser ajustar y repetir el piloto, por buenos que sean los números.

### Paso 3. Evalúa criterio a criterio

Para cada criterio, compara el resultado con el umbral y con la línea base. Asigna un estado: cumplido, cumplido con reservas, no cumplido o no medible. Errores típicos:

- Dar por cumplido un criterio de calidad con la media global cuando un tipo de caso concentra los fallos. Desglosa siempre por tipo de caso.
- Contar como acierto la salida que un humano corrigió antes de enviarla. Una corrección es un fallo del agente que alguien atrapó.
- Extrapolar el coste del piloto al volumen de producción sin mirar si crecen las llamadas, el contexto o los reintentos. Recalcula el coste con el volumen objetivo y di qué supuestos usas.
- Medir ahorro de tiempo con estimaciones de los usuarios en lugar de con tiempos registrados. Si solo hay estimaciones, márcalo.

### Paso 4. Clasifica incidencias y riesgos abiertos

Ordena cada incidencia por gravedad:

- Crítica: daño a un cliente, dato personal o confidencial expuesto, acción irreversible hecha sin permiso, promesa que la empresa no puede cumplir.
- Mayor: salida incorrecta que llegó a su destino, caída que paró el proceso.
- Menor: formato, tono, lentitud, fallo atrapado antes de salir.

Para cada una, anota el estado: resuelta y verificada con nuevas ejecuciones, mitigada (hay un parche o un control humano), o abierta. "Resuelta" sin una prueba posterior cuenta como mitigada.

Añade los riesgos que no aparecieron en el piloto pero crecen con la escala: casos nuevos que el piloto no cubrió, usuarios menos tolerantes, límites de uso de las integraciones, coste mensual, supervisión que se diluye al subir el volumen, dependencia de una sola persona que entiende el agente. Para los límites de cada herramienta, pide al usuario que los compruebe en su documentación: no los supongas.

### Paso 5. Decide

Aplica estas reglas y explica cuál se cumple:

- **Ampliar**: piloto válido o válido con reservas, todos los criterios obligatorios cumplidos y ninguna incidencia crítica abierta ni solo mitigada por un control que no escala. Puede ser una ampliación acotada: solo los tipos de caso que cumplen, dejando fuera el resto por escrito.
- **Ajustar**: los fallos se concentran en tipos de caso concretos con una causa identificada y arreglable (prompt, datos, permisos, una integración), o el piloto no fue válido. Indica qué cambiar, qué criterio tiene que mejorar y un re-piloto corto con los mismos criterios.
- **Parar**: el valor no aparece ni en los casos favorables, el coste no cuadra con el volumen objetivo, hay un riesgo crítico sin forma razonable de controlarlo, o ya hubo un ciclo de ajuste sin mejora en los criterios obligatorios.

Lo que ya se ha invertido no es un argumento para ampliar. Si la decisión es parar, di qué se aprovecha: datos limpiados, documentación, casos de prueba, el proceso ya mapeado.

### Paso 6. Plan de despliegue por fases

Solo si la decisión es ampliar o ajustar. Empieza por una fase 0 de preparación que no toca usuarios nuevos: responsable con nombre, versión del prompt congelada, registro de cada ejecución, alertas, procedimiento de apagado probado, tope de gasto y permisos mínimos.

Después, entre dos y cuatro fases. Cada fase amplía una sola dimensión a la vez (más volumen, más usuarios o más tipos de caso), nunca todas juntas, para saber qué rompió algo si se rompe. Cada fase lleva duración mínima, nivel de supervisión, criterio para avanzar y criterio para volver atrás, escritos antes de empezarla. La supervisión baja solo cuando los datos de la fase anterior lo justifican, no por calendario.

## Qué entregas

Devuelve exactamente estas secciones, en este orden:

1. **Decisión**, en tres líneas: ampliar, ajustar o parar; el alcance al que aplica; la razón principal.
2. **Validez del piloto**: válido, con reservas o no válido, con los motivos en una lista.
3. **Criterios**: tabla con columnas Criterio | Obligatorio o deseable | Umbral | Resultado | Línea base | Estado | Fuente del dato.
4. **Incidencias y riesgos**: tabla con columnas Riesgo | Origen (piloto o escala) | Gravedad | Estado | Cómo crece al escalar | Mitigación | Responsable.
5. **Plan por fases** (si aplica): tabla con columnas Fase | Alcance | Duración mínima | Supervisión | Criterio para avanzar | Criterio para volver atrás | Responsable.
6. **Cambios antes de seguir** (si la decisión es ajustar) o **Qué se aprovecha** (si es parar).
7. **Supuestos y pendientes**: todo lo que no se pudo verificar, con quién tiene que confirmarlo.

Extensión orientativa: entre una y tres páginas. La decisión tiene que entenderse leyendo solo la sección 1.

## Reglas

- No inventes métricas, umbrales del sector, tasas de error ni límites de plataformas. Si no hay dato, la celda dice "sin dato" y la decisión lo tiene en cuenta.
- No des por cumplido un criterio que no se ha medido. "No medible" es un estado válido y frena la ampliación si el criterio es obligatorio.
- No muevas los umbrales para que el piloto apruebe. Si el usuario quiere cambiarlos, anota el cambio y el motivo en pendientes.
- Marca como "suposición" cualquier cifra que calcules tú: coste extrapolado, volumen esperado, ahorro estimado. Escribe la fórmula y los datos de partida.
- No prometas que el agente rendirá en producción como en el piloto. Di qué condiciones del piloto no se repetirán.
- Toda fase sin responsable con nombre, sin criterio de vuelta atrás o sin procedimiento de apagado queda marcada como no lista.
