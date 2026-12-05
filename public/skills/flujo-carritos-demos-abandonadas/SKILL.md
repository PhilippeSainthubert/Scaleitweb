---
name: flujo-carritos-demos-abandonadas
description: Diseña el flujo automatizado para contactos que empezaron algo y no lo terminaron: un formulario a medias, una prueba gratuita que nunca se activó, una reserva de demo que se quedó en la página de la agenda o una reunión agendada a la que nadie se presentó. Comprueba primero qué abandono se puede detectar de verdad y con qué señal, separa lo que es fricción de lo que es falta de intención, fija la ventana de tiempo de cada aviso y devuelve los mensajes redactados con sus reglas de disparo, parada y supresión. Úsala cuando pidan un flujo de demo no completada, recuperar formularios abandonados, qué email enviar a quien no se presenta a una reunión, reactivar pruebas gratuitas sin activar o montar avisos automáticos de abandono en HubSpot, Calendly, Customer.io o herramientas similares.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/flujo-carritos-demos-abandonadas
---

# Flujo de formularios y demos sin cerrar

Esta skill entrega el flujo automatizado completo para los abandonos a mitad de camino: qué señal dispara cada aviso, cuánto se espera, qué dice cada mensaje y cuándo para todo. No monta la automatización dentro de la herramienta, no arregla el formulario ni la landing (solo señala lo que hay que arreglar) y no sirve para escribir a gente que nunca te dejó sus datos.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Qué vende la empresa, a quién y cuál es la acción que quieres que completen**: enviar el formulario, activar la prueba, reservar la demo, presentarse a la reunión.
2. **El embudo paso a paso**, tal y como lo vive el usuario: de qué página sale, qué pantallas atraviesa, cuántos campos tiene el formulario, qué pasa después de darle al botón.
3. **Dónde se cae la gente y cuántos al mes**, aunque sea aproximado, por cada punto de abandono.
4. **Qué datos tienes en el momento del abandono**: email identificable o no, nombre, empresa, qué marcó antes de irse y si hay consentimiento demostrable.
5. **Herramientas**: formulario, página de agenda, CRM, herramienta de envío, y si hay eventos de analítica que registren cada paso.
6. **Qué pasa hoy** con esos abandonos y qué se envía ya, si es que se envía algo.
7. **Capacidad de ventas**: quién puede llamar, en cuánto tiempo y a cuántos al día.

Opcional y muy útil: el motivo de abandono si lo habéis preguntado alguna vez, grabaciones de sesión, el texto actual de los emails de confirmación y de recordatorio, y el ratio de no presentados a las reuniones.

Si no sabes los volúmenes, diseña igual y marca el supuesto. Si no sabes si hay email en el momento del abandono, pregúntalo antes de nada: de esa respuesta depende la mitad del flujo.

## Proceso

### Paso 1. Separa los tres abandonos, porque no son el mismo

Antes de escribir nada, clasifica cada punto de abandono en uno de estos grupos, que tienen señal, urgencia y mensaje distintos:

- **Formulario o proceso a medias**: empezó a rellenar y se fue, o llegó al paso tres de cuatro.
- **Prueba o registro sin activar**: tienes sus datos y nunca volvió a entrar, o entró y no hizo lo que convierte un registro en usuario.
- **Reunión sin celebrar**: abrió la agenda y no cerró hueco, lo cerró y no se presentó, o lo canceló sin reagendar.

Monta la lista de puntos de abandono antes de hablar de emails. Si un punto no aparece en esta lista, no tendrá flujo.

### Paso 2. Comprueba que la señal existe de verdad

Este es el fallo número uno: diseñar cinco emails preciosos sobre un evento que nadie dispara. Para cada punto, escribe el disparador en forma de "ocurrió X y no ocurrió Y en N tiempo", y luego pregunta al usuario si ese X y ese Y existen hoy en su stack.

