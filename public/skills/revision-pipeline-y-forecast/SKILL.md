---
name: revision-pipeline-y-forecast
description: Convierte un export de pipeline en una revisión operación a operación: detecta fechas de cierre irreales, etapas inconsistentes con los datos, importes dudosos y riesgos ocultos por falta de evidencia, asigna a cada oportunidad una categoría de forecast justificada, calcula la previsión en escenario bajo, base y alto frente al objetivo, y entrega la lista de lo que hay que verificar antes de la próxima revisión con responsable y fecha. Úsala cuando pidan cómo revisar el pipeline de ventas, una plantilla de pipeline review, preparar la reunión de forecast del mes o del trimestre, limpiar el pipeline antes de comprometer una cifra o saber qué operaciones no van a cerrar.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/revision-pipeline-y-forecast
---

# Revisión de pipeline y forecast

Esta skill entrega la revisión de las operaciones que deciden el periodo, con su categoría de forecast justificada, la previsión en tres escenarios y la lista de lo que hay que verificar. No escribe los mensajes a los clientes ni decide por el comercial: decide qué evidencia falta para poder comprometer cada operación.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Export del pipeline abierto, una fila por oportunidad, con identificador, cuenta, importe, etapa actual, fecha de cierre prevista, fecha de creación, fecha de la última actividad registrada y comercial.
2. Objetivo del periodo y sus fechas de inicio y fin, y qué parte ya está cerrada ganada.
3. Lista de etapas del embudo en orden, con lo que significa cada una.
4. Histórico de operaciones resueltas de los últimos 12 meses como mínimo, con fecha de creación, fecha de cierre, etapa final, estado e importe.

Opcional y muy útil: la fecha de cierre original de cada operación y cuántas veces se ha movido; las notas o el próximo paso de cada oportunidad; el forecast de la revisión anterior; el nombre y cargo de los contactos implicados en cada operación; el segmento y el origen.

Qué hacer si falta algo:

- Sin histórico resuelto no hay tasas propias ni ciclo mediano. Trabaja solo con las señales de datos, no des porcentajes de escenario y dilo en el titular.
- Sin fecha de última actividad no puedes medir estancamiento. Usa la fecha de último cambio de etapa si existe, y márcalo.
- Sin notas ni próximos pasos, el riesgo oculto solo se puede detectar por datos. Entrega la revisión igual, marca la columna de evidencia como no comprobable y conviértela en la primera pregunta de la reunión.
- Si el export trae operaciones cerradas mezcladas, sepáralas antes de contar nada y dilo.

## Proceso

### Paso 1. Fija el perímetro de la revisión

Revisar las trescientas operaciones abiertas no es una revisión, es un inventario. Entran tres grupos:

- Las abiertas con fecha de cierre dentro del periodo.
- Las que tenían fecha dentro del periodo y ya se han pasado al siguiente, aunque ahora figuren fuera. Son las que más información dan.
- Las abiertas fuera del periodo cuyo importe, por sí solo, cambiaría el resultado si se adelantase.

El resto queda fuera y se dice explícitamente cuántas operaciones y cuánto importe se han dejado sin revisar. Calcula del histórico, antes de seguir, dos números que vas a usar en todo lo demás: la mediana de días de ciclo desde cada etapa hasta el cierre ganado y la tasa de cierre por etapa sobre operaciones resueltas. Si una etapa tiene menos de diez resueltas, no uses su tasa: agrúpala con la contigua y dilo.

### Paso 2. Pasa el filtro de datos antes de opinar de nada

Marca cada fila con las señales que se comprueban sin hablar con nadie:

- **Fecha de cierre en el pasado.** Es un dato falso, no un retraso. Va fuera del compromiso hasta que alguien ponga una fecha nueva con motivo.
- **Fecha imposible por ciclo.** Si quedan menos días hasta su fecha de cierre que la mediana de ciclo restante desde su etapa, la fecha no se sostiene con el histórico propio. No la corrijas tú: márcala y pide la razón por la que esta operación va más rápido que la mediana.
- **Etapa inconsistente.** Etapa avanzada con importe vacío, sin fecha de cierre, sin contacto asociado o con una antigüedad en esa etapa muy por encima de la mediana de las ganadas. También al revés: operaciones con propuesta enviada que siguen en una etapa inicial.
- **Estancamiento.** Sin actividad registrada durante más días que la mediana entre toques de las operaciones que acabaron ganadas.
- **Importe dudoso.** Cifras redondas repetidas, importes idénticos en varias operaciones del mismo comercial, o importes muy por encima del percentil alto de los tickets ganados.
- **Fecha movida.** Si tienes el historial, cuenta los desplazamientos. Dos o más es una señal fuerte, y la tercera casi nunca es la buena.

Una señal sola no condena una operación. Dos o más en la misma fila sí la sacan del escenario base hasta que se verifiquen.

### Paso 3. Busca el riesgo oculto, que es evidencia que falta

El riesgo no es una corazonada, es un hueco. Comprueba para cada operación del periodo cuatro cosas y marca cada una como confirmada, declarada por el comercial o ausente:

1. **Problema reconocido por el cliente**, con sus palabras y con un coste o una consecuencia asociada. Si solo hay interés en el producto, no hay compra, hay curiosidad.
2. **Acceso a quien firma.** Una sola persona del lado del cliente es el riesgo más caro y el más frecuente. Si nadie ha hablado con quien aprueba el gasto, la fecha de firma es una suposición.
3. **Proceso de compra y fechas hacia atrás.** Quién revisa el contrato, qué pasos legales o de seguridad hay y cuánto tardan. Sin esto, la fecha de cierre es la que le conviene al comercial.
4. **Consecuencia de no hacer nada.** Si no hay respuesta, el competidor real no es otro proveedor: es seguir igual, y ese gana casi siempre.

