---
name: reactivacion-contactos-inactivos
description: Convierte un export de contactos con fechas de última apertura, último clic y última compra en una campaña de reactivación. Separa a quién merece la pena escribir de quién hay que dar de baja, fija la ventana de inactividad según el ciclo de venta real, agrupa a los inactivos por lo que hicieron de verdad y no por lo que parece, y entrega la secuencia de correos, el plan de envío por tandas y la regla de cierre para quien no conteste. Funciona con un export de Brevo, Mailchimp o cualquier plataforma de email que deje sacar fechas de actividad. Úsala cuando pidan una campaña de reactivación de contactos inactivos, qué hacer con la gente que ya no abre, una secuencia win back, cómo limpiar una lista de email sin perder clientes o cuándo dar de baja a un suscriptor.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/reactivacion-contactos-inactivos
---

# Campaña de reactivación de inactivos

Esta skill entrega una campaña de reactivación completa a partir de un export: a quién se escribe, en qué tandas, qué dice cada correo y qué pasa con los que no contesten. No ejecuta los envíos, no arregla la configuración técnica del dominio y no recupera contactos que nunca dieron consentimiento.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **El export de contactos** con la cabecera de columnas y una muestra de filas. Lo mínimo útil: email, fecha de alta, fecha de última apertura, fecha de último clic y estado (suscrito, baja, rebotado). Suma lo que haya: origen del alta, última compra, última respuesta, sector, cargo, país.
2. **Qué vende la empresa y a quién**, en una frase, y cuánto dura la venta de media.
3. **Historial de envíos**: desde cuándo se envía, cada cuánto, a cuánta gente y si ha habido parones largos.
4. **Qué se puede ofrecer** en la reactivación: contenido, una demo, una llamada, un descuento, una recomendación de producto, cambiar la frecuencia de recepción.
5. **Qué pasa con los que no contesten**: si se pueden dar de baja o si hay que conservarlos por algún motivo comercial o legal.

Opcional y muy útil: resultados de las últimas campañas, si hay un parón de envíos de meses, si el dominio de envío es nuevo y si alguien de ventas trabaja esas cuentas por otro canal.

Si no hay fecha de último clic, dilo antes de seguir: sin ella la clasificación se apoya en aperturas, que no son fiables, y todo lo que entregues queda como hipótesis. Si solo te describen la base sin export, propón el esquema de la campaña, pero marca cada tamaño de grupo como estimación.

## Proceso

### Paso 1. Qué dice de verdad cada columna

Antes de contar nada, decide cuánto te fías de cada señal. Van de más a menos fiable:

- **Respuesta, compra o reunión**: señal dura, nunca se falsea.
- **Clic**: fiable, con una excepción. Los filtros de seguridad de algunos buzones corporativos abren los enlaces para comprobarlos, así que clics instantáneos en todos los enlaces, envío tras envío, pueden no ser una persona.
- **Visita al sitio o formulario**, si lo tienes cruzado.
- **Apertura**: la más débil. Las protecciones de privacidad del correo cargan las imágenes sin que nadie lea, y quien las bloquea lee sin que conste. Una base entera de "abre pero no clica" suele ser eso.

Regla de trabajo: el clic manda, la apertura solo desempata. Nunca construyas el grupo de inactivos únicamente con aperturas, porque mete dentro a gente que te lee y deja fuera a fantasmas.

Comprueba también cuánto está relleno cada columna de fecha y si hay fechas imposibles (anteriores al alta, posteriores a hoy), que suelen indicar una migración mal hecha.

### Paso 2. La ventana de inactividad sale del ciclo, no de un número redondo

No uses seis meses por costumbre. Calcula la ventana con dos datos: cada cuánto se envía y cuánto dura la venta.

- Si se envía al menos una vez al mes y la venta dura semanas, alguien sin ningún clic en 90 días ya es un inactivo.
- Si se envía una vez al trimestre o la venta dura de seis a doce meses, el corte se va a 180 o 270 días: antes de eso no hay evidencia suficiente para llamar inactivo a nadie.
- Si ha habido un parón de envíos, la ventana se cuenta desde el último envío real, no desde hoy. Si no, acusas de inactiva a gente a la que nadie ha escrito.

Deja escritos dos cortes: dormido (sin clic dentro de la ventana) y frío (sin clic en el doble de la ventana o nunca). Dilo en días, no en adjetivos.

### Paso 3. Saca primero lo que no es recuperable

Antes de clasificar a los recuperables, aparta lo que no se toca. Estos nunca entran en la campaña:

- Bajas y quejas por spam.
- Rebotes duros y direcciones con rebotes blandos repetidos.
- Emails con sintaxis inválida o dominio que ya no existe.
- Contactos sin consentimiento demostrable: si nadie sabe de dónde salieron, no se reactivan, se borran.
- Direcciones de rol (info@, ventas@, noreply@) y buzones internos o de competidores, salvo que el usuario diga lo contrario.

Cuéntalos y enséñalos. En una base vieja suele ser una parte significativa del total, y esa parte no es un problema de mensaje.

### Paso 4. Clasifica a los inactivos por lo que hicieron

Cruza dos ejes, actividad pasada y encaje con el cliente ideal, y saca estos grupos:

- **Dormidos con historia**: clicaron, compraron o respondieron alguna vez y encajan con el ICP. Es el grupo con valor, va primero.
- **Dormidos sin historia**: se dieron de alta y nunca pasaron de abrir. Valen una secuencia corta, no más.
- **Fantasmas**: ninguna señal desde el alta, ni siquiera apertura. Si llevan más del doble de la ventana así, el destino por defecto es la baja, con un único correo de confirmación.
- **Sospechosos de máquina**: aperturas o clics instantáneos y sistemáticos sin ninguna otra señal. No se persiguen, se apartan y se revisan a mano.
- **Fuera de ICP**: activos o no, no son compradores posibles. No se reactivan.

Para cada grupo da el recuento, el porcentaje sobre la base y una frase de por qué está ahí.

### Paso 5. La secuencia: tres correos y una pregunta

Diseña tres correos, no más, con un espaciado de entre cuatro y siete días:

1. **El reconocimiento.** Asunto directo, sin trucos ni falsos "RE:". Reconoce el silencio, recuerda en una línea quién eres y por qué recibió el correo (fecha y origen del alta si lo tienes), y pregunta si quiere seguir recibiendo. Un enlace para seguir, otro para bajarse.
2. **El valor.** La pieza concreta que mejor funcione con ese grupo, sin pedir reunión. Aquí se ve quién sigue interesado.
3. **El cierre.** Avisa de que es el último correo y que, sin respuesta, dejará de recibir. Es el que más clics genera y el que limpia de verdad.

Para los dormidos con historia, añade una cuarta pieza opcional de ventas por otro canal. Para los fantasmas, solo el correo 3.

Ofrece siempre una alternativa a la baja: recibir menos, o solo un tema. Y pide un dato que sirva para segmentar después. Si no hay una oferta real que justifique el correo, dilo, porque una reactivación sin motivo es un envío más.

### Paso 6. Plan de envío por tandas

Una base dormida enviada de golpe es un aviso para los filtros. Ordena el envío de lo más seguro a lo más arriesgado:

- Empieza por los dormidos más recientes y con mejor historial, en tandas pequeñas, y sube el volumen solo si los resultados acompañan.
- Define un semáforo antes de empezar: si las quejas por spam o los rebotes suben en una tanda, se para y se revisa. Comprueba en la documentación de tu proveedor de buzón qué umbral de quejas te penaliza, y fija el tuyo por debajo.
- Mantén los envíos a la parte activa de la base mientras tanto, para no mandar solo correo a quien no interactúa.
- Indica si conviene usar un remitente o dominio distinto al habitual, y di claramente que eso hay que comprobarlo con quien lleve la configuración técnica.

### Paso 7. El cierre, decidido antes de enviar

Escribe la regla de salida antes de la primera tanda, porque después nadie quiere borrar nada:

- Quien clica o responde vuelve al flujo normal, con una etiqueta de reactivado y fecha.
- Quien no hace nada en toda la secuencia sale de la base en un plazo fijo tras el último correo.
- Define qué significa salir: baja real o lista de supresión conservada para no volver a escribirle.
- Deja escrito cada cuánto se repite el ejercicio para que no vuelva a acumularse.

Mide por grupo clics, respuestas, bajas, quejas y conversiones. Las aperturas no cuentan como resultado.

## Qué entregas

1. **Resumen en cinco líneas**: tamaño de la base, cuántos son enviables, cuántos inactivos, cuántos recuperables y cuántos a dar de baja.
2. **Fiabilidad de los datos**: tabla con columna, relleno, qué se puede deducir de ella y qué no.
3. **Ventana de inactividad**: los días de cada corte y el razonamiento en dos líneas.
4. **Tabla de grupos**: nombre, regla de filtro escrita campo a campo, recuento, porcentaje, destino (reactivar, baja, apartar) y prioridad.
5. **Secuencia**: para cada correo, objetivo, asunto propuesto, puntos que tiene que tocar, llamada a la acción y días de espera.
6. **Plan de envío**: tandas con su tamaño y orden, semáforo de parada y qué comprobar antes de empezar.
7. **Regla de cierre y medición**: qué se mide, qué umbral decide y qué pasa con cada contacto al final.
8. **Supuestos y pendiente de verificar**, cada uno con su motivo en una línea.

## Reglas

- No inventes cifras. Todo recuento sale de contar filas del export; si no lo tienes, escribe "[estimación]" y explica de dónde sale.
- No trates una apertura como prueba de interés ni una ausencia de apertura como prueba de desinterés.
- Marca con "[supuesto]" toda regla que dependa de algo que el usuario no te ha dicho, como el ciclo de venta o el origen del alta.
- No describas menús, pantallas, planes ni límites concretos de Brevo, Mailchimp ni ninguna otra plataforma. Explica la lógica y di qué debe comprobar el usuario.
- No propongas escribir a contactos sin consentimiento demostrable, y no llames reactivación a enviar a una lista comprada.
- No uses asuntos engañosos, falsos reenvíos ni falsas respuestas para forzar la apertura.
- No prometas tasas de recuperación, de apertura ni de clic.
- No entregues un grupo sin su regla de filtro ni una secuencia sin su regla de cierre. Una reactivación que no termina en baja no limpia nada.
