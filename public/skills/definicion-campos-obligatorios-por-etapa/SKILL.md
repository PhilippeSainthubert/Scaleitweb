---
name: definicion-campos-obligatorios-por-etapa
description: Pone en marcha los campos obligatorios por etapa del pipeline que ya están definidos, sin rediseñar las etapas ni decidir desde cero qué campos existen. Mide con una muestra de oportunidades si cada obligatorio se rellena con datos reales y en el momento previsto, detecta los que se esquivan con valores de relleno, los que llegan tarde y los que nadie usa, los ajusta y entrega la tabla lista para configurar con mensaje de bloqueo, responsable y plan de activación. Úsala cuando pidan revisar los campos obligatorios por etapa del pipeline, por qué los comerciales rellenan los campos con cualquier cosa, activar obligatorios en HubSpot o Pipedrive sin atascar el pipeline, escribir los mensajes de bloqueo o comprobar si las reglas de relleno del CRM se cumplen.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/definicion-campos-obligatorios-por-etapa
---

# Campos obligatorios por etapa: relleno, bloqueo y activación

Esta skill toma los campos obligatorios por etapa que ya tienes, configurados o solo decididos, mide con tus oportunidades si se rellenan con datos reales y cuándo, ajusta los que fallan y entrega la tabla de configuración con su mensaje de bloqueo y el plan para activarla. No diseña las etapas, no decide desde cero qué campos existen y no toca el CRM: si falta esa base, lo dice y para.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Las etapas actuales**, con su nombre literal en el CRM, en orden, y el criterio de salida de cada una, aunque sea informal.
2. **La lista de obligatorios por etapa** tal como está hoy o como se ha decidido: configurada en el CRM, escrita en un diccionario de datos o salida de un rediseño del pipeline. Indica cuáles ya están activos y cuáles son solo propuesta.
3. **Una muestra de oportunidades**: entre 50 y 300 filas, mezclando abiertas, ganadas y perdidas, con etapa, estado, propietario, fecha de creación y todas las columnas de esos campos, aunque estén medio vacías.
4. **Qué CRM usáis** y si hay uno o varios pipelines.
5. **Quién trabaja la oportunidad en cada tramo**: SDR, comercial, preventa, dirección, finanzas.

Opcional y muy útil: el histórico de cambios de etapa y de campos con fechas (sin él no se puede saber en qué momento se rellenó cada dato), las vías por las que entran o se mueven oportunidades (importaciones, integraciones, formularios, automatizaciones) y los informes que leen cada campo.

Si faltan las etapas, no sigas. Si falta la lista de obligatorios, no la inventes: esta skill no decide qué campos tiene que haber. Señala qué criterios de salida no tienen ningún campo que los respalde y recomienda resolver antes ese diseño. Si falta la muestra, trabaja con lo demás y marca cualquier porcentaje como "[sin medir]".

## Proceso

### Paso 1. Comprueba que hay algo que activar

Cada obligatorio tiene que estar atado a una etapa con un criterio de salida que se pueda responder con sí o no mirando el CRM. Señales de problema:

- Dos etapas que el equipo no sabe distinguir.
- Una etapa donde se acumulan las abiertas sin moverse.
- Etapas que describen tareas del vendedor ("llamada hecha", "propuesta enviada") y no un cambio en el comprador.

Bloquear el avance en una etapa así solo enseña al equipo a rellenar cualquier cosa para pasar. Márcala como "pendiente de rediseño" y no actives bloqueos en ella. Si son más de la mitad de las etapas, dilo en la primera línea del diagnóstico y limita la entrega a la medición.

### Paso 2. Mide el relleno nominal y el efectivo

Construye una matriz con los obligatorios en filas y las etapas en columnas. En cada celda, dos porcentajes sobre las oportunidades que están en esa etapa o ya pasaron por ella, con el número de filas:

- **Nominal**: el campo tiene algo escrito.
- **Efectivo**: el campo tiene un dato que informa. Cuenta como vacío "N/A", "pendiente", "0", los valores por defecto, las fechas de cierre iguales a la de creación y el mismo importe redondo repetido en muchas filas.

La distancia entre los dos números es lo que más dice. Con menos de 20 oportunidades en una etapa, marca el porcentaje como orientativo.

### Paso 3. Clasifica cada regla

Para cada obligatorio, asigna una clase y escribe la prueba que la sostiene en los datos:

- **Funciona**: efectivo alto en la etapa donde se exige y valores variados.
- **Se esquiva**: nominal alto y efectivo bajo, o un mismo valor en buena parte de las filas. El campo está obligado, pero el dato no existe.
- **Llega tarde**: el relleno efectivo solo sube en etapas posteriores o en las ganadas. Con histórico, se ve que se rellena el mismo día que se cierra o en bloque.
- **No se sabe en ese momento**: efectivo bajo incluso en ganadas. Quien lo rellena no tiene el dato cuando se le pide.
- **Hábito**: mucha diferencia entre propietarios en el mismo campo y la misma etapa. El dato existe; el problema es de rutina, no de la regla.
- **Sobra**: ningún informe, decisión ni automatización lo lee.

