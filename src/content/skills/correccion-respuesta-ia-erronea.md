---
title: "ChatGPT dice cosas falsas de mi empresa: skill para corregirlo"
description: "Skill que rastrea de dónde sale un dato falso que da ChatGPT o Perplexity sobre tu empresa y prepara el plan para corregirlo en su origen."
nombre: "Corrección de una respuesta falsa de IA"
tema: geo
pubDate: 2026-12-11
necesita:
  - "La respuesta errónea copiada literal, con asistente, fecha y pregunta"
  - "El dato correcto de cada afirmación y dónde está publicado"
  - "Nombre, dominio, razón social y nombres anteriores"
  - "Las fuentes que citó el asistente, si mostró alguna"
entrega: "La tabla de afirmaciones falsas con su origen probable y su gravedad, y el plan de corrección: páginas propias a actualizar, contenido a publicar, mensajes para pedir cambios a terceros y el comentario de feedback para cada asistente."
herramientas: ["ChatGPT", "Perplexity", "Gemini", "Web propia", "Formularios de feedback de los asistentes"]
preguntas:
  - p: "¿Puedo pedirle a ChatGPT que corrija lo que dice de mi empresa?"
    r: "Puedes valorar la respuesta y dejar un comentario con el dato correcto, pero eso no garantiza el cambio ni tiene plazo conocido. Lo que sí está en tu mano es corregir las fuentes de donde sale el error, que es lo que leen los asistentes cuando buscan en la web."
  - p: "¿Cuánto tarda la IA en dejar de decir algo falso?"
    r: "No hay un plazo fiable. Las respuestas que se apoyan en búsqueda web pueden cambiar cuando cambian las fuentes; lo que el modelo aprendió en su entrenamiento no cambia hasta una versión nueva. Por eso la skill fija recomprobaciones en lugar de prometer fechas."
  - p: "¿Y si el error no aparece en ninguna web?"
    r: "Suele ser un hueco: no hay ninguna fuente clara con el dato correcto y el modelo rellena con lo que le parece probable. La corrección pasa por publicar ese dato de forma explícita en tu web y en tus perfiles."
---

Si ChatGPT dice cosas falsas de tu empresa, lo útil no es discutir con el chat sino encontrar de dónde sale el error y corregirlo allí. Esta skill coge la respuesta errónea, la parte en afirmaciones, comprueba si el fallo se repite, rastrea la fuente probable de cada dato falso y te devuelve el plan de corrección: qué páginas tuyas actualizar, qué contenido publicar, a quién pedir cambios fuera y qué comentario dejar en cada asistente.

Compensa cuando un cliente, un candidato o alguien de tu equipo te enseña una respuesta de ChatGPT, Perplexity o Gemini con un precio viejo, una sede que ya no es, un servicio que no ofreces o, directamente, los datos de otra empresa con tu nombre.

## Para qué sirve

El problema es concreto: un asistente repite algo falso sobre ti y no sabes por qué. Lo habitual a mano es corregir en el propio chat ("no, el precio es otro"), ver que en esa conversación lo acepta y dar el asunto por cerrado. No lo está: esa corrección no cambia lo que verá la siguiente persona que pregunte.

Otros fallos típicos:

- Se corrige la frase que molestó y no las otras dos falsas de la misma respuesta, que suelen compartir origen.
- Se da por hecho que "la IA se lo ha inventado" cuando el dato está en una página de precios de hace tres años que sigue indexada en tu propio dominio.
- Se pide la corrección a un directorio que solo copió el dato de otro, y el error vuelve.
- Se toma una respuesta aislada como si fuera lo que el asistente dice siempre.

Con un prompt suelto, el asistente tiende a decirte qué fuentes "probablemente" usó el modelo sin haberlas abierto. La skill obliga a marcar cada origen como comprobado, probable o suposición.

## Cómo trabaja

El orden va de lo barato a lo caro y de lo que controlas a lo que no.

Primero descompone la respuesta en afirmaciones sueltas y les pone estado y gravedad: no es lo mismo un año de fundación mal que decir que no trabajas con un sector al que vendes.

Después te pide reproducir el error con la misma pregunta y dos variantes, en varios intentos y, si el asistente lo permite, con y sin búsqueda web. Eso separa un error estable de uno ocasional, y uno que viene del entrenamiento del modelo de otro que viene de lo que lee en internet.

Luego rastrea la fuente: los enlaces que citó el asistente, tu propia web (incluidos PDFs y páginas olvidadas), la frase exacta del error, perfiles y directorios, y posibles empresas homónimas. Cada error queda clasificado como fuente propia desactualizada, fuente de terceros, eco copiado de un original, confusión de entidad, hueco de información o invención sin fuente.

Con eso arma el plan: primero lo que arreglas tú en tu web, después lo que pides a terceros con el mensaje ya redactado, y por último el feedback en los asistentes, que es lo que menos depende de ti. Cierra con fechas de recomprobación.

Si quieres profundizar en por qué la estructura de tus páginas influye en lo que repiten los modelos, está explicado en [cómo escribir contenido que la IA pueda citar](/blog/escribir-para-que-la-ia-te-cite).

## Un ejemplo

```text
Usa la skill de corrección de una respuesta falsa de IA.

Le preguntamos a ChatGPT "¿cuánto cuesta Ejemplo y qué hace?"
y respondió esto (pego la respuesta). Dice que el plan básico
cuesta 29 euros al mes y que tenemos oficina en Sevilla. El precio
actual es 59 euros desde enero y nunca hemos estado en Sevilla.

Dominio ejemplo.com, razón social Ejemplo Software S.L. Hasta 2023
nos llamábamos Gestiona. Perplexity citó dos enlaces, te los pego.
```

Lo que devuelve es una tabla con cada afirmación de la respuesta, su estado y su origen probable (por ejemplo, una página de precios antigua aún indexada, o una empresa con nombre parecido en otra ciudad), el registro de pruebas para comprobar si el error se repite, el plan de corrección con los textos a publicar y los mensajes a enviar, el comentario para el feedback de cada asistente y cuándo volver a mirar.

## Cuándo no usarla

No sirve para medir si los asistentes te mencionan ni con qué frecuencia. Para eso está la [auditoría de menciones de marca en IA](/skills/auditoria-menciones-ia-marca).

Si lo que tienes no es un error concreto sino la sospecha de que tus datos están desordenados por internet, empieza por la [auditoría de consistencia de la entidad](/skills/auditoria-consistencia-entidad), que barre todos los sitios donde apareces.

Tampoco garantiza que el asistente cambie su respuesta, ni en qué plazo. Hace todo lo que depende de ti y te dice lo que no.

Y si el error tiene consecuencias legales, como una acusación falsa o datos personales de alguien, la skill solo te recomienda revisar las vías legales y de privacidad del proveedor y consultar con un abogado, que es quien decide qué hacer.
