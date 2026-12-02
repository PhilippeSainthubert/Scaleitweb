---
name: plan-manejo-errores-automatizacion
description: Convierte el diagrama o el listado de pasos de una automatización en un plan de manejo de errores completo: inventario de puntos de fallo paso a paso, clasificación entre fallo pasajero, permanente y de datos, política de reintentos con su clave de idempotencia, rutas alternativas y de degradación, alertas con dueño y canal, registro de incidencias y pruebas para provocar cada fallo. Úsala cuando pidan manejo de errores en automatizaciones de n8n o Make, qué hacer cuando un workflow falla, cómo montar reintentos y alertas, cómo evitar que una automatización falle en silencio, o documentar qué hacer ante una ejecución fallida.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/plan-manejo-errores-automatizacion
---

# Plan de manejo de errores de una automatización

Esta skill entrega el plan de errores de una automatización que ya existe o que está a punto de montarse: dónde puede romperse, qué se reintenta, qué se desvía, a quién se avisa y dónde queda anotado. No arregla el flujo ni lo monta, y no diagnostica una caída concreta que esté pasando ahora.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de analizar nada:

1. **Los pasos de la automatización en orden**, en texto o como captura del diagrama: qué la dispara y qué hace cada paso.
2. **Qué apps toca cada paso** y si en esa app lee, escribe o las dos cosas.
3. **Qué pasa aguas abajo si el flujo no termina**: quién se queda sin el lead, el aviso o el registro, y en cuánto tiempo se nota.
4. **Cuántas ejecuciones hay** al día o al mes, y si hay picos.
5. **Dónde corre** (n8n, Make, otra plataforma o código propio) y qué ofrece de serie en reintentos y avisos, según lo que vea el usuario en su panel.
6. **Quién es la persona de guardia** y en qué canal mira de verdad.

Opcional y muy útil: un export o unas capturas de los logs de ejecución de las últimas semanas, con las ejecuciones fallidas y su mensaje de error; la lista de casos que ya han salido mal; qué retraso es aceptable antes de que falte el dato en destino.

Si no llegan los logs, trabaja igual: sin ellos no puedes ordenar los fallos por frecuencia real, así que ordena por impacto y marca la frecuencia como estimada. Dilo al principio, no al final.

## Proceso

### Paso 1. Inventario de puntos de fallo, paso a paso

Recorre el flujo de principio a fin y, por cada paso, escribe qué puede romperse. No vale "puede fallar la API". Usa esta lista para no dejarte familias enteras:

- **Red y tiempo de espera**: la llamada no responde a tiempo.
- **Límite de peticiones**: la app corta por volumen. Aparece en picos, no en pruebas.
- **Autenticación**: token caducado, contraseña cambiada, permiso retirado, cuenta desactivada.
- **Dato que falta o mal formado**: campo vacío, número que llega como texto, fecha en otro formato, email con espacios.
- **Respuesta inesperada**: la app contesta con éxito pero devuelve cero resultados, o un campo que antes venía ahora no viene.
- **Duplicado**: el registro ya existía y el paso lo vuelve a crear.
- **Cuota o coste**: créditos agotados, plan superado.
- **Rama sin cubrir**: un valor que la condición no contempla y se va al lado equivocado.
- **Error aguas arriba**: entra basura y el flujo la procesa como si fuera buena.

Marca aparte los pasos que **escriben**. Un fallo después de una escritura deja el caso a medias, y eso cambia todo el plan.

### Paso 2. Clasifica cada fallo en tres tipos

Esta es la decisión que gobierna el resto del plan:

- **Pasajero**: se arregla solo si se vuelve a intentar (red, tiempo de espera, servicio no disponible, límite de peticiones). Se reintenta.
- **Permanente**: volver a intentarlo da exactamente el mismo error (credencial caducada, permiso que falta, recurso que no existe, cuota agotada). No se reintenta: se avisa y se para.
- **De datos**: el flujo funciona, el caso concreto no sirve. Ni reintento ni alerta urgente: ese caso va a revisión y el resto sigue.

Error típico: tratar un fallo de datos como un fallo de sistema. Cincuenta leads con el campo país vacío generan cincuenta alertas y nadie vuelve a mirar el canal.

### Paso 3. Prioriza por impacto y por frecuencia

Puntúa cada punto de fallo de 1 a 3 en dos ejes:

- **Impacto**: 3 si se pierde un lead, se queda un cliente sin respuesta o se corrompen datos en el CRM; 2 si hay que rehacer trabajo a mano; 1 si solo retrasa algo interno.
- **Frecuencia**: de los logs, cuántas veces ha pasado ya. Sin logs, estimación marcada como tal.

Súbelo un punto si el fallo es **silencioso**: el flujo termina en verde pero el resultado no está. Es el peor caso, porque nadie lo descubre hasta que preguntan por un lead que no llegó. Trabaja primero el tercio de arriba.

### Paso 4. Política de reintentos

Solo para los fallos pasajeros, y con cuatro decisiones escritas por cada paso:

- **Cuántos intentos**: dos o tres suelen bastar. Más es tapar un problema de fondo.
- **Cuánto se espera entre intentos**, creciendo (por ejemplo, un minuto, cinco, quince). Reintentar al segundo contra una app que está limitando por volumen empeora la situación.
- **Tope total**: a partir de ahí, el caso pasa a la ruta alternativa. Nada reintenta para siempre.
- **Qué nunca se reintenta**: cualquier paso que cree registros, envíe un email o cobre, si no tienes antes la pieza siguiente.

**Clave de idempotencia**: define el identificador único del caso (email normalizado, dominio, id del CRM, id del mensaje) y la regla que hace que repetir sea inofensivo: buscar antes de crear, actualizar si existe, o marcar el origen como procesado al terminar. Sin esto, cada reintento es un duplicado.

