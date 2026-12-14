---
title: "Email para pedir feedback a clientes: skill con plantillas"
description: "Skill que escribe la invitación, el recordatorio y el agradecimiento de una encuesta o entrevista a clientes B2B, con incentivo y preguntas por segmento."
nombre: "Emails para pedir feedback y encuestas"
tema: email
pubDate: 2026-12-14
necesita:
  - "Qué quieres saber y para qué decisión"
  - "Formato: encuesta, entrevista o las dos"
  - "Segmentos a los que se envía y su volumen"
  - "Las preguntas o los temas de la entrevista"
  - "Quién firma y desde qué dirección"
entrega: "La secuencia de invitación, recordatorio y agradecimiento por segmento, con asuntos, remitente, incentivo, las preguntas que ve cada grupo y las reglas de supresión y escalado."
herramientas: ["lista de clientes o CRM", "herramienta de encuestas", "plataforma de email"]
preguntas:
  - p: "¿Cuántos recordatorios hay que mandar para una encuesta a clientes?"
    r: "La skill propone uno, a los pocos días laborables y solo a quien no respondió. Un segundo recordatorio solo tiene sentido en los segmentos donde faltan respuestas para la decisión, y en entrevistas se para tras el primero."
  - p: "¿Hay que dar un incentivo por responder una encuesta?"
    r: "Depende del esfuerzo. Para una encuesta corta a clientes suele bastar con compartir lo que se ha aprendido; para una entrevista, el tiempo pesa más y un incentivo es razonable. La skill no inventa importes: si no das presupuesto, lo deja como pendiente."
  - p: "¿En qué se diferencia de la skill de encuesta a clientes?"
    r: "La de encuesta diseña el cuestionario y lee los resultados. Esta escribe los emails que consiguen que la gente responda: a quién se pide, quién firma, qué ve cada segmento y qué se le dice después."
---

Esta skill escribe el email para pedir feedback a clientes y el resto de la secuencia: invitación, recordatorio y agradecimiento, para una encuesta o una entrevista. A diferencia de una plantilla genérica, adapta cada email al segmento (cliente reciente, en riesgo, perdido o lead que no compró) y decide qué preguntas ve cada uno, quién firma y qué incentivo tiene sentido.

Compensa cuando vas a pedir opinión a una parte de tu cartera para tomar una decisión concreta, como cambiar el onboarding, entender por qué no renuevan o probar un precio, y necesitas respuestas suficientes de cada grupo para que la decisión se sostenga.

## Para qué sirve

Pedir feedback parece fácil y casi siempre se hace igual: un email a toda la base con "tu opinión nos importa", un enlace a una encuesta de veinte preguntas y la promesa de que solo lleva dos minutos. Responden pocos, sobre todo los muy contentos y los muy enfadados, y al analizar se descubre que la mitad de las preguntas no aplicaban a quien las contestó.

Los fallos típicos son siempre los mismos:

- La misma encuesta para todos, con preguntas sobre el producto a quien nunca lo compró.
- Preguntas cuya respuesta ya está en el CRM, como el plan, el sector o la antigüedad, que alargan la encuesta sin aportar nada.
- Un remitente genérico, de modo que las respuestas al email no las lee nadie.
- Encuestas que llegan a clientes con una incidencia abierta o en plena negociación de renovación.
- Ningún email de cierre: nadie cuenta qué se hizo con las respuestas, y la siguiente encuesta tiene menos participación.

Con un prompt suelto sale una invitación correcta y genérica. Lo que falta es todo lo que va antes de redactar.

## Cómo trabaja

La skill empieza por fijar la petición en una frase: qué se pide, cuánto tiempo cuesta y qué gana quien responde. Si eso no está claro, el email no puede estarlo. Con esa frase elige el formato: encuesta cuando hace falta contar, entrevista cuando hace falta entender el porqué o la base es pequeña, y una mezcla de las dos cuando sirven ambas cosas.

Después segmenta a los destinatarios por su relación con la empresa y filtra las preguntas de cada grupo. Quita las que ya se pueden cruzar con el CRM y excluye a quien no debe recibir la petición en ese momento. Solo entonces elige remitente e incentivo, porque los dos dependen del segmento: no firma lo mismo un gestor de cuenta para un cliente activo que una directora para un cliente perdido.

La redacción va al final. La invitación sigue un orden fijo (por qué tú, qué te pido, cuánto tarda, para qué, plazo) con tres asuntos por segmento. El recordatorio sale una sola vez y con un ángulo nuevo. El agradecimiento se divide en dos: uno inmediato al responder y otro de cierre que cuenta qué ha cambiado. Hay también una regla de escalado para que una respuesta muy negativa llegue al gestor de la cuenta y no reciba un "gracias" automático.

Si quieres empezar por el cuestionario, la skill de [encuesta a clientes y lectura de resultados](/skills/encuesta-clientes-b2b-diseno) lo diseña; si lo que vas a hacer son entrevistas, el [guion de entrevistas a clientes](/skills/guion-entrevista-clientes) prepara la conversación que esta skill consigue agendar.

## Un ejemplo

```text
Usa la skill de emails para pedir feedback y encuestas.

Queremos entender por qué los clientes que llevan menos de
seis meses usan poco el módulo de informes. La decisión es si
rehacemos el onboarding de ese módulo o lo sacamos del plan básico.

Formato: encuesta corta y, al final, invitación a una llamada
de 30 minutos.

Segmentos: 120 clientes con menos de 6 meses, 300 clientes
antiguos y 60 clientes que se dieron de baja este año.

Adjunto las 9 preguntas que tenemos. En el CRM tenemos plan,
sector, fecha de alta y uso del módulo. Firma la responsable de
producto. Presupuesto para incentivo solo en las entrevistas.
Usamos Typeform y HubSpot.
```

Devuelve la petición resumida con la duración estimada, una tabla con los tres segmentos (si se invita a cada uno, qué preguntas ve, cuáles se quitan porque ya están en el CRM, quién firma y qué incentivo lleva), el calendario de envíos con sus condiciones de salida y los emails escritos para cada segmento. También incluye las reglas de supresión y escalado y la lista de supuestos y comprobaciones pendientes en tus herramientas. Si la encuesta se alarga demasiado, lo dice y propone qué recortar antes de escribir nada.

## Cuándo no usarla

No diseña el cuestionario completo ni analiza las respuestas. Para leer lo que sale de las entrevistas está el [análisis de entrevistas de clientes](/skills/analisis-entrevistas-clientes).

No sirve para pedir reseñas públicas ni testimonios: ahí cambian la petición, la plataforma y lo que se puede ofrecer a cambio.

No es una encuesta en frío a gente que no te conoce ni te ha dado su email. Eso tiene otras reglas legales y de entregabilidad.

Y no sustituye al soporte. Si un cliente tiene un problema abierto, primero se resuelve y luego se le pregunta. La skill te entrega la secuencia y su lógica, pero no puede prometerte un número de respuestas.
