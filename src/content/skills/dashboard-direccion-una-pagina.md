---
title: "Qué métricas poner en un dashboard de marketing: skill para IA"
description: "Skill que diseña el cuadro de mando de marketing de una página para dirección: qué métricas, en qué orden, con qué comparativa y qué gráfico."
nombre: "Dashboard de una página para dirección"
tema: analitica
pubDate: 2026-12-10
necesita:
  - "Qué vendes, a quién y cómo se cierra la venta"
  - "Ciclo de venta y ticket medio aproximados"
  - "Objetivo de negocio del año para marketing"
  - "Quién lee el dashboard y cada cuánto"
  - "Fuentes de datos disponibles: analítica, CRM, anuncios"
entrega: "El diseño completo de la página: tabla de 8 a 12 métricas con comparativa, gráfico, fuente y estado, el boceto por zonas, el diccionario de métricas y la lista de datos que faltan para que funcione."
herramientas: ["Looker Studio", "GA4", "CRM", "Plataformas de anuncios", "Hoja de cálculo"]
preguntas:
  - p: "¿Cuántas métricas debe tener un dashboard de marketing para dirección?"
    r: "La skill trabaja con un máximo de 12 en la página principal, repartidas en resultado, embudo y palancas. Lo que no cabe va a un anexo o a la vista del equipo, porque una página con treinta números no se lee en una reunión."
  - p: "¿Construye el dashboard en Looker Studio?"
    r: "No. Entrega el diseño: métricas, comparativas, gráficos, maqueta y definiciones. Con eso, montarlo en Looker Studio o en cualquier otra herramienta es trabajo de ejecución, sin decisiones abiertas."
  - p: "¿Qué pasa si GA4 y el CRM no dan las mismas cifras de leads?"
    r: "Es lo normal. La skill marca en el diccionario dónde no van a cuadrar y qué fuente manda en cada métrica, que para todo lo que va de lead en adelante suele ser el CRM."
  - p: "¿En qué se diferencia del informe mensual de marketing?"
    r: "Esta skill decide qué se mira y cómo, una vez. El informe mensual coge los datos de un mes concreto y explica qué ha pasado y por qué."
---

Esta skill decide qué métricas poner en un dashboard de marketing para dirección y cómo enseñarlas en una sola página: qué entra, en qué orden, contra qué se compara cada número y qué gráfico lleva. Compensa cuando vas a montar el cuadro de mando desde cero o cuando el que tienes ocupa cinco pestañas, nadie lo abre fuera de la reunión y cada directivo lee en él una cosa distinta.

## Para qué sirve

Un dashboard de dirección tiene un trabajo: que en dos minutos se sepa si marketing va camino del objetivo y dónde mirar si no. La mayoría no lo consigue porque se construye al revés, desde lo que la herramienta ofrece y no desde lo que dirección necesita decidir.

Hecho a mano, los fallos se repiten. Arriba del todo aparecen sesiones y usuarios, que describen la web y no el negocio. El coste por lead se enseña sin saber cuántos de esos leads llegan a oportunidad, y el canal más barato parece el mejor. Se compara cada número con el mes anterior aunque haya estacionalidad o la base sea de diez casos. Se mezclan cifras de leads de la analítica web y del CRM sin decir cuál manda, y la reunión se va en discutir por qué no cuadran. El artículo sobre [por qué el CPL te engaña en ciclos de venta largos](/blog/cpl-enganoso-ciclos-largos) explica bien el segundo problema.

Con un prompt suelto sale una lista de "los 15 KPIs de marketing que debes medir" que vale para cualquier empresa y por eso no vale para la tuya.

## Cómo trabaja

Empieza por las preguntas, no por las métricas. Antes de elegir nada, escribe las tres a cinco preguntas que dirección tiene que poder responder mirando la página. Cada métrica que entra tiene que responder a una; la que no, se queda fuera.

Después elige la métrica norte según cómo vende la empresa. Con comercial y ciclo largo suele ser el pipeline cualificado generado; con venta corta, los clientes o ingresos nuevos con su coste de adquisición al lado. A partir de ahí define un embudo de cuatro o cinco escalones, solo con etapas que el CRM registra de forma fiable.

Con eso selecciona entre 8 y 12 métricas en tres niveles: resultado, embudo y palancas. Asigna a cada una su comparativa (contra objetivo, contra año anterior, contra periodo anterior o tendencia móvil, según la estacionalidad y el volumen) y el gráfico que responde a su pregunta. Luego maqueta la página en el orden en que se lee y escribe el diccionario: definición, fórmula, fuente, campo y responsable de cada número.

El orden importa porque cada paso filtra el siguiente. Si eliges gráficos antes de saber qué pregunta responden, acabas con una página bonita que no decide nada. Si eliges métricas antes de comprobar qué datos existen, diseñas tarjetas que se quedarán vacías. Por eso la última sección del resultado es la lista de datos que faltan, ordenada por cuántas métricas bloquea cada uno.

## Un ejemplo

```text
Usa la skill de dashboard de una página para dirección.

Vendemos software de gestión de flotas a empresas de
logística de 50 a 500 empleados en España. La venta pasa
por demo y un comercial; el ciclo va de 2 a 4 meses y el
ticket anual está entre 15.000 y 40.000 euros.

Objetivo del año para marketing: generar el 60 % del
pipeline nuevo. Lo mira el comité de dirección una vez al
mes y el CEO cada lunes.

Fuentes: GA4, HubSpot (guarda el origen del contacto, pero
no sé si llega a la oportunidad), Google Ads y LinkedIn Ads.
Lo vamos a montar en Looker Studio.
```

Lo que devuelve es la lista de preguntas que responde la página, la métrica norte justificada en tres líneas, la tabla de métricas con nivel, comparativa, gráfico, fuente y estado, un boceto de la página por zonas y el diccionario. En un caso así, lo esperable es que el pipeline por origen aparezca como "pendiente de dato" hasta confirmar que el origen llega a la oportunidad, y que esa comprobación encabece la lista de pendientes. Si primero necesitas ordenar qué eventos mide GA4, el [plan de medición GA4 para B2B](/skills/plan-medicion-ga4-b2b) va antes que esta skill.

## Cuándo no usarla

Si lo que necesitas es explicar qué ha pasado este mes y qué hacer, eso es el [informe mensual de marketing B2B](/skills/informe-mensual-marketing): esta skill diseña la página una vez, no la interpreta cada mes.

Tampoco resuelve un tracking roto. Si los formularios no llegan al CRM o el origen del lead se pierde por el camino, el diseño saldrá con media tabla marcada como pendiente, y lo útil será arreglar la medición antes de dibujar gráficos.

Y no sirve para dashboards operativos de equipo, con decenas de métricas por campaña o por anuncio. Está pensada para una página que lee dirección, y su valor está precisamente en lo que deja fuera.
