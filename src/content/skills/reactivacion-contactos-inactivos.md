---
title: "Campaña de reactivación de contactos inactivos: la skill"
description: "Cómo montar una campaña de reactivación de contactos inactivos con IA: una skill que separa a los recuperables de los que hay que dar de baja."
nombre: "Campaña de reactivación de inactivos"
tema: email
pubDate: 2026-12-02
necesita:
  - "El export de contactos con fechas de última apertura y último clic"
  - "Qué vendéis, a quién y cuánto dura la venta"
  - "Desde cuándo enviáis, cada cuánto y a cuánta gente"
  - "Qué podéis ofrecer en la reactivación"
  - "Si se puede dar de baja a quien no conteste"
entrega: "Los grupos de inactivos con su regla de filtro y su recuento, la secuencia de correos de reactivación, el plan de envío por tandas y la regla que decide a quién se da de baja al terminar."
herramientas: ["Export de plataforma de email", "Brevo", "Mailchimp"]
preguntas:
  - p: "¿A partir de cuántos meses se considera inactivo a un contacto?"
    r: "Depende de cada cuánto envías y de lo que dura tu venta. Con envío mensual y ventas de semanas, 90 días sin clic ya es inactivo; con envío trimestral y ventas de seis a doce meses, el corte se va a 180 o 270 días. La skill calcula la ventana con tus dos datos en vez de usar un número redondo."
  - p: "¿Por qué no sirve la columna de última apertura para decidir quién está inactivo?"
    r: "Porque las protecciones de privacidad del correo marcan aperturas que no han ocurrido y ocultan lecturas reales. La skill la usa solo para desempatar: lo que manda es el clic, la respuesta y la compra."
  - p: "¿Hay que dar de baja de verdad a los que no contestan?"
    r: "Sí, y esa decisión se escribe antes de enviar el primer correo. Una campaña de reactivación que no termina en bajas deja la lista igual de sucia y sigue gastando envíos en gente que no va a volver."
  - p: "¿Sirve para una base que lleva un año sin recibir correos?"
    r: "Sirve, pero el plan de envío cambia. La skill cuenta la inactividad desde el último envío real, no desde hoy, y reparte la base en tandas pequeñas con un semáforo de parada por quejas y rebotes."
---

Esta skill convierte un export de contactos con fechas de actividad en una campaña de reactivación lista para programar: qué grupos de inactivos existen de verdad, a cuáles merece la pena escribir, qué dice cada correo de la secuencia, en qué tandas se envía y a quién se da de baja al terminar. Funciona con lo que saques de Brevo, de Mailchimp o de cualquier plataforma que deje exportar última apertura y último clic.

Compensa cuando la lista crece pero los clics bajan, cuando hace meses que nadie toca la base y da miedo enviar, o cuando se paga por contactos que no interactúan desde hace dos años.

## Para qué sirve

El problema de una base dormida no es que falte un correo bonito, es que nadie ha decidido quién es recuperable. Lo habitual es mandar un "te echamos de menos" a toda la lista, recoger cuatro clics, una tanda de quejas por spam y dejarlo todo igual que estaba, con el agravante de haber avisado a los filtros de que mandas correo a gente que no lo quiere.

Hecho a mano, el fallo suele estar en el punto de partida: se construye el grupo de inactivos con la columna de aperturas. Esa columna miente en las dos direcciones, porque las protecciones de privacidad marcan aperturas que no existen y esconden lecturas que sí. Con ella acabas escribiendo "veo que ya no nos lees" a alguien que te lee, y dejando fuera a cientos de direcciones que nunca han sido una persona.

Con un prompt suelto aparece la otra mitad del problema: salen tres correos correctos y ninguna decisión. Nadie dice cuántos días son inactividad en tu caso, en qué orden se envía para no quemar el dominio, ni qué pasa con los que no contestan. Sin eso, la campaña es un envío más.

## Cómo trabaja

Primero decide cuánto se fía de cada columna y ordena las señales: respuesta y compra arriba, clic después, apertura al final y solo para desempatar. De ahí sale qué se puede afirmar del export y qué queda como hipótesis.

Después fija la ventana de inactividad con dos datos tuyos, frecuencia de envío y duración de la venta, y la cuenta desde el último envío real. Antes de clasificar a nadie aparta lo que no es recuperable: bajas, quejas, rebotes duros, dominios muertos, direcciones de rol y contactos sin consentimiento demostrable. Ese bloque no es un problema de mensaje y conviene verlo contado.

Con el resto saca los grupos (dormidos con historia, dormidos sin historia, fantasmas, sospechosos de máquina, fuera de ICP), cada uno con su regla escrita campo a campo. Solo entonces escribe la secuencia de tres correos, porque el mensaje depende del grupo. Y cierra con lo que casi nunca se escribe: el orden de las tandas, el semáforo que para el envío si suben quejas o rebotes, y la regla de baja para quien no conteste.

## Un ejemplo

```text
Usa la skill de campaña de reactivación de inactivos.

Te paso el export de Brevo: 14.200 contactos, con las columnas
email, fecha de alta, origen, última apertura, último clic,
estado y sector.

Vendemos software de facturación a asesorías y despachos
contables. Decide el socio o el responsable de administración.
De primer contacto a firma pasan unos 4 meses.

Enviábamos una newsletter mensual, pero llevamos siete meses
sin mandar nada. Podemos ofrecer una guía de cierre fiscal y
una demo de 20 minutos. Sí, podemos dar de baja a quien no
conteste.
```

Lo que devuelve es la tabla de fiabilidad de cada columna, la ventana de inactividad en días con su razonamiento, los grupos con su regla y su recuento, los tres correos con asunto y argumentos, el plan de tandas con su semáforo de parada y la regla de baja con fecha.

## Cuándo no usarla

No sustituye a tener la base ordenada. Si hay duplicados, direcciones de rol y nombres de empresa sin normalizar, eso va antes con [limpiar y deduplicar la lista](/skills/limpiar-deduplicar-lista), porque si no los recuentos de cada grupo salen inflados.

No es segmentación ordinaria. Trabaja sobre la parte dormida de la base para decidir quién sigue y quién sale; si lo que quieres es repartir toda la base por mensaje y frecuencia, eso lo hace la [skill de segmentación de contactos](/skills/segmentacion-base-emails).

No monta el flujo de siempre. Después de la reactivación hay que tener algo que enviar a los que vuelven, y ahí encaja un [flujo de nurturing](/skills/flujo-nurturing-b2b), que es otro trabajo distinto.

No arregla la entregabilidad. Si el dominio tiene la autenticación mal configurada o viene de una racha de quejas, la reactivación no lo soluciona y puede empeorarlo: eso se revisa con quien lleve la parte técnica antes de enviar nada.

Y no promete recuperaciones. Entrega los grupos, la secuencia, el plan de envío y qué medir, no cuánta gente va a volver.