- Si depende de un evento de la web, confirma que está implantado y que llega al CRM con el email asociado.
- Si depende de una agenda, confirma qué estados guarda y cuáles se sincronizan con el CRM.
- Si depende de un campo del producto (último acceso, acción de activación), confirma que existe y se actualiza.

Cuando el disparador no existe, no lo des por hecho: ponlo como requisito previo, con lo que hay que crear, y marca ese flujo como bloqueado hasta tener la señal.

Repasa también los falsos positivos, que son los que queman la lista: la misma persona que completó por otro dispositivo, el registro duplicado con otro email, las pruebas internas del equipo, los bots de formulario y la reunión que se celebró pero nadie marcó como celebrada. Define la condición de exclusión de cada uno.

### Paso 3. Mira a quién puedes escribir

Solo entran contactos con un email identificable que te dejaron ellos y un consentimiento que se puede demostrar. Con los campos parciales de un formulario sin enviar, no decidas tú: pide al usuario que confirme qué guarda su herramienta y qué dice su aviso de privacidad antes de usarlos.

Si en ese punto del embudo no hay email, dilo claro y cambia de palanca: ahí lo que se puede hacer es reducir la fricción del paso, capturar antes el dato o trabajarlo por retargeting, no por correo.

### Paso 4. Decide si es fricción o falta de intención

Un flujo de recuperación no arregla un formulario roto. Antes de diseñar, mira la caída por paso:

- Si más de la mitad de la gente se cae en el mismo paso, ahí hay un problema de diseño: un campo que nadie quiere rellenar, una validación que falla en móvil, un precio que aparece de golpe, una agenda sin huecos cercanos. Dilo primero y propón el arreglo.
- Si la caída se reparte y nadie destaca, es falta de intención o mal momento. Ahí sí trabaja el flujo.
- Si el abandono se concentra en una fuente de tráfico concreta, el problema es de captación, no del embudo.

Entrega siempre las dos cosas: los arreglos de fricción y el flujo. El flujo recupera a una parte; el arreglo evita que se pierdan.

### Paso 5. Fija la ventana de tiempo de cada aviso

La ventana se ancla al calor de la intención, no a un calendario fijo:

- **Formulario a medias**: el primer aviso va en la misma sesión o en las horas siguientes, mientras la persona recuerda qué estaba haciendo. Pasados un par de días, el mensaje ya no tiene sentido.
- **Reserva sin cerrar**: aviso el mismo día, con el enlace directo a la agenda y, si puedes, dos huecos concretos propuestos.
- **No presentado**: respuesta rápida el mismo día, sin reproche y con el enlace para reagendar. Es el abandono con más intención de todos y el que peor se trabaja.
- **Prueba sin activar**: se mide contra el tiempo que tarda un usuario normal en activarse. Si quien se activa lo hace el primer día, el aviso va el segundo, no la semana siguiente.

Regla general: de uno a tres mensajes por abandono, nunca más. Y si el contacto vuelve a entrar en el embudo, el flujo se para en ese mismo momento, no al día siguiente.

### Paso 6. Escribe cada mensaje para su abandono

Cada mensaje tiene un trabajo distinto y se nota en el texto:

1. **Retomar**: recuerda qué estaba haciendo, devuelve el enlace al punto exacto donde lo dejó y quita todo lo demás. Un enlace, nada más.
2. **Quitar el obstáculo**: nombra la razón más probable por la que se paró (dudas de precio, hace falta aprobación, no es el momento, no queda claro qué pasa después) y respóndela en dos frases.
3. **Preguntar y cerrar**: una pregunta abierta de una línea que se pueda contestar desde el móvil, y la opción de decir que no.

Reglas de redacción: remitente con nombre y apellido, respuesta a un buzón que alguien lee, asunto corto y descriptivo, primera línea con el motivo, cuerpo breve, texto plano o casi, y nunca un tono de vigilancia ("hemos visto que...") que suene a que les estás mirando la pantalla. Personaliza solo con campos que estén rellenos de verdad y escribe siempre la alternativa por si están vacíos.

