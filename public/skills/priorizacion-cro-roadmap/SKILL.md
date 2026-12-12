---
name: priorizacion-cro-roadmap
description: Ordena una lista de mejoras de conversión (CRO) de una web B2B con un modelo de puntuación explícito, estima cuánto ingreso puede mover cada una a partir del tráfico, la conversión y el valor de cada paso, decide si se testea, se implanta directamente o se investiga más, y la reparte en un calendario trimestral de ciclos de test que cabe en el tráfico disponible. Úsala cuando pidan priorizar mejoras de conversión, ordenar un backlog de CRO, montar una hoja de ruta de CRO, decidir qué test A/B lanzar primero, estimar el impacto en ingresos de un cambio en la web o planificar los tests del trimestre.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/priorizacion-cro-roadmap
---

# Priorización y hoja de ruta de CRO

Esta skill entrega una lista de mejoras de conversión puntuada con criterios a la vista, el efecto estimado en ingresos de cada una y un calendario trimestral de tests que el tráfico real puede sostener. No genera ideas nuevas desde cero ni diseña las variantes: ordena y planifica las que ya hay.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. La lista de mejoras, aunque esté desordenada, y de dónde sale cada una si se sabe (auditoría, analítica, grabaciones, encuestas, ventas, opinión).
2. Tráfico mensual y conversión de las páginas o pasos afectados en los últimos 3 meses: visitas, envíos de formulario, demos, registros.
3. Qué vale una conversión: tasa de lead a oportunidad y a cliente, y ticket medio o valor del primer año.
4. Capacidad: horas al mes de diseño y desarrollo para CRO y si hay herramienta de test A/B.

Opcional y útil: conversión por dispositivo y por fuente, resultados de tests anteriores, fechas que bloqueen cambios en la web (lanzamientos, rediseños).

Si falta el valor de la conversión, trabaja en conversiones adicionales y no en euros, y dilo arriba. Si falta el tráfico de una página, esa mejora queda como "sin dimensionar" y no entra en el calendario hasta tener el dato.

## Proceso

### Paso 1. Normaliza la lista

Reescribe cada mejora en una línea con cuatro partes: página o paso, cambio concreto, métrica que debería mover y evidencia que la respalda. "Mejorar la home" no es una mejora: pide concretarla o divídela.

Separa antes de puntuar:

- **Errores**: formulario que falla en un navegador, enlace roto, botón que no responde en móvil. No se testean ni se priorizan contra el resto: se arreglan ya y van en una lista aparte.
- **Proyectos**: rediseños o páginas nuevas. Se dejan fuera del calendario de tests y se anotan como dependencia.
- **Duplicados**: fusiónalos y conserva la evidencia de ambos.

### Paso 2. Calcula la línea base por paso

Para cada página o paso afectado, monta: tráfico mensual que llega, tasa de conversión al siguiente paso y valor por conversión (conversión a oportunidad × conversión a cliente × ticket). El producto es el ingreso mensual que pasa por ese paso.

Ese número manda más que la idea. Una mejora brillante en una página con 300 visitas al mes mueve menos que una mediocre en el formulario de demo por el que pasa todo el pipeline. Error típico: usar el tráfico total del sitio en vez del tráfico que de verdad ve el elemento cambiado (un cambio en el pie de página no lo ve quien no hace scroll).

### Paso 3. Estima el efecto en ingresos

Para cada mejora: tráfico afectado × conversión actual × mejora relativa supuesta × valor por conversión, en euros al mes.

La mejora relativa no la sabes: es un supuesto. Calcúlala en tres niveles fijos para todas las ideas, por ejemplo +5%, +10% y +20% relativo, salvo que el usuario tenga resultados propios de tests anteriores que sirvan de referencia. Así comparas ideas con la misma vara y nadie lee la cifra como previsión. Marca la columna como "estimación con supuesto" y nunca la sumes como objetivo del trimestre.

### Paso 4. Decide si se puede testear

Con el tráfico y la conversión del paso, calcula la muestra aproximada por variante para detectar un cambio relativo dado. Una aproximación válida para planificar, con nivel de significación del 5% y potencia del 80%: n ≈ 16 × p × (1 − p) / (p × efecto)², donde p es la conversión actual y efecto el cambio relativo. Divide n × 2 entre el tráfico semanal para obtener semanas.

Con eso clasifica cada mejora:

