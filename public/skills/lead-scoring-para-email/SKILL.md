---
name: lead-scoring-para-email
description: Define un modelo de puntuación de contactos a partir de un export de actividad de email y de los datos de empresa del CRM. Separa las señales que se pueden contar de las que no, normaliza la actividad por los emails que cada contacto ha recibido, clasifica los enlaces por intención, pone caducidad a los puntos de comportamiento y fija los umbrales de paso a ventas según la capacidad del equipo. Úsala cuando pidan un modelo de lead scoring de email marketing, puntuar contactos por su comportamiento en email, decidir cuándo un suscriptor pasa a ventas, revisar un scoring de HubSpot que marca como calientes a contactos que no compran, o saber qué clics merecen una llamada.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/lead-scoring-para-email
---

# Lead scoring aplicado a email

Esta skill entrega un modelo de puntuación de contactos basado en lo que hacen con tus emails y en quiénes son, con los puntos de cada señal, su caducidad, los umbrales de paso a ventas y la nota de traspaso. No configura nada en la herramienta de email ni en el CRM, y no escribe las campañas: entrega la tabla de reglas para que alguien la monte.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Export de actividad de email por contacto**, en CSV o en hoja. Una fila por contacto, o una fila por evento. Lo útil: identificador del contacto, emails recibidos, entregados, clics con su enlace o el nombre del activo, respuestas, bajas, quejas, rebotes y la fecha de la última actividad.
2. **Export de contactos del CRM** con los datos de empresa: sector, empleados, país, cargo, dominio, origen y estado del ciclo de vida. Basta con que se pueda cruzar por email.
3. **Qué se ha enviado en la ventana**: número de campañas, frecuencia y a qué parte de la base. Sin esto no se puede normalizar nada.
4. **Qué significa hoy pasar a ventas**: quién lo recibe, en qué formato y qué hace al recibirlo.
5. **Capacidad comercial**: cuántos contactos puede trabajar bien el equipo a la semana. Esto fija el umbral, no un número redondo.
6. **Dónde vive el modelo**: HubSpot, el CRM que sea o una hoja. Entrega las condiciones escritas sobre nombres de campo y di que el usuario compruebe cómo se llama cada cosa en su cuenta; no des por supuestos menús ni límites de la herramienta.

Opcional y muy útil: el resultado de cada contacto (oportunidad creada, ganada, perdida, descartada), la lista de URLs del sitio con su etapa, los motivos de rechazo de ventas y la ficha del ICP.

Si solo hay métricas agregadas por campaña, sin identificar al contacto, no hay scoring posible. Dilo en la primera línea y pide el export por contacto.

## Proceso

### Paso 1. Decide qué señales se pueden contar

Ordena las señales por fiabilidad antes de puntuar:

- **Respuesta escrita por una persona**: la señal más fuerte y la que menos se usa.
- **Clic en un enlace del cuerpo del email**.
- **Visita a una página de destino atribuida al email**, si hay UTM y el CRM la registra.
- **Apertura**: no puntúa. Los sistemas de protección de privacidad del correo precargan las imágenes, así que marcan aperturas que no ha hecho nadie y ocultan otras que sí. Un modelo montado sobre aperturas premia al que usa cierto cliente de correo.

Quita el ruido antes de contar. Los filtros de seguridad corporativos siguen los enlaces de un email para comprobarlos: eso aparece como un contacto que hace clic en todos los enlaces a la vez, segundos después del envío. Regla práctica: cuenta un clic por email y enlace distinto, no clics brutos, y marca como sospechosas las filas con clics en tres o más enlaces del mismo email en el mismo minuto. Rebote duro y queja de spam sacan al contacto del modelo, no lo puntúan negativo.

### Paso 2. Normaliza por oportunidad de interacción

Un contacto con tres clics de cuatro emails recibidos no se parece en nada a otro con tres clics de cuarenta. Puntúa tasas y no recuentos: clics sobre emails entregados dentro de la ventana.

