---
title: "Cookies rechazadas y GA4: skill para medir los datos perdidos"
description: "Skill que estima cuántos datos pierde GA4 por las cookies rechazadas, con tu banner y una fuente independiente, y dice cómo leer los informes."
nombre: "Impacto del consentimiento en los datos"
tema: analitica
pubDate: 2026-12-12
necesita:
  - "Periodo cerrado de al menos cuatro semanas"
  - "Informe de la plataforma de consentimiento"
  - "Cómo está montado el banner y el modo de consentimiento"
  - "Usuarios, sesiones, páginas vistas y leads de GA4"
  - "Envíos de formularios del backend o del CRM"
  - "Opcional: logs del servidor o informe de la CDN"
entrega: "Un rango de pérdida de datos por consentimiento separado de los fallos técnicos, los segmentos y canales peor medidos, una guía para leer cada informe y un plan de qué medir desde el servidor."
herramientas: ["GA4", "Plataforma de consentimiento", "Logs del servidor", "CRM"]
preguntas:
  - p: "¿Las cookies rechazadas afectan a GA4?"
    r: "Sí. Según cómo esté configurado el modo de consentimiento, GA4 no recibe datos de quien rechaza o los recibe sin cookies y los completa con modelado. En los dos casos los totales observados quedan por debajo de la realidad, y el reparto por canal puede torcerse."
  - p: "¿La tasa de aceptación del banner es lo que pierdo en GA4?"
    r: "No exactamente. Muchas plataformas calculan la aceptación solo sobre quien interactúa con el banner, cuentan banners y no usuarios, y no recogen bloqueadores ni fallos de etiqueta. Por eso la skill compara GA4 con una fuente que no depende del banner."
  - p: "¿Medir en servidor evita tener que pedir consentimiento?"
    r: "No. Medir en servidor cambia dónde se recogen los datos, no las obligaciones legales: si se tratan datos personales o se identifica al usuario, sigue haciendo falta consentimiento. La skill propone mediciones agregadas y deja la validación a quien lleve privacidad."
---

Las cookies rechazadas afectan a GA4 porque, según cómo esté montado el consentimiento, la herramienta deja de recibir datos de quien dice que no o los recibe incompletos. Esta skill estima cuánto se pierde de verdad cruzando las cifras del banner con GA4 y con una fuente que no depende del consentimiento, como los envíos de formularios del backend o los logs del servidor, y te dice cómo leer los informes con ese hueco a la vista.

Compensa cuando GA4 da bastantes menos leads o usuarios de los que ves en otros sitios, cuando has cambiado el banner y los datos se han movido, o cuando vas a repartir presupuesto entre canales con informes de GA4 y quieres saber cuánto te puedes fiar.

## Para qué sirve

El problema no es solo que falten datos, sino que nadie sabe cuántos ni dónde. Lo habitual es coger la tasa de aceptación que muestra la plataforma de consentimiento y darla por buena como pérdida de GA4. Esa cifra suele estar calculada sobre quien pulsa algún botón, deja fuera a quien se va sin elegir y no dice nada de bloqueadores ni de etiquetas que no cargan.

Hecho a mano o con un prompt suelto, salen dos errores. El primero, atribuir al consentimiento todo lo que falta, porque es la explicación que no se puede comprobar del todo y tapa fallos técnicos que sí se arreglan. El segundo, pensar que la pérdida es igual en todas partes. Si un canal o un tipo de dispositivo consiente menos, GA4 lo infravalora y las decisiones de presupuesto se tuercen sin que nadie lo note.

## Cómo trabaja

Primero fija qué cuenta cada número: sobre qué denominador calcula la plataforma de consentimiento, qué cuenta como parcial y qué hace GA4 con quien rechaza según el modo de consentimiento que tengas. Sin eso, cualquier comparación mezcla cosas distintas.

Después compara GA4 con una fuente independiente en el mismo periodo y la misma zona horaria. Los leads del backend o del CRM son la referencia más sólida; los logs sirven para el tráfico solo si se pueden quitar bien los bots. La cobertura que sale se contrasta con la tasa de consentimiento: si se parecen, el hueco es del banner; si la cobertura es claramente menor, hay algo más, y la skill busca los días o páginas donde se rompe.

Luego mira la pérdida por dispositivo, país, canal y página de entrada para separar los sesgos estables del ruido. Con todo eso escribe reglas de lectura informe a informe y propone qué medir desde el servidor, solo para los huecos encontrados. Si el problema de fondo es que el número de leads de GA4 y el del CRM no cuadran por otras causas, la skill de [cuadre de leads entre GA4 y CRM](/skills/cuadre-ga4-vs-crm) va más a fondo en eso.

El orden importa: medir antes de explicar evita que el consentimiento se lleve la culpa de todo.

## Un ejemplo

```text
Usa la skill de impacto del consentimiento en los datos.

Periodo: del 1 de octubre al 30 de noviembre.
Te pego el informe de la plataforma de consentimiento
(banners mostrados, aceptar, rechazar, parcial, sin
interacción) y el desglose por dispositivo.

GA4: usuarios, sesiones y generate_lead por día, por
canal y por dispositivo. También el export de envíos
de formularios del backend con fecha y URL.

El banner tiene botón de rechazar en la primera capa.
Creo que usamos modo de consentimiento avanzado, pero
no estoy seguro. El 20 de octubre cambiamos de CMP.
```

Devuelve un veredicto corto con la tasa de consentimiento recalculada, la cobertura de GA4 frente al backend y un rango de pérdida. Debajo, las tablas de consentimiento, cobertura y segmentos, una guía de qué informes se pueden leer tal cual y cuáles no, y el plan de medición en servidor con lo que hay que validar con privacidad. En este caso marcaría como pendiente confirmar el modo de consentimiento y avisaría de que no conviene comparar las semanas de antes y después del cambio de CMP.

## Cuándo no usarla

No sirve para diseñar el banner ni para decidir qué es legal en tu caso: eso lo tiene que revisar quien lleve privacidad. Tampoco implementa la medición en servidor; si llegas a la conclusión de que las plataformas de anuncios deben recibir las conversiones desde el CRM, mira [por qué hacen falta las conversiones desde servidor en B2B](/blog/conversiones-desde-servidor-b2b).

Si las conversiones han caído de golpe un día concreto, lo más probable es un fallo técnico y no el consentimiento: empieza por un diagnóstico de caída. Y con muy pocos leads en el periodo, la comparación no da para un rango útil; amplía el periodo o limita la conclusión al tráfico.