- **Testear**: alcanza la muestra para un efecto del 20% o menos en 6 semanas o menos.
- **Implantar y vigilar**: no alcanza la muestra en un plazo razonable pero el riesgo es bajo y la evidencia buena (claridad de un texto, campo que sobra). Se implanta y se compara antes y después, sabiendo que esa comparación no prueba causalidad.
- **Medir más arriba**: el paso tiene poca conversión pero hay una métrica intermedia con más volumen (clic en el botón, inicio del formulario). Se testea contra esa métrica y se dice que es un indicador, no el resultado.
- **Investigar antes**: evidencia débil y riesgo alto. Necesita grabaciones, encuesta o entrevistas antes de gastar un ciclo de test.

En B2B con poco tráfico es normal que la mayoría caiga fuera de "testear". Dilo claramente en vez de forzar tests que nunca llegarán a una conclusión.

### Paso 5. Puntúa con el modelo explícito

Puntúa cada mejora de 0 a 3 en cuatro criterios y escribe una línea de justificación por número:

- **Valor en juego**: 3 si su estimación en el nivel medio está en el tercio superior de la lista; 2 en el central; 1 en el inferior; 0 sin dimensionar.
- **Evidencia**: 3 si la apoyan datos cuantitativos y cualitativos del propio sitio; 2 si una de las dos; 1 si viene de una auditoría heurística o de buenas prácticas; 0 si es opinión.
- **Facilidad**: 3 si son menos de 4 horas sin desarrollo; 2 menos de dos días; 1 menos de dos semanas; 0 más.
- **Velocidad de aprendizaje**: 3 si se resuelve en 2 semanas o menos; 2 en 3 a 4; 1 en 5 a 6; 0 si no se puede testear.

Puntuación total sobre 12. Doble peso al valor en juego si el usuario lo pide, pero dilo en la tabla. Ordena por total y desempata por valor en juego.

Errores a vigilar: puntuar la evidencia por lo convencido que está quien propone la idea, y dar facilidad 3 a algo que necesita desarrollo. Si más de la mitad de la lista sale con evidencia 2 o 3, revisa: casi nunca hay tanta.

### Paso 6. Reparte en el calendario trimestral

Trabaja con 13 semanas y por carriles: un carril es una página o flujo donde solo corre un test a la vez. Dos tests en paralelo solo si afectan a páginas distintas y a públicos que no se cruzan en el mismo recorrido.

Para cada ciclo: preparación (diseño, desarrollo y revisión de que la medición funciona), duración del test del Paso 4 y una semana de lectura y decisión. Reserva un 20% de la capacidad para imprevistos. Respeta las fechas bloqueadas y las dependencias de los proyectos.

Coloca primero, en cada carril, la mejora mejor puntuada que pueda testearse. Las de "implantar y vigilar" se meten en los huecos entre tests del mismo carril, nunca durante un test en esa página, porque contaminarían el resultado. Lo que no cabe se queda fuera con su motivo.

### Paso 7. Revisa el plan

Comprueba antes de entregar:

- ¿Algún test termina después de la semana 13? Muévelo al siguiente trimestre.
- ¿Hay un carril vacío con tráfico suficiente? Es capacidad desaprovechada.
- ¿Los tres primeros puestos dependen del mismo supuesto? Avisa.

## Qué entregas

1. **Resumen** en cinco líneas: paso con más ingreso en juego, número de mejoras por decisión (testear, implantar, medir más arriba, investigar), tests que caben en el trimestre y principal limitación (tráfico, desarrollo o datos).
2. **Errores para arreglar ya**, en lista.
3. **Línea base por paso**: paso, tráfico mensual, conversión, valor por conversión, ingreso mensual que pasa.
4. **Tabla de priorización**: mejora, paso, evidencia y fuente, efecto estimado al +5%, +10% y +20%, semanas de test, decisión, puntuación de cada criterio con su justificación, total.
5. **Calendario trimestral**: semana a semana por carril, con fase (preparación, test, lectura), métrica principal y criterio de decisión de cada test.
6. **Fuera del trimestre**: mejora, motivo (no cabe, sin dimensionar, investigar antes, depende de un proyecto) y qué haría falta para entrar.
7. **Supuestos y pendientes de verificar**.

Tablas en formato que se pegue en una hoja de cálculo, sin celdas combinadas.

## Reglas

- No inventes tráfico, conversiones, tickets ni resultados de tests. Si un dato falta, la celda dice "falta" y la mejora no se dimensiona.
- No presentes la estimación de ingresos como previsión ni prometas mejoras de conversión. Es una herramienta para comparar.
- No cites tasas de mejora de casos de terceros como referencia para este sitio.
- No programes tests que no llegan a su muestra en el trimestre. Mejor decir que no se puede testear.
- Marca como "supuesto" toda cifra que no venga de los datos del usuario, y di de dónde sale.
- No metas un cambio en una página mientras otro test corre en ella.