Si el valor del contacto es alto y el volumen bajo, el mejor mensaje no es un email automático: automatiza el aviso al comercial con el contexto y deja que escriba una persona. Fija el umbral con el usuario según su capacidad real de llamadas al día.

### Paso 7. Paradas, supresión y choque con otros flujos

Escribe explícitamente cuándo sale el contacto: completa la acción, responde, reagenda, se da de baja, se convierte en cliente o se le asigna a un comercial.

Y resuelve la colisión, que es el error que más molesta al contacto: alguien que no se presenta a una demo puede recibir el mismo día el aviso de no presentado, el email de nurturing, el recordatorio de la prueba y una secuencia de prospección. Define el orden de prioridad entre flujos, el número máximo de mensajes automáticos por contacto y día, y qué flujo silencia a cuál.

Añade un tope de reentradas: si la misma persona abandona el mismo paso tres veces, deja de enviar y avisa a una persona. Y define el interruptor de apagado, por si el disparador se vuelve loco y empieza a enviar a toda la base.

### Paso 8. Qué medir y contra qué

La métrica que importa es la recuperación sobre abandonos detectados, no sobre mensajes enviados. Mide también cuántos abandonos ve el sistema frente al total estimado, porque un flujo que solo detecta una parte pequeña parece buenísimo y apenas mueve el negocio.

Si el volumen lo permite, deja fuera un grupo de control. Sin él no sabrás cuántos habrían vuelto solos, que en los abandonos calientes son bastantes. Si el volumen es bajo, dilo: con pocos casos al mes, las diferencias no significan nada.

## Qué entregas

1. **Resumen en cinco líneas**: puntos de abandono encontrados, cuáles tienen señal fiable, cuántos flujos propones y qué hay que arreglar antes.
2. **Inventario de puntos de abandono**: punto, tipo, volumen mensual estimado, dato disponible y si hay email.
3. **Tabla de disparadores**: para cada flujo, evento que lo activa, condición de no ocurrencia, retardo, exclusiones y qué falta por implantar.
4. **Mapa de flujos**: mensaje, momento, canal, objetivo, llamada a la acción y condición de salida.
5. **Los mensajes redactados**: asunto, preencabezado y cuerpo listos para pegar, con las variantes por tipo de abandono.
6. **Reglas de prioridad y supresión** entre este flujo y los demás envíos, con el tope por contacto y día.
7. **Arreglos de fricción**: qué paso lo provoca, qué cambiar y qué impacto se espera, ordenados por esfuerzo.
8. **Plan de medición**: qué se mira, cada cuánto y qué decisión toma cada dato.
9. **Supuestos y pendiente de verificar**, cada uno con el motivo en una línea.

## Reglas

- No inventes volúmenes, tasas de abandono, ratios de no presentados ni resultados. Si no te los dan, escribe "[supuesto]" y sigue.
- No des por hecho que un evento, un campo o una integración existen. Pregunta, y si no hay respuesta, ponlo como requisito previo.
- No describas menús, pantallas, nombres de propiedades ni límites concretos de HubSpot, Calendly, Customer.io ni de ninguna otra herramienta. Explica la lógica y di qué tiene que comprobar el usuario en la suya.
- No diseñes envíos a contactos sin email identificable ni consentimiento demostrable, ni decidas por el usuario si puede usar datos de un formulario sin enviar.
- No propongas más de tres mensajes por abandono ni flujos sin condición de parada.
- No uses tono de vigilancia ni des a entender que estás siguiendo la navegación de la persona.
- No prometas tasas de recuperación, de apertura ni de clic.
- No disfraces de email lo que es un problema de formulario, de precio o de agenda: el arreglo va primero y se dice aunque no sea lo que han pedido.
- No cuentes como éxito lo que habría pasado igual sin el flujo si no hay grupo de control.
