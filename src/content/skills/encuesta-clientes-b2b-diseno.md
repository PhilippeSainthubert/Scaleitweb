---
title: "Cómo hacer una encuesta a clientes B2B: skill de diseño y análisis"
description: "Skill que diseña un cuestionario corto para clientes o leads B2B según tu objetivo y convierte el export de respuestas en segmentos y conclusiones."
nombre: "Encuesta a clientes y lectura de resultados"
tema: estrategia
pubDate: 2026-12-13
necesita:
  - "Qué vendes y a quién"
  - "El objetivo y la decisión que depende de la encuesta"
  - "A quién va y cuántos contactos hay"
  - "Tu herramienta de encuestas y el canal de envío"
  - "Para el análisis: el export de respuestas en CSV"
  - "Opcional: atributos del CRM de cada contacto"
entrega: "Un cuestionario de 5 a 10 preguntas ligadas a decisiones, con invitación y plan de envío. Con el export, un análisis con base, segmentos, temas de las abiertas y conclusiones con su nivel de confianza."
herramientas: ["Google Forms", "Typeform", "Export CSV de respuestas", "CRM"]
preguntas:
  - p: "¿Cuántas preguntas debe tener una encuesta a clientes B2B?"
    r: "La skill trabaja con entre 5 y 10 preguntas que se contesten en unos cinco minutos, con dos abiertas obligatorias como mucho. Cada pregunta tiene que alimentar una decisión concreta; si no, se quita."
  - p: "¿Cuántas respuestas hacen falta para sacar conclusiones?"
    r: "Depende de lo que quieras afirmar. La skill solo da como hallazgo una diferencia entre segmentos cuando cada grupo tiene al menos 30 respuestas; por debajo lo trata como indicio, y con menos de 10 da recuentos en lugar de porcentajes."
  - p: "¿Es mejor una encuesta anónima o identificada?"
    r: "Identificada te deja cruzar las respuestas con el CRM y preguntar menos, anónima puede dar respuestas más francas. Lo que no se puede es prometer anonimato y luego cruzar los datos: la skill te obliga a decidirlo antes de escribir la invitación."
  - p: "¿Sirve para hacer una encuesta NPS?"
    r: "Sí, puede incluir la pregunta NPS con su abierta de por qué y calcularla. Pero la skill parte de un objetivo y avisa de que con bases pequeñas el NPS oscila mucho de un envío a otro."
---

Para hacer una encuesta a clientes B2B que sirva, empieza por la decisión que quieres tomar con las respuestas y escribe solo las preguntas que la alimentan. Esta skill hace eso: convierte tu objetivo en un cuestionario corto para clientes o leads, prepara la invitación y el plan de envío, y cuando vuelves con el export de Google Forms, Typeform o la herramienta que uses, lo lee por segmentos y te devuelve conclusiones con su base y su nivel de confianza. Compensa cuando tienes una duda concreta (por qué te eligen, por qué se van, qué mejora priorizar, por qué un lead no compró) y suficientes contactos como para que una encuesta tenga sentido.

## Para qué sirve

En B2B las encuestas fallan por motivos que se repiten. Se intenta preguntar todo a la vez, satisfacción, roadmap, precio y testimonio, y sale un formulario de veinte preguntas que contesta poca gente. Las preguntas piden intenciones ("¿usarías esta función?") en lugar de hechos, llevan la respuesta dentro o juntan dos ideas en una. Y la base es pequeña por naturaleza: unos cientos de clientes, a veces varias personas de la misma empresa, así que un par de cuentas muy activas pueden inclinar el resultado entero.

El análisis también suele torcerse. Alguien abre la hoja, mira las medias, lee las abiertas por encima y se queda con las tres frases que confirman lo que ya pensaba. Si pegas el CSV a un asistente con un prompt suelto, te devuelve porcentajes sin base, diferencias entre segmentos de seis respuestas presentadas como tendencias y citas que no siempre están en el export.

## Cómo trabaja

La skill tiene dos fases que puedes usar por separado.

En el diseño, primero traduce tu objetivo en decisiones del tipo "si sale X, haremos Y", porque sin eso no hay forma de saber qué pregunta sobra. Después estima cuántas respuestas puedes esperar con tu lista, y con esa cifra decide hasta dónde se podrá segmentar: no tiene sentido diseñar cruces por sector si vas a recibir cuarenta respuestas. Solo entonces escribe el cuestionario, con reglas de redacción explícitas, el perfil al final y lo que ya está en el CRM sin preguntar. Cierra con el email de invitación, un recordatorio, una prueba piloto con pocas personas y el plan de análisis por escrito antes de tener un solo dato.

En el análisis, limpia el export (pruebas, duplicados, respuestas sospechosas), calcula la base real y compara quién contestó con quién recibió la encuesta para detectar sesgos. Luego da los resultados por pregunta, cruza los segmentos previstos y codifica las abiertas con un libro de temas con definición y cita literal. Las conclusiones van una por decisión, separando lo que dicen los datos de la interpretación.

## Un ejemplo

```text
Usa la skill de encuesta a clientes. Vendemos un software de
planificación de rutas a empresas de distribución. Queremos decidir
qué priorizar el próximo semestre: integración con ERP o app para
conductores. La encuesta va a clientes activos, unos 300 contactos
de 120 empresas. Usamos Typeform y enviamos desde nuestra herramienta
de email. En el CRM tenemos sector, número de vehículos y plan.
```

Con esto devuelve la tabla de decisiones, la base esperada con las tasas de respuesta marcadas como supuestos, el cuestionario con el texto exacto de cada pregunta y la decisión a la que responde, la invitación y el recordatorio, y lo que tienes que comprobar en tu herramienta antes de enviar. Cuando vuelvas con el CSV, entrega la ficha de la base, los resultados por pregunta, los cruces por tamaño de flota y plan con su base por celda, los temas de las abiertas con citas, y una tabla de conclusiones con su confianza y su acción.

Si las respuestas abiertas te dan buen material, el lenguaje literal de tus clientes se puede llevar a la web con [copy a partir de la voz del cliente](/skills/copy-desde-voz-de-cliente).

## Cuándo no usarla

Si tienes pocos clientes o lo que quieres es entender el porqué con detalle, una encuesta se queda corta: unas pocas conversaciones dan más, y para eso está el [guion de entrevistas a clientes](/skills/guion-entrevista-clientes). Tampoco sirve para fijar precios: medir disposición a pagar pide un método propio, el del [test de sensibilidad al precio](/skills/test-sensibilidad-precio).

No sustituye a una encuesta en la web para entender por qué una página no convierte, ni mide de qué canal llegan tus leads. Y ten presente que quien contesta no representa a toda tu base: la skill lo señala, pero no puede corregirlo. Los resultados orientan decisiones, no garantizan que la mejora elegida vaya a funcionar.