Aparte, anota los **huecos**: criterios de salida que ningún obligatorio respalda. Se señalan con el dato que faltaría, pero no se añaden campos nuevos: eso es una decisión de diseño.

### Paso 4. Ajusta cada regla según su clase

- **Se esquiva**: pasa el texto libre a lista cerrada, añade validación (fecha de previsión que no pueda estar en el pasado, importe mayor que cero) o rebájalo a recomendado si el dato de verdad no se puede conseguir.
- **Llega tarde**: mueve la exigencia a la etapa donde el relleno efectivo empieza a subir. Se exige al salir de esa etapa, no al entrar, para que se rellene cuando se sabe.
- **No se sabe en ese momento**: hazlo condicional (motivo de pérdida solo al perder, competidor solo si el motivo es competidor, socio solo si la venta va por canal) o pásalo a una etapa posterior.
- **Hábito**: no cambies la regla. Va al informe de incumplimientos por propietario del paso 6.
- **Sobra**: propón dejar de exigirlo, con el motivo.

Para cada regla que queda, fija el responsable: quien tiene el dato, aunque no sea quien mueve la etapa. Si lo aporta otra área (preventa, finanzas), di cómo llega al comercial.

Error típico: arreglar todo endureciendo el bloqueo. Si el dato no existe en ese momento, un bloqueo más duro solo produce valores inventados con mejor aspecto.

### Paso 5. Escribe el mensaje de bloqueo

Cada obligatorio que se mantiene lleva el texto que ve quien intenta avanzar sin él:

- Qué falta y por qué se pide, en una frase: "Falta la fecha prevista de decisión del cliente. Sin ella, esta oportunidad no entra en el forecast del trimestre."
- Dónde se consigue, si no es obvio: "Pregunta en la reunión de propuesta cuándo tienen previsto decidir."
- Sin mayúsculas ni tono de reproche.
- Corto. Pide al usuario que compruebe si su CRM admite mensajes personalizados y con qué límite; si no los admite, el texto va en la descripción o ayuda del campo.

### Paso 6. Plan de activación y seguimiento

Antes de bloquear:

- **Deuda**: cuenta cuántas oportunidades abiertas ya están más allá de la etapa donde se exigirá cada campo y lo tienen vacío o con valor de relleno. Repártela por propietario, con fecha para completarla.
- **Otras vías de entrada**: importaciones, integraciones, formularios, automatizaciones y API también crean o mueven oportunidades. Pide que comprueben en la documentación del CRM si la obligatoriedad se aplica a esas vías o solo a la edición manual. No lo afirmes si no lo sabes.
- **Por fases**: primero dos semanas solo con el informe de incumplimientos, después el bloqueo. Si el CRM no permite bloquear, ese informe es la regla.
- **Informe de incumplimientos**: propietario, oportunidad, etapa, campo vacío o con valor de relleno y días en esa situación. Define quién lo revisa y cada cuánto.
- **Revisión a los 30 días**: repite la medición del paso 2 y compara nominal y efectivo con la de hoy. Una regla que pasa a "se esquiva" se vuelve a ajustar, no se endurece.

## Qué entregas

1. **Diagnóstico**, en cinco líneas: estado de las etapas, cuántas reglas funcionan, cuáles se esquivan o llegan tarde, y el riesgo principal.
2. **Matriz de relleno**: obligatorios por etapas, con nominal, efectivo y muestra en cada celda.
3. **Diagnóstico por regla**: Etapa | Campo | Nominal | Efectivo | Clase | Prueba en los datos | Ajuste.
4. **Tabla de configuración**, una fila por campo y etapa: Etapa | Criterio de salida | Campo | Tipo y valores válidos | Condición | Responsable | Qué sostiene | Mensaje de bloqueo | Cambio respecto a hoy.
5. **Huecos**: criterios de salida sin campo que los respalde y el dato que faltaría, para decidirlo en el diseño.
6. **Plan de activación**: deuda por propietario, vías de entrada a revisar, fases, informe de incumplimientos y fecha de revisión.
7. **Supuestos y pendientes**: cada decisión tomada sin dato y qué hay que comprobar en el CRM.

La tabla de configuración es el centro. El texto que la acompaña no pasa de dos páginas.

## Reglas

- No inventes porcentajes de relleno, tamaños de muestra ni datos de oportunidades. Lo que no sale de la muestra va marcado "[supuesto]".
- No afirmes qué permite cada CRM (bloqueos, mensajes personalizados, obligatoriedad en importaciones, plan necesario). Di qué comprobar en su documentación.
- No añadas campos nuevos a la lista ni rediseñes las etapas. Los huecos y las etapas mal definidas se señalan, no se resuelven aquí.
- No clasifiques una regla sin escribir la prueba que la sostiene en los datos.
- No configures nada ni simules que lo has hecho.
- No prometas que el forecast o la conversión mejorarán. Di qué dato pasará a estar disponible y desde cuándo.
- No copies al entregable datos de clientes de la muestra. Los propietarios se nombran solo donde hace falta para repartir la deuda y los incumplimientos.