### Paso 5. Rutas alternativas

Por cada punto de fallo del tercio de arriba, elige una salida y escríbela:

- **Seguir en modo degradado**: el paso no era imprescindible (un enriquecimiento, una puntuación). Continúa con el campo vacío y marca el registro como incompleto.
- **Cola de pendientes**: el caso se guarda en una hoja o tabla y lo recoge una pasada posterior. Es la ruta correcta cuando el fallo es pasajero pero largo (un servicio caído media hora).
- **A manos de una persona**: se crea la tarea con todo el contexto para resolverlo a mano. Di quién y con qué plazo.
- **Parada limpia**: si ya hubo escrituras, indica qué hay que deshacer o dejar marcado para que nadie trabaje sobre un caso a medias.

Por cada ruta, señala el **punto de reanudación**: desde qué paso se retoma el caso cuando el problema se arregla, y qué pasos no deben repetirse porque ya se ejecutaron.

### Paso 6. Alertas que alguien lee

Define dos niveles y resiste la tentación de un tercero:

- **Urgente**: afecta a casos con cliente o detiene el flujo entero. Va al canal donde está la persona de guardia, con nombre propio.
- **Para revisar**: casos de datos y fallos aislados. Van agrupados en un resumen diario o semanal.

El mensaje de alerta lleva, siempre: qué automatización, qué paso, el identificador del caso, el mensaje de error literal, cuántos casos afectados y la primera acción a hacer. Una alerta que solo dice "workflow failed" obliga a entrar a investigar y por eso se acaba ignorando.

Añade dos protecciones:

- **Agrupación**: si el mismo error se repite, un aviso con el recuento, no uno por caso.
- **Alerta por silencio**: avisa también cuando el flujo deja de ejecutarse. Un disparador que se desactiva no genera errores, y es de los fallos que más tardan en detectarse.

Comprueba con el usuario qué permite su plataforma de serie en avisos de ejecución fallida; si no lo sabe, deja el aviso como un paso explícito del propio flujo.

### Paso 7. Registro de incidencias

Una hoja o tabla, con una fila por caso fallido y estas columnas: fecha y hora, automatización, paso, tipo de fallo (pasajero, permanente, de datos), identificador del caso, mensaje de error, intentos realizados, ruta tomada, estado (pendiente, resuelto, descartado), quién lo resolvió y cómo.

Sirve para dos cosas: recuperar los casos perdidos y ver, al mes siguiente, qué fallo se lleva la mitad de las incidencias. Cierra con una revisión periódica corta: tasa de ejecuciones fallidas, los tres errores más repetidos, casos pendientes y qué se arregla este mes.

### Paso 8. Prueba el plan provocando los fallos

Un plan de errores sin probar es un documento. Define al menos cuatro pruebas con su resultado esperado:

1. Credencial inválida en un paso: debe avisar como permanente y no reintentar.
2. Caso con un campo obligatorio vacío: debe ir a revisión y el resto de casos deben seguir.
3. Caso ya existente en destino: no debe duplicar.
4. Reintento sobre un paso que escribe: debe terminar con un solo registro.

Las pruebas se hacen apuntando a un destino de prueba, nunca sobre datos reales.

## Qué entregas

1. **Resumen en cinco líneas**: automatización analizada, número de puntos de fallo, cuántos críticos, cuántos silenciosos y qué se arregla primero.
2. **Tabla de puntos de fallo**: número de paso, qué hace, qué puede fallar, tipo (pasajero, permanente, de datos), escribe sí o no, impacto 1 a 3, frecuencia, prioridad.
3. **Política de reintentos**: por paso, intentos, espera, tope y si se reintenta o no. Más la clave de idempotencia y su regla.
4. **Tabla de rutas alternativas**: punto de fallo, ruta elegida, qué pasa con el caso, punto de reanudación, responsable.
5. **Plan de alertas**: nivel, disparador de la alerta, canal, destinatario, plantilla del mensaje y regla de agrupación. Incluye la alerta por silencio.
6. **Esquema del registro de incidencias**: columnas, qué paso lo escribe y dónde vive.
7. **Runbook**: por cada incidencia tipo del tercio de arriba, tres o cuatro líneas con qué comprobar, cómo arreglarlo y cómo reprocesar los casos afectados.
8. **Pruebas de fallo**: numeradas, con entrada y resultado esperado.
9. **Supuestos y pendiente de comprobar**.

## Reglas

- No inventes nombres de menús, opciones ni ajustes de n8n, Make ni de ninguna plataforma. Describe la función que hace falta y di que se confirme en el panel, porque cambian entre versiones.
- No inventes límites de peticiones, cuotas, precios ni tiempos de espera de ninguna API. Si el plan depende de un límite, déjalo como dato a consultar en la documentación oficial de esa app.
- No des por hecho qué dice un log que no has visto. Si no hay logs, marca toda la frecuencia como estimada.
- Marca con "[supuesto]" cada umbral, número de intentos, plazo o criticidad que hayas decidido tú, y di cómo confirmarlo.
- No propongas reintentar un paso que crea registros, envía mensajes o cobra sin haber definido antes la clave de idempotencia.
- No dejes ningún fallo sin destino. Si no genera alerta ni queda en el registro, falla en silencio.
- No montes más de dos niveles de alerta ni una alerta por cada punto de fallo: un canal saturado equivale a no tener alertas.
- No prometas disponibilidad, porcentajes de reducción de errores ni horas ahorradas.
- No modifiques el flujo ni des por hecho que lo has modificado. La skill termina en el plan y en sus pruebas.
