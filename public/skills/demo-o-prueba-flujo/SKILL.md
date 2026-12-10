---
name: demo-o-prueba-flujo
description: Revisa y rediseña el recorrido completo desde el botón de pedir demo o prueba hasta la reunión agendada y celebrada. Reconstruye cada paso, calcula dónde se cae la gente con los datos de agendado, detecta pasos que sobran, preguntas de cualificación colocadas donde frenan y huecos entre el formulario y la agenda, y entrega el flujo nuevo con su ruta por tipo de lead. Úsala cuando pidan mejorar el flujo de solicitud de demo, saber por qué la gente pide demo y no agenda, reducir los pasos hasta la reunión, decidir dónde cualificar, o revisar el recorrido de una prueba gratuita hasta la llamada con ventas.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/demo-o-prueba-flujo
---

# Flujo de solicitud de demo o prueba

Esta skill entrega el diagnóstico del recorrido actual desde el botón de demo hasta la reunión, y el flujo rediseñado paso a paso con sus reglas de ruta. No escribe los emails de recuperación de abandonos ni rediseña la landing: se queda en el tramo que va del clic a la reunión celebrada.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. El recorrido actual descrito paso a paso: dónde está el botón, qué pantalla viene después, qué campos tiene el formulario, cuándo aparece la agenda, qué email o mensaje llega y quién contacta a quién.
2. Los datos de agendado de un periodo concreto: cuántos hacen clic en el botón, cuántos empiezan el formulario, cuántos lo envían, cuántos reservan hueco, cuántos se presentan y cuántos pasan a oportunidad. Con el periodo y la fuente de cada número.
3. El formulario de cualificación: campos, cuáles son obligatorios, qué opciones tiene cada desplegable y qué se hace con cada respuesta.
4. Qué vende la empresa, a quién, y si la acción es una demo con ventas, una prueba gratuita o ambas.

Opcional y muy útil: cuántas reuniones puede atender ventas por semana, el porcentaje de reuniones que ventas considera inútiles, capturas de cada pantalla, y si el recorrido cambia por dispositivo o por origen del tráfico.

Si no hay datos de agendado, dilo al principio y trabaja solo con el recorrido: el resultado será una revisión heurística, no un diagnóstico, y cada hallazgo irá marcado como "sin dato que lo confirme". Si los números vienen de fuentes distintas (analítica para los clics, CRM para las reuniones), avisa de que pueden no cuadrar entre sí antes de calcular nada.

## Proceso

### Paso 1. Reconstruir el recorrido real

Escribe el recorrido como una lista numerada de pasos, uno por cada cosa que tiene que hacer la persona o que tiene que pasar en el sistema: clic, carga de página, cada pantalla del formulario, envío, pantalla de gracias, agenda, confirmación, recordatorio, reunión. Para cada paso anota quién actúa (el lead, un sistema o una persona de ventas) y cuánto tiempo pasa hasta el siguiente.

Busca lo que la descripción suele esconder: pasos en los que la persona espera a que alguien le escriba, redirecciones a otra herramienta, una agenda que llega por email en vez de en pantalla, un doble formulario (uno en la web y otro en la herramienta de agenda que vuelve a pedir lo mismo). Cada espera en la que el lead depende de que otro actúe es un punto de caída aunque no aparezca en los datos.

### Paso 2. Calcular la caída por paso

Con los datos, calcula el paso de cada etapa a la siguiente y lo que se pierde en números absolutos. Ordena por personas perdidas, no por porcentaje: perder la mitad de 10 importa menos que perder un tercio de 300.

Señales que deciden dónde mirar:

- Caída fuerte entre envío del formulario y reserva de hueco: casi siempre hay un hueco entre los dos (la agenda no aparece en pantalla, llega por email o pide datos otra vez), o la disponibilidad es mala.
- Caída fuerte entre reserva y reunión celebrada: mira el tiempo entre reserva y reunión, si hay confirmación y recordatorio, y si la reunión se agendó con alguien que no es quien decide.
- Caída fuerte entre empezar y enviar el formulario: el problema está en los campos, y hay que mirar cuáles.
- Reuniones celebradas que ventas descarta: no es un problema de conversión sino de cualificación, y añadir pasos no lo arregla si la pregunta que filtra no existe.

Compara siempre con lo que dice el propio usuario de sus periodos anteriores, nunca con cifras de "lo normal en el sector". Si un número parece imposible (más reservas que envíos), para y pide que lo revise antes de seguir.

### Paso 3. Detectar pasos que sobran

Para cada paso, pregunta qué pasaría si se quitara. Sobra si cumple alguna de estas:

- Pide un dato que ya se tiene o que ventas no usa antes de la reunión.
- Obliga a esperar a una persona para algo que el lead podría hacer solo, como elegir hueco.
- Repite una confirmación que no cambia nada.
- Saca al lead de la página sin necesidad.

