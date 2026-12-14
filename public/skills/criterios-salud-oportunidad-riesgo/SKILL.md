---
name: criterios-salud-oportunidad-riesgo
description: Puntúa la salud de cada oportunidad abierta en verde, ámbar o rojo a partir de un export de deals con fechas, importes, actividad y contactos implicados. Aplica señales de riesgo explícitas (un solo interlocutor, silencio del cliente, actividad solo saliente, fecha de cierre movida, ritmo por debajo del de las ganadas, sin próxima reunión), las contrasta con el histórico de ganadas y perdidas y devuelve la lista priorizada por importe en juego con una acción concreta de rescate para cada una. Úsala cuando pidan saber qué oportunidades están en riesgo, un semáforo del pipeline, la salud de los deals, qué tratos se pueden perder este trimestre o en qué operaciones tiene que meterse el director comercial esta semana.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/criterios-salud-oportunidad-riesgo
---

# Semáforo de salud de cada oportunidad

Esta skill entrega un semáforo por oportunidad abierta, con las señales que lo justifican y una acción de rescate para cada deal en ámbar o rojo. No limpia el CRM, no calcula el forecast y no predice qué se va a cerrar: dice qué tratos vivos muestran señales de perderse y qué hacer con cada uno.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Export de oportunidades abiertas (CSV o tabla pegada) con: identificador, empresa, comercial, etapa, importe, fecha de creación, fecha de cierre prevista y fecha de entrada en la etapa actual.
2. Registro de actividad por oportunidad: fecha, tipo (email, llamada, reunión, nota) y sentido (enviado por nosotros o recibido del cliente). Puede venir en el mismo export o en otro, enlazado por identificador.
3. Contactos asociados a cada oportunidad, con su cargo o rol en la compra si existe.
4. Orden de las etapas y fecha de corte.

Opcional y muy útil: histórico de ganadas y perdidas de los últimos 12 meses con las mismas columnas, número de veces que se ha cambiado la fecha de cierre, próxima reunión agendada y notas del comercial.

Si falta algo:

- Sin sentido de la actividad (enviado o recibido), no puedes distinguir conversación de insistencia. Pide que lo marquen o que separen emails recibidos. Si no es posible, deja fuera la señal 2 y dilo.
- Sin contactos asociados, la señal 1 queda como "falta dato". No la deduzcas del nombre de la oportunidad.
- Sin histórico, usa los umbrales por defecto del paso 2 y márcalos como supuesto en todo lo que entregues.

## Proceso

### Paso 1. Comprueba qué señales puedes medir

Antes de puntuar nada, lista las columnas recibidas y el porcentaje de vacíos en cada una. Si el registro de actividad solo tiene entradas para la mitad de las oportunidades, el problema es que el equipo no registra, no que la mitad del pipeline esté muerto. Sepáralo: esas oportunidades van a "sin datos suficientes", no a rojo.

Quita las cerradas que aparezcan en el export y guárdalas como histórico.

### Paso 2. Fija las referencias con los datos del usuario

- **Ritmo normal por etapa**: mediana de días en cada etapa de las oportunidades ganadas. Si no hay fechas de cambio de etapa, reparte la mediana del ciclo de las ganadas entre las etapas y márcalo como supuesto.
- **Silencio normal**: mediana de días entre respuestas del cliente en las ganadas, por etapa si hay volumen.
- **Contactos en las ganadas**: cuántos contactos distintos tenían las ganadas al llegar a propuesta.

Sin histórico, usa por defecto y marca como supuesto: 14 días sin respuesta del cliente como silencio, el doble del ciclo que indique el usuario repartido por etapas como estancamiento, y dos contactos como mínimo a partir de propuesta.

### Paso 3. Calibra las señales con ganadas y perdidas

Si hay al menos 15 ganadas y 15 perdidas, calcula para cada señal en qué porcentaje de ganadas y de perdidas aparecía en la misma etapa. Una señal que aparece igual en ambas no discrimina: bájala a moderada o quítala. Una que aparece mucho más en las perdidas sube a crítica. Con menos volumen, no calibres: usa la clasificación por defecto del paso 4 y dilo.

Error típico: calibrar con el estado final de la perdida. Mide la señal en el momento en que la oportunidad estaba en esa etapa, no cuando ya estaba muerta.

### Paso 4. Pasa cada oportunidad por las señales

Marca todas las que apliquen, con el dato concreto:

