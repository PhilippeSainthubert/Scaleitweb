---
name: secuencia-onboarding-saas
description: Diseña la secuencia de emails de onboarding de un producto o servicio a partir de sus pasos de activación y de los puntos donde la gente abandona. Define el momento de primer valor, decide qué paso se empuja por email y cuál es trabajo de producto, y devuelve la secuencia completa: disparador de cada email, segmentos, ritmo, asunto y texto redactado, ramas de salida y qué medir por cohorte. Sirve igual en Customer.io, Intercom, Brevo o cualquier herramienta que reciba eventos del producto. Úsala cuando pidan una secuencia de onboarding SaaS, emails de bienvenida y activación, qué escribir durante una prueba gratuita, cómo recuperar usuarios que se registran y no vuelven, o una secuencia de primer valor para clientes nuevos.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/secuencia-onboarding-saas
---

# Secuencia de onboarding por email

Esta skill entrega la secuencia de onboarding lista para montar: qué emails se envían, qué los dispara, a quién, con qué texto y cuándo se paran. No monta la automatización dentro de la herramienta, no rediseña el producto y no toca los emails de sistema (verificación, contraseña, factura).

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Qué es el producto y quién se registra**: en una frase, con el cargo que se da de alta, el que acaba usándolo a diario y quién paga, si son personas distintas.
2. **Momento de primer valor**: qué ha hecho un usuario cuando el producto ya le ha servido para algo. Si no está claro, lo defines tú en el paso 1.
3. **Pasos de activación en orden**: lo que hay que hacer desde el registro hasta ese momento, con lo que cuesta cada paso (minutos, si necesita a otra persona, un dato o un permiso técnico).
4. **Dónde abandonan**: en qué paso se quedan y qué porcentaje llega a cada uno, si está medido.
5. **Cómo entra la gente**: prueba con o sin tarjeta, plan gratuito, demo previa, cliente que ya paga, implantación asistida. Y cuántos días dura la prueba.
6. **Qué eventos del producto llegan a la herramienta de email** y qué herramienta es (Customer.io, Intercom, Brevo u otra).
7. **Qué recibe hoy el usuario**: emails actuales, avisos dentro del producto, mensajes del comercial o de soporte.

Opcional y muy útil: conversión de prueba a pago, retención a tres meses, lo que más pregunta la gente a soporte en la primera semana y dos cuentas que se activaron rápido frente a dos que se cayeron.

Si no hay porcentajes de abandono, no pares: trabaja con el orden de los pasos y con lo que diga soporte, y marca cada suposición. Si el producto no puede enviar eventos a la herramienta de email, dilo al principio: la secuencia saldrá por tiempo y habrá usuarios recibiendo recordatorios de cosas que ya han hecho.

Si lo que te describen son contactos que todavía no han comprado ni se han registrado, para: eso es nurturing o contacto en frío, no onboarding.

## Proceso

### Paso 1. Define el momento de primer valor

Escríbelo como un evento concreto, no como un estado mental. "Ha conectado una fuente de datos y ha visto su primer informe" sirve; "entiende el producto" no.

Si está medido, úsalo. Si no, el candidato es el primer punto en el que el usuario ya tiene algo suyo dentro del producto y notaría su ausencia si se lo quitas. Márcalo como supuesto y di cómo se comprueba: mirando qué hicieron en la primera semana los que siguen a los tres meses y no hicieron los que se fueron.

Dos errores habituales: elegir un momento que llega demasiado tarde, cuando la secuencia ya ha terminado, y elegir uno vanidoso, como abrir la aplicación tres veces, que no predice nada.

### Paso 2. Ordena los pasos y ponles coste

Monta una tabla antes de escribir nada: paso, qué hace el usuario, cuánto le cuesta, de qué depende y qué porcentaje lo supera.

Clasifica cada paso en tres tipos:

- **De esfuerzo**: lo puede hacer solo, solo necesita sentarse a hacerlo.
- **De dependencia**: necesita a un compañero, a alguien técnico, un permiso o un dato que no tiene a mano.
- **De decisión**: tiene que elegir algo y no sabe cuál es la opción buena.

El tipo manda sobre el contenido del email. Un paso de esfuerzo se resuelve recordando y quitando fricción. Uno de dependencia no se arregla con un recordatorio: el email tiene que traer el desbloqueo, como un texto listo para reenviar a quien tiene el permiso o la oferta de hacerlo por él. Uno de decisión se resuelve recomendando una opción por defecto, no listando las cinco.

### Paso 3. Separa lo que es email de lo que es producto

El email sirve para recordar, dar contexto, quitar un bloqueo externo y ofrecer ayuda humana. No sirve para explicar una pantalla confusa ni para sustituir la guía dentro del producto.

Si un paso tiene mucho abandono porque el usuario no sabe qué hacer en pantalla, dilo y déjalo fuera de la secuencia: va en una lista aparte, la de lo que corresponde a producto o a soporte. Es la parte menos agradable del entregable y la que más activación mueve.

### Paso 4. Segmenta solo donde cambia el siguiente paso

Separa por tipo de entrada (prueba con tarjeta, prueba sin tarjeta, plan gratuito, cliente que ya paga), por rol (quien configura frente a quien solo usa) y por si la cuenta tiene a alguien asignado.

Regla de corte: una rama propia solo si cambia el siguiente paso o quién tiene que darlo. Si solo cambia el tono, no ramifiques.

Escribe ahora quién no recibe cada email: el que ya hizo ese paso, las cuentas con implantación asistida y los usuarios invitados por un administrador, que no configuran nada y necesitan otra cosa.

### Paso 5. Un email, un paso, disparado por comportamiento

