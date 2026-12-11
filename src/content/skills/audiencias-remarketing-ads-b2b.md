---
title: "Audiencias de remarketing en Google Ads B2B: skill para diseñarlas"
description: "Skill que diseña tus audiencias de remarketing de Google Ads B2B desde las páginas del sitio, el embudo y el CRM, con usos, exclusiones y pujas."
nombre: "Audiencias y remarketing para B2B"
tema: google-ads
pubDate: 2026-12-12
necesita:
  - "Mapa de páginas o export de GA4 con visitas"
  - "Etapas del embudo del CRM y registros en cada una"
  - "Ciclo de venta medio en días"
  - "Campañas activas con tipo y estrategia de puja"
  - "Acciones de conversión de la cuenta"
entrega: "Un árbol de segmentos con regla, duración y fuente, la matriz de uso por campaña, los ajustes de puja donde aplican y el orden de implementación, empezando por las exclusiones."
herramientas: ["Google Ads", "GA4", "CRM", "Hoja de cálculo"]
preguntas:
  - p: "¿Cuánto debe durar una audiencia de remarketing en B2B?"
    r: "La skill la calcula desde tu ciclo de venta y no desde el valor por defecto: corta para quien solo leyó el blog, igual al ciclo para páginas de servicio y con un tramo corto aparte para quien vio precios o demo. Son criterios de trabajo, y la duración máxima permitida la marca Google."
  - p: "¿Puedo poner ajustes de puja a una audiencia si uso Smart Bidding?"
    r: "En general no se aplican con estrategias automáticas, así que la skill no los propone ahí y te pide confirmarlo en la documentación de Google para tu tipo de campaña. Con Smart Bidding la palanca es la estructura, las exclusiones o el valor de conversión."
  - p: "¿Merece la pena subir mi lista de clientes a Google Ads?"
    r: "Casi siempre como exclusión, porque evita pagar clics de quien ya es cliente. Como audiencia activa depende de su tamaño y de la tasa de coincidencia, que con emails corporativos suele ser baja, y siempre de que tengas el consentimiento para ese uso."
---

Esta skill diseña las audiencias de remarketing de Google Ads para una empresa B2B: qué segmentos crear a partir de las páginas de tu web y de las etapas de tu CRM, cuánto dura cada uno, en qué campañas se usa y qué se excluye. Compensa cuando tienes remarketing montado "porque sí", con una sola lista de todos los visitantes de 30 días, o cuando vas a lanzarlo y no quieres pagar clics de candidatos, clientes y competidores.

Devuelve el árbol de segmentos con sus reglas, la matriz de uso por campaña y los ajustes de puja solo donde la estrategia de puja los aplica. No crea las listas en la cuenta ni escribe los anuncios.

## Para qué sirve

En B2B el remarketing suele fallar por tres motivos repetidos. El primero, mezclar a todos los visitantes: el que leyó un artículo informacional, el que buscaba trabajo y el que miró precios ayer reciben el mismo anuncio. El segundo, no excluir: clientes que entran al área privada, leads descartados y oportunidades abiertas acaban viendo "pide una demo". El tercero, poner ajustes de puja por audiencia en campañas con Smart Bidding, donde en general no se aplican, y creer que se está pujando distinto.

Un prompt suelto tipo "dame audiencias de remarketing para mi B2B" devuelve la lista estándar de visitantes de 30, 90 y 180 días. No sabe qué páginas tiene tu web, ni cuánto tarda tu venta, ni qué etapas tiene tu CRM, y esos tres datos son los que deciden el diseño.

## Cómo trabaja

Empieza por las páginas, no por la plataforma. Clasifica cada URL en ruido, descubrimiento, consideración, decisión o convertido, porque la intención de quien visita una página es la única señal fiable que da la web. Después cruza con el CRM: clientes, oportunidades abiertas, perdidas y descartados se convierten en listas que sobre todo sirven para excluir o para cambiar el mensaje.

Con los segmentos definidos, fija la duración de cada uno desde tu ciclo de venta y construye las ventanas cortas como tramos que no se solapan, para poder comparar sus datos. Luego decide el papel de cada audiencia en cada campaña: segmentación, observación, exclusión o señal, con Búsqueda en observación por defecto y Performance Max tratada como señal, no como remarketing garantizado. Los ajustes de puja van al final y solo donde la estrategia los aplica y hay datos suficientes.

El orden de implementación empieza por las exclusiones, que son lo más barato y lo que antes deja de gastar dinero mal. Si estás reorganizando la cuenta entera, encaja dentro del [orden correcto para optimizar Google Ads en B2B](/blog/optimizar-campanas-google-ads-b2b), y si el remarketing vive en Performance Max, complétalo con la [revisión de Performance Max en B2B](/skills/revision-pmax-b2b).

## Un ejemplo

```text
Usa la skill audiencias-remarketing-ads-b2b. Te paso el export de
páginas de GA4 de los últimos 90 días con sus visitas. Somos un
software de gestión para despachos profesionales, ciclo de venta de
unos 100 días. En el CRM tenemos lead, MQL, oportunidad, cliente y
perdida. Campañas: dos de Búsqueda con CPA objetivo y una de Display
con CPC manual. Tenemos página de empleo y área de clientes. Quiero
el árbol de audiencias, qué excluir y si tiene sentido pujar distinto.
```

Lo que devuelve: un resumen con el número de segmentos y el riesgo principal, la tabla del árbol con regla, duración y fuente de cada segmento, la matriz que dice qué hace cada audiencia en cada una de las tres campañas, y la tabla de ajustes de puja. En este caso marcaría los ajustes de las campañas de Búsqueda como "no aplica" por la estrategia de puja, y en Display solo propondría ajustes para los segmentos con datos suficientes en observación. Cierra con el orden de implementación y lo que queda pendiente de verificar en la cuenta, como el tamaño real de cada lista.

## Cuándo no usarla

No la uses si tu medición no es fiable. Si la conversión principal cuenta envíos duplicados o la página de gracias no existe, los segmentos de convertidos y sus exclusiones fallan, y conviene [auditar antes las acciones de conversión](/skills/auditoria-acciones-conversion).

Tampoco es la skill para LinkedIn o Meta: allí las audiencias y las frecuencias funcionan distinto. Si tu web tiene poco tráfico, el diseño será sencillo por necesidad: muchas listas no llegarán al tamaño mínimo para servir y la skill te propondrá fusionarlas o usarlas solo como exclusión. Y no sustituye la decisión de presupuesto: te dice qué audiencias tienen sentido, no cuánto invertir en cada una.
