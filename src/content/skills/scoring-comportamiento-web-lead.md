---
title: "Lead scoring por comportamiento web: skill con datos de GA4 y CRM"
description: "Skill que cruza las visitas web de cada lead con su resultado en el CRM, mide qué comportamientos predicen oportunidad y fija puntos y umbrales."
nombre: "Scoring de leads por comportamiento web"
tema: analitica
pubDate: 2026-12-13
necesita:
  - "Export de sesiones o páginas vistas por lead"
  - "Export del CRM con estado final y fecha de oportunidad"
  - "Ciclo de venta aproximado"
  - "Leads que ventas puede trabajar a la semana"
entrega: "Un modelo de puntuación del comportamiento web con la evidencia de cada regla, caducidad, reglas negativas, umbrales simulados contra la capacidad de ventas y la especificación para implementarlo."
herramientas: ["GA4", "CRM", "Hoja de cálculo"]
preguntas:
  - p: "¿Puedo hacer lead scoring por comportamiento web solo con GA4?"
    r: "Solo si tienes un identificador que una cada visitante con su lead en el CRM. Con informes agregados no se puede puntuar a nadie; la skill te dice qué falta para conseguir ese cruce."
  - p: "¿Por qué la skill corta las visitas en la fecha de oportunidad?"
    r: "Porque las visitas que hace un prospecto después de hablar con ventas son consecuencia de la venta, no señal de ella. Si se cuentan, el modelo parece excelente en el histórico y falla en cuanto se pone en marcha."
  - p: "¿Sirve para el perfil del lead, como sector o cargo?"
    r: "No. Esta skill solo puntúa el comportamiento web. Para el eje de perfil y el modelo completo está la skill de lead scoring con datos reales."
  - p: "¿Cada cuánto hay que recalibrar el modelo?"
    r: "La skill fija una revisión periódica y las señales que obligan a adelantarla: un rediseño de la web, una fuente nueva de leads o una caída de precisión en el umbral."
---

Esta skill hace lead scoring por comportamiento web con datos reales: cruza las sesiones y páginas vistas de cada lead con lo que acabó pasando en el CRM y calcula qué visitas predicen de verdad una oportunidad. Devuelve un modelo de puntos con caducidad, reglas negativas y umbrales simulados contra lo que ventas puede atender cada semana.

Compensa cuando ya tienes unos meses de histórico, un identificador que une web y CRM, y un scoring que da puntos por "visitó la página de precios" sin que nadie haya comprobado si eso sirve.

## Para qué sirve

El comportamiento web es la parte del scoring donde más se inventa. Se reparten puntos por visitar precios, por ver un caso o por volver al sitio, porque suena razonable, y el modelo nunca se contrasta con lo que pasó después.

Cuando se hace a mano, los errores son casi siempre los mismos. Se cuentan visitas posteriores a la primera reunión comercial: el prospecto que ya está en negociación entra en precios cinco veces, y el modelo aprende que visitar precios predice oportunidad cuando en realidad es al revés. Se puntúan URLs sueltas con un puñado de visitas detrás. Se suman visitas de candidatos a empleo y de clientes que entran a su área privada como si fueran interés de compra. Y el comportamiento no caduca: alguien que leyó tres artículos hace ocho meses sigue con la misma puntuación.

Un prompt suelto añade otro problema: devuelve una tabla de puntos verosímil sin haber calculado nada. El planteamiento general está en [lead scoring: cómo montarlo sin sobreingeniería](/blog/lead-scoring-sin-sobreingenieria).

## Cómo trabaja

Primero comprueba el cruce: qué porcentaje de leads tiene datos web y si esos leads convierten distinto de los que no. Si la cobertura es baja, el modelo solo vale para una parte del tráfico, y eso se dice antes de seguir.

Después fija la fecha de corte. Para los leads que llegaron a oportunidad, solo cuenta lo que hicieron antes de ese momento; para los demás, una ventana equivalente al ciclo de venta. Los leads demasiado recientes se apartan, porque aún no tienen resultado. Este paso va antes que cualquier cálculo porque es el que más contamina los modelos.

Luego agrupa las URLs en tipos de página (precios, casos, comparativas, integraciones, blog, empleo, login) y construye variables sencillas por lead: qué tipos visitó, cuántas sesiones, en cuántos días, si volvió tras una pausa, cuánto hace de la última visita. Contra la tasa base calcula el lift de cada variable, deja fuera lo que no tiene volumen suficiente y lo que queda en zona neutra, y quita las variables que miden lo mismo.

Con lo que sobrevive asigna puntos proporcionales al lift, decide la caducidad con el tiempo real que pasa entre la última visita y la oportunidad, añade las reglas negativas y simula umbrales: cuántos leads pasan por semana, qué parte de las oportunidades captura cada corte y qué parte de los que pasan acaba bien. El modelo se construye con un periodo y se valida con otro posterior.

## Un ejemplo

```text
Usa la skill de scoring de leads por comportamiento web.

Te paso dos CSV: las páginas vistas por contacto de los
últimos 12 meses (email, fecha, URL, ID de sesión) y el
export del CRM con fecha de creación, fuente, estado final
y fecha de paso a oportunidad.

Vendemos software de planificación a empresas de logística.
El ciclo de lead a oportunidad es de unas seis semanas y el
equipo puede trabajar unos 40 leads nuevos a la semana. La
web tiene zona de clientes bajo /app.
```

Lo que devuelve es el diagnóstico del cruce y de la ventana usada, el mapa de tipos de página con su uso, la tabla de lift por comportamiento con la decisión de cada uno, el modelo de reglas con condición literal, puntos, tope y caducidad, la tabla de umbrales en construcción y en validación, la lista de eventos que tienen que llegar al CRM y el plan de revisión. Si los eventos todavía no llegan al CRM, el paso previo es la [skill de mapa de eventos web a campos de CRM](/skills/mapa-eventos-web-a-crm).

## Cuándo no usarla

Si no puedes unir las visitas con cada lead, no hay modelo posible: la skill te explicará qué falta, pero no puntuará con datos agregados. Tampoco si el volumen es pequeño: con pocas oportunidades al mes casi ninguna variable llega al mínimo y lo que salga será ruido.

No sustituye al modelo completo. El comportamiento web es un eje; el encaje con tu cliente ideal es otro, y mezclarlos en un solo número oculta casos opuestos. Para montar los dos ejes juntos está la [skill de lead scoring con datos reales](/skills/modelo-lead-scoring-b2b).

Y ten en cuenta su límite de fondo: solo ve a quien se puede medir. Los leads que rechazan cookies o que llegan por teléfono o por recomendación no tienen comportamiento registrado, y una puntuación baja en ellos no significa falta de interés.
