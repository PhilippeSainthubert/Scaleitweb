---
title: "Skill para saber por qué tu landing tiene visitas pero no convierte"
description: "Skill que diagnostica una landing B2B con visitas y cero leads: separa medición, tráfico sin intención y fallos de página, con veredicto y acciones."
nombre: "Diagnóstico de landing con tráfico y cero leads"
tema: cro
pubDate: 2026-12-18
necesita:
  - "URL de la landing y qué pide al visitante"
  - "Qué vende la empresa y a quién"
  - "Export de analítica de la URL por fuente, campaña y dispositivo"
  - "Leads que llegaron al CRM desde esa página, aunque sean cero"
  - "Consultas de Search Console y términos de búsqueda, si los hay"
entrega: "Un veredicto que dice si el problema es de medición, de volumen, de tráfico o de página, con el tráfico por fuente clasificado por intención, los hallazgos de la página frente a quien llega y un plan de acción ordenado."
herramientas: ["Analítica web", "Search Console", "Informes de campañas", "CRM"]
preguntas:
  - p: "¿Cómo sé si el problema es el tráfico o la página?"
    r: "Clasificando la intención de las consultas y anuncios que llevan a la página y ponderándola por clics. Si la mayoría del tráfico no busca lo que la página ofrece, el problema es el tráfico; si la mayoría sí lo busca y aun así no envía, es la página."
  - p: "¿Cuántas visitas hacen falta para que el cero signifique algo?"
    r: "Depende de tu tasa de conversión habitual, no de una cifra universal. La skill multiplica las sesiones por la tasa de tus otras landings y, si salen menos de tres leads esperados, te avisa de que el cero puede ser azar."
  - p: "¿Me reescribe la landing?"
    r: "No. Devuelve el diagnóstico y qué cambiar en cada bloque. Si la conclusión es que hay que rehacer la página, eso es otra tarea con otra skill."
---

Esta skill diagnostica por qué tu landing tiene visitas pero no convierte: comprueba que el cero es real, mira si el volumen da para esperar leads y cruza fuente de tráfico, intención de búsqueda y contenido de la página. El resultado es un veredicto que separa un problema de tráfico de uno de página, con la cifra que lo sostiene y las acciones en orden.

Compensa cuando una página lleva semanas recibiendo sesiones de campañas o de orgánico, el formulario sigue vacío y la conversación interna se reparte entre "los anuncios traen basura" y "la página no convence", sin datos que inclinen la balanza.

## Para qué sirve

Una landing con tráfico y cero leads tiene cuatro explicaciones posibles, y cada una se arregla en un sitio distinto. Puede que los leads existan y no se estén contando. Puede que el volumen sea tan bajo que cero sea lo esperable. Puede que el tráfico venga de gente que busca otra cosa. O puede que quien sí busca lo que ofreces llegue y no encuentre motivos para dejar sus datos.

A mano, lo habitual es saltar directamente a la última: cambiar el titular, el color del botón o el formulario. Si el problema era el tráfico, esos cambios no mueven nada y se pierden semanas. También es común mirar el total de sesiones sin separar fuentes, de modo que una campaña buena queda escondida bajo otra que trae casi todo el ruido.

Con un prompt suelto pasa algo parecido. Le pegas la URL a un asistente y te devuelve una lista de mejoras de conversión genéricas, sin haber visto qué consultas llevan a la página ni si el formulario envía. Parece un análisis, pero no responde a la pregunta.

## Cómo trabaja

El orden va de lo más barato de descartar a lo más caro de cambiar.

Primero confirma que el cero es real: el evento de conversión, otras vías de contacto en la página, un envío de prueba y la fuente con la que llegan los leads al CRM. Si algo falla aquí, el diagnóstico termina, porque analizar tráfico sobre un formulario roto es perder el tiempo. Si la duda es una bajada y no un cero desde siempre, encaja mejor el [diagnóstico de caída de conversiones](/skills/checklist-caida-conversiones).

Después calcula los leads esperados con la tasa de tus propias landings, para saber si el cero es señal o azar. Luego descompone el tráfico por fuente y campaña, limpia lo que parece bot o país sin mercado, y clasifica la intención de cada consulta y anuncio: compra, investigación, navegacional o irrelevante. Esa clasificación, ponderada por clics, es la que decide.

Solo entonces revisa la página, y lo hace mirando al segmento con intención compatible: si lo primero que se ve continúa lo que prometía la búsqueda o el anuncio, si la petición (una demo, una guía) corresponde al momento del visitante y qué fricción hay en el formulario. Si lo que falla es el encaje entre anuncio y página en Google Ads, la revisión a fondo la hace la skill de [coherencia entre keyword, anuncio y landing](/skills/coherencia-keyword-anuncio-landing).

## Un ejemplo

```text
Usa la skill de diagnóstico de landing con tráfico y cero leads.

La landing es /servicios/auditoria-ciberseguridad y pide una
reunión de diagnóstico. Vendemos auditorías de seguridad a
empresas industriales de entre 50 y 500 empleados en España.

Adjunto el export de analítica de esa URL de los últimos 90 días
por fuente/medio, campaña y dispositivo, las consultas de Search
Console de la URL y el informe de términos de búsqueda de la
campaña de Google Ads que apunta a ella. En el CRM no hay ningún
lead con esa página de origen. Nuestras otras landings convierten
alrededor del 1,5%.
```

La skill devuelve el veredicto con los leads esperados frente a los reales, la tabla de comprobación de medición, el tráfico por fuente con la intención dominante de cada una, las consultas y términos más relevantes clasificados, los hallazgos de la página frente al visitante que sí encaja y un plan de acción con la métrica a vigilar y las sesiones necesarias para juzgar cada cambio. Lo que no se ha podido comprobar va en una sección aparte.

## Cuándo no usarla

Si la página tiene muy pocas visitas, la skill te lo dirá, pero no puede sacar conclusiones donde no hay datos: primero hace falta tráfico. Si la landing convierte y lo que quieres es mejorar la tasa, te sirve más una [auditoría heurística de landing B2B](/skills/auditoria-landing-b2b). Si los leads entran pero no se convierten en oportunidades, el problema está después del formulario y esta skill no lo mira. Y si ya sabes que el formulario no envía, no necesitas un diagnóstico: arréglalo y vuelve a medir.
