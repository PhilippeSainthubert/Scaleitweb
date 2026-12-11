---
title: "Qué hacer con los leads de LinkedIn Ads: skill de seguimiento"
description: "Skill que diseña las primeras 72 horas de los leads de lead gen forms: quién contacta, por qué canal, con qué mensaje y qué hacer si no responden."
nombre: "Seguimiento de leads de lead gen forms"
tema: paid-social
pubDate: 2026-12-12
necesita:
  - "Los formularios activos y qué ofrece cada uno"
  - "Los campos que recoge cada formulario"
  - "Cómo y cada cuánto llegan los leads al CRM"
  - "Quién puede contactar y cuántos leads atiende al día"
  - "El criterio de encaje que usa ventas"
  - "Volumen aproximado de leads por semana"
entrega: "El plan de las primeras 72 horas por carril: quién contacta, en qué plazo, por qué canal y con qué mensaje según el contenido descargado, más las reglas para los que no responden y los estados a crear en el CRM."
herramientas: ["Export de leads de LinkedIn Ads o Meta", "CRM", "Plantillas de correo"]
preguntas:
  - p: "¿Hay que llamar a todos los leads que descargan un ebook en LinkedIn?"
    r: "No. Quien descarga una guía no ha pedido hablar con nadie, y tratarlo como si pidiera una demo suele cerrar la puerta. La skill reserva el contacto humano para los que piden algo de intención alta o encajan claramente con tu cliente ideal, y manda el resto a correos automáticos."
  - p: "¿Cuánto tiempo puedo tardar en contactar a un lead de un formulario nativo?"
    r: "Cuanto menos, mejor, pero el límite real suele estar antes del comercial: en cuánto tarda el lead en aparecer en el CRM. Por eso la skill empieza midiendo ese retraso, y si pasa de un día laborable lo marca como lo primero que hay que arreglar."
  - p: "¿Qué hago con los leads que no contestan después de tres días?"
    r: "Sacarlos del carril comercial con una regla escrita: un último toque con salida fácil en los de alta intención, nurturing del tema que descargaron en el resto y un estado en el CRM para revisarlos más adelante. No conviene meterlos en una secuencia de outbound larga."
---

Esta skill diseña el seguimiento de las primeras 72 horas de cada lead que llega de un formulario nativo de LinkedIn Ads o de Meta: quién lo contacta, por qué canal, con qué mensaje según lo que descargó y qué pasa si no responde. Si te preguntas qué hacer con los leads de LinkedIn Ads, la respuesta corta es separarlos antes de escribirles: no es lo mismo quien pidió una auditoría que quien bajó un informe, y cada uno necesita un plazo, un responsable y un mensaje distinto.

Compensa cuando ya tienes campañas de generación de leads en marcha y los contactos se acumulan en una hoja o en el CRM sin que nadie tenga claro a quién toca escribir, y también cuando ventas se queja de que "los leads de LinkedIn no contestan".

## Para qué sirve

El formulario nativo es cómodo para quien lo rellena: dos clics, datos autocompletados y listo. Esa comodidad tiene la otra cara: mucha gente lo envía sin intención de hablar con nadie y, unos días después, ni recuerda el anuncio. Lo que pasa en las primeras horas decide si ese lead se convierte en una conversación o en una fila más.

Cuando se hace a mano suele fallar en tres sitios. El primero es el retraso: los leads se descargan una vez por semana y el comercial escribe cuando la persona ya no sabe quién es. El segundo, el mensaje: el mismo correo para todos, del tipo "vi que te interesaba nuestra solución", a alguien que solo quería una plantilla. El tercero, los que no responden: o se olvidan, o entran en la misma secuencia de diez toques que se usa con prospectos fríos.

Con un prompt suelto sale una secuencia de correos razonable. Lo que no sale es la decisión de quién merece contacto humano, la cuenta de si el equipo puede atenderlos, ni el aviso de que el plan no sirve si el lead tarda cuatro días en llegar al CRM.

## Cómo trabaja

El orden va del cuello de botella real al texto, porque los mensajes son lo último que conviene escribir.

Primero mide el reloj: cuánto pasa entre el envío del formulario y el momento en que alguien puede ver el lead. Si ese retraso es de días, lo dice antes que nada. Después clasifica cada formulario por lo que la persona pidió a cambio (demo, webinar, guía) y lo cruza con el encaje que se puede leer en los campos. De ahí salen cuatro carriles: rápido, consultivo, marketing y fuera.

Con los carriles definidos asigna dueño y plazo, y hace la cuenta de capacidad: si el equipo no llega, endurece el criterio en vez de rebajar la calidad del contacto. Luego elige canal y orden (correo, LinkedIn y teléfono solo cuando toca), escribe los mensajes a partir de la pregunta que deja abierta cada contenido y fija qué pasa a las 72 horas con quien no ha respondido. Termina con tres métricas por carril y una fecha de revisión.

Si el problema está antes, en qué campos pides, encaja mejor la [skill de diseño de lead gen forms de LinkedIn](/skills/lead-gen-form-linkedin-campos). Y para lo que pasa después de las 72 horas, el [flujo de nurturing para leads B2B](/skills/flujo-nurturing-b2b) recoge a los que no están listos.

## Un ejemplo

```text
Usa la skill de seguimiento de leads de lead gen forms.

Tenemos tres formularios en LinkedIn Ads: una guía sobre
control de costes de flota, un webinar mensual y una demo del
software. Recogen nombre, correo, empresa, cargo y tamaño; la
demo añade "¿cuántos vehículos gestionáis?". Los leads se bajan
en CSV los lunes y se suben a HubSpot. Hay dos SDR que pueden
atender unos 15 leads nuevos al día cada uno. Vendemos a
empresas de transporte y distribución en España con más de 20
vehículos. Entran unos 80 leads a la semana, la mayoría de la
guía.
```

Con algo así, la skill devuelve primero el diagnóstico del reloj, que aquí avisaría de que la descarga semanal deja leads con días de retraso antes del primer contacto. Después, la tabla de carriles con el criterio de cada uno, el calendario de toques por carril, las plantillas para la guía, el webinar y la demo, las reglas para los que no responden y los estados que conviene crear en el CRM. Lo que no puede saber lo deja marcado como supuesto.

## Cuándo no usarla

Si los leads vienen de un formulario de tu propia web, el razonamiento sirve, pero el plazo y los campos cambian y conviene adaptarlo. Si el problema es que los leads no encajan con tu cliente ideal, ningún seguimiento lo arregla: hay que revisar segmentación y oferta. Y si buscas montar la automatización en el CRM, la skill te deja la especificación, no la configuración. Para entender el contexto completo del formulario y la campaña, [cómo optimizar los Lead Gen Forms de LinkedIn en B2B](/blog/optimizar-lead-gen-forms-linkedin) lo cuenta entero.
