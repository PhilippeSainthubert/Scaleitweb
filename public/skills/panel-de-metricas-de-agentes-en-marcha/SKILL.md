---
name: panel-de-metricas-de-agentes-en-marcha
description: Define qué se mide en cada agente de IA que ya está en producción, de dónde sale cada dato y con qué umbral salta una alerta, y entrega la estructura de la hoja de registro y del panel de seguimiento (Google Sheets, Looker Studio o equivalente). Trabaja con varios agentes a la vez, separa funcionamiento, calidad, negocio y coste, y marca qué métricas no se pueden calcular con los datos actuales y qué hay que registrar para tenerlas. Úsala cuando pidan cómo medir si un agente de IA funciona, montar un panel o dashboard de agentes, qué KPIs poner a un agente, alertas para agentes en n8n o Make, o una hoja de seguimiento de automatizaciones con IA.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/panel-de-metricas-de-agentes-en-marcha
---

# Panel de métricas de agentes en marcha

Esta skill entrega el diseño del panel con el que se vigilan uno o varios agentes de IA en producción: métricas por agente, fuente de cada dato, umbrales de alerta y la estructura exacta de la hoja de registro y del panel. No construye el panel en la herramienta, no evalúa la calidad de las respuestas por sí misma y no arregla el agente.

## Qué necesitas antes de empezar

Pide todo en un solo mensaje:

Obligatorio:

1. Lista de agentes en producción y, por cada uno, qué hace en una frase, qué lo dispara (formulario, correo, mensaje, horario) y qué produce (respuesta, registro en el CRM, borrador, aviso).
2. Dónde corre cada uno: n8n, Make, código propio, una plataforma de chat, un asistente con instrucciones.
3. Qué se guarda hoy de cada ejecución: historial de ejecuciones, logs, filas en una hoja, conversaciones guardadas. Si no lo sabe, que pegue un ejemplo de lo que ve.
4. Volumen aproximado: ejecuciones al día o a la semana.

Opcional y útil:

- Para qué se montó cada agente: el ahorro, la velocidad o el resultado que justificaba hacerlo.
- Quién revisa hoy cada agente y cuánto tiempo a la semana.
- Incidencias pasadas: qué falló, cómo se enteraron y cuánto tardaron.
- Coste del modelo o factura mensual de la herramienta.
- Herramienta de panel preferida.

Si falta lo obligatorio del punto 3, no inventes la fuente: diseña el panel igualmente y marca cada métrica afectada como "sin fuente, hay que registrarla". Si falta el volumen, deja los umbrales en blanco y explica cómo fijarlos tras dos semanas de datos.

## Proceso

### Paso 1. Inventario y nivel de riesgo

Haz una ficha corta por agente: disparador, salida, sistemas que toca y si escribe en algún sitio o solo lee. Asigna un nivel de riesgo:

- Alto: habla con clientes sin revisión, escribe en el CRM o en sistemas de facturación, o envía correos externos.
- Medio: produce borradores o datos que una persona revisa antes de usarlos.
- Bajo: uso interno, resúmenes o avisos que nadie toma como definitivos.

El riesgo decide cuántas métricas y qué rapidez de alerta merece cada agente. Error típico: dar el mismo panel a todos. Un agente de riesgo bajo con tres métricas revisadas cada semana basta; uno de riesgo alto necesita alertas que lleguen el mismo día.

### Paso 2. Métricas por capa

Para cada agente elige entre cuatro y siete métricas repartidas en cuatro capas. Nunca más de siete: lo que no se mira no protege.

1. **Funcionamiento**: ¿corre? Ejecuciones totales, tasa de error (ejecuciones fallidas sobre totales), tiempo por ejecución y ejecuciones esperadas que no llegaron. Esta última es la más olvidada y la más útil: un agente que deja de dispararse no da errores, simplemente desaparece.
2. **Calidad**: ¿hace bien su trabajo? Porcentaje de salidas que una persona corrige, rechaza o rehace; tasa de traspaso a humano; quejas; puntuación de una muestra revisada con una rúbrica fija. Si el agente no tiene ninguna señal de calidad, dilo en el veredicto: es la capa que más falta y la única que detecta que el agente responde mal sin dar errores.
3. **Negocio**: ¿sirve para lo que se montó? Ligada al motivo original: horas ahorradas estimadas, tiempo de respuesta al lead, reuniones agendadas, fichas completadas. Si nadie dejó escrito para qué se montó, propón una métrica y márcala como suposición.
4. **Coste**: coste por ejecución y coste mensual, si la herramienta o el proveedor del modelo lo da. Si solo hay factura mensual, divide entre ejecuciones y dilo.

Descarta métricas de vanidad: "mensajes procesados" sin tasa de error al lado no dice nada.

### Paso 3. Fuente de cada dato

Para cada métrica fija de dónde sale y cómo llega al panel. Tres casos:

- **El dato ya existe en la herramienta** (historial de ejecuciones, estado de cada ejecución, conversaciones guardadas). Indica qué tiene que exportar o consultar el usuario y que compruebe en su versión qué campos guarda y durante cuánto tiempo, porque cambia según plan y configuración.
- **El dato no se guarda en ningún sitio que se pueda leer desde el panel.** La solución más robusta y que no depende de la plataforma: añadir al final de cada flujo, y también en su rama de error, un paso que escriba una fila en una hoja o base de datos con los campos del registro (ver "Qué entregas"). Una fila por ejecución, tanto si salió bien como si no.
- **El dato pide juicio humano** (corrección, calidad, motivo del traspaso). Define quién lo apunta, dónde y con qué valores cerrados. Sin lista cerrada, la columna acaba con veinte formas de decir "mal".

Error típico: calcular la tasa de error solo con lo que registra la rama de éxito. Si el paso de registro está solo al final del camino bueno, los fallos no dejan fila y el panel enseña un cien por cien de éxito.

### Paso 4. Umbrales y alertas

Cada métrica lleva dos umbrales: atención (se revisa en la rutina) y actuar (alguien interviene ese día). Cómo fijarlos:

- Con dos o más semanas de datos: usa la propia serie. Por ejemplo, actuar si la tasa de error dobla su media de las cuatro semanas anteriores, o si las ejecuciones caen por debajo de la mitad de lo normal para ese día de la semana.
- Sin datos: deja el umbral como "pendiente, fijar el [fecha a dos semanas vista]" y pon solo las alertas absolutas que no dependen de la historia: cero ejecuciones en un periodo en que debería haber, un error en un agente de riesgo alto que escribe en sistemas externos, coste mensual por encima del tope que diga el usuario.
- Con poco volumen (menos de unas veinte ejecuciones por semana), los porcentajes saltan mucho con un solo caso. Usa recuentos ("más de dos errores en la semana") en lugar de tasas.

Cada alerta de nivel actuar tiene destinatario con nombre, canal (correo, mensajería del equipo) y la primera acción a tomar. Una alerta sin persona no es una alerta.

### Paso 5. Estructura del panel

Diseña dos capas:

- **Hoja de registro**: datos en bruto, una fila por ejecución, sin fórmulas en las columnas de datos.
- **Panel**: lectura. Primera vista con todos los agentes en una tabla semáforo (verde, ámbar, rojo por métrica). Segunda vista por agente con la evolución semanal de cada métrica y la lista de las últimas ejecuciones fallidas o corregidas.

Si la herramienta es Looker Studio u otra que lee de Google Sheets, la hoja de registro hace de fuente. Si la hoja crece mucho, avisa de que el usuario compruebe los límites de su herramienta y plantee archivar por meses.

### Paso 6. Rutina mínima

Define qué se mira y cuándo, ajustado al tiempo que el usuario diga que tiene: alertas de actuar en cuanto llegan, semáforo cada semana, lectura de una muestra de ejecuciones completas cada semana o cada quince días, revisión de umbrales cada mes. Si el tiempo disponible no alcanza para los agentes de riesgo alto, dilo claramente.

## Qué entregas

En este orden:

1. **Veredicto** (tres a cinco líneas): cuántos agentes, cuáles son de riesgo alto, qué capa falta más y la primera cosa que hay que registrar.
2. **Tabla de métricas**, una fila por métrica y agente. Columnas: agente, capa, métrica, fórmula, fuente, frecuencia de cálculo, umbral de atención, umbral de actuar, responsable, estado (disponible / hay que registrarla / pendiente de línea base).
3. **Esquema de la hoja de registro**, columna a columna: nombre, tipo, valores permitidos, quién o qué la rellena. Como mínimo: id_ejecucion, agente, version_prompt, fecha_hora_inicio, duracion_segundos, estado (ok / error / sin_salida), tipo_error, traspaso_humano (sí/no), corregido_por_humano (sí/no/no revisado), motivo_correccion (lista cerrada), coste_estimado, enlace_a_la_ejecucion.
4. **Tabla de alertas**: condición, nivel, destinatario, canal, primera acción.
5. **Diseño del panel**: vistas, qué gráfico o tabla va en cada una, filtros y campos calculados con su fórmula.
6. **Rutina**: semanal, quincenal y mensual, con duración estimada por el usuario.
7. **Pendiente de verificar**: fuentes no confirmadas, umbrales sin línea base, suposiciones.

Extensión orientativa: dos a cuatro páginas. La tabla de métricas manda; el resto, lo justo.

## Reglas

- No inventes cifras de error, volúmenes ni costes. Si un umbral no sale de los datos del usuario o de una regla absoluta que él acepte, queda pendiente.
- No des por hecho qué campos guarda una herramienta ni cuánto tiempo los conserva. Pide al usuario que lo compruebe y márcalo en "Pendiente de verificar".
- Marca toda suposición con "(suposición)" junto al dato, también la métrica de negocio si nadie dejó escrito el objetivo.
- No presentes el panel como garantía de que el agente funciona: mide lo que se registra, nada más.
- No mezcles en una misma métrica agentes distintos. Cada agente se mide por separado y el resumen solo agrega el semáforo.
- No añadas métricas para rellenar. Si un agente de riesgo bajo solo necesita tres, entrega tres.
