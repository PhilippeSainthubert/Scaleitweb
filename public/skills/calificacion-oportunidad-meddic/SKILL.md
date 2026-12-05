---
name: calificacion-oportunidad-meddic
description: Califica una oportunidad de venta B2B contra el marco MEDDIC (o MEDDPICC) usando las notas de discovery y la ficha del CRM. Marca cada criterio como cubierto, débil o ausente citando la evidencia literal que lo sostiene, separa lo que dijo el cliente de lo que supone el comercial, calcula el riesgo de forecast y entrega las preguntas exactas para cerrar cada hueco, con a quién y cuándo hacerlas. Úsala cuando pidan calificar una oportunidad, aplicar MEDDIC o MEDDPICC a un deal, revisar si una operación está lista para avanzar de etapa, preparar una revisión de pipeline con el responsable de ventas o saber qué falta por averiguar antes de mandar la propuesta.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/calificacion-oportunidad-meddic
---

# Calificación de oportunidad con marco MEDDIC

Esta skill entrega la calificación de una oportunidad concreta contra MEDDIC, con la evidencia que sostiene cada criterio y las preguntas que faltan por hacer. No decide si la operación se gana, no escribe la propuesta y no califica el pipeline entero: trabaja una oportunidad cada vez.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Las notas de discovery o la transcripción de las llamadas, con la fecha de cada una y quién estaba.
2. La ficha de la oportunidad: empresa, etapa actual, importe, fecha de cierre prevista y fecha de la última actividad.
3. Qué vendes y a quién, en dos frases, con el rango de precio habitual.

Opcional y muy útil: emails intercambiados, el organigrama o los perfiles de las personas implicadas, el motivo por el que se perdieron operaciones parecidas y si hay competidor conocido.

Qué hacer si falta algo:

- Sin notas de discovery no hay nada que calificar. Pide al usuario que cuente la operación por escrito respondiendo a: qué problema tiene el cliente, quién te lo dijo, qué pasa si no lo arregla y qué pasó en la última conversación.
- Si solo hay la ficha del CRM, dilo: una ficha sin notas suele dar como mucho dos criterios cubiertos, y el resto sale ausente.
- Si el usuario no sabe si quiere MEDDIC o MEDDPICC, usa MEDDIC de base y añade proceso de firma y competencia como dos apartados extra, marcados como ampliación.

## Proceso

### Paso 1. Separa evidencia de relato

Antes de puntuar nada, extrae de las notas cada afirmación relevante y clasifícala en una de tres:

- **Dicho por el cliente**: una frase suya, con fecha y nombre o cargo de quien la dijo. Es la única evidencia fuerte.
- **Observado**: un hecho comprobable aunque nadie lo haya dicho (han firmado un NDA, han metido a legal en copia, hay una oferta de empleo abierta para ese rol).
- **Supuesto del comercial**: "creo que el presupuesto está aprobado", "parece que le ha encantado". No es evidencia. Se registra, pero no puntúa.

Este paso es el que decide la calidad de todo lo demás. El error típico de calificar a mano es dar por cubierto un criterio porque el comercial está convencido, no porque alguien de la cuenta lo haya confirmado.

### Paso 2. Puntúa cada criterio con su propia vara

Tres estados por criterio: **cubierto** (2 puntos), **débil** (1) o **ausente** (0). Débil significa que hay algo, pero viene de una sola fuente, es vago o lo dijo alguien sin autoridad sobre ese punto.

- **M, métricas**: cubierto cuando hay una cifra del cliente, del negocio del cliente, y un cálculo del impacto de resolverlo o no resolverlo. "Perdemos unas 15 horas a la semana del equipo de soporte" es cubierto. "Quieren ser más eficientes" es ausente. Una cifra que has puesto tú en la propuesta y el cliente no ha validado nunca es débil, no cubierto.
- **E, comprador económico**: cubierto cuando sabes su nombre y cargo, cuánto puede aprobar sin pedir permiso y has hablado con esa persona. Si lo conoces pero no has hablado con ella, es débil. Si tu contacto dice "yo lo decido" y el importe está por encima de lo que suele aprobar alguien de ese cargo, es débil y se anota como riesgo.
- **D, criterios de decisión**: cubierto cuando tienes la lista de lo que van a valorar, en sus palabras, y sabes cuál pesa más. Si los criterios son los que tú propusiste y ellos asintieron, es débil.
- **D, proceso de decisión**: cubierto cuando sabes los pasos entre hoy y la firma, quién interviene en cada uno y qué fechas tienen. Cualquier hueco en el camino es un retraso que todavía no has visto.
- **I, dolor identificado**: cubierto cuando hay un problema concreto, con consecuencia y con un motivo para resolverlo ahora. Un dolor sin fecha propia del cliente es un proyecto que se aplaza en cuanto llegue otra prioridad.
- **C, champion**: cubierto cuando alguien de dentro tiene algo que ganar con el proyecto, tiene acceso a quien decide y ha hecho algo por ti sin que se lo pidieras (presentarte a alguien, mandarte información interna, defender el proyecto en una reunión). Quien te atiende bien y te responde rápido es un contacto, no un champion. Esa confusión es la causa más frecuente de pérdida tardía.

