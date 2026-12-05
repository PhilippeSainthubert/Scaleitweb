---
name: medir-trafico-asistentes-ia
description: Monta el sistema para aislar y medir las visitas y conversiones que llegan desde asistentes de IA (ChatGPT, Perplexity, Copilot, Gemini y similares). Construye la lista de referencias a partir de los datos reales del sitio, separa la visita humana de la petición de rastreador con los logs de servidor, define el esquema de UTM para los enlaces que sí se pueden etiquetar, escribe las reglas de agrupación de canal, estima cuánto de ese tráfico se está escondiendo en el directo y calcula su valor con la cadena de supuestos a la vista. Úsala cuando pidan cómo medir el tráfico que viene de ChatGPT, separar las visitas de IA en GA4, montar un informe de tráfico de asistentes en Looker Studio, saber si la IA trae leads o cuánto vale ese tráfico.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/medir-trafico-asistentes-ia
---

# Medición de tráfico que llega desde IA

Esta skill entrega el sistema de medición del tráfico que llega desde asistentes de IA: cómo identificarlo, cómo separarlo del resto de canales, cómo estimar la parte que no se ve y cuánto vale. No mide si la IA te menciona cuando nadie hace clic, y no toca ninguna cuenta: deja escrito lo que hay que configurar.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Export de adquisición de los últimos 6 a 12 meses**, por mes, con origen, medio, sesiones, usuarios nuevos y conversiones. Sin agrupar por canal: hacen falta las filas crudas, incluidas las de referencia, las de directo y las de sin asignar.
2. **Qué cuenta como conversión** y cuáles son las de verdad (formulario, demo, prueba, alta), separadas de las blandas (descarga, newsletter).
3. **Tus dominios y subdominios**, y las herramientas externas por las que pasa el usuario (formularios, reservas de reunión, área de cliente).
4. **Qué vende la empresa y a quién**, en una frase.

Opcional y muy útil: el mismo export cruzado con página de destino, una muestra de logs de servidor o del CDN de un mes (con fecha, user agent, referencia, URL y código de respuesta), los leads del CRM por canal con su etapa y su importe, la tasa de cierre y el ticket medio, la respuesta de "cómo nos conociste" del formulario, y si hay enlaces propios colocados en superficies de IA (un asistente publicado, un chatbot propio, una integración).

Si solo llega el export de adquisición, se puede hacer todo menos separar visitas de peticiones de rastreador y menos acotar el directo oculto. Dilo al principio y márcalo como no auditado. Si no hay conversiones en el export, para: contar tráfico sin conversiones no decide nada.

## Proceso

### Paso 1. Construye la lista desde los datos, no desde una lista de internet

No partas de una lista fija de dominios. Recorre las filas de referencia del export y marca como candidatas las que contengan nombres de asistentes, sus dominios, subdominios de aplicación o dominios de redirección asociados a ellos. Suma también lo que aparezca en sin asignar con pinta de venir de ahí.

Anota el valor literal tal y como está escrito. El mismo asistente puede entrar con varias formas (dominio principal, subdominio de la app, dominio puente) y las reglas tienen que capturarlas todas. Agrupa por asistente, no por fila.

Separa desde el principio dos cosas que la gente mezcla:

- **Asistente de IA**: una conversación que enlaza a tu web y deja su propio dominio como referencia.
- **Buscador con respuesta de IA**: la caja de respuestas dentro del buscador. Ese clic sigue llegando como tráfico orgánico del buscador, no como referencia, y no se puede aislar en el informe de adquisición. Dilo con claridad y no lo cuentes aquí.

Si alguna candidata no la puedes atribuir a un asistente concreto, déjala fuera y márcala como pendiente de confirmar. Es mejor un informe que cuenta de menos que uno que mete un dominio cualquiera dentro del canal de IA.

### Paso 2. Visita humana, rastreador y mención sin clic

Son tres eventos distintos y los tres acaban llamándose "tráfico de IA":

