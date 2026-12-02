---
name: optimizar-formulario-captacion
description: Revisa campo a campo un formulario de captación pegado como HTML, descrito en una lista o enviado en capturas, y decide qué quitar, qué fusionar, qué condicionar y qué mover después del envío, justificando cada campo por quién usa el dato y para qué decisión. Devuelve el formulario final en orden, con el texto de cada etiqueta, la ayuda, los mensajes de error, el botón y el microcopy, más la lógica condicional y lo que hay que medir. Úsala cuando pidan reducir el abandono de un formulario web, cuántos campos debe tener un formulario, por qué la gente no completa el formulario, simplificar un formulario de contacto o demo, reescribir los errores de un formulario o decidir qué campos pedir y cuáles dejar para después.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/optimizar-formulario-captacion
---

# Optimización de formulario de captación

Esta skill entrega el formulario rediseñado campo a campo, con los textos listos para copiar y el motivo de cada decisión. No lo maqueta, no lo programa y no promete cuánto va a subir la conversión.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **El formulario**: el HTML pegado, una captura, o la lista de campos en el orden en que aparecen. De cada campo hace falta la etiqueta visible, el tipo (texto, email, desplegable, casilla), si es obligatorio y las opciones si es una lista.
2. **Qué pasa cuando alguien lo envía**: quién recibe el aviso, en cuánto tiempo contacta y qué hace con esos datos en el primer paso.
3. **Para qué sirve cada campo**, si lo saben. Es la pregunta clave: quién mira ese dato y qué decide con él antes de la primera conversación.
4. **A quién va dirigido** y desde dónde llega la gente: anuncio, email, orgánico, web de marca.
5. **Qué pasa hoy**: visitas al formulario y envíos al mes, aunque sea aproximado, y si al equipo comercial le sobran o le faltan leads.

Opcional y muy útil: datos de abandono por campo (último campo tocado antes de irse, errores por campo, tiempo de cumplimentación), los campos obligatorios del CRM, las reglas de asignación o de puntuación que dependen de algún campo, la versión móvil y los textos de error actuales.

Si no te dan para qué sirve cada campo, no lo adivines en silencio: pregúntalo en ese mismo mensaje y, si no llega respuesta, trabaja marcando cada suposición.

Si no hay datos de abandono, dilo al principio, decide por criterio y añade al final el plan de medición. No inventes tasas ni porcentajes de mejora por campo eliminado.

## Proceso

### Paso 1. Decide para qué existe el formulario

Antes de tocar nada, escribe en dos líneas qué trabajo hace: conseguir una conversación, filtrar para que solo pase quien encaja, o recoger un dato a cambio de algo (una guía, una prueba).

Esto decide la dirección del recorte. Si al equipo comercial le faltan leads, el formulario tiene que dejar pasar; si está saturado y se queja de la calidad, puede permitirse filtrar. Dilo explícito, porque cada decisión posterior se justifica contra ahí.

Y deja clara la contrapartida: menos campos suelen traer más envíos, no necesariamente más oportunidades. Lo que se compara al final es oportunidades, no leads.

### Paso 2. Inventario campo a campo

Monta una tabla con todos los campos en el orden actual: número, etiqueta tal cual aparece, tipo, obligatorio sí o no, opciones, texto de ayuda y validación que tenga.

Anota también lo que no es un campo pero suma fricción: casillas de consentimiento, captcha, textos legales largos, el botón y cualquier paso previo. Si trabajas con capturas, transcribe literal; si algo no se lee, dilo en vez de rellenarlo.

### Paso 3. Pon precio a cada campo

No todos los campos cuestan lo mismo. Ordénalos por esfuerzo real:

- Barato: lo que la persona sabe de memoria y escribe sin pensar (nombre, email).
- Medio: lo que obliga a elegir entre opciones o a decidir cómo describirse (cargo, sector, un desplegable largo).
- Caro: lo que hay que buscar, calcular o justificar (presupuesto, facturación, número de empleados exacto, CIF), el texto libre y el teléfono.

El teléfono merece una nota aparte: anticipa una llamada no pedida, y por eso frena. Solo se queda obligatorio si de verdad llaman y pronto. Un desplegable largo cuesta como un campo caro: o se reduce la lista, o el dato se deduce después.

### Paso 4. Un veredicto por campo

Para cada campo responde: ¿quién usa este dato y para qué decisión antes de la primera conversación? Con la respuesta, elige uno de cinco veredictos:

- **Se queda**: alguien lo usa para decidir ya (enrutar, priorizar, preparar la llamada).
- **Se deduce**: sale del email corporativo, del dominio, de la fuente de tráfico o de un campo oculto. Fuera del formulario.
- **Se fusiona**: dos campos que son el mismo dato o que se escriben de una tirada. Nombre y apellidos en uno. Empresa y web, si con el dominio basta.
- **Se condiciona**: solo hace falta para una rama. Se muestra cuando se cumple la condición y se oculta al resto.
- **Se mueve después**: el dato sirve, pero no para decidir ahora. Va a la página de gracias, al email de confirmación, al agendador o a la propia llamada.

Lo que no cabe en ninguno se elimina. Y el que no sea obligatorio de verdad, pasa a opcional antes que desaparecer. Dos errores típicos: quitar un campo que alimenta la asignación comercial o la puntuación sin avisar de que esa regla se rompe, y conservar un campo porque lo pidió alguien hace años sin que nadie lo mire hoy.

Deja siempre los campos ocultos de origen y campaña: el visitante no los ve, no cuestan nada y evitan auditar a ciegas dentro de tres meses.

### Paso 5. Orden y agrupación