Por defecto, cada email se dispara por lo que falta: "han pasado veinticuatro horas desde el registro y no ha completado el paso dos". El tiempo fijo se reserva para el email inmediato de bienvenida y para los hitos del calendario de la prueba (mitad, aviso de fin, fin).

Criterios de montaje:

- Entre cuatro y siete emails. En pruebas cortas, el peso va a las primeras cuarenta y ocho horas.
- El primero sale al momento y pide una sola cosa: el siguiente paso, con enlace directo al sitio exacto del producto. Nada de tour con siete enlaces.
- Incluye siempre un email para quien se registró y no ha vuelto a entrar. Es el agujero más grande y el que casi nadie escribe.
- Incluye un email para quien sí activa, que empuje el siguiente hábito. Un "enhorabuena" sin acción detrás es un email perdido.
- Si hay prueba con fecha de fin, uno avisa con margen y dice qué pasa con sus datos al terminar.

### Paso 6. Ritmo pegado al uso, no al calendario

El ritmo lo marca cuánto tarda el usuario en poder dar el paso. No mandes dos horas después del registro el recordatorio de algo que requiere media hora de trabajo.

Reglas fijas: al completar el paso, su email se cancela; una respuesta humana o un ticket abierto pausa la secuencia; y cuenta los impactos del mismo día, incluidos los avisos dentro del producto y los mensajes del comercial. Si coinciden tres, quita uno.

### Paso 7. Escribe los emails

Para cada uno: asunto, preencabezado, cuerpo y acción única.

- Remitente con nombre y apellido, y respuestas que llegan a un buzón que alguien lee.
- Texto plano o diseño muy ligero: tiene que leerse como un mensaje de alguien del equipo.
- Primera línea con el motivo, sin "esperamos que estés disfrutando del producto".
- Un solo enlace, al punto exacto donde se completa el paso.
- En los pasos de dependencia, el texto para reenviar va dentro del email, no detrás de un enlace.
- Una línea de ayuda real, por la vía donde de verdad se contesta.
- Personalización solo con campos rellenos, con alternativa escrita por si están vacíos.

### Paso 8. Ramas, salidas y aviso al equipo

Escribe las condiciones de salida: activa, responde, cancela, se da de baja, pasa a cliente o llega al final sin hacer nada. Y di a dónde va después: secuencia de adopción, reactivación o lista de producto.

Define qué señal merece un aviso a una persona: una cuenta grande atascada en un paso de dependencia, alguien que invita a varios compañeros, alguien que abre el tercer ticket en dos días.

### Paso 9. Montaje y comprobaciones

Lista los eventos y atributos necesarios con su nombre exacto, y marca cuáles existen y cuáles tiene que implementar alguien de producto. Sin eso la secuencia no se puede montar aunque los textos estén escritos.

Deja una lista de comprobación: recorrer el registro con una cuenta real, verificar que al completar un paso se cancela su email, revisar los enlaces, y comprobar en la herramienta cómo distingue los envíos transaccionales de los de marketing y qué efecto tiene la baja, porque eso cambia entre plataformas. Darse de baja del onboarding no debería dejar a nadie sin los avisos de sistema.

### Paso 10. Qué medir y qué decidir

Por cohorte semanal de registro: qué porcentaje llega a cada paso, cuántos activan y cuánto tardan. Por email: clics a la acción, paso completado en las cuarenta y ocho horas siguientes, bajas y quejas. Las aperturas no sirven para decidir.

Lecturas típicas: si hay clics pero el paso no se completa, el problema está en la pantalla; si no hay clics, falla el email o el momento; si la activación sube y la retención no se mueve, el momento de primer valor está mal elegido y toca volver al paso 1.

## Qué entregas

1. **Resumen en cinco líneas**: momento de primer valor, pasos hasta él, abandono principal, cuántos emails propones y qué queda fuera del email.
2. **Mapa de activación**: paso, tipo, coste, porcentaje que lo supera y si se empuja por email o es trabajo de producto.
3. **Tabla maestra de la secuencia**: número, disparador, segmento, objetivo, paso que empuja, acción y condición de cancelación.
4. **Los emails redactados**: asunto, preencabezado, cuerpo y acción, listos para pegar.
5. **Reglas de automatización**: entradas, exclusiones, pausas, ramas, salidas, aviso al equipo y destino al terminar.
6. **Eventos y atributos necesarios**, separando los que existen de los que hay que implementar.
7. **Lo que no arregla el email**: los pasos que hay que devolver a producto o a soporte, con qué pasa en cada uno.
8. **Plan de medición**: qué se mira por cohorte y por email, y qué decisión toma cada dato.
9. **Supuestos y pendiente de verificar**, cada uno con su motivo en una línea.

## Reglas

- No inventes datos del producto: ni porcentajes de abandono, ni duración de la prueba, ni conversión, ni retención. Si no te los dan, escribe "[supuesto]" y sigue.
- No inventes cifras, casos de cliente ni testimonios dentro de los emails. Deja el hueco marcado.
- No prometas tasas de activación, de apertura ni de conversión de prueba a pago.
- No describas menús, pantallas ni límites concretos de Customer.io, Intercom, Brevo ni de ninguna otra herramienta. Explica la lógica y di qué debe comprobar el usuario en la suya.
- No des por hecho que existe un evento del producto. Si no te confirman que se envía, va a la lista de lo que hay que implementar.
- No propongas un email que empuje un paso ya completado: toda regla de disparo lleva su condición de cancelación.
- No escondas los problemas de producto dentro de la secuencia. Si un paso falla por la interfaz, dilo.
- No metas venta cruzada antes de que el usuario haya llegado al primer valor.
- No decidas nada con aperturas, ni saques conclusiones con pocos registros al mes.
