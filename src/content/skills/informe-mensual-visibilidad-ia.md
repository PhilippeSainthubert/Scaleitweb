---
title: "Informe de visibilidad en IA: plantilla mensual en una skill"
description: "Skill que convierte tu panel de preguntas a la IA y el tráfico de asistentes en un informe mensual de una página, con causas y tres acciones."
nombre: "Informe mensual de visibilidad en IA"
tema: geo
pubDate: 2026-12-12
necesita:
  - "Mes que se informa y quién lo lee"
  - "Resultados del panel de preguntas del mes y de los anteriores"
  - "Tráfico desde asistentes de IA en GA4"
  - "Competidores que sigues y términos de marca"
  - "Cambios del mes y leads del CRM, si los hay"
entrega: "Un informe de una página con tabla de métricas contra el mes anterior, lectura de cambio o ruido, hasta tres cambios con su causa etiquetada y tres acciones para el mes siguiente. Incluye un anexo para el equipo con preguntas ganadas, perdidas y datos pendientes."
herramientas: ["hoja de cálculo", "Google Analytics 4", "Search Console"]
preguntas:
  - p: "¿Qué métricas debe tener un informe de visibilidad en IA?"
    r: "Tasa de mención, tasa de cita del dominio, posición cuando apareces, cuota frente a competidores y el tráfico y los leads que llegan desde asistentes. Cada una comparada con el mes anterior y con una lectura de si el cambio es real o ruido."
  - p: "¿Por qué mis resultados en ChatGPT cambian de un día para otro?"
    r: "Porque las respuestas de los asistentes varían entre ejecuciones aunque la pregunta sea la misma. Por eso la skill no da por buena una variación pequeña y exige que se repita o que supere la oscilación habitual antes de contarla como cambio."
  - p: "¿La skill pregunta ella misma a ChatGPT o Perplexity?"
    r: "No. Trabaja con los resultados del panel que tú le pases, para que el método sea el mismo cada mes. Si se lo pides y tu asistente puede buscar, puede hacer consultas extra, pero las presenta aparte."
---

Un informe de visibilidad en IA cuenta cada mes si ChatGPT, Perplexity, Gemini o Copilot mencionan tu marca, si citan tu web y cuánto tráfico llega desde ahí. Esta skill toma los resultados de tu panel de preguntas y los datos de GA4 y te devuelve esa plantilla ya rellena: una página con las métricas, qué ha cambiado de verdad, por qué probablemente, y tres acciones para el mes siguiente.

Compensa cuando ya mides tu presencia en IA pero el informe se queda en una hoja con porcentajes que suben y bajan sin explicación, o cuando dirección pregunta "¿y esto del GEO está funcionando?" y la respuesta depende de quién haya hecho las preguntas ese mes.

## Para qué sirve

Medir la visibilidad en IA es la parte fácil. Lo difícil es contarla bien, porque las respuestas de los asistentes no son estables: la misma pregunta da respuestas distintas en dos ejecuciones. Un informe hecho a mano suele confundir ese vaivén con resultados y celebra una subida de cinco puntos que el mes siguiente desaparece.

Hay otros fallos que se repiten. Se cambian preguntas del panel entre meses y se comparan cifras que no son comparables. Se mezcla aparecer nombrado con que tu página sea la fuente citada, que son cosas distintas. Se suben las menciones en preguntas de marca, donde salir es lo normal, y se presentan como avance. Y cuando algo baja, la explicación por defecto es "habrán cambiado el modelo".

Un prompt suelto lo empeora: describe la tabla en prosa, da causas sin comprobar y cierra con recomendaciones del tipo "crear contenido de calidad que la IA pueda citar". Si quieres entender qué se puede y qué no se puede medir aquí, la guía sobre [cómo medir si la IA te está citando](/blog/medir-si-la-ia-te-cita) es buen punto de partida.

## Cómo trabaja

Va de lo que puede invalidar el informe a lo que decide.

Primero comprueba que el mes es comparable: mismas preguntas, mismos asistentes, mismas condiciones y mismo número de ejecuciones, y que la configuración de GA4 no ha cambiado. Si algo falla, el informe lo dice antes de dar una sola cifra.

Después calcula las métricas por asistente y en total, separando mención de cita y desglosando por etapa de la pregunta, porque salir en una comparativa vale más que salir en una definición. Con eso separa el cambio real del ruido: una variación de pocas preguntas no cuenta salvo que se repita, y con poco tráfico se dan cifras absolutas en vez de porcentajes.

Para lo que sí ha cambiado, recorre las causas de la más barata de comprobar a la más cara: medición, cambios propios, fuentes ajenas nuevas, movimientos de competidores y, al final, cambios del asistente. Cada hipótesis sale etiquetada como confirmada, probable o no comprobable. Las tres acciones del mes siguiente salen de esas hipótesis y de los huecos donde tus competidores aparecen y tú no, y cada una dice qué debería moverse en el próximo informe.

Si todavía no tienes el panel, monta primero el [set de prompts para medir visibilidad en IA](/skills/set-prompts-seguimiento-geo); y si el tráfico de asistentes no está bien separado en GA4, conviene resolver esa medición antes de pedir el primer informe.

## Un ejemplo

```text
Usa la skill de informe mensual de visibilidad en IA.

Mes: noviembre. Lo lee el director de marketing y lo presenta
al comité.

Adjunto la hoja del panel: 50 preguntas, pasadas en ChatGPT,
Perplexity y Gemini, con mención, posición, enlace, competidores
y fuentes citadas. Tiene octubre y septiembre en otras pestañas.
Este mes añadimos 5 preguntas nuevas de comparativa.

También el export de GA4 con sesiones y formularios desde
asistentes de IA por página de destino, de agosto a noviembre.

Competidores: tres, con sus nombres en la hoja.
Cambios del mes: reescribimos la página de precios y salimos
en un comparador de software del sector.
```

Con algo así, la skill avisaría primero de que las cinco preguntas nuevas quedan fuera de la comparación con octubre. Después daría la tabla de métricas con su lectura, comprobaría si el comparador y la página de precios aparecen ya entre las fuentes citadas, etiquetaría cada causa y propondría tres acciones con la pregunta o la fuente concreta que deberían mover. Las preguntas ganadas y perdidas irían al anexo.

## Cuándo no usarla

Sin histórico, la skill solo entrega la línea base del mes, sin variaciones ni causas de cambio. Si ni siquiera tienes un panel fijo de preguntas, lo que necesitas primero es una [auditoría de menciones de marca en IA](/skills/auditoria-menciones-ia-marca). Tampoco es un análisis en profundidad frente a competidores ni un plan de contenidos; señala huecos, pero no los resuelve.

Si el panel cambia mucho cada mes o se pasa con condiciones distintas, el informe dirá sobre todo que los datos no son comparables. Y si tu tráfico desde asistentes es de unas pocas sesiones, la parte de tráfico será casi anecdótica: el peso del informe estará en las menciones y las citas.
