---
title: "Secuencia de emails de onboarding SaaS: la skill que la diseña"
description: "Cómo montar una secuencia de onboarding por email con IA: una skill que la construye desde tus pasos de activación y tus puntos de abandono."
nombre: "Secuencia de onboarding por email"
tema: email
pubDate: 2026-12-01
necesita:
  - "Qué es el producto y quién se registra"
  - "Los pasos de activación en orden, con su coste"
  - "Dónde abandona la gente, si está medido"
  - "Cómo entran: prueba, plan gratuito o cliente que paga"
  - "Qué eventos del producto llegan a tu herramienta de email"
entrega: "La secuencia de onboarding lista para montar: mapa de pasos de activación, tabla con el disparador y el segmento de cada email, los textos redactados, las reglas de pausa y salida, los eventos que hacen falta y qué medir por cohorte."
herramientas: ["Customer.io", "Intercom", "Brevo"]
preguntas:
  - p: "¿Cuántos emails debe tener una secuencia de onboarding SaaS?"
    r: "Entre cuatro y siete suele bastar. Lo que decide no es el número: cada email tiene que empujar un paso concreto de activación. Si no sabes qué paso empuja el email cinco, sobra."
  - p: "¿Los emails van por días o por lo que hace el usuario?"
    r: "Por comportamiento siempre que el producto pueda enviar eventos: se dispara porque falta un paso, no porque sea el día tres. El tiempo fijo se reserva para el email de bienvenida y para los hitos de la prueba."
  - p: "¿Sirve si no tengo medido dónde abandona la gente?"
    r: "Sí. La skill trabaja con el orden de los pasos y con lo que cuenta soporte, y marca cada suposición. Lo que no hace es inventarse porcentajes de abandono ni de conversión."
  - p: "¿En qué se diferencia del nurturing?"
    r: "El nurturing escribe a leads que todavía no han comprado. El onboarding escribe a quien ya se ha registrado o ya paga, y su objetivo no es convencer, sino que llegue al punto donde el producto le sirve para algo."
---

Esta skill diseña la secuencia de emails de onboarding de un SaaS a partir de dos cosas tuyas: los pasos que alguien tiene que dar hasta sacarle valor al producto y los puntos donde la gente se queda por el camino. Devuelve el disparador de cada email, a quién va, su texto redactado, cuándo se cancela y qué eventos hacen falta para montarla en Customer.io, Intercom, Brevo o la herramienta que uses.

Compensa cuando se registran usuarios cada semana, una parte entra una vez y no vuelve, y lo único que reciben es el email de verificación y un "bienvenido a bordo" que no pide nada.

## Para qué sirve

El agujero del onboarding casi nunca está en la venta, está entre el registro y el primer momento en que el producto sirve para algo. Alguien se da de alta un martes a las seis, ve que tiene que conectar una fuente de datos o invitar a un compañero, lo deja para mañana y no vuelve. Al cabo de catorce días la prueba caduca sola y en el panel figura como un usuario que "no estaba interesado".

Hecho a mano sale casi siempre lo mismo: cinco emails por días fijos que cuentan funcionalidades, el día uno, el tres, el siete. Como van por calendario y no por comportamiento, el que ya configuró todo recibe igualmente el recordatorio de que le falta configurar, y el que no ha entrado nunca recibe un email sobre informes avanzados.

Con un prompt suelto el resultado es más bonito y falla igual: emails correctos que hablan del producto en general, sin saber cuál es el paso que de verdad frena a la gente ni si ese paso depende de un compañero de IT que todavía no ha dado un permiso. Y un paso bloqueado por otra persona no se desatasca con un recordatorio amable.

## Cómo trabaja

Primero fija el momento de primer valor como un evento concreto, no como "que entienda el producto". Ese momento es el que ordena toda la secuencia: sin él, los emails acaban hablando de funcionalidades.

Después pone los pasos en fila con su coste y los clasifica en tres tipos: los que el usuario puede hacer solo, los que dependen de otra persona o de un permiso, y los que exigen elegir algo que no sabe elegir. El tipo decide el contenido del email, porque cada uno se desatasca de una forma distinta.

El tercer paso es el que casi nadie da: separar lo que arregla un email de lo que es trabajo de producto. Si la gente se cae porque no entiende la pantalla, eso sale de la secuencia y va a una lista aparte. Luego ya viene lo demás: segmentar solo donde cambia el siguiente paso, disparar cada email por lo que falta en lugar de por el día, redactarlos y cerrar con las pausas, las salidas y los eventos que hay que implementar para que todo esto funcione.

## Un ejemplo

```text
Usa la skill de secuencia de onboarding por email.

Vendemos una herramienta de facturación para asesorías de 5 a 40
personas. Se registra el socio, lo usa el equipo administrativo.
Prueba de 14 días sin tarjeta, unos 120 registros al mes.

Pasos hasta que les sirve: verificar email, importar clientes
desde un CSV, conectar la cuenta bancaria (lo tiene que autorizar
quien tenga acceso al banco) y emitir la primera factura.

De los que se registran, el 60% importa clientes y solo el 25%
conecta el banco. Los que emiten una factura en la primera semana
casi siempre se quedan.

Usamos Brevo y podemos enviar eventos de registro, importación y
factura emitida. El de banco conectado todavía no.
```

Lo que devuelve es el mapa de pasos con su tipo y su abandono, la tabla de la secuencia con el disparador y el segmento de cada email, los textos listos para pegar (incluido el que el socio puede reenviar a quien tiene acceso al banco), las reglas de cancelación y salida, los eventos que faltan por implementar y el plan de medición por cohortes.

## Cuándo no usarla

No sirve para leads que todavía no se han registrado ni han comprado. Para eso está el [flujo de nurturing](/skills/flujo-nurturing-b2b), que tiene otro objetivo y otras reglas.

No arregla un producto confuso. Si el abandono viene de que no se entiende la pantalla, la secuencia lo va a señalar, pero quien lo resuelve es el equipo de producto.

Tampoco inventa los datos que no tienes. Si no sabes en qué paso se cae la gente, trabaja con supuestos marcados, y lo que de verdad toca es [medirlo](/skills/plan-medicion-ga4-b2b) antes de volver a escribir los emails.

Y no promete resultados. Entrega la secuencia, su lógica y qué mirar, no cuántas pruebas se van a convertir en clientes.