1. **Un solo interlocutor** (crítica a partir de propuesta, moderada antes): un único contacto asociado, o ninguno con capacidad de decisión o de presupuesto.
2. **Hablamos solos** (crítica): en el último periodo de silencio normal, toda la actividad es saliente y no hay respuesta del cliente.
3. **Silencio del cliente** (moderada, crítica si supera el doble del silencio normal): días desde la última respuesta o reunión con el cliente.
4. **Ritmo lento** (moderada, crítica si supera el triple): días en la etapa actual por encima del doble de la mediana de las ganadas.
5. **Fecha que se desliza** (moderada, crítica con dos o más cambios o si está vencida): la fecha de cierre se ha movido o ya pasó.
6. **Sin próxima reunión** (moderada): ninguna reunión futura agendada en etapas donde las ganadas siempre la tenían.
7. **Alertas en notas** (moderada, crítica si hay dos): competidor nombrado, cambio de interlocutor, presupuesto congelado, reorganización, "lo retomamos más adelante". Cita la frase literal.
8. **Importe a la baja** (moderada): el importe ha bajado o se ha pedido descuento sin contrapartida.

### Paso 5. Asigna el color

- **Rojo**: una señal crítica, o tres moderadas.
- **Ámbar**: una o dos moderadas.
- **Verde**: ninguna señal, y actividad recibida del cliente dentro del silencio normal.
- **Sin datos suficientes**: faltan dos o más de las señales 1 a 4.

No uses el importe ni la opinión del comercial para mejorar un color. Un deal grande con el cliente callado es rojo.

### Paso 6. Prioriza

Ordena rojos y ámbares por importe multiplicado por cercanía: primero los de etapa avanzada con fecha de cierre en el trimestre. Dentro del mismo nivel, antes el que tiene una sola señal crítica (se puede rescatar) que el que acumula cinco (probablemente ya está perdido).

Para cada rojo con cinco señales o más, o silencio superior al ciclo completo de las ganadas, propón no rescatar y pasarlo a revisión de cierre. Gastar tiempo en tratos muertos es lo que deja morir a los que aún se pueden salvar.

### Paso 7. Escribe la acción de rescate

Una acción por oportunidad, ligada a la señal más grave, con responsable y fecha límite:

- Un solo interlocutor: pedir al contacto que presente a la persona que firma, con un motivo concreto para esa reunión (validar el caso económico, revisar condiciones).
- Hablamos solos o silencio: cambiar de canal y de persona; escribir a un segundo contacto, o que el responsable del comercial escriba al responsable del contacto. Un email más al mismo contacto no cuenta como acción.
- Fecha que se desliza: reconstruir con el cliente los pasos que faltan hasta la firma y quién decide en cada uno.
- Sin próxima reunión: proponer fecha y agenda concretas con algo nuevo que aportar.
- Alertas en notas: la respuesta a esa alerta concreta (comparativa frente al competidor, presentación al nuevo interlocutor, propuesta por fases si el presupuesto se ha congelado).

## Qué entregas

En este orden:

1. **Resumen**: oportunidades analizadas, y número e importe en verde, ámbar, rojo y sin datos. Una línea con la señal más repetida.
2. **Referencias y calibración**: umbrales usados, si cada uno es calculado o supuesto, y la tabla de señales con porcentaje en ganadas y en perdidas si se calibró.
3. **Lista priorizada**, solo rojos y ámbares, columnas: prioridad, oportunidad, empresa, comercial, etapa, importe, fecha de cierre, color, señales con su dato, acción de rescate, responsable y fecha límite.
4. **No rescatar**: las propuestas para revisión de cierre, con el dato que lo justifica.
5. **Verdes**: lista corta con oportunidad, importe y última respuesta del cliente.
6. **Patrones**: señales que se repiten por comercial o por etapa, en tres a cinco líneas.
7. **Supuestos y falta dato**.

## Reglas

- No inventes actividad, contactos, roles ni fechas. Si un campo está vacío, la señal queda como "falta dato", nunca como señal presente o ausente.
- No conviertas el semáforo en probabilidad de cierre ni en forecast. El color mide riesgo observable, no lo que va a pasar.
- No des por cierto lo que dicen las notas más allá de su texto: cita la frase y deja la interpretación al comercial.
- No prometas que una acción recupera el trato.
- No describas menús ni pasos de un CRM concreto: di qué campo o dato hace falta y que el usuario lo saque donde corresponda.
- Marca con "supuesto" cada umbral que no salga de los datos del usuario. Si más de la mitad del semáforo depende de supuestos, dilo en la primera línea del resumen.

## Antes de entregar, comprueba

- ¿Cada color cita al menos un dato concreto?
- ¿Las sumas de importe por color cuadran con el total del export?
- ¿Cada acción tiene verbo, persona y fecha, y no es "hacer seguimiento"?
- ¿Has separado lo que no se pudo medir de lo que está en verde?
