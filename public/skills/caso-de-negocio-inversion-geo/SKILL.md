---
name: caso-de-negocio-inversion-geo
description: Construye el caso de negocio para invertir en visibilidad en asistentes de IA (GEO) en una empresa B2B, a partir de datos de tráfico, conversión, tasa de cierre, ticket medio y margen. Separa lo medido de lo supuesto, calcula el punto de equilibrio inverso (cuántos clientes hacen falta para pagar la inversión), proyecta escenarios con retraso por ciclo de venta y propone un presupuesto por fases con condiciones de continuidad. Úsala cuando pidan justificar la inversión en GEO ante dirección, un business case de visibilidad en ChatGPT o Perplexity, calcular el retorno de aparecer en respuestas de IA, defender presupuesto para GEO o decidir cuánto invertir en posicionamiento en asistentes.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/caso-de-negocio-inversion-geo
---

# Caso de negocio para invertir en visibilidad IA

Esta skill entrega un documento de una página, con anexo, que justifica (o desaconseja) ante dirección una inversión en visibilidad en asistentes de IA, con escenarios, punto de equilibrio y presupuesto por fases. No diseña el plan de trabajo GEO ni hace la auditoría de visibilidad: parte de ellos si existen.

## Qué necesitas antes de empezar

Pide todo en un solo mensaje:

**Obligatorio**
1. La inversión propuesta: importe, periodo y en qué se gastaría (horas internas, agencia, contenido, herramientas, presencia en fuentes externas).
2. Sesiones que llegan desde asistentes de IA (ChatGPT, Perplexity, Gemini, Copilot u otros) por mes, al menos de los últimos 6 meses, y las sesiones orgánicas del mismo periodo.
3. Leads, oportunidades y clientes atribuidos a esas visitas en el CRM, y los mismos datos del orgánico para comparar.
4. Tasa de cierre de oportunidad a cliente, ticket medio (primer año o contrato) y margen bruto.
5. Duración media del ciclo, de lead a cliente.
6. Quién decide y qué objeción esperas.

**Opcional y muy útil**
- Respuestas de "cómo nos conociste" en formularios o llamadas que mencionen un asistente de IA.
- Una medición de visibilidad: panel de preguntas con el porcentaje en que te mencionan a ti y a tus competidores.
- Evolución de clics e impresiones orgánicas en las consultas donde Google muestra respuestas de IA.
- Capacidad de ventas para atender más oportunidades.

Si falta el margen, trabaja con ingresos y avisa de que el retorno queda inflado. Si no hay tráfico de asistentes medido, no inventes una cifra: el caso se convierte en una inversión de prueba acotada (ver Paso 5). Si falta el ciclo de venta, pregúntalo: sin él la proyección temporal no vale.

## Proceso

### Paso 1. Fija la decisión que se pide

Escribe en una frase qué aprueba dirección: importe, plazo y qué se compromete a medir. Clasifica la petición:

- **Prueba**: importe pequeño, objetivo aprender. Se justifica con el coste de no saber.
- **Escalado**: ya hay señales medidas y se pide más. Se justifica con datos propios.
- **Defensa**: el orgánico cae por respuestas de IA y la inversión protege ingresos. Se justifica con la pérdida evitada.

Si el usuario mezcla las tres, sepáralas. Una prueba presentada como escalado es la forma más rápida de perder credibilidad.

### Paso 2. Separa tres capas de impacto

El tráfico de asistentes está infrarrepresentado: parte de las visitas llegan sin referente y aparecen como directo, y mucha influencia ocurre sin clic. Por eso el impacto se cuenta en tres capas, nunca sumadas sin avisar:

1. **Medido**: sesiones, leads y clientes con origen en un asistente en la analítica y el CRM.
2. **Declarado**: menciones a asistentes en "cómo nos conociste". Cuenta las que no se solapan con la capa 1.
3. **No medible**: influencia sin clic ni declaración. Se describe, no se cuantifica.

El caso base se construye solo con las capas 1 y 2. La capa 3 va como argumento cualitativo.

### Paso 3. Valida los datos de entrada

- **Volumen**: si el canal tiene menos de 10 leads en el periodo, su tasa de conversión no es fiable. Usa la del orgánico como aproximación y márcala como supuesto.
- **Madurez**: los leads de los últimos meses aún no han tenido tiempo de cerrar. Descarta para la tasa de cierre los que tengan menos antigüedad que el ciclo medio.
- **Comparación**: calcula la conversión de visita a lead del tráfico de asistentes frente al orgánico. Si es mayor, es un argumento fuerte; si la base es pequeña, dilo y no lo presentes como hallazgo.
- **Crecimiento**: calcula la variación mensual de sesiones de asistentes. Si la serie tiene menos de 6 meses o un solo pico explica la subida, no proyectes esa tendencia.

### Paso 4. Calcula el punto de equilibrio inverso