Señales de aviso que se ven en las notas: la última actividad la empezó siempre el comercial, el siguiente paso no tiene fecha ni asistentes, aparece la palabra presupuesto sin cantidad, o la operación avanzó de etapa sin que el cliente hiciera nada nuevo.

### Paso 4. Asigna la categoría por evidencia, no por etapa

Cada operación cae en una de estas, y se justifica en una línea:

- **Compromiso.** Las cuatro evidencias del paso 3 confirmadas, ninguna señal de datos abierta, fecha validada por el cliente y siguiente paso agendado con fecha. Si falta una sola, no es compromiso.
- **Probable.** Evidencias principales cubiertas pero algo pendiente de confirmar, o una señal de datos abierta.
- **Posible.** Operación viva con huecos de evidencia. Cuenta en el escenario alto y en ningún otro.
- **Fuera del periodo.** La operación sigue, la fecha no. Se mueve con fecha nueva y motivo escrito.
- **Cerrar como perdida.** Sin actividad del cliente en un plazo muy superior a la mediana, o sin acceso a nadie que decida. Proponlo con nombre y apellidos de la operación: un pipeline que no se poda no se puede leer.

La etapa del CRM nunca justifica por sí sola una categoría. Si el único argumento para comprometer una operación es que está en negociación, deja escrito que no hay argumento.

### Paso 5. Monta el forecast por escenarios

- **Bajo:** solo compromiso, descontado por el histórico de fallo del compromiso si lo tienes. Si no, compromiso tal cual, y se dice.
- **Base:** compromiso más probable multiplicado por la tasa histórica de cierre de su etapa.
- **Alto:** base más posible por su tasa de etapa.

Suma a los tres lo ya cerrado ganado en el periodo, compara con el objetivo y escribe el hueco en euros en cada escenario. Añade siempre dos lecturas de control: cuánto del escenario base depende de las tres operaciones mayores, porque si pasa del 50% la previsión es una apuesta y no una media, y qué ha cambiado desde la revisión anterior, separando lo que ha entrado nuevo, lo que ha salido, lo que ha cambiado de importe y lo que ha movido su fecha.

### Paso 6. Convierte cada hueco en una verificación con dueño y fecha

Por cada operación con evidencia ausente, una línea: qué falta, quién del equipo lo consigue, con quién del cliente, antes de qué fecha y qué pasa si para esa fecha sigue sin confirmarse. La consecuencia es lo que da valor a la lista: si no se verifica, la operación baja de categoría en la siguiente revisión, sin discusión. Sin consecuencia escrita, la lista se repite igual el mes que viene.

## Qué entregas

En este orden:

1. **Titular**, cuatro líneas: forecast base frente al objetivo, hueco en euros, cuántas operaciones cambian de categoría y cuánto importe está apoyado solo en datos dudosos.
2. **Perímetro**: operaciones e importe revisados, y qué ha quedado fuera.
3. **Incidencias de datos**: una fila por operación con las señales del paso 2 marcadas y el dato que hay que corregir.
4. **Revisión operación a operación**: identificador, cuenta, importe, etapa, fecha de cierre, categoría actual, categoría propuesta, riesgo principal en una frase y evidencia que falta. Ordenada por importe.
5. **Forecast por escenarios**: tabla con bajo, base y alto, su composición, el objetivo y el hueco de cada uno.
6. **Concentración y movimiento**: peso de las tres mayores y comparación con la revisión anterior.
7. **Lista de verificación**: qué, quién, con quién, para cuándo y consecuencia.
8. **Guion de la reunión**: las dos o tres preguntas concretas de cada operación del grupo de compromiso y probable.
9. **Supuestos y pendiente de verificar**: tasas con muestra corta, campos ausentes y todo lo declarado sin confirmar.

## Reglas

- No inventes tasas de cierre, ciclos, probabilidades por etapa ni referencias de sector. Si no hay histórico, no hay porcentaje.
- No deduzcas que una operación va bien porque la etapa es avanzada ni porque el importe sea grande.
- No cambies tú las fechas de cierre ni los importes del export. Señala el dato dudoso y pide la corrección a quien la puede dar.
- No subas nada a compromiso sin las cuatro evidencias confirmadas, aunque el comercial esté seguro.
- No presentes un único número de forecast. Siempre los tres escenarios, con lo que entra en cada uno.
- No escondas lo que falta para cuadrar con el objetivo. Si el hueco existe, va en la primera línea.
- No prometas resultados ni atribuyas cierres a la revisión.
- Marca como supuesto toda cifra que no salga de los datos del usuario, y distingue siempre entre confirmado por el cliente y declarado por el comercial.

## Antes de entregar, comprueba

- ¿Cada categoría propuesta tiene una línea de justificación que no sea la etapa del CRM?
- ¿Cada señal de datos dice qué hay que corregir y quién lo corrige?
- ¿Las tasas usadas en el escenario base dicen de cuántas operaciones resueltas salen?
- ¿Has dicho cuántas operaciones propones cerrar como perdidas y cuánto importe se va con ellas?
- ¿Has escrito el hueco frente al objetivo en los tres escenarios, aunque sea negativo?
- ¿Cada verificación tiene dueño, fecha y consecuencia si no se cumple?