Ordena lo que quede de más barato a más caro, y de más esperado a más intrusivo. Quien ya ha escrito dos campos tiende a terminar, así que el campo incómodo va al final, nunca el primero.

Decide si conviene partirlo en dos pasos. Ayuda cuando hay más de seis campos y el primero se completa de un tirón; no ayuda en un formulario corto, donde solo añade un clic. Si lo partes, el segundo paso avisa de que es el último, y los datos del primero quedan guardados aunque la persona no termine, si la herramienta lo permite.

Revisa el móvil: un campo por línea, teclado adecuado a cada tipo de dato, nada de desplegables de cincuenta opciones y el botón visible sin tener que cerrar el teclado.

### Paso 6. Escribe los textos

Aquí es donde la skill entrega valor de verdad. Para cada campo:

- **Etiqueta visible siempre**, encima del campo. El placeholder no es una etiqueta: desaparece al escribir y la persona pierde el contexto.
- **Lenguaje del que rellena**, no el del CRM. "Email de trabajo", no "Business email address". Nada de nombres internos de propiedades.
- **Marca lo opcional** con la palabra "opcional" en la etiqueta, en vez de llenarlo todo de asteriscos.
- **Justifica el campo intrusivo** en una línea de ayuda: por qué lo pides y qué vas a hacer con él. Si no puedes justificarlo, vuelve al paso 4.

Para los errores, una regla por caso:

- Se muestran junto al campo, no en un bloque arriba.
- Se validan al salir del campo, no mientras se escribe.
- Dicen qué pasa y cómo se arregla: "Falta el símbolo @ en el email", no "Campo inválido".
- Nunca se pierde lo escrito al fallar el envío.
- No rechaces formatos válidos: teléfonos con prefijo, espacios o guiones, nombres con tildes, apóstrofos o dos apellidos, y dominios largos.
- Si bloqueas correos genéricos tipo gmail, dilo antes de que lo intente y ofrece una salida, porque en pymes mucha gente que compra usa ese correo.

El botón dice lo que ocurre al pulsarlo: "Reservar una demo de 20 minutos", no "Enviar". Debajo, una línea con qué pasa después y en cuánto, y qué no va a pasar si es cierto. Durante el envío, el botón cambia de estado para que nadie pulse dos veces.

### Paso 7. Consentimiento y lo que viene después

Revisa las casillas: una sola para lo imprescindible, nunca marcada por defecto, separada de la de marketing, con enlace a la política de privacidad y en texto legible. No redactes cláusulas legales ni afirmes qué exige la normativa: señala el punto y di que lo valide quien lleve el tema en la empresa.

Mira también el captcha. Si hay uno, comprueba si existe un volumen real de spam que lo justifique; si nadie lo sabe, propón una alternativa invisible (campo trampa, control por tiempo) y medir.

Y define el final: mensaje de confirmación, página de gracias con el siguiente paso real y email automático. Si moviste campos al "después", es aquí donde se piden.

### Paso 8. Qué medir

Deja escrito el plan, aunque hoy no haya datos: vistas del formulario, inicios (primer campo tocado), envíos, errores por campo, último campo tocado antes de abandonar y envíos que acaban en oportunidad.

Si el volumen mensual de envíos es bajo, dilo y no propongas un test A/B que no va a concluir: lo honesto es cambiar por criterio y comparar antes y después dejando escritas las limitaciones.

## Qué entregas

1. **Veredicto en cuatro líneas**: para qué existe el formulario, cuántos campos tiene hoy y cuántos propones, el campo que más daño hace y el cambio más barato.
2. **Tabla campo a campo**: campo, quién usa el dato, veredicto (se queda, se deduce, se fusiona, se condiciona, se mueve, se elimina), motivo en una línea y riesgo si se quita.
3. **Formulario final**: los campos en su orden nuevo, con etiqueta, ayuda, tipo, obligatorio u opcional y validación.
4. **Textos de error**: una línea por campo y caso, más el error general de envío fallido.
5. **Botón y microcopy**: texto del botón, línea de debajo, estado de envío y mensaje de confirmación.
6. **Lógica condicional**: qué campo aparece, con qué condición y qué se hace con quien no la cumple.
7. **Qué se pregunta después**: cada dato movido, dónde se pide y quién lo registra.
8. **Impacto en el CRM**: campos que dejan de llegar, reglas de asignación o puntuación afectadas y cómo sustituirlas.
9. **Plan de medición**: qué eventos faltan y qué se compara.
10. **Supuestos y pendiente de verificar**, con el motivo en una línea.

## Reglas

- No inventes datos de abandono, tasas medias ni cuánto sube la conversión por cada campo eliminado. Si hace falta un número, di cómo se mide y márcalo como pendiente.
- No prometas resultados. Cada cambio explica qué fricción quita, no cuánto va a subir.
- Marca con "[supuesto]" cualquier afirmación sobre el uso de un campo, el proceso comercial o la audiencia que no te hayan confirmado.
- No elimines un campo que alimenta asignación, puntuación o facturación sin decirlo y sin proponer de dónde sale el dato a partir de ahora.
- No des por hecho qué exige la normativa de protección de datos ni redactes textos legales. Señala el punto y pide que lo valide quien corresponda en la empresa.
- No inventes menús, campos ni límites de ninguna herramienta concreta. Describe lo que el usuario tiene que conseguir y deja que compruebe cómo se hace en la suya.
- No propongas un formulario tan corto que el equipo comercial no pueda preparar la conversación, si lo que falta es calidad y no volumen.
- No escondas información que la persona necesita para decidir si deja sus datos, con tal de conseguir más envíos.
- No entregues un campo sin su texto. "Mejorar la etiqueta" no es una propuesta; la etiqueta reescrita sí.