Es la cifra que más convence y la que menos supuestos necesita:

- Margen por cliente = ticket medio × margen bruto.
- Clientes necesarios = inversión total ÷ margen por cliente.
- Oportunidades necesarias = clientes necesarios ÷ tasa de cierre.
- Leads necesarios = oportunidades ÷ tasa de lead a oportunidad.

Compara esas cifras con el volumen actual del canal. Si los clientes necesarios equivalen a un aumento razonable sobre lo que ya llega, el caso se sostiene sin grandes proyecciones. Si exige multiplicar varias veces el volumen actual, dilo con claridad: o se reduce la inversión, o se presenta como prueba, o se apoya en el caso de defensa.

### Paso 5. Construye los escenarios

Cuatro columnas: **no invertir**, **conservador**, **base** y **alto**.

- **No invertir**: la tendencia actual del canal y, si hay datos, la erosión del orgánico. Sin esta columna, dirección compara contra cero y la inversión parece más rentable de lo que es.
- Los otros tres varían solo dos palancas: crecimiento de sesiones de asistentes y conversión a lead. El resto (cierre, ticket, margen) se mantiene con tus datos.
- Cada palanca lleva su origen: dato propio, tendencia observada o supuesto. Si es supuesto, el conservador tiene que poder ocurrir aunque el supuesto falle.
- Desplaza los ingresos en el tiempo: el efecto de los cambios de contenido tarda en notarse y después se suma el ciclo de venta. Si el periodo de la inversión es más corto que ese retraso, el retorno dentro del ejercicio será bajo aunque el caso sea bueno; muéstralo así.

Para el caso de defensa, calcula la pérdida evitada: clics orgánicos perdidos en consultas afectadas × conversión orgánica × tasa de cierre × margen por cliente. Marca qué parte de esa pérdida podría recuperarse con visibilidad en la respuesta, y trátala como supuesto.

Sin tráfico medido, no hay escenarios de ingreso: propone un importe de prueba, el periodo y qué indicadores deciden si se sigue.

### Paso 6. Divide el presupuesto en fases con condiciones

- **Fase 1**: medición y base. Lo que permite saber si funciona: panel de preguntas, separación del tráfico de asistentes, pregunta de origen en formularios.
- **Fase 2**: ejecución en los bloques que la auditoría marque como prioritarios.
- **Fase 3**: escalado, solo si se cumplen las condiciones.

Cada fase lleva su importe, su duración y una condición de paso con indicadores adelantados: porcentaje de mención en el panel, sesiones de asistentes, leads declarados. No uses ingresos como condición de paso de la fase 1: no habrán llegado.

### Paso 7. Prepara las objeciones

Escribe la respuesta a las preguntas que hará dirección, como mínimo:

- "¿Cómo sabremos si funciona?"
- "¿Por qué no basta con el SEO que ya hacemos?"
- "¿Y si los asistentes cambian cómo citan?"
- La objeción concreta que indicó el usuario.

Cada respuesta en dos o tres frases, con una cifra del caso cuando exista.

## Qué entregas

**Página principal** (máximo 450 palabras):

1. **Petición y recomendación** en tres líneas: importe, plazo, tipo (prueba, escalado o defensa) y si recomiendas aprobarlo entero, por fases o no aprobarlo.
2. **Punto de equilibrio**: tabla con columnas *Concepto | Necesario | Actual | Diferencia* para clientes, oportunidades y leads.
3. **Escenarios**: tabla con filas *Sesiones de asistentes, Leads, Oportunidades, Clientes, Margen, Retorno sobre inversión, Mes de recuperación* y columnas *No invertir | Conservador | Base | Alto*.
4. **Presupuesto por fases**: tabla *Fase | Importe | Duración | Qué se hace | Condición de paso | Fecha de lectura*.
5. **Riesgos**: tres como máximo, con qué haría que el caso no se cumpla.

**Anexo**:

- Supuestos: tabla *Supuesto | Valor | Origen (dato, tendencia, supuesto) | Efecto si falla*.
- Las tres capas de impacto con sus cifras y lo que queda fuera.
- Datos descartados y por qué.
- Respuestas a las objeciones.

## Reglas

- No inventes cifras de mercado, cuotas de uso de asistentes ni crecimientos del sector. Si el usuario no las aporta con fuente, no entran.
- No prometas posiciones, menciones ni ingresos. Los escenarios son estimaciones con supuestos visibles.
- Toda cifra que no venga de los datos del usuario se marca como "supuesto" en la tabla del anexo.
- No sumes la capa no medible al retorno.
- No presentes como tendencia una serie de menos de 6 meses.
- Si el punto de equilibrio no es plausible, dilo en la primera línea, aunque el usuario quiera defender la inversión.
- Si falta un dato obligatorio y lo sustituyes, indica en la página principal qué cifra depende de esa sustitución.
