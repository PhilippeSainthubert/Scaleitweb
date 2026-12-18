---
title: "Analizar comentarios de una publicación de Instagram con IA: skill"
description: "Skill que analiza los comentarios de una publicación patrocinada con un creador y saca dudas, objeciones, respuestas y cambios para el próximo guion."
nombre: "Análisis de comentarios de una publicación"
tema: influencers
pubDate: 2026-12-18
necesita:
  - "Los comentarios en CSV o copiados de la publicación"
  - "El pie y el guion o la transcripción del vídeo"
  - "El brief con el mensaje que tenía que quedar"
  - "Qué vendes, a quién y qué datos se pueden dar en público"
  - "Quién puede responder: el creador, la marca o los dos"
entrega: "Un informe con el volumen de comentarios útiles, los temas recurrentes con citas literales, qué parte del mensaje llegó y cuál se entendió mal, una tabla de respuestas priorizadas y los cambios para el siguiente guion con su evidencia."
herramientas: ["Instagram", "TikTok", "LinkedIn", "YouTube", "CSV"]
preguntas:
  - p: "¿Cuántos comentarios hacen falta para que el análisis sirva?"
    r: "La skill trabaja con los que haya, pero por debajo de unos 30 comentarios útiles avisa de que la lectura es orientativa. Con pocos comentarios, lo más valioso suele ser detectar malentendidos concretos, no medir el tono general."
  - p: "¿Puedo pegar los comentarios copiados a mano en vez de un export?"
    r: "Sí. Lo único que cambia es que la skill te preguntará si están todos o solo los que la plataforma enseñaba, porque el orden por relevancia y los comentarios ocultos hacen que una copia parcial no sea una muestra neutra."
  - p: "¿Los comentarios dicen si la campaña ha funcionado?"
    r: "No. Dicen qué entendió la gente y qué le frena, que es oro para el siguiente guion, pero un hilo lleno de interés no es pipeline. El resultado se mide con enlaces, códigos y el CRM."
  - p: "¿Quién debería responder los comentarios, la marca o el creador?"
    r: "Depende de lo que hayáis pactado. Lo habitual es que el creador conteste en su tono y la marca entre solo en lo técnico o comercial. La skill indica en cada respuesta quién debería darla."
---

Esta skill analiza los comentarios de una publicación patrocinada con un creador en Instagram, TikTok, LinkedIn o YouTube, a partir de un export en CSV o de los comentarios copiados. Para analizar comentarios de una publicación de Instagram con IA sin quedarte en "el sentimiento es positivo", separa el ruido, clasifica cada comentario por tema, tipo y sentimiento, agrupa las dudas y objeciones que se repiten y te devuelve respuestas listas para publicar y cambios concretos para el siguiente guion.

Compensa en los días siguientes a una colaboración, cuando el hilo todavía está vivo y quedan preguntas sin contestar, y antes de grabar la segunda pieza con el mismo creador.

## Para qué sirve

Los comentarios de una publicación patrocinada son la única reacción sin filtrar que vas a tener de la audiencia del creador. Ahí aparece lo que el guion no explicó, la objeción que nadie en la marca había previsto y la persona que pregunta el precio y se queda sin respuesta.

A mano se suele fallar en tres cosas. Se lee el hilo por encima y se recuerdan los dos comentarios más llamativos, no los que más se repiten. Se cuenta como apoyo a la marca lo que en realidad es cariño al creador ("qué bien explicas siempre"). Y las dudas se contestan una a una sin que nadie las agrupe, así que el siguiente guion repite el mismo hueco.

Con un prompt suelto el problema es otro: el asistente te devuelve porcentajes de positivo y negativo que no sirven para decidir nada, interpreta la ironía como elogio y propone respuestas que prometen cosas que el producto no hace.

## Cómo trabaja

Primero limpia: separa respuestas del creador y de la marca, duplicados, spam y menciones a amigos, y te da la base real de comentarios útiles y autores distintos. Sin ese número no se sabe cuánto pesa cada conclusión.

Después decide de qué habla cada comentario (producto, creador, tema del vídeo o el hecho de que sea publicidad) y solo entonces le pone tipo y sentimiento. Ese orden evita el error más común, que es mezclar la simpatía por el creador con el interés por el producto. Los tipos son interés de compra, duda, objeción, experiencia de cliente y rechazo al formato, y lo ambiguo se queda como ambiguo.

Con eso agrupa los temas. Un tema cuenta como recurrente cuando lo plantean varios autores distintos o cuando un comentario sobre él acumula muchos más likes que el resto. Cada tema va con una cita literal y con la diferencia entre duda, que se arregla explicando mejor, y objeción, que pide prueba o cambiar el enfoque.

Luego contrasta con el brief: qué parte del mensaje repite la gente con sus palabras y qué se entendió mal, con la frase del guion que lo provoca. Aquí también salen las alertas, como afirmaciones del creador que nadie puede respaldar o comentarios que preguntan si aquello era publicidad.

Al final escribe las respuestas por prioridad, empezando por quien muestra interés de compra, y traduce los temas en como mucho cinco cambios para el siguiente guion, cada uno con su evidencia. Si el hilo se ha torcido de verdad, no propone respuestas sueltas y recomienda activar vuestro [plan de crisis con el creador](/skills/gestion-crisis-influencer).

## Un ejemplo

```text
Usa la skill de análisis de comentarios de una publicación.

Te pego los comentarios de un reel patrocinado en Instagram,
copiados a mano, y la transcripción del vídeo. El creador habla
de gestión de equipos comerciales y el reel presentaba nuestra
herramienta de previsión de ventas para pymes. El brief pedía que
quedara claro que se conecta con el CRM que ya usan y que se
puede probar gratis. Puede responder el creador y también nuestra
cuenta. Te paso abajo la ficha de producto con precios públicos.
```

Lo que devuelve es una lectura rápida de cinco líneas, una tabla de volumen con comentarios útiles, ruido y reparto por tipo, una tabla de temas con autores, likes y cita literal, el contraste con el brief señalando las frases del guion que se entendieron mal, una tabla de respuestas con prioridad y quién las da, los cambios para el siguiente guion y las alertas. Lo que no sale de la ficha de producto aparece como dato a confirmar en lugar de inventado.

Si además quieres saber qué negocio trajo esa publicación, eso ya no sale de los comentarios: toca [medir la campaña con creadores hasta la oportunidad](/blog/medir-campana-con-creadores).

## Cuándo no usarla

No sirve para saber si la audiencia del creador es real. Comentarios genéricos repetidos pueden ser una pista, pero para eso está la [auditoría de audiencia falsa de un perfil](/skills/auditoria-audiencia-falsa-influencer), que se hace antes de pagar.

Tampoco tiene sentido con una publicación de una docena de comentarios, casi todos emojis: el análisis te dirá que no hay base y poco más. En ese caso lo útil es preguntar a quien hizo clic o a quien entró como lead.

Y no sustituye a una revisión legal. Si la skill marca una alerta de cumplimiento o una afirmación sin respaldo, la decisión de corregirla o retirar la publicación la toma alguien de tu equipo con el contrato y la normativa delante.
