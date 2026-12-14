---
title: "Analizar una transcripción de llamada de ventas con IA: skill"
description: "Skill que analiza la transcripción de una llamada de ventas: ratio de habla, preguntas que faltaron, señales ignoradas, riesgos y tres mejoras."
nombre: "Análisis de una transcripción de llamada"
tema: ventas
pubDate: 2026-12-14
necesita:
  - "La transcripción completa con hablantes"
  - "Quién es quién y de qué lado está"
  - "Tipo de llamada y qué vendes"
  - "Tu guion de discovery (opcional)"
entrega: "Un análisis de la llamada con el ratio de habla, la cobertura del guion punto a punto, las señales de compra que se dejaron pasar y los momentos de riesgo, todo con su cita, más tres mejoras con la frase alternativa para la próxima."
herramientas: ["Transcripción de la grabación", "Guion de discovery"]
preguntas:
  - p: "¿Qué ratio de habla es el bueno en una llamada de ventas?"
    r: "Depende del tipo de llamada. En discovery conviene que hable más el cliente; en una demo es normal que hable más el vendedor. La skill usa el ratio como pista para encontrar dónde se alargó un monólogo, no como nota."
  - p: "¿Funciona si no tengo guion de discovery?"
    r: "Sí. Sin guion compara la llamada con seis bloques mínimos: situación, problema, impacto, decisión, plazo y alternativas, y lo avisa al principio. Con tu guion el análisis de preguntas que faltaron es mucho más útil."
  - p: "¿Sirve con una transcripción automática que confunde a los hablantes?"
    r: "Sí, pero primero revisa la coherencia de las etiquetas y lista las correcciones. Lo que no puede atribuir con seguridad no lo cita ni lo cuenta en el ratio."
---

Esta skill analiza la transcripción completa de una llamada de ventas con IA y te dice cómo se llevó la conversación: quién habló cuánto, qué preguntas faltaron, qué señales de compra se dejaron pasar y en qué momentos pudo torcerse. Cierra con tres mejoras concretas, cada una anclada a un momento de la llamada y con la frase que podrías decir la próxima vez.

Compensa cuando quieres revisar una llamada importante antes de la siguiente reunión con esa cuenta, cuando haces coaching a alguien del equipo o cuando tú mismo sospechas que una discovery se te fue y no sabes en qué punto.

## Para qué sirve

Escuchar una grabación de 45 minutos para sacar aprendizajes cuesta casi lo mismo que la llamada, y por eso casi nadie lo hace. Cuando se hace, se queda en impresiones: "hablé demasiado", "tendría que haber preguntado por presupuesto". Son ciertas, pero no dicen dónde ni qué decir en su lugar, así que la siguiente llamada sale igual.

Con un prompt suelto del tipo "analiza esta llamada y dime qué mejorar" el resultado suele ser una lista de consejos que valdría para cualquier llamada: escucha activa, preguntas abiertas, cerrar con un siguiente paso. Se mezcla lo que dijo el vendedor con lo que dijo el cliente, se da por confirmado un "sí, bueno" y se cuentan como señales de compra frases que eran pura cortesía.

La skill trabaja al revés: todo lo que afirma lleva cita, cada señal ignorada muestra lo que hizo el vendedor justo después, y una mejora que no se puede anclar a un momento de la transcripción no entra.

## Cómo trabaja

Primero comprueba la transcripción. Las herramientas de grabación confunden hablantes, y si las etiquetas están mal, el ratio y las citas también. Corrige lo evidente, lista los cambios y descarta lo dudoso.

Después mide la estructura: palabras por lado, monólogo más largo, preguntas y cuántas son abiertas, interrupciones. Lo lee según el tipo de llamada, porque una demo y una discovery no se juzgan igual.

Con eso pasa al contenido. Compara lo preguntado con tu [guion de discovery](/skills/guion-discovery-consultivo) y marca cada punto como cubierto, superficial o no preguntado, con la repregunta que faltó. Luego localiza las frases del cliente que indicaban intención y revisa los dos o tres turnos siguientes para ver si el vendedor las recogió. Por último marca los momentos de riesgo: objeciones sin tratar, competidores sin explorar, precio dado demasiado pronto o un cierre sin fecha.

Las tres mejoras llegan al final porque salen de todo lo anterior: se eligen por impacto en el objetivo de la llamada, no por ser las más fáciles de decir.

## Un ejemplo

```text
Usa la skill de análisis de transcripción de llamada.

Es una primera llamada de discovery de 40 minutos. Hablante 1
soy yo (comercial). Hablante 2 es el director financiero de una
empresa de distribución, Hablante 3 su responsable de compras.

Vendemos software de conciliación bancaria para pymes.
El objetivo era conseguir una segunda reunión con el CEO.

Te pego nuestro guion de discovery y debajo la transcripción
con marcas de tiempo.

[guion]
[transcripción]
```

Lo que devuelve es un veredicto de tres líneas, la tabla de ratio de habla por hablante, la cobertura del guion con la cita de cada respuesta y la pregunta para la próxima, las señales de compra ignoradas con lo que hizo el vendedor y lo que podría haber hecho, los momentos de riesgo con su gravedad, lo que funcionó, las tres mejoras con su frase alternativa y los límites del análisis.

## Cuándo no usarla

No es un resumen para el CRM. Si lo que necesitas es dejar constancia de lo hablado y de los próximos pasos, usa [notas de llamada a resumen para CRM](/skills/notas-llamada-a-resumen-crm).

No dice si la oportunidad va a cerrarse ni puntúa al comercial. Analiza una conversación, y una sola llamada no basta para juzgar a nadie.

No funciona bien con notas de memoria: sin transcripción no hay ratio ni citas, y el análisis se queda en las preguntas que faltaron.

Y si quieres analizar llamadas en volumen, de forma automática y con patrones del equipo entero, eso ya es otro proyecto: lo explicamos en [cómo montar un agente de IA para el análisis de llamadas de ventas](/blog/agente-ia-analizar-llamadas-ventas).
