---
name: analisis-resultados-campanas
description: Lee un export de métricas de campañas de email (envíos, entregados, rebotes, aperturas, clics, bajas, quejas y conversiones) y devuelve un diagnóstico por campaña, los patrones que se repiten por tipo de email y una lista corta de acciones priorizadas con su prueba de validación. Recalcula las tasas sobre entregados, aparta las campañas sin volumen suficiente para concluir nada, construye la línea base con el histórico de la propia cuenta en lugar de medias del sector y localiza en qué punto del embudo se rompe cada envío. Funciona con un CSV de Mailchimp, HubSpot, Brevo o cualquier plataforma que deje exportar métricas por campaña. Úsala cuando pidan analizar los resultados de campañas de email marketing, por qué bajan las aperturas o los clics, qué está funcionando en la newsletter o qué cambiar en los próximos envíos.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/analisis-resultados-campanas
---

# Análisis de resultados de campañas

Esta skill entrega el diagnóstico de un histórico de campañas de email: qué campaña funcionó, en qué punto se rompió cada una, qué patrones se repiten por tipo de email y qué cambiar en el siguiente envío. No escribe los emails, no toca la configuración técnica del dominio y no promete mejoras.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **El export de campañas** con la cabecera de columnas y todas las filas del periodo. Lo mínimo útil: nombre, fecha, enviados, entregados o rebotes, clics únicos y bajas. Suma lo que haya: aperturas únicas, quejas de spam, conversiones, lista o segmento de destino.
2. **Qué vende la empresa y a quién**, en una frase, y cuánto dura la venta de media.
3. **Qué tipo de email es cada campaña**, o cómo distinguirlo por el nombre. Si los nombres no dicen nada, pide la clasificación a mano.
4. **Qué cuenta como conversión** y de dónde sale ese dato: la propia plataforma, el CRM o una hoja aparte.
5. **Qué cambió en el periodo**: cambio de plataforma, de dominio o de remitente, un parón de envíos, una limpieza de lista, un rediseño de plantilla o una segmentación nueva.

Opcional y muy útil: clics por enlace, los asuntos de cada campaña, el contenido de los emails y un export del periodo anterior para comparar.

Si no hay columna de clics, dilo antes de seguir: con solo aperturas, todo lo que entregues es hipótesis. Si no hay entregados ni rebotes, avisa de que las tasas van a estar calculadas sobre enviados y que eso infla hacia abajo las campañas con listas sucias.

## Proceso

### Paso 1. Recalcula las tasas antes de mirarlas

No uses los porcentajes que trae el export. Cada plataforma elige su base y su criterio de único frente a total, y mezclar dos exports es la causa más repetida de caídas que no existen.

Calcula tú, siempre sobre entregados (enviados menos rebotes): tasa de entrega, clic sobre entregados, baja sobre entregados, queja sobre entregados, conversión sobre entregados y conversión sobre clics.

Comprueba la coherencia de cada fila: más aperturas que entregados o más bajas que entregados significa export corrupto o columnas mal alineadas. Más clics que aperturas sí es posible y no es un error. Si hay exports de dos plataformas distintas, no compares sus porcentajes: recalcula todo desde los números absolutos o separa los periodos.

### Paso 2. Decide de qué métricas te fías

Antes de concluir nada, ordena las señales de más a menos fiable:

- **Conversión y respuesta**: señal dura.
- **Clic**: fiable, con una excepción. Los filtros de seguridad de algunos buzones corporativos abren los enlaces para comprobarlos, así que clics instantáneos en todos los enlaces de un envío pueden no ser personas.
- **Apertura**: la más débil. Las protecciones de privacidad del correo cargan las imágenes sin que nadie lea, y quien bloquea imágenes lee sin que conste.

Regla de trabajo: ninguna conclusión se sostiene solo en aperturas. Sirven para detectar un cambio brusco en el conjunto de la cuenta, que suele ser entrega, no para comparar asuntos ni creatividades. El CTOR arrastra el mismo problema, porque la apertura está en el denominador.

### Paso 3. Qué campañas pueden concluir algo

Fija el umbral en clics absolutos, no en porcentaje. Con unas pocas decenas de clics, una diferencia de un punto es ruido. Propón un mínimo, escríbelo en el entregable y aplícalo igual a todas.

Las campañas por debajo del umbral no se borran: se listan aparte como "sin conclusión". Nunca declares ganador un asunto, un remitente ni un formato con un puñado de clics de diferencia.

### Paso 4. La línea base es la tuya

Construye la referencia con las campañas de la propia cuenta, agrupadas por tipo, y usa la mediana, no la media: un lanzamiento excepcional arrastra la media y hace que todo lo demás parezca malo.

Para cada métrica y cada tipo, deja escrita una banda normal. Si de un tipo hay menos de tres campañas, no hay línea base: dilo y no lo escondas detrás de un número.