Fija la ventana de comportamiento en 90 días por defecto. Amplíala si envías menos de dos veces al mes o si el ciclo de venta es largo, y dilo. Un contacto necesita al menos tres emails entregados en la ventana para recibir puntos de comportamiento. Por debajo de eso se marca como "sin exposición suficiente" y se queda solo con su puntuación de encaje: su silencio no significa desinterés, significa que no le has escrito.

### Paso 3. Clasifica los enlaces por intención

El clic solo dice algo si sabes adónde iba. Agrupa cada enlace en tres niveles:

- **Decisión**: precios, demo, contacto, comparativa, página de producto, caso de cliente.
- **Evaluación**: webinar, guía, documentación, página de solución, calculadora.
- **Lectura**: artículo, noticia, nota de la newsletter.

Y una lista que no puntúa nunca: ver en el navegador, pie del email, política de privacidad, redes sociales, compartir y el enlace de baja. Es el error más repetido: un modelo que trata todos los clics igual acaba llamando caliente a quien pincha el logo.

Si el export no trae la URL, clasifica por el nombre del activo o de la campaña y marca esa clasificación como supuesto que hay que confirmar.

### Paso 4. Puntúa el comportamiento y ponle caducidad

Pocas reglas y tramos gruesos. Una escala de referencia, normalizada a 100:

| Señal | Puntos |
| --- | --- |
| Respuesta de una persona pidiendo algo | 40 |
| Clic en enlace de decisión | 25 |
| Clic de decisión en dos emails distintos | +15 |
| Clic en enlace de evaluación | 10 |
| Clic en enlace de lectura | 3, con tope de 9 |
| Clic en enlace neutro o apertura | 0 |
| Baja de comunicaciones | eje a 0 y salida |

Dos ajustes que cambian el resultado. **Velocidad**: tres señales en catorce días valen más que las mismas cinco repartidas en seis meses, así que añade una bonificación por concentración y dilo. **Caducidad**: los puntos valen entero los primeros 30 días, la mitad entre 30 y 90, y cero después. Si tienes resultados, calcula el plazo mirando cuánto tardaron en convertir los que convirtieron desde su primera señal, y usa ese número en lugar del de referencia.

El silencio no resta. Caduca, que es distinto: restar castiga dos veces al que ya no te lee.

### Paso 5. Encaje de empresa, en un eje aparte

Puntúa sector, tamaño, país, cargo y tipo de dominio en su propia escala de 100. Resta por competidor, cliente actual, dominio gratuito o de rol cuando sea una exclusión de negocio evidente, y márcalo como criterio, no como hallazgo.

Comprueba el relleno de cada campo. Un campo vacío en más de la mitad de las filas no puede dar puntos positivos: estarías castigando a quien pasó por un formulario corto.

Nunca sumes los dos ejes en un número único. El contacto perfecto que no ha hecho nada y el estudiante que hace clic en todo salen los dos en mitad de tabla, y son dos decisiones opuestas.

### Paso 6. Calibra con lo que pasó, o márcalo como hipótesis

Si el export trae resultado por contacto, calcula la tasa base de oportunidad y, para cada señal, su tasa y su lift contra esa base. Puntúa solo lo que pase de 1,5 y exige al menos 30 contactos y 5 éxitos por señal. Haz la prueba de fragilidad: quita los dos mejores contactos y recalcula; si el lift se cae, tenías dos clientes, no un patrón.

Si no hay resultados, entrega el modelo con los puntos de referencia, márcalo entero como hipótesis en la primera línea y añade el plan para medirlo dentro de un ciclo de venta.

### Paso 7. Umbrales y matriz de paso a ventas

Cruza los dos ejes en cuatro casillas, con su volumen y su acción: encaje alto e interés alto va a ventas; encaje alto e interés bajo va a una secuencia de activación; encaje bajo e interés alto se revisa a mano antes de tocarlo; encaje bajo e interés bajo se queda en la newsletter o se da de baja.