Si usas MEDDPICC, añade: **proceso de firma** (quién revisa el contrato, compras, legal, seguridad, plazos reales) y **competencia** (contra quién compites, incluido no hacer nada, y qué dice el cliente de cada opción).

### Paso 3. Pondera según la etapa

Una oportunidad en discovery no tiene que tener todo cubierto. Lo que no puede es haber avanzado de etapa sin cubrir lo que esa etapa exige. Aplica esta referencia y ajústala si el usuario tiene sus propios criterios de salida:

- Discovery: dolor y métricas deberían estar al menos en débil.
- Propuesta enviada: dolor, métricas y criterios de decisión cubiertos. Comprador económico identificado como mínimo.
- Negociación: todo menos champion al menos en débil, y comprador económico y proceso de decisión cubiertos.

Un criterio ausente que la etapa exigía es un hallazgo grave, no una tarea pendiente. Dilo así.

### Paso 4. Dicta el veredicto y el riesgo de forecast

Suma los puntos (de 0 a 12 en MEDDIC) y combínalos con la regla de etapa:

- **Calificada**: 9 o más, sin ningún criterio ausente que la etapa exigiera.
- **Calificada con riesgo**: entre 6 y 8, o cualquier puntuación con un solo criterio ausente exigido. Puede avanzar, pero el hueco se cierra antes del siguiente paso.
- **Sin calificar**: 5 o menos, o dos o más ausentes exigidos. No se manda propuesta ni se cuenta en el forecast del trimestre.

Añade una línea de riesgo de fecha: si el proceso de decisión está ausente o débil, la fecha de cierre prevista no tiene fundamento, dilo con esas palabras y propón tratarla como estimación.

### Paso 5. Convierte cada hueco en una pregunta que se pueda hacer

Por cada criterio débil o ausente, escribe de una a tres preguntas, formuladas tal cual se dirían. Reglas:

- Cada pregunta lleva a quién se le hace y en qué momento (llamada ya agendada, email, a través del champion).
- Nada de preguntas de examen. "¿Quién firma?" se convierte en "cuando hemos trabajado con empresas como la tuya, además de ti suelen entrar compras y legal. ¿Cómo lo hacéis vosotros?".
- Marca las dos o tres preguntas que, si solo pudieras hacer esas, cambiarían el veredicto. Son las que van primero.
- Si un hueco no se puede cerrar preguntando, di qué hay que hacer en su lugar: pedir una reunión con otra persona, enviar algo que obligue a una respuesta, proponer una prueba.

### Paso 6. Cierra con el siguiente paso y los campos del CRM

Propón un siguiente paso con verbo, persona y fecha, y los valores que habría que actualizar en la ficha: etapa correcta según la evidencia, fecha de cierre realista y campos de MEDDIC si existen. Describe el cambio, no los menús de la herramienta.

## Qué entregas

En este orden:

1. **Cabecera**: empresa, importe, etapa actual, fecha de cierre prevista, días desde la última actividad, marco usado (MEDDIC o MEDDPICC).
2. **Veredicto**, tres líneas: puntuación sobre el total, estado (calificada, calificada con riesgo, sin calificar) y el motivo principal en una frase.
3. **Tabla de calificación**, una fila por criterio, con columnas: criterio, estado, puntos, evidencia literal con fecha y fuente, qué falta.
4. **Riesgos**: de dos a cuatro, cada uno con el dato que lo sostiene y qué pasaría si se confirma. Incluye aquí la fiabilidad de la fecha de cierre.
5. **Preguntas para cerrar huecos**: agrupadas por criterio, con destinatario y momento, y las prioritarias marcadas.
6. **Siguiente paso y ficha del CRM**: la acción con fecha y los valores propuestos para los campos.
7. **Supuestos y pendiente de verificar**: todo lo que has clasificado como supuesto del comercial y toda conclusión que dependa de un dato que no estaba en las notas.

## Reglas

- No inventes cifras de negocio del cliente, nombres, cargos, fechas ni competidores. Si no está en las notas, el criterio es ausente.
- No subas un criterio a cubierto por coherencia narrativa. Cada "cubierto" cita una frase o un hecho con fecha.
- No conviertas el optimismo del comercial en evidencia. Si la única fuente es él, el máximo es débil.
- No prometas probabilidad de cierre ni tasa de éxito. La puntuación mide cuánto sabes de la operación, no cuánto vas a ganar.
- No recomiendes abandonar una oportunidad solo por puntuación baja en una etapa temprana: una puntuación baja en discovery es normal y lo que toca es preguntar.
- Marca con "supuesto" cada afirmación sin fuente y con "falta dato" cada criterio que no se haya podido evaluar. Si más de la mitad de la calificación son supuestos, dilo en el veredicto antes que nada.

## Antes de entregar, comprueba

- ¿Cada criterio marcado como cubierto tiene una cita con fecha y autor?
- ¿Las preguntas se pueden leer en voz alta en una llamada sin sonar a interrogatorio?
- ¿Has dicho si la fecha de cierre tiene fundamento o no?
- ¿El comercial sabe exactamente qué hacer mañana y con quién?