No uses medias del sector. Si el usuario te pasa alguna, úsala como contexto, nunca como objetivo, y di de dónde sale.

### Paso 5. Clasifica antes de comparar

Etiqueta cada campaña: newsletter, contenido o nurturing, invitación a evento, lanzamiento o producto, promoción, reactivación, automático de ciclo de vida. Anota también el segmento y su tamaño.

Comparar un lanzamiento con una newsletter no dice nada. Y una campaña a un segmento pequeño y caliente siempre va a rendir mejor en porcentaje que un envío a toda la base: si lo comparas sin más, la conclusión que sacas es falsa.

### Paso 6. Dónde se rompe cada campaña

Recorre el embudo entregado, clic, conversión, con las bajas y las quejas al lado, y asigna un diagnóstico a cada campaña:

- **Entrega baja o rebotes altos**: problema de lista o de configuración. Se arregla antes que cualquier otra cosa, porque contamina todo lo demás.
- **Clic bajo con entrega normal**: la promesa del asunto o la relevancia para ese segmento.
- **Clic normal y conversión baja**: desajuste entre lo que promete el email y lo que hay al otro lado, en la página o en el formulario.
- **Bajas o quejas por encima de la banda**: frecuencia, segmento equivocado o promesa incumplida. Prioridad máxima aunque los clics estén bien.
- **Todo dentro de la banda y sin negocio**: el problema no está en el email, está en la oferta o en el público.

Un diagnóstico por campaña, en una frase, con el número que lo sostiene al lado.

### Paso 7. Patrones, no anécdotas

Un patrón necesita al menos tres campañas del mismo tipo apuntando en la misma dirección. Busca en el tipo de email, el segmento, el tipo de llamada a la acción, el número de enlaces, el remitente y la longitud, si tienes esos datos.

Con el día y la hora, cuidado: casi siempre van mezclados con el contenido y el segmento del envío, así que se entregan como hipótesis a probar aparte, nunca como hallazgo. La misma regla vale para cualquier campaña donde cambiaron varias cosas a la vez: se dice que no se puede atribuir.

Mira además la evolución en el tiempo. Una bajada lenta y sostenida del clic con bajas estables apunta a fatiga de lista o contenido repetido. Una caída brusca de todo a la vez, incluidas las aperturas, apunta a entrega.

### Paso 8. Acciones priorizadas

Entre cinco y siete acciones, no más. Cada una con qué cambiar, en qué campañas, qué evidencia la sostiene, el esfuerzo que pide y cómo se comprueba que ha funcionado, con su métrica y su plazo.

El orden es siempre el mismo: primero entrega y quejas, después relevancia del segmento, después contenido y asunto, al final los detalles. Separa lo que se puede decidir ya de lo que necesita un test, y no incluyas nada cuyo efecto no se pueda medir con los datos que hay.

## Qué entregas

1. **Resumen en cinco líneas**: periodo, campañas analizadas, cuántas tienen volumen para concluir, qué funciona y cuál es el problema principal.
2. **Fiabilidad del dato**: tabla con columna, relleno, qué se puede deducir de ella y qué no.
3. **Tabla por campaña**: nombre, fecha, tipo, segmento, entregados, tasa de clic, conversión, baja, queja, diagnóstico en una frase y bandera (bien, normal, revisar, sin conclusión).
4. **Línea base por tipo**: mediana y banda normal de cada métrica, con el número de campañas que la sostienen.
5. **Patrones**: cada uno con las campañas que lo respaldan y su nivel de confianza, alto, medio o hipótesis.
6. **Acciones priorizadas**: tabla con acción, campañas afectadas, evidencia, esfuerzo, métrica de comprobación y plazo.
7. **Supuestos y pendiente de verificar**, cada uno con su motivo en una línea.

## Reglas

- No inventes cifras, medias del sector ni referencias de rendimiento. Todo número sale de contar filas del export.
- No concluyas nada apoyándote solo en aperturas, ni trates una apertura como prueba de interés.
- No declares ganadora una campaña ni un asunto sin volumen suficiente. Si no llega al umbral, es "sin conclusión".
- No atribuyas resultados al día, la hora, el emoji o la plantilla cuando esa variable no estaba aislada. Eso es una hipótesis y se marca como tal.
- No describas menús, pantallas, planes ni límites concretos de Mailchimp, HubSpot, Brevo ni ninguna otra plataforma. Explica la lógica y di qué tiene que comprobar el usuario.
- Marca con "[supuesto]" toda conclusión que dependa de algo que el usuario no te ha confirmado, como el tipo de campaña o el origen del dato de conversión.
- No prometas mejoras ni puntos de subida. Entrega la acción y cómo se mide.
- No entregues un diagnóstico sin el número que lo sostiene ni una acción sin su prueba de validación.
- Si el export no permite responder a lo que te preguntan, dilo y pide el dato exacto que falta en vez de rellenar el hueco.