- **Visita humana**: una persona hizo clic en el enlace de la respuesta.
- **Petición de rastreador o de recuperación en vivo**: el sistema del asistente pide tu página. Casi nunca ejecuta la medición basada en JavaScript, así que no aparece en la analítica, pero sí en los logs.
- **Mención sin clic**: te cita y nadie entra. No deja rastro en ninguna de las dos fuentes.

Con los logs, separa el primer grupo del segundo por user agent y por comportamiento: una petición única a una URL, sin cargar los recursos de la página, sin eventos posteriores y sin navegación encadenada, es automática. No te inventes cadenas de user agent de memoria: trabaja con las que aparecen literalmente en la muestra y, si hace falta la lista oficial de un proveedor, que el usuario la compruebe en su documentación.

Las peticiones automáticas no son una métrica de resultado, pero sí una señal útil: dicen qué páginas tuyas se están leyendo. Se reportan aparte, nunca sumadas a las sesiones.

### Paso 3. Qué se puede etiquetar y qué no

Déjalo escrito lo primero, porque es la pregunta que llega siempre: no puedes poner UTM a los enlaces que un asistente genera dentro de una respuesta orgánica. Esos enlaces salen del modelo, no de ti. Para esa parte solo hay referencia y logs.

El esquema de UTM sirve para lo que sí controlas y acaba en una superficie de IA:

- Enlaces dentro de un asistente, agente o chatbot que publicas tú.
- Enlaces de una integración o conector propio.
- Enlaces en documentos, fichas o feeds que entregas a una plataforma concreta.

Fija el esquema con la misma lógica que el resto de canales: medio común para todo lo que es IA, origen igual al nombre de la plataforma en minúsculas y sin espacios, campaña con la superficie y el mes. Escribe los valores permitidos de cada parámetro y dos URL de ejemplo montadas. Si la empresa ya tiene convención de UTM, respétala y añade el valor nuevo: no montes un sistema paralelo.

### Paso 4. Reglas de agrupación

Escribe las condiciones para que el canal exista en los informes, con tres avisos:

- **Orden**: la primera regla que encaja es la que manda, así que la de IA va antes que la de referencia genérica y antes que la de social, por si algún dominio puente cae ahí.
- **Condición**: campo, operador y valor literal, cubriendo todas las variantes agrupadas en el paso 1. Si usas coincidencia parcial, comprueba que no captura nada ajeno.
- **Alcance**: una agrupación personalizada cambia cómo se leen los informes de ahí en adelante, no reescribe lo ya recogido. Avisa de que el usuario confirme en su propiedad desde qué fecha se aplica y cuántos grupos puede crear.

Propón además un segmento o filtro equivalente para poder mirar el periodo anterior sin esperar a que la agrupación acumule datos.

### Paso 5. El tráfico que no se ve

Parte del tráfico de asistentes llega sin referencia (aplicaciones de escritorio y móvil, copiado y pegado de la URL) y cae en directo. No lo inventes: acótalo con las fuentes que tengas, en este orden de fiabilidad.

1. **Logs contra analítica**: visitas humanas en logs con referencia de asistente que no aparecen en la herramienta de analítica.
2. **Pregunta de origen en el formulario**: cuántos leads dicen que vinieron de un asistente frente a cuántos trae el canal medido.
3. **Páginas de destino del directo**: si el directo entra por URLs largas de artículos que además reciben referencia de asistentes, es candidato a ser tráfico perdido. A la home se llega tecleando; a una URL de tres niveles, no.

Entrega un rango, no un número, y márcalo como estimación con el método que lo sostiene. Si no hay ninguna de las tres fuentes, escribe que no se puede acotar y propón cuál activar primero.

### Paso 6. Conversión y valor

Monta la tabla por asistente y por mes: sesiones, usuarios nuevos, conversiones, tasa de conversión y comparación con la media del sitio y con el canal orgánico.

