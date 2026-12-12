---
title: "FAQ optimizada para IA: skill que revisa la tuya con dudas reales"
description: "Skill que cruza las FAQ publicadas en tu web con tickets, llamadas y chats, marca qué dudas faltan o fallan y reescribe las entradas para la IA."
nombre: "Revisión de FAQ con preguntas conversacionales"
tema: geo
pubDate: 2026-12-12
necesita:
  - "Las FAQ publicadas, con la URL de cada una"
  - "Tickets de soporte, notas de llamadas o chats"
  - "Qué vende la empresa, a quién y dónde"
  - "Precios, plazos, requisitos e integraciones vigentes"
entrega: "Una matriz que cruza tus FAQ publicadas con las dudas reales de los clientes, la acción para cada entrada (mantener, reescribir, fusionar o eliminar) y el texto nuevo de las que fallan y de los huecos."
herramientas: ["Tickets de soporte", "Notas de llamadas", "Chat de la web", "CMS"]
preguntas:
  - p: "¿En qué se diferencia de crear el bloque de FAQ de una página?"
    r: "Esta skill parte de lo que ya tienes publicado en toda la web y lo mide contra las dudas reales: qué está cubierto, qué a medias, qué contradice tus datos y qué sobra. Si aún no tienes FAQ, lo que necesitas es crearlas, y para eso está la skill de FAQ y schema desde consultas reales."
  - p: "¿En qué se diferencia una FAQ para IA de una FAQ normal?"
    r: "En la pregunta y en la respuesta. La pregunta incluye la situación de quien pregunta, como se la haría a un asistente, y la respuesta se entiende sola: nombra la empresa, responde en la primera frase y dice en qué casos no aplica."
  - p: "¿Garantiza que ChatGPT o Perplexity citen mis respuestas?"
    r: "No, y nadie puede garantizarlo. Lo que hace es dejar cada respuesta en un formato que se puede citar sin perder el sentido y sin datos inventados, que es la parte que depende de ti."
  - p: "¿Puedo pasarle tickets con datos de clientes?"
    r: "Mejor anonimízalos antes. La skill pide que quites nombres y emails, y tiene como regla no copiar datos personales ni nombres de clientes a las preguntas o respuestas."
---

Esta skill revisa la FAQ que ya tienes publicada para dejarla optimizada para IA: cruza todas tus entradas de preguntas frecuentes, de la página de producto al centro de ayuda, con lo que de verdad te preguntan los clientes en tickets, llamadas y chats. Te dice qué dudas están bien respondidas, cuáles a medias, cuáles contradicen tus datos actuales y cuáles faltan, y reescribe las que fallan con el fraseo largo y en primera persona que usa la gente cuando pregunta a un asistente.

Compensa cuando la web lleva años acumulando FAQ añadidas a mano y tu equipo de ventas o de soporte sigue repitiendo explicaciones que, en teoría, ya están publicadas.

## Para qué sirve

La gente no pregunta a un asistente de IA como busca en Google. No escribe "precio software facturación", escribe "tengo una asesoría de ocho personas y usamos A3, ¿me compensa cambiar o es para empresas más grandes?". La pregunta trae su situación dentro, y la respuesta útil depende de esa situación.

Las preguntas frecuentes de casi todas las webs B2B están escritas al revés: preguntas cortas y cómodas que nadie hizo ("¿Qué es X?", "¿Por qué elegirnos?") y respuestas que hablan de "nosotros" y "nuestra solución". Además se repiten entre páginas con datos distintos, porque cada una se escribió en un momento diferente. Si alguien copia una de esas respuestas fuera de la página, no se sabe ni de qué empresa habla, y puede que el plazo que da ya no sea el actual.

Revisarlo a mano es lento y se queda en lo superficial: se corrigen erratas y se añaden dos preguntas más. Con un prompt suelto pasa otra cosa: el asistente reescribe todo con buena redacción, pero no sabe qué dudas reales quedan sin responder, aplana los matices y rellena los datos que no le diste. El criterio de fondo para que una respuesta sea citable es el mismo que explicamos en [cómo escribir contenido que la IA pueda citar](/blog/escribir-para-que-la-ia-te-cite).

## Cómo trabaja

Primero hace inventario de todo lo publicado, con la URL de cada entrada, y marca las que repiten la misma pregunta en varias páginas. Después extrae las dudas reales del material tal como las formuló el cliente, las desmonta en situación, restricción, duda de fondo y decisión que desbloquea, y las agrupa sin aplanar: si el contexto cambia la respuesta, son dos preguntas; si solo cambia el fraseo, es una con variantes.

Con los dos lados listos, cruza: cada grupo de dudas reales queda como cubierto, parcial, contradicho o no cubierto, y cada entrada publicada sin pregunta real detrás queda como huérfana. Luego pasa cada entrada por cinco criterios (situación dentro de la pregunta, primera frase que responde, sujeto explícito, límites a la vista y lectura aislada) y decide si se mantiene, se reescribe, se fusiona o se elimina.

Solo al final reescribe las que fallan y cubre los huecos, busca contradicciones entre todas las respuestas y deja cada pregunta en un solo sitio. Lo que falta queda marcado como pendiente, y nada se elimina sin que lo decidas tú.

El orden importa porque reescribir antes de cruzar produce respuestas bonitas a preguntas que nadie hace, mientras las que bloquean una compra siguen sin respuesta.

## Un ejemplo

```text
Usa la skill de revisión de FAQ con preguntas conversacionales.

Vendemos un software de control horario para pymes en España.
Te pego las FAQ de la página de producto, de precios y del
centro de ayuda, con la URL de cada una. Debajo, 40 tickets
de soporte de los últimos tres meses, ya anonimizados, y las
notas de 15 llamadas comerciales.

Datos vigentes: tenemos un plan por usuario y mes con precio
público, integración nativa con dos programas de nóminas,
alta en 48 horas y sin permanencia.
```

Lo que devuelve es la matriz de cobertura con el estado de cada grupo de dudas y la entrada que lo cubre; el diagnóstico de cada entrada publicada con los cinco criterios y su acción; las reescrituras con la versión actual y la nueva; las entradas nuevas para los huecos; lo que propone eliminar o fusionar; los datos pendientes (por ejemplo, qué pasa con los programas de nóminas sin integración nativa) y las contradicciones entre páginas.

## Cuándo no usarla

Si todavía no tienes FAQ publicadas, no hay nada que revisar: para crear el bloque de una página desde las consultas de Search Console y las notas de ventas, con su marcado, usa la skill de [FAQ y schema desde consultas reales](/skills/faq-schema-desde-consultas). Si no tienes preguntas reales, no hay contra qué medir la cobertura. Si el objetivo es alimentar un chatbot interno y no la web, encaja mejor la [base de conocimiento lista para un agente](/skills/base-de-conocimiento-para-agente). Y si dentro de la empresa no hay acuerdo sobre precios o plazos, la skill te señalará dónde se contradicen las páginas, pero esa decisión la tiene que tomar alguien antes de publicar.