Para el corte, ordena la base por el nuevo score y simula tres o cuatro umbrales. De cada uno: cuántos contactos pasarían por semana y, si hay resultados, qué porcentaje de los éxitos históricos quedan por encima y qué porcentaje de los que pasan acabó en oportunidad. Elige el corte más alto que el equipo pueda trabajar sin dejar fuera a dos tercios de los éxitos, y deja la tabla para que decida el usuario.

Define también las reglas de salida: un contacto no pasa dos veces por la misma señal, y si ventas lo rechaza vuelve a nurturing con el eje de comportamiento a cero y un bloqueo de 60 días.

### Paso 8. La nota de traspaso y el mantenimiento

Lo que recibe ventas no es un número. Es: qué señal disparó el paso y en qué fecha, qué enlaces concretos pinchó, cuántos emails ha recibido, los datos de empresa y una frase de gancho que se pueda usar sin mencionar el seguimiento de clics.

Deja el plan de revisión: cada mes, cuántos pasan el umbral y cuántos devuelve ventas con su motivo de lista cerrada; cada trimestre, recalcular con los cierres nuevos. Y una alerta: si cambias la frecuencia de envío o la plantilla del email, el modelo se mueve aunque los contactos sean los mismos. Quitar o añadir enlaces cambia lo que se puede puntuar.

## Qué entregas

1. **Veredicto**, en cinco líneas: contactos evaluables, ventana usada, señales utilizables, si el modelo está calibrado con resultados o es hipótesis, y nivel de confianza.
2. **Diagnóstico de datos**: tabla con campo, porcentaje de relleno, usable sí o no y motivo del descarte. Incluye el recuento de filas descartadas por clics sospechosos, rebotes y bajas.
3. **Mapa de enlaces**: cada enlace o activo con su nivel de intención y si la clasificación es confirmada o supuesta.
4. **Tabla de reglas de comportamiento**: señal, condición literal sobre el campo, puntos, caducidad y evidencia cuando la haya.
5. **Tabla de reglas de encaje**: mismo formato, con los negativos aparte.
6. **Matriz de cuatro casillas**: nombre, volumen actual y acción de cada una.
7. **Simulación de umbrales**: corte, contactos por semana y, si hay datos, cobertura y precisión, con la recomendación.
8. **Plantilla de nota de traspaso** a ventas, rellena con un contacto real del export como ejemplo.
9. **Supuestos y pendiente de verificar**: lo estimado, lo que no se pudo calcular y qué empezar a registrar.

## Reglas

- No inventes tasas, lifts ni volúmenes. Cada número sale de una cuenta sobre el fichero del usuario y se puede rehacer.
- No puntúes aperturas, y explica por qué cuando el usuario insista. Si las usas como desempate, dilo y deja el peso en cero.
- No des por buena una señal sin volumen. "Sin dato suficiente" es una respuesta válida y mejor que una regla falsa.
- No cuentes clics brutos ni mezcles enlaces del pie con enlaces de contenido.
- No llames predicción a una correlación. Un clic en precios se asocia con más oportunidad, no la provoca.
- No inventes nombres de menús, propiedades ni límites de HubSpot ni de ninguna herramienta. Entrega condiciones sobre campos y pide que se comprueben en la cuenta.
- No puntúes inferencias sobre la persona (género, edad, origen) y recuerda que el seguimiento de clics y el scoring tienen que cumplir la normativa de protección de datos y de comunicaciones comerciales del país del usuario. Si el usuario no sabe si su base tiene consentimiento, dilo antes de entregar.
- No prometas más reuniones ni porcentajes de mejora. El modelo ordena una cola de trabajo.
- Marca con "supuesto" toda regla que no venga de los datos, y no la escondas entre las demás.
