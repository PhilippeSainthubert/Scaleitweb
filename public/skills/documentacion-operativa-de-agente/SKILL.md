---
name: documentacion-operativa-de-agente
description: Convierte un agente de IA que ya está en marcha en una ficha operativa que cualquiera del equipo puede seguir: quién es el responsable, qué versión del prompt está en uso, qué métricas se revisan y con qué umbral, la rutina semanal de supervisión, el protocolo de incidencias con apagado y vuelta atrás, y el registro de cambios. Úsala cuando pidan documentar un agente de IA, una plantilla de documentación de agente, un manual operativo o runbook, quién mantiene el agente, qué hay que revisar cada semana, cómo llevar el control de versiones del prompt o qué hacer cuando el agente empieza a responder mal.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/documentacion-operativa-de-agente
---

# Manual operativo de un agente en producción

Esta skill entrega la ficha de operación de un agente que ya está activo: responsable, piezas y versiones, métricas con su umbral, rutina de supervisión, protocolo de fallo y registro de cambios. No diseña el agente, no escribe su prompt y no arregla los problemas que encuentre.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de escribir nada:

1. **Qué hace el agente hoy**, en qué canal, con quién habla o sobre qué actúa, y desde cuándo está en producción.
2. **El prompt en uso**, tal cual está, con lo que le acompañe: instrucciones, ejemplos, documentos de la base de conocimiento.
3. **Las piezas conectadas**: modelo, herramientas e integraciones, dónde vive el flujo, qué credenciales usa y de qué sistemas lee o escribe.
4. **Qué se mide hoy y dónde se ve**: panel, hoja de cálculo, logs o nada. Si hay cifras de las últimas semanas, mejor.
5. **Quién lo mantiene**: nombre del responsable de negocio, del responsable técnico y del suplente. Si no hay nadie, también es una respuesta.
6. **Qué ha fallado ya**: incidencias, quejas, respuestas que no debía dar, caídas de la integración.
7. **Cuánto tiempo hay para supervisarlo** a la semana, de verdad. Media hora y dos horas dan rutinas distintas.

Opcional y muy útil: el banco de pruebas si existe, la política de guardarrailes, el historial de cambios del prompt, el coste mensual y el objetivo de negocio con el que se aprobó el agente.

Si no te dan métricas ni panel, no inventes cifras ni líneas base. Monta la ficha con los umbrales en blanco y añade un paso previo de dos semanas para medir antes de fijar nada. Si no hay responsable con nombre, esa es la primera línea del documento y el primer pendiente.

## Proceso

### Paso 1. Propiedad antes que proceso

Un agente sin dueño no se documenta, se abandona. Fija tres papeles, con nombre y no con departamento:

- **Responsable de negocio**: decide si el agente sigue encendido, aprueba cambios de alcance y responde de lo que dice.
- **Responsable técnico**: toca el prompt, las integraciones y las credenciales.
- **Suplente**: quién actúa si el responsable está de vacaciones o se va de la empresa.

Si las tres casillas caen en la misma persona, escríbelo y márcalo como riesgo. Si alguna está vacía, el agente queda marcado como "sin dueño" en la cabecera del documento, en una línea visible.

Error típico: poner "Marketing" o "IT" en la casilla. Un equipo no revisa nada; una persona sí.

### Paso 2. Alcance declarado: qué hace y qué no hace

Escribe en media página qué casos cubre el agente y cuáles no, con los límites como frases que se puedan comprobar leyendo una conversación o una ejecución. Esto no es el prompt: es la versión que entiende alguien de otro equipo.

Incluye siempre la línea de "qué pasa fuera de alcance": escala, deriva a una persona, o se para y avisa. Y la de volumen: cuántas conversaciones o ejecuciones espera al mes, para que una desviación grande sea un dato y no una sorpresa.

### Paso 3. Inventario de piezas y versiones

Tabla con cada pieza del agente: qué es, dónde vive, quién la toca, versión actual y fecha del último cambio. Como mínimo: prompt de sistema, documentos de la base de conocimiento, modelo, herramientas conectadas, credenciales y el flujo o la plataforma donde corre.

Para el prompt, fija un esquema de versión simple y úsalo en todo el documento: número, fecha, qué cambió en una línea y quién lo aprobó. Lo importante no es el formato sino que la versión que está corriendo se pueda identificar sin abrir la herramienta.

Dos avisos que salen caros si faltan: qué pasa cuando caduca una credencial y quién recibe ese aviso, y qué dependencias tiene el agente de sistemas que cambian solos (un CRM con campos nuevos, una web que se rehace, un documento que alguien edita).

### Paso 4. Métricas: pocas, en tres capas

Elige entre cuatro y siete métricas, repartidas así:

- **Funcionamiento**: ejecuciones o conversaciones, errores técnicos, tasa de finalización sin intervención.
- **Calidad**: cuántas veces escala a una persona, cuántas respuestas se marcan como malas, cuántas van sin fuente, y el resultado del banco de pruebas si existe.
- **Negocio**: la razón por la que se aprobó el agente. Tiempo de respuesta, casos resueltos, horas liberadas, leads calificados. Una sola, la que de verdad justifica tenerlo.
- **Coste**: lo que cuesta al mes y por conversación o ejecución.

