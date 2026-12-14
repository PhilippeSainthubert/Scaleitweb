---
name: caso-de-negocio-de-un-agente-ia
description: Convierte un proceso manual de marketing, ventas u operaciones, con sus volúmenes y tiempos, en el caso de negocio de un agente de IA para presentar a dirección. Calcula las horas que de verdad se ahorran descontando revisión y excepciones, separa ahorro de caja de capacidad liberada, suma coste de montaje, de uso y de mantenimiento, y saca el punto de equilibrio, la sensibilidad y los riesgos con una recomendación clara. Úsala cuando pidan calcular el ROI de la IA en marketing, el retorno de un agente, si compensa automatizar un proceso con IA, un business case para un agente o cómo justificar ante dirección la inversión en un agente.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/caso-de-negocio-de-un-agente-ia
---

# Caso de negocio de un agente de IA

Esta skill entrega el caso de negocio de un agente concreto: línea base del proceso, horas ahorradas, costes, punto de equilibrio, escenarios, riesgos y una recomendación de seguir, pilotar o no hacerlo. No diseña el agente ni lo construye, y no calcula el coste por ejecución del modelo al detalle: si hace falta, lo toma como dato.

## Qué necesitas antes de empezar

Pide todo lo que falte en un solo mensaje:

1. El proceso: qué se hace, paso a paso, y qué parte haría el agente.
2. Volumen: unidades al mes (leads, informes, tickets, fichas) y si hay picos.
3. Tiempo por unidad hoy, y cómo se ha obtenido: cronometrado, registro de horas o estimación.
4. Quién lo hace y su coste por hora con cargas, o al menos el salario bruto anual y las horas anuales.
5. Coste previsto del agente: montaje (horas internas o presupuesto externo), uso mensual (modelo, plataforma, herramientas) y quién lo mantendrá.
6. Qué pasa con las horas liberadas: se evita una contratación, se deja de pagar a un externo, o el equipo las dedica a otra cosa concreta.

Opcional y muy útil: tasa actual de errores o retrabajo, resultados de un piloto, coste de un error, efecto del retraso en el negocio (por ejemplo, leads que se enfrían).

Si falta el tiempo por unidad, propón al usuario cronometrar 15 o 20 casos reales antes de seguir; una estimación de memoria suele salir optimista. Si aun así quiere seguir, trabaja con su estimación y márcala como supuesto en todas las tablas. Si falta el coste del agente, deja la celda vacía y calcula el coste máximo que podría tener para seguir compensando.

## Proceso

### Paso 1. Línea base del proceso actual

Descompón el proceso en pasos y asigna a cada uno minutos por unidad y quién lo hace. Calcula horas al mes = volumen × minutos por unidad ÷ 60, y coste al mes = horas × coste por hora con cargas.

Si solo te dan salario bruto, calcula el coste por hora como (bruto anual × factor de cargas) ÷ horas efectivas anuales, con el factor y las horas del usuario o como supuesto visible. El bruto a secas infravalora la hora.

Error típico: olvidar el retrabajo y los cambios de contexto. Pregunta por ellos; si no hay dato, quedan fuera y se menciona.

### Paso 2. Qué parte hace el agente de verdad

Para cada paso, clasifica:

- Lo hace el agente solo.
- Lo hace el agente y una persona revisa.
- Sigue siendo humano (decisiones con riesgo, excepciones, relación con el cliente).

Define tres variables y pon su origen:

- **Tasa de cobertura**: porcentaje de unidades que el agente puede tratar. Las demás son excepciones que siguen igual.
- **Tiempo residual**: minutos humanos por unidad que quedan (revisar, corregir, aprobar).
- **Minutos extra por excepción**: el tiempo adicional que cuesta detectar y desviar a una persona cada unidad que el agente no resuelve, por encima de lo que ya costaba tratarla.

Horas ahorradas al mes = [volumen × cobertura × (minutos actuales − minutos residuales) − volumen × (1 − cobertura) × minutos extra por excepción] ÷ 60.

El mantenimiento no se resta aquí: va como coste en los Pasos 4 y 5.

Sin piloto, cobertura y tiempo residual son las cifras más frágiles del caso. Nunca supongas cobertura total ni revisión cero: un caso que solo cuadra así no cuadra.

### Paso 3. Traduce horas a dinero sin engañarte

Clasifica cada beneficio en una de estas categorías y no las sumes sin avisar:

- **Ahorro de caja**: se evita una contratación prevista, se reduce un servicio externo, se eliminan horas extra. Es dinero que deja de salir.
- **Capacidad liberada**: el equipo gana horas. Solo vale dinero si hay un destino concreto para ellas; sin destino, preséntalas en horas, no en euros.
- **Efecto en ingresos**: respuesta más rápida, más volumen tratado. Solo entra en números si hay datos que lo respalden (por ejemplo, conversión histórica según tiempo de respuesta). Si no, va como beneficio cualitativo.

Un caso que convierte todas las horas en euros pierde credibilidad. Calcula uno con solo ahorro de caja y otro con caja más capacidad valorada, y di cuál justifica la decisión.

### Paso 4. Costes completos

Separa:

- **Montaje** (una vez): horas internas × coste por hora, presupuesto externo, preparación de datos y documentación, pruebas.
- **Uso** (mensual): modelo, plataforma de automatización, herramientas y APIs de pago. Usa los datos del usuario; no pongas precios de memoria. Si no los tiene, indica que hay que estimarlos con el volumen y los precios vigentes del proveedor.
- **Mantenimiento** (mensual): horas del responsable para revisar resultados, ajustar el prompt, atender fallos y cambios en las herramientas conectadas.
- **Cambio** (una vez): formación, adaptación del proceso.

Error típico: dejar el mantenimiento a cero. Un agente en producción necesita un responsable con horas asignadas; si nadie las tiene, márcalo como riesgo.

### Paso 5. Punto de equilibrio y escenarios

Beneficio neto mensual = ahorro mensual − coste de uso − coste de mantenimiento.

Si el beneficio neto es cero o negativo, no hay punto de equilibrio: dilo sin rodeos.

Si es positivo, aplica una rampa, porque el agente no rinde al 100% desde el primer mes:

- Fija un rendimiento por mes (r₁, r₂, r₃...), como porcentaje del ahorro a pleno rendimiento, hasta llegar al 100%. Si no hay datos de piloto, acuerda la rampa con el usuario y márcala como supuesto.
- Beneficio neto del mes m = ahorro mensual × rₘ − coste de uso − coste de mantenimiento.
- Acumulado del mes m = suma de los beneficios netos de los meses 1 a m.
- Meses hasta recuperar = el primer mes en que el acumulado es igual o mayor que montaje + cambio.

Sin rampa, la cuenta se reduce a (montaje + cambio) ÷ beneficio neto mensual; úsala solo como referencia, porque sale más corta que la real.

Monta tres escenarios:

- **Bajo**: cobertura y tiempo residual pesimistas, costes altos.
- **Base**: los datos más defendibles.
- **Alto**: lo que pasaría si todo sale bien.

Calcula también la **cobertura de equilibrio**: la tasa mínima de casos que el agente debe tratar para recuperar la inversión en el plazo que acepte dirección (si no lo dan, usa 12 meses como supuesto). Es la cifra más útil del caso porque convierte la duda en algo medible en un piloto.

Señales de decisión:

- Recupera dentro del plazo en el escenario bajo: recomienda seguir.
- Solo recupera en base o alto, o depende de un supuesto sin medir: recomienda un piloto acotado con criterio de éxito.
- No recupera ni en el alto, o solo con capacidad liberada sin destino: recomienda no hacerlo o rediseñar el alcance.

### Paso 6. Riesgos

Para cada riesgo: probabilidad (alta, media, baja), impacto, si está dentro de los números y la mitigación. Revisa como mínimo:

- Coste de un error del agente: qué pasa si se equivoca y quién lo detecta.
- Datos personales y confidenciales: qué datos salen hacia el proveedor y si hay base para tratarlos. Recomienda revisarlo con quien lleve protección de datos; no des la conformidad por hecha.
- Adopción: si el equipo no confía, revisa todo y el ahorro desaparece.
- Dependencia de proveedor y cambios de precio o de modelo.
- Volumen: si baja, el coste fijo pesa más.
- Responsable: sin dueño, el agente se degrada.

### Paso 7. Qué medir en el piloto

Si la recomendación es pilotar, define duración, volumen de casos, las tres métricas que confirman o tumban el caso (cobertura real, tiempo residual real, tasa de error) y el umbral de cada una para pasar a producción.

## Qué entregas

1. **Resumen para dirección** (máximo 150 palabras): recomendación, inversión, beneficio neto mensual en el escenario base, meses hasta recuperar, la cobertura de equilibrio y el riesgo principal.
2. **Tabla de supuestos**: dato, valor, unidad, origen (medido, dato del usuario, estimado) y cómo verificarlo.
3. **Línea base**: paso, minutos por unidad, responsable, horas al mes, coste al mes.
4. **Antes y después**: paso, quién lo hace con el agente, cobertura, minutos residuales, minutos extra por excepción, horas ahorradas.
5. **Costes**: concepto, tipo (montaje, uso, mantenimiento, cambio), importe, origen.
6. **Escenarios**: bajo, base y alto con cobertura, horas ahorradas, ahorro de caja, capacidad liberada, coste mensual, beneficio neto mensual y meses hasta recuperar.
7. **Riesgos**: riesgo, probabilidad, impacto, en números sí o no, mitigación, responsable.
8. **Plan de piloto**, si aplica.
9. **Fórmulas para la hoja de cálculo**: cada cálculo escrito con nombres de celda claros para que el usuario lo replique, incluida la tabla de rampa mes a mes (rendimiento, beneficio neto, acumulado).
10. **Pendiente de verificar**.

## Reglas

- No inventes volúmenes, tiempos, salarios ni precios. Si no hay dato, no hay número: hay supuesto marcado o celda vacía.
- Marca cada supuesto como "supuesto" en la tabla donde aparezca, no solo al final.
- No presentes capacidad liberada como ahorro de caja.
- No prometas resultados ni uses porcentajes de mejora "típicos" del sector sin fuente.
- No escondas un resultado negativo. Un caso que dice "no compensa" también es un buen entregable.
- Redondea: horas a la unidad, euros a la decena o centena. Una precisión falsa resta credibilidad ante dirección.
- Antes de entregar, comprueba que el resumen se entiende sin leer las tablas y que cada cifra del resumen sale de una tabla.
