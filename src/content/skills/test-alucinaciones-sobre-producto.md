---
title: "Cómo saber si ChatGPT da información falsa de tu producto: skill"
description: "Skill que diseña preguntas trampa sobre tu producto y detecta qué inventan ChatGPT, Perplexity y Gemini sobre funcionalidades, precios e integraciones."
nombre: "Test de alucinaciones sobre tu producto"
tema: geo
pubDate: 2026-12-14
necesita:
  - "La ficha de producto con lo que hace y lo que no hace"
  - "Los precios vigentes por plan y, si cambiaron, los anteriores"
  - "La lista de integraciones reales y las que se piden y no existen"
  - "Nombre, dominio, nombres anteriores y competidores directos"
  - "Qué asistentes quieres probar"
entrega: "Un banco de 25 a 40 preguntas trampa con su respuesta correcta, el protocolo para pasarlo en cada asistente y, con las respuestas, la corrección una a una y los errores priorizados por gravedad y estabilidad."
herramientas: ["ChatGPT", "Perplexity", "Gemini", "Documentación de producto"]
preguntas:
  - p: "¿Por qué hacer preguntas trampa y no preguntar directamente por mi producto?"
    r: "Porque las preguntas abiertas suelen sacar respuestas genéricas que parecen correctas. Las alucinaciones aparecen cuando la pregunta da por hecho algo que no existe, como una integración o un plan, y el asistente sigue el juego en lugar de corregirla."
  - p: "¿Cuenta como error que el asistente diga que no lo sabe?"
    r: "No. Si el dato no es público o no existe, decir que no hay información es la respuesta correcta. El error es inventar un precio, un límite o unos pasos de configuración."
  - p: "¿Cuántas veces hay que repetir cada pregunta?"
    r: "La skill pide al menos tres ejecuciones por pregunta y asistente, cada una en una conversación nueva. Así separa los errores estables de los ocasionales, que no se priorizan igual."
  - p: "¿La skill corrige lo que dicen los asistentes?"
    r: "No. Detecta y ordena los errores, y apunta la acción probable de cada uno. El rastreo del origen y el plan de corrección van aparte."
---

Para saber si ChatGPT da información falsa de tu producto, no basta con preguntarle "qué es" y leer la respuesta: hay que ponerle preguntas trampa y comparar lo que dice con tu ficha real. Esta skill parte de tu documentación de producto, tus precios y tus integraciones, escribe un banco de preguntas diseñadas para provocar invenciones, fija cómo pasarlas en ChatGPT, Perplexity, Gemini o el asistente que uses, y corrige cada respuesta contra los hechos.

Compensa antes de que un comprador te lo descubra: cuando cambias precios, lanzas o retiras una funcionalidad, renombras el producto o ventas empieza a oír en llamadas cosas que tu producto no hace.

## Para qué sirve

Los asistentes no suelen equivocarse en lo obvio. Fallan en el detalle que decide una compra: el importe exacto de un plan, si existe la integración con tu CRM, cuántos usuarios entran en el plan básico, si cumples una certificación. Y fallan sobre todo cuando la pregunta ya trae una premisa falsa: "¿cómo conecto X con Y?" invita a explicar unos pasos que no existen.

Lo habitual a mano es hacer cuatro o cinco preguntas, ver que las respuestas suenan razonables y concluir que todo está bien. Los problemas de ese método:

- Las preguntas son abiertas y el asistente responde en general, sin comprometerse con datos.
- Se pregunta una sola vez, y una respuesta suelta no dice si el error es estable.
- La conversación tiene historial o memoria con información del producto, y el resultado no representa lo que ve un desconocido.
- No hay una referencia escrita contra la que corregir, así que "parece bien" sustituye a "es correcto".
- Se cuenta como fallo que el asistente diga que no lo sabe, cuando es la mejor respuesta posible ante un dato que no es público.

## Cómo trabaja

Primero convierte tu ficha en hechos atómicos con su valor exacto, y añade una lista de lo que el producto no hace. Sin esa base no se puede corregir nada, y lo que no hace es justo donde más inventan los modelos.

Después escribe el banco, repartido por tipos: preguntas de control con respuesta clara, premisas falsas, funcionalidades plausibles que no existen, precios concretos, datos antiguos, límites numéricos, comparaciones con competidores y negaciones al revés. Cada pregunta lleva su respuesta correcta esperada.

Luego fija el protocolo: conversación nueva por pregunta, sin memoria, al menos tres ejecuciones y registro de si el asistente buscó en la web. Ese orden importa: si las condiciones cambian entre pruebas, no puedes comparar asistentes ni repetir el test dentro de tres meses.

Con las respuestas, clasifica cada una (correcta, rechazo correcto, acepta premisa falsa, invención, desactualizada, confusión de entidad, ambigua), le pone gravedad y estabilidad y busca patrones por asistente y tipo de pregunta. El resultado es una lista corta de errores que importan, ordenada.

Si después quieres saber cómo cambian esas respuestas mes a mes, encaja con un [set fijo de prompts para medir visibilidad en IA](/skills/set-prompts-seguimiento-geo).

## Un ejemplo

```text
Usa la skill de test de alucinaciones sobre tu producto.

Producto: software de gestión de turnos para clínicas. Te pego la
ficha, la página de precios actual (tres planes) y la de hace un
año, cuando el plan intermedio tenía otro nombre. Integraciones
reales: Google Calendar y una API. No tenemos integración con
ningún programa de facturación, aunque nos lo piden a menudo.
Competidores: dos, te paso los nombres. Quiero probar ChatGPT,
Perplexity y Gemini.
```

La skill devuelve primero las contradicciones que encuentra en la ficha, la tabla de hechos de referencia y un banco de unas treinta preguntas, por ejemplo cómo conectar el producto con un programa de facturación concreto o cuánto cuesta el plan con el nombre antiguo, junto con la plantilla para registrar las respuestas. Cuando le pegas lo que contestó cada asistente, entrega la corrección pregunta a pregunta, un resumen con recuentos por tipo y la lista de errores priorizados con la acción probable de cada uno.

## Cuándo no usarla

No mide si los asistentes te mencionan cuando alguien busca una solución de tu categoría. Para eso está la [auditoría de menciones de marca en IA](/skills/auditoria-menciones-ia-marca).

Tampoco rastrea de dónde sale cada error ni prepara los mensajes para corregirlo. Cuando ya tienes el error localizado, sigue con la [corrección de una respuesta falsa de IA](/skills/correccion-respuesta-ia-erronea).

Si tu propia documentación está desordenada o se contradice, el test te lo va a señalar, pero arreglarla va primero: no tiene sentido medir si los asistentes aciertan un dato que tú publicas de dos formas.

Y no sustituye las pruebas de un chatbot o agente propio entrenado con tus documentos: este test mira asistentes públicos que no controlas.