Para cada métrica define cómo se obtiene el dato, cada cuánto se mira y dos umbrales: el de atención y el de actuar. Los umbrales se sacan de la línea base de las primeras semanas, no de una cifra de referencia del sector. Si no hay línea base, se deja el umbral en blanco con la fecha en la que se fijará.

Descarta cualquier métrica que nadie vaya a mirar. Una ficha con quince indicadores se abandona en el mes dos; una con cinco se revisa.

### Paso 5. La rutina, ajustada al tiempo real

Reparte la supervisión en tres frecuencias, con responsable y minutos estimados en cada tarea:

- **Semanal**: mirar el panel, leer una muestra de entre cinco y diez conversaciones o salidas completas (incluidas las que escalaron), apuntar lo raro. Leer la muestra no es opcional: las métricas dicen que algo pasa, las conversaciones dicen qué.
- **Mensual**: revisar escalados repetidos, comprobar que la base de conocimiento sigue siendo cierta, repasar coste y métrica de negocio, y pasar el banco de pruebas si lo hay.
- **Trimestral**: decidir si el agente sigue, se amplía o se apaga, contra el objetivo con el que se aprobó.

Ajusta la rutina al tiempo que te hayan dicho. Si solo hay media hora semanal, recorta la muestra y di qué queda sin cubrir; no escribas una rutina de dos horas que nadie va a hacer.

### Paso 6. Qué hacer cuando falla

Clasifica los fallos por gravedad y asocia a cada nivel un disparador, una acción y un plazo:

- **Grave**: dice algo falso con consecuencia, expone datos, ejecuta una acción que no tocaba o deja de funcionar en un proceso crítico. Se apaga o se pasa a modo manual, se avisa al responsable de negocio y se revisan las ejecuciones de las últimas horas.
- **Media**: la calidad baja, los escalados se disparan, la integración falla de forma intermitente. Se diagnostica dentro de la semana, sin apagar.
- **Leve**: casos sueltos, tono, formato. Van a la lista de la revisión mensual.

Documenta tres cosas que casi siempre faltan: cómo se apaga el agente, paso a paso y por quién; qué pasa con el trabajo mientras está apagado; y cómo se vuelve a la versión anterior del prompt, lo que exige tener guardada esa versión.

Añade una tabla corta de síntoma, causa probable y primera comprobación, construida con los fallos que ya han ocurrido. Si no te han pasado ninguno, dilo y deja la tabla con las causas genéricas marcadas como supuesto.

### Paso 7. Cómo se cambia y dónde se anota

Fija la regla de cambios: quién puede tocar el prompt, qué se prueba antes de publicar, qué se anota después y cuánto dura la ventana de observación posterior. Nada de retoques en caliente sin dejar rastro, porque son los que hacen imposible saber por qué el agente empezó a responder distinto.

Cierra con la tabla de registro de cambios, con sus columnas y una fila de ejemplo rellenada con el estado actual, para que empiece a usarse el mismo día.

## Qué entregas

Un documento con estas secciones, en este orden:

1. **Cabecera**: nombre del agente, qué hace en una frase, estado (activo, en pruebas, sin dueño), responsables con nombre, versión del prompt en uso y fecha de la próxima revisión.
2. **Alcance**: qué cubre, qué no cubre, qué pasa fuera de alcance y volumen esperado.
3. **Inventario de piezas**: tabla con pieza, ubicación, responsable, versión y último cambio.
4. **Métricas**: tabla con métrica, cómo se obtiene, frecuencia, línea base, umbral de atención y umbral de actuar.
5. **Rutina**: tabla por frecuencia con tarea, responsable, minutos y dónde se apunta el resultado.
6. **Protocolo de fallo**: tabla por gravedad, más el procedimiento de apagado y el de vuelta atrás, escritos paso a paso.
7. **Síntomas frecuentes**: síntoma, causa probable, primera comprobación.
8. **Gestión de cambios**: regla de cambios y tabla de registro con una fila ya rellenada.
9. **Pendientes y supuestos**: qué falta, quién lo decide y para cuándo.

Extensión objetivo: de dos a cuatro páginas. Si pasa de ahí, sobra texto explicativo: esta ficha se lee en una mañana de incidencia, no en una formación.

## Reglas

- No inventes métricas, líneas base, costes ni umbrales. Lo que no te hayan dado se queda vacío con la fecha en la que se rellena.
- No describas menús, pantallas ni opciones de una herramienta concreta. Escribe qué tiene que conseguir el usuario y pídele que confirme cómo se hace en la suya.
- Marca con "[supuesto]" todo lo que deduzcas del contexto, sobre todo causas de fallo que nadie ha visto ocurrir.
- No escribas tareas de rutina sin responsable, sin frecuencia y sin un sitio donde se anote el resultado. Una tarea sin esas tres cosas no se hace.
- No prometas que el agente dejará de fallar. Lo que se puede afirmar es con qué se detecta un fallo y cuánto se tarda en reaccionar.
- No des por bueno el prompt que te pasen: documentas la versión que está corriendo, aunque sea mala. Si ves un problema serio, anótalo como pendiente, no lo arregles dentro de la ficha.
- No incluyas credenciales, claves ni datos reales de clientes. En su lugar, dónde están guardadas y quién tiene acceso.