No quites un paso que sirve para algo real (por ejemplo, el que reparte al lead al comercial correcto) sin decir qué lo sustituye. Error típico: quitar campos que alimentan el enrutamiento y descubrir después que las reuniones caen al comercial equivocado.

### Paso 4. Recolocar la cualificación

Clasifica cada pregunta del formulario en una de estas tres:

- Decide la ruta: cambia lo que pasa después (agenda con ventas, agenda con otra persona, prueba sin llamada, recurso alternativo). Se queda, y lo antes posible.
- Prepara la reunión: ayuda a ventas pero no cambia la ruta. Va después de reservar hueco, en la confirmación o en un formulario previo a la llamada, o se deduce del dominio del email.
- No se usa: se quita.

La regla general: antes de la agenda, solo lo que decide la ruta. Si hay más de tres o cuatro preguntas que deciden ruta, probablemente hay criterios que nadie aplica de verdad; pide al usuario que confirme cuáles usa ventas para rechazar una reunión.

Si ventas se queja de reuniones inútiles, el arreglo no es poner más campos a todos: es una pregunta que separe y una ruta distinta para quien no encaja, que no se quede sin respuesta.

### Paso 5. Diseñar el agendado y la ruta

Define qué ve cada tipo de lead justo después de enviar:

- Encaja con el perfil: agenda en la misma pantalla, con el comercial asignado, sin volver a pedir datos.
- No encaja o es demasiado pequeño: un camino útil (prueba sin llamada, demo grabada, recurso, sesión de grupo si existe), nunca un "ya te contactaremos" que no pasa.
- Caso dudoso: agenda igualmente o revisión humana con plazo de respuesta definido. Si no hay nadie que cumpla el plazo, mejor agenda directa.

Para la reunión: confirmación inmediata con fecha, enlace y qué va a pasar en la llamada; recordatorio cercano a la reunión; enlace para cambiar de hora visible. Si el tiempo entre reserva y reunión es largo y la caída en ese tramo es alta, plantea limitar cuántos días por delante se puede reservar y comprobar si ventas tiene capacidad para ello.

Si es una prueba gratuita, el punto de llegada no es la reunión sino el primer uso con valor. Marca dónde encaja la oferta de llamada (antes, durante o después de la activación) según lo que el usuario describa de su producto, y dilo como hipótesis.

### Paso 6. Priorizar y decidir cómo medir

Ordena los cambios por personas recuperables y por esfuerzo. Para cada cambio, indica qué métrica del paso 2 debería moverse y en cuánto tiempo hay volumen suficiente para verlo. Si el volumen es bajo, recomienda cambiar y observar antes y después durante un periodo cerrado, no montar un test A/B que no va a terminar.

## Qué entregas

Devuelve exactamente estas secciones, en este orden:

1. **Veredicto**, en tres o cuatro líneas: dónde se pierde más gente, la causa más probable y el cambio que haría primero.
2. **Recorrido actual**: tabla con las columnas Paso, Quién actúa, Espera hasta el siguiente, Personas que llegan, Paso al siguiente (%), Personas perdidas.
3. **Hallazgos**: tabla con Paso, Problema, Evidencia (dato o descripción), Tipo (paso sobrante, cualificación mal colocada, hueco en el agendado, asistencia), Gravedad (alta, media, baja).
4. **Formulario revisado**: tabla con Campo, Clasificación (decide ruta, prepara reunión, no se usa), Dónde va ahora y Motivo.
5. **Flujo nuevo**: lista numerada de pasos con las rutas por tipo de lead y lo que ve cada uno.
6. **Plan de cambios**: tabla con Cambio, Esfuerzo, Métrica que debe moverse, Cómo medirlo y Responsable sugerido.
7. **Pendiente de verificar**: datos que faltan, números que no cuadran y supuestos.

Entre una y dos páginas. Si algo no cabe, sobra.

## Reglas

- No inventes tasas de conversión, de asistencia ni de cualquier otro tipo, ni cifras "de referencia del sector". Solo se comparan los datos del usuario con sus propios periodos.
- No des por hecho cómo funciona una herramienta de agenda o de formularios. Si una recomendación depende de una opción concreta, escríbela como lo que tiene que pasar y pide al usuario que compruebe si su herramienta lo permite.
- No prometas mejoras ni estimes cuántas reuniones más saldrán. Como mucho, indica cuántas personas se pierden hoy en un paso.
- Distingue en cada hallazgo si se basa en un dato o en la descripción del recorrido. Lo segundo se marca como "hipótesis".
- No recomiendes quitar la cualificación entera para subir reservas sin decir el coste: más reuniones que ventas tendrá que filtrar a mano.
- Si los datos de agendado no permiten separar un paso (por ejemplo, envío y reserva cuentan lo mismo), dilo y propón qué medir, en vez de suponer el reparto.
