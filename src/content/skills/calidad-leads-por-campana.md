---
title: "Medir la calidad de leads de Google Ads: skill por campaña"
description: "Skill de IA que cruza tus leads del CRM con el informe de Google Ads y calcula el coste por lead cualificado y por oportunidad de cada campaña."
nombre: "Calidad de leads por campaña"
tema: google-ads
pubDate: 2026-12-10
necesita:
  - "Export de leads del CRM con campaña de origen y etapa"
  - "Informe de campañas de Google Ads del mismo periodo"
  - "Qué cuenta como lead cualificado y como oportunidad"
  - "Duración aproximada del ciclo de venta"
entrega: "Una tabla por campaña con coste por lead cualificado, coste por oportunidad y la decisión de cortar, escalar, mantener o arreglar medición, más un plan para la semana y el mes."
herramientas: ["Google Ads", "CRM (HubSpot, Salesforce, Pipedrive)", "Hoja de cálculo"]
preguntas:
  - p: "¿Cómo se mide la calidad de los leads de Google Ads?"
    r: "Cruzando cada lead con lo que pasó después en el CRM y repartiendo ese resultado por campaña. La métrica útil no es el coste por lead, sino el coste por lead cualificado y por oportunidad, calculado solo con leads que ya han tenido tiempo de avanzar."
  - p: "¿Qué pasa si mis leads no tienen la campaña guardada en el CRM?"
    r: "La skill mide primero qué porcentaje de leads tiene campaña identificada. Si es menos de la mitad, no reparte nada a ojo: te dice que el problema es de etiquetado y qué guardar en el formulario para arreglarlo."
  - p: "¿Sirve para Performance Max y campañas de búsqueda a la vez?"
    r: "Sí, trabaja con cualquier campaña que aparezca en el informe y en el CRM. Lo que cambia es la lectura de la basura: en búsqueda suele venir de términos sin negativizar y en Performance Max de dónde se muestran los anuncios."
  - p: "¿Me dice cuánto voy a ahorrar si corto una campaña?"
    r: "No. Te dice cuánto gasto del periodo fue a campañas con un coste por oportunidad muy por encima de tu referencia, pero no promete qué resultado dará moverlo."
---

Para medir la calidad de los leads de Google Ads hay que cruzar cada lead con su etapa real en el CRM y calcular, por campaña, el coste por lead cualificado y el coste por oportunidad. Esta skill hace ese cruce con dos exports, el de leads del CRM y el informe de campañas, y termina con una decisión por campaña: cortar, escalar, mantener o arreglar medición. Compensa cuando la cuenta lleva meses optimizando hacia el coste por lead y ventas insiste en que los leads de Google no sirven.

## Para qué sirve

Google Ads te enseña conversiones y coste por conversión. Lo que no te enseña es cuántos de esos leads acabaron en una reunión o en un contrato. Si las campañas se optimizan solo con lo que ve la plataforma, la puja automática aprende a traer formularios baratos, y los formularios baratos en B2B suelen ser estudiantes, proveedores o empresas que no encajan.

Hecho a mano, el cruce falla casi siempre en los mismos puntos. Los leads con fuente "Google" pero sin campaña se reparten a ojo. Se compara una campaña de hace tres semanas con otra de hace seis meses, como si sus leads hubieran tenido el mismo tiempo para madurar. Se corta una campaña con 15 leads y cero oportunidades, que es justo lo esperable con ese volumen. Y nadie mira si los leads de esa campaña los llamó alguien. Un prompt suelto añade otro riesgo: rellena huecos y te devuelve un informe redondo sobre datos que no tiene. Lo explicamos con más detalle en [por qué el CPL te engaña en ciclos de venta largos](/blog/cpl-enganoso-ciclos-largos).

## Cómo trabaja

El orden está pensado para que cada paso pueda invalidar el siguiente antes de llegar a conclusiones.

Primero atribuye cada lead a una campaña, con la UTM, el GCLID o el campo de fuente del CRM, y mide qué parte queda sin campaña. Si es demasiado alta, para ahí. Después compara los leads del CRM con las conversiones que cuenta Google Ads: cuando la plataforma cuenta mucho más, la campaña está pujando hacia una señal que no es un lead, y eso se arregla en medición, no en la campaña.

Luego aparta los leads demasiado recientes para haber convertido, usando el tiempo que tardan en avanzar los que sí lo hicieron. Traduce las etapas y motivos de descarte del CRM a cuatro estados (oportunidad, cualificado, no cualificado válido y basura) y te enseña ese mapeo para que lo corrijas.

Antes de juzgar ninguna campaña mira el seguimiento comercial: cuántos leads no tienen ninguna actividad y cuánto se tardó en contactarlos. Una campaña con un tercio de leads sin tocar no está midiendo calidad.

Solo entonces calcula coste por lead cualificado, tasa a oportunidad y coste por oportunidad, aplica un mínimo de volumen para no decidir sobre ruido y compara con tu coste por oportunidad de referencia. Para escalar, además, tiene en cuenta si la campaña pierde cuota de impresiones por presupuesto: si no la pierde, subir presupuesto apenas trae más.

## Un ejemplo

```text
Mide la calidad de mis leads de Google Ads por campaña con esta skill.
Te paso el export de HubSpot de los últimos seis meses (fecha, email,
utm_campaign, etapa del ciclo de vida, motivo de descarte) y el
informe de campañas de Google Ads del mismo periodo con coste,
clics y conversiones. Para nosotros un lead cualificado es una empresa
de más de 50 empleados que no hemos descartado, y una oportunidad es
una reunión celebrada. El ciclo de venta ronda los dos meses.
```

Devuelve un veredicto corto, una sección sobre la fiabilidad del propio análisis (cuántos leads se pudieron atribuir, qué campañas tienen conversiones infladas, qué supuestos se tomaron), el mapeo de etapas, la tabla por campaña con sus costes y su decisión, la fila de leads sin campaña aparte y un plan dividido en esta semana, este mes y medición. Las campañas sin volumen o con leads demasiado recientes aparecen marcadas, no juzgadas.

## Cuándo no usarla

Si tu CRM no guarda la etapa de los leads o nadie la actualiza, no hay nada que cruzar: primero hay que arreglar el registro. Si la cuenta lleva menos de un ciclo de venta activa, tendrás leads pero no tiempo para ver en qué acaban. Si tus leads vienen de LinkedIn Ads o Meta, usa la skill de [calidad de leads de paid social](/skills/calidad-leads-paid-social), que lee formularios y audiencias de esas plataformas. Y si ya sabes qué etapas son valiosas y quieres que Google Ads puje por ellas, el paso siguiente es el [mapa de conversiones offline](/skills/mapa-conversiones-offline).