Umbral antes de leer nada: con menos de 30 conversiones en el periodo, no calcules tasas ni compares canales. Informa en absolutos y di que la muestra no da para concluir. Este tráfico suele ser pequeño, y el error típico es celebrar una tasa altísima calculada sobre cuatro conversiones.

Para el valor, encadena los supuestos a la vista y con quién aporta cada uno: conversiones por mes, cuántas pasan a oportunidad, cuántas se cierran, ticket medio. Da el resultado como rango y escribe debajo qué pasa si cada supuesto se mueve. Si el CRM no guarda el canal en el lead, el valor es una estimación de arriba a abajo: dilo en esa misma línea.

Añade la tabla de páginas de destino de este tráfico, ordenada por conversiones. Es la parte más accionable: dice qué contenido tuyo están usando las respuestas.

### Paso 7. La vista de informe y la cadencia

Define una sola página de informe con: línea de sesiones y conversiones por mes del canal de IA, desglose por asistente, peso sobre el total del sitio, tabla de páginas de destino, tabla de peticiones automáticas por página y una nota fija con la fecha de inicio de la medición y lo que queda fuera.

Fija cadencia mensual y dos umbrales de aviso: una caída o subida fuerte respecto a la media de los tres meses anteriores, y la aparición de un dominio de referencia nuevo que haya que clasificar. Las series cortas se leen por tendencia de varios meses, nunca semana contra semana.

## Qué entregas

1. **Veredicto en cinco líneas**: qué asistentes aparecen hoy en los datos, qué peso tienen sobre sesiones y conversiones, desde qué fecha hay datos fiables, cuánto directo podría ser de IA [estimado] y qué falta para medirlo bien.
2. **Tabla de identificación**: asistente, valores de referencia literales que lo representan, sesiones y nivel de confianza (alto, medio, pendiente de confirmar).
3. **Esquema de UTM**: parámetro, valores permitidos, dónde se aplica y dos URL de ejemplo, con la lista de lo que no se puede etiquetar.
4. **Reglas de agrupación**: orden, nombre del canal, condición exacta y qué captura, más el segmento equivalente.
5. **Separación de visitas y peticiones automáticas**: criterio aplicado, volumen de cada una y páginas más pedidas.
6. **Estimación del tráfico no atribuido**: rango, método, evidencia y qué haría falta para estrecharlo.
7. **Tabla de rendimiento**: por asistente y por mes, con sesiones, conversiones, tasa y comparación, respetando el umbral de volumen.
8. **Valor estimado**: cadena de supuestos, rango de resultado y sensibilidad de cada supuesto.
9. **Especificación de la vista de informe**: bloques, dimensiones, métricas, filtros, periodo y cadencia de revisión.
10. **No auditado, supuestos y pendiente de confirmar**, cada línea con su motivo.

## Reglas

- No inventes sesiones, conversiones, dominios de referencia ni cadenas de user agent. Todo valor literal sale del export o de los logs del usuario.
- No des por hecha la lista de dominios de cada asistente. Se construye con lo que aparece en los datos y lo demás se marca como pendiente de confirmar.
- No inventes nombres de menús, informes ni límites de las herramientas. Habla de lo que el usuario exporta o ve, y pide que lo compruebe en su cuenta.
- Marca con "[supuesto]" toda conclusión deducida y con "[estimado]" todo número que no salga directo de una fuente. El tráfico no atribuido va siempre como rango estimado.
- No sumes peticiones automáticas a las sesiones humanas ni las presentes como visitas.
- No cuentes el tráfico del buscador con respuestas de IA dentro de este canal: llega como orgánico y no se puede aislar en adquisición.
- No calcules tasas ni compares canales por debajo del umbral de volumen. Con pocas conversiones se informa en absolutos.
- No prometas que este canal va a crecer ni que cada mención se convierte en visita. La mayoría de las menciones no generan clic.
- No propongas borrar datos ni cambiar la agrupación de canales predeterminada de pasada: afecta a todos los informes y va avisado aparte.
