---
title: "Medir la calidad de los leads por canal: skill por fuente"
description: "Skill de IA que cruza tus leads con sus oportunidades y cierres del CRM y puntúa cada fuente por tasa de oportunidad, ticket medio y ciclo."
nombre: "Calidad de lead por fuente"
tema: analitica
pubDate: 2026-12-11
necesita:
  - "Export de leads con fecha y fuente original"
  - "Export de oportunidades con etapa, importe y fecha de cierre"
  - "Qué cuenta como oportunidad en tu empresa"
  - "Opcional: leads por canal en GA4 del mismo periodo"
entrega: "Una tabla por fuente con tasa de oportunidad, tasa de cierre, ticket, ciclo, valor por lead y puntuación, con el tipo de cada fuente y una decisión para cada una."
herramientas: ["CRM (HubSpot, Salesforce, Pipedrive)", "GA4", "Hoja de cálculo"]
preguntas:
  - p: "¿Cómo se mide la calidad de los leads por canal?"
    r: "Uniendo cada lead con lo que pasó después en el CRM y agrupando por fuente: cuántos pasan a oportunidad, cuántos se ganan, por cuánto y en cuánto tiempo. Multiplicando tasa de oportunidad, tasa de cierre y ticket sale el valor por lead, que permite comparar canales de volumen muy distinto."
  - p: "¿En qué se diferencia de medir la calidad por campaña?"
    r: "La calidad por campaña compara campañas dentro de una plataforma de anuncios y su coste. Esta skill compara fuentes enteras entre sí, incluidas las que no tienen coste de medios, como referidos, eventos, outbound u orgánico."
  - p: "¿Qué pasa si muchos leads no tienen fuente en el CRM?"
    r: "La skill mide primero qué parte queda como desconocida. Por encima de un cuarto avisa de que las conclusiones valen solo para lo atribuido, y por encima de la mitad se detiene y te dice que el problema es de registro."
  - p: "¿Cuántos datos necesito para que el resultado sirva?"
    r: "Idealmente dos ciclos de venta completos. Las fuentes con menos de 30 leads madurados o menos de 5 oportunidades aparecen en la tabla, pero marcadas como volumen insuficiente y sin decisión."
---

Para medir la calidad de los leads por canal hay que cruzar cada lead con su oportunidad y su cierre en el CRM, y comparar las fuentes por tasa de oportunidad, ticket medio y ciclo de venta, no por cuántos leads traen. Esta skill hace ese cruce con dos exports del CRM y devuelve una puntuación y una decisión por fuente. Compensa cuando marketing celebra el volumen de un canal, ventas dice que esos leads no cierran y nadie ha puesto las cifras de los dos lados en la misma tabla.

## Para qué sirve

La mayoría de informes de marketing ordenan las fuentes por leads o por coste por lead. Eso premia a los canales que traen muchos formularios, aunque de ellos salgan pocas oportunidades, contratos pequeños o ventas que tardan un año. Un canal con la mitad de leads puede valer el doble si sus leads se convierten más y compran más.

Hecho a mano, el análisis suele torcerse en los mismos sitios. El campo de fuente guarda la última interacción y no la primera, así que el email o el tráfico directo se llevan el mérito de otros canales. Se compara una fuente lanzada hace tres meses con otra que lleva dos años, como si sus leads hubieran tenido el mismo tiempo para cerrar. Un solo contrato grande convierte un canal menor en "el mejor". Y una fuente con mala tasa resulta ser una fuente cuyos leads nadie llamó. Si se lo pides a un asistente con un prompt suelto, además rellena los huecos y te devuelve conclusiones redondas sobre datos que no tiene. Lo explicamos con más calma en [por qué el CPL te engaña en ciclos de venta largos](/blog/cpl-enganoso-ciclos-largos).

## Cómo trabaja

El orden está pensado para que cada paso pueda invalidar los siguientes antes de llegar a conclusiones.

Primero normaliza las fuentes: agrupa las variantes del campo en un catálogo corto y te enseña el mapeo para que lo corrijas. Mide cuántos leads quedan sin fuente y comprueba si el campo es la fuente original o la última, porque de eso depende todo lo demás.

Después une cada lead con su oportunidad, por email y si no por dominio, descarta las oportunidades que ya existían antes del lead y separa las que no tienen lead, que suelen ser outbound o negocios creados por ventas.

Luego aparta los leads demasiado recientes para haber convertido, usando el tiempo real que tardan en avanzar los que sí lo hicieron, y calcula el ticket solo con oportunidades ya cerradas. Sin este paso, cualquier fuente nueva parece peor de lo que es.

Con los datos ya madurados calcula, por fuente, tasa de oportunidad, tasa de cierre, ticket medio y mediano, ciclo y valor por lead. Puntúa cada fuente frente a la media de la empresa con pesos que puedes ajustar y la clasifica en motor, escalable, ruido, marginal o sin datos según su volumen.

Antes de recomendar nada busca explicaciones alternativas: leads sin actividad comercial, fuentes que traen otro tamaño de empresa y descuadres con GA4. Solo entonces propone una acción por fuente.

## Un ejemplo

```text
Mide la calidad de mis leads por fuente con esta skill. Te paso dos
exports de HubSpot de los últimos 18 meses: contactos (email, empresa,
fecha de creación, fuente original, detalle de fuente) y negocios
(contacto asociado, fecha de creación, etapa, importe anual, fecha de
cierre). Para nosotros una oportunidad es un negocio en etapa
"Reunión celebrada" o posterior. También te paso el informe de GA4
de leads por grupo de canales del mismo periodo.
```

Devuelve un veredicto de tres líneas, una sección sobre la fiabilidad del propio análisis (leads sin fuente, oportunidades sin lead, leads excluidos por recientes, supuestos tomados), el mapeo de fuentes, la tabla por fuente ordenada por valor por lead, las alertas de sesgo y una decisión de una o dos líneas para cada fuente. Las fuentes con poco volumen aparecen, pero sin veredicto.

## Cuándo no usarla

Si tu CRM no guarda la fuente de los leads o nadie actualiza las etapas de los negocios, no hay nada que cruzar: primero hay que arreglar el registro. Si llevas menos de un ciclo de venta captando, tendrás leads pero no cierres con los que medir ticket ni ciclo.

Tampoco sirve para comparar campañas dentro de una misma plataforma: para Google Ads está la skill de [calidad de leads por campaña](/skills/calidad-leads-por-campana). Y no calcula cuánto te cuesta cada cliente; si quieres sumar inversión y equipo para comparar canales por coste, el siguiente paso es el [cálculo de CAC por canal](/skills/modelo-cac-por-canal).
