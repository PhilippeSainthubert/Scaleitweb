---
title: "Optimizar creatividades en Meta Ads (B2B): qué revisar y en qué orden"
description: "Cómo optimizar las creatividades de Meta Ads en B2B: fatiga, variedad real, Advantage+ creative y tests, con la señal oficial que indica problema en cada paso."
pubDate: 2026-12-30
author: "Philippe Saint-Hubert"
cluster: "paid"
tags: ["paid", "meta ads", "creatividades", "optimización", "B2B"]
---

Para optimizar las creatividades en Meta Ads, primero confirma que el problema es la creatividad (medición, estructura y puja en orden) y después revisa cuatro cosas por este orden: fatiga, variedad real entre anuncios, mejoras automáticas de Advantage+ creative y qué pieza concreta rinde. En B2B el error típico es cambiar el anuncio cada semana sin datos para saber si el anterior había fallado.

Las guías que salen arriba para esta búsqueda insisten en diversificar y en probar más ganchos. Es cierto, pero no dicen dónde se ve que una creatividad está gastada, qué limita cada formato ni qué cambia cuando tu objetivo es generar leads y no vender en una tienda online.

## ¿En qué orden se revisa una cuenta antes de tocar creatividades?

En el mismo orden que cualquier campaña. Si te saltas los primeros pasos, acabarás culpando al anuncio de algo que hace la medición.

| Orden | Qué revisas | Señal de que hay problema | Dónde está el detalle |
|---|---|---|---|
| 1 | Medición y conversiones | Optimizas a "formulario enviado" y ventas dice que los leads no valen | [Optimizar Meta Ads en B2B](/blog/optimizar-campanas-meta-ads-b2b) |
| 2 | Estructura | Varios conjuntos repartiendo poco volumen | Mismo artículo |
| 3 | Pujas y aprendizaje | Conjuntos que no salen de la fase de aprendizaje | Mismo artículo |
| 4 | Segmentación | Intereses usados para imitar un cargo | Mismo artículo |
| 5 | Creatividades | Fatiga, anuncios casi iguales, mejoras automáticas sin revisar | Este artículo |
| 6 | Formulario o página de destino | Leads baratos que nadie contesta | [Optimizar Meta Ads en B2B](/blog/optimizar-campanas-meta-ads-b2b) |

La razón para dejar las creatividades en el paso 5 es práctica: un anuncio nuevo sobre un evento de conversión mal elegido solo te trae más leads malos, y más rápido. Si el CRM no devuelve a Meta qué leads acabaron en oportunidad, empieza por [las conversiones desde servidor](/blog/conversiones-desde-servidor-b2b).

## ¿Por qué la creatividad pesa más en Meta que en otras plataformas?

Porque Meta usa el anuncio para decidir a quién enseñarlo. En su artículo del [28 de octubre de 2026 sobre el ranking de anuncios](https://www.facebook.com/business/news/three-new-ai-innovations-in-ads-ranking), Meta explica que Andromeda, su motor de recuperación, ahora envía cada anuncio a modelos "expertos" especializados, con el efecto de que "more of your ads, creative variations and products are considered for each person". En el mismo texto dice que con GenRecs "new ads, refreshed creative and new products get on a faster track to performing".

Dos matices de esa misma página. Meta afirma que "Since 2025, Meta Andromeda has delivered a 2.4% increase in conversions on Facebook", y es una cifra agregada de la plataforma, no una promesa para tu cuenta. Y deja claro que no hay nada que activar: los cambios se aplican solos. Lo que sí controlas es cuántos anuncios de verdad distintos le das.

El [post de ingeniería con el que Meta presentó Andromeda en diciembre de 2024](https://engineering.fb.com/2024/12/02/production-engineering/meta-andromeda-advantage-automation-next-gen-personalized-ads-retrieval-engine/) ya anticipaba el motivo: con las herramientas de IA generativa, "the number of ads creatives in Meta's recommendation systems is expected to grow significantly". El sistema está construido para elegir entre muchas creatividades. Darle dos es desaprovecharlo.

## ¿Cómo sé si una creatividad de Meta está fatigada?

Mirando el coste por resultado, no la frecuencia sola. La [documentación de fatiga creativa de Meta](https://developers.facebook.com/documentation/ads-commerce/marketing-api/ads-webhooks/creative-fatigue) define la fatiga como lo que pasa cuando el público ve la misma creatividad una y otra vez, y da como señales típicas "a falling click-through rate and a rising cost per action".

**Dónde mirarlo.** Por API, Meta lo notifica con un webhook (`creative_fatigue`) que devuelve un nivel `LOW`, `MEDIUM` o `HIGH`, y en sus [recomendaciones de rendimiento](https://developers.facebook.com/documentation/ads-commerce/marketing-api/overview/performance-recommendations) existen dos tipos, `CREATIVE_FATIGUE` y `CREATIVE_LIMITED`, que describen el mismo caso: la imagen o el vídeo "has been shown to parts of your audience too many times".

**Qué revisar para confirmarlo.** La propia guía propone sacar, día a día de los últimos siete, la frecuencia, el CTR, el CPC y el coste por acción del anuncio. Si el CTR baja y el coste por acción sube mientras la frecuencia crece, es fatiga. Si el coste sube con la frecuencia plana, busca la causa en otra parte (puja, público o competencia en la subasta).

**Qué hacer.** Meta documenta dos salidas: cambiar la creatividad del anuncio existente o pausarlo y lanzar uno nuevo en el mismo conjunto. En B2B, con poco volumen, la segunda es más limpia para leer resultados, pero recuerda que en Meta las ediciones significativas devuelven el conjunto a la fase de aprendizaje, según la [referencia de la fase de aprendizaje](https://developers.facebook.com/docs/marketing-api/reference/ad-campaign-learning-stage-info). Cuando haya fatiga, cambia varias piezas a la vez, no una cada lunes.

Un aviso para B2B: con el mismo gasto, un público pequeño (listas de clientes, retargeting de la web) ve más veces el mismo anuncio. Ahí la variedad importa más que en una campaña amplia. El reparto de mensajes por etapa está en [cómo optimizar el remarketing en B2B](/blog/optimizar-remarketing-b2b).

## ¿Qué cuenta como variedad creativa y qué no?

Cambiar el color del fondo o una palabra del titular no es variedad. Variedad es cambiar el ángulo del mensaje (el coste de seguir igual, una objeción, la prueba de otro cliente), el formato (imagen, vídeo, carrusel) y quién habla (la marca, un empleado, un cliente, un creador).

Meta empuja en esa dirección con sus propias recomendaciones. Entre los tipos de la [página de recomendaciones](https://developers.facebook.com/documentation/ads-commerce/marketing-api/overview/performance-recommendations) están `MULTI_TEXT` (añadir más opciones de texto para combinarlas), `MIXED_FORMATS` ("Use multiple creative formats instead of relying on only one format") y `UNCROP_IMAGE` (expandir imágenes para que encajen en más ubicaciones).

Para B2B, una matriz mínima que funciona:

- **Tres o cuatro ángulos distintos**, sacados de objeciones reales de llamadas y emails, no de una lluvia de ideas.
- **Dos formatos por ángulo**: una imagen y un vídeo corto vertical.
- **Una pieza con una persona**: alguien del equipo o un creador del sector con permiso para usar su imagen. Si vas por la vía de creadores, el proceso para encontrarlos está en [el agente que busca influencers B2B](/blog/agente-ia-buscar-creadores-b2b).

Para la matriz de ángulos nosotros partimos de la skill [ángulos y copies para creatividades B2B](/skills/angulos-creatividades-paid-social-b2b), que convierte propuesta de valor, objeciones y testimonios en ganchos, cuerpo y briefing visual. Cómo cargarla en un asistente está en [skills en ChatGPT](/blog/skills-en-chatgpt) y [skills en Gemini](/blog/skills-en-gemini). Para variantes de vídeo con avatar usamos [HeyGen](https://www.heygen.com), y el criterio es el mismo: un avatar no sustituye a un ángulo nuevo.

## ¿Qué formato de anuncio usar para probar varias creatividades?

Depende del objetivo de la campaña, y aquí está la trampa para B2B.

| Opción | Qué hace | Límites documentados | Encaje en B2B |
|---|---|---|---|
| [Formato flexible](https://developers.facebook.com/documentation/ads-commerce/marketing-api/flexible-ad-format) | Agrupa imágenes, vídeos y textos en un anuncio y el sistema elige formato | Por API, "only `OUTCOME_SALES` and `OUTCOME_APP_PROMOTION`"; máximo 5 textos por tipo en cada grupo | Si tu campaña es de clientes potenciales, esta página no lo admite |
| [Dynamic Creative](https://developers.facebook.com/documentation/ads-commerce/marketing-api/ad-creative/asset-feed-spec/dynamic-creative) | Combina piezas automáticamente | Un solo anuncio por conjunto; admite `OUTCOME_LEADS` entre otros objetivos | Útil para probar textos y titulares, pero pierdes el diagnóstico de aprendizaje |
| Varios anuncios en el mismo conjunto | Cada combinación es un anuncio | Cada anuncio tiene sus propios datos | La opción más legible con poco volumen |

Los límites del feed de piezas que usa Dynamic Creative están en sus [opciones](https://developers.facebook.com/documentation/ads-commerce/marketing-api/ad-creative/asset-feed-spec/options): hasta 10 imágenes, 10 vídeos, 5 textos principales, 5 titulares y 5 descripciones, con un máximo de 30 piezas en total.

Dos consecuencias de usar Dynamic Creative que conviene saber antes. La referencia de aprendizaje lo dice literal: "Ad sets using Dynamic Creative Optimization will not return learning stage information". Y por API, según la [página de insights del feed](https://developers.facebook.com/documentation/ads-commerce/marketing-api/ad-creative/asset-feed-spec/insights), los datos llegan como desgloses por pieza (`body_asset`, `image_asset`, `title_asset`, `video_asset` y otros); el detalle por anuncio entregado lo remite al Administrador de anuncios. Si tu informe sale de la API, sabrás qué titular rinde, no qué titular con qué imagen.

## ¿Qué mejoras de Advantage+ creative conviene desactivar en B2B?

Las que cambian lo que dices sin que lo revises. La [guía de Advantage+ creative](https://developers.facebook.com/documentation/ads-commerce/marketing-api/creative/advantage-creative/get-started) lista más de veinte mejoras, cada una con su interruptor `OPT_IN` u `OPT_OUT`. Se agrupan así:

- **De encaje visual**, que suelen ser seguras: `image_touchups` y `video_auto_crop` (recortan y amplían para cada ubicación), `image_brightness_and_contrast`.
- **De texto**, que hay que vigilar: `text_optimizations` puede mostrar tus textos como texto principal, titular o descripción, añadir una introducción a partir de tus titulares y resaltar frases clave, y `text_translation` traduce el texto del anuncio.
- **Generativas**, que cambian la pieza: `image_uncrop`, `image_background_gen`, `image_animation`, `image_templates` (superposiciones de texto) y `translate_voiceover`, que solo traduce de inglés a español.
- **Sociales**: `inline_comment` enseña el comentario más relevante debajo del anuncio.

En B2B, donde una afirmación inexacta sobre el producto acaba en una llamada incómoda, el criterio es activar las de encaje visual y revisar caso a caso el resto. Para las generativas, la guía exige crear el anuncio en pausa por API y revisar la vista previa antes de activarlo. Y si sospechas que una mejora está aplicada, consulta `creative_features_spec` del anuncio: la guía avisa de que las mejoras marcadas como `OPT_IN` que no son elegibles se eliminan solas.

## ¿Cómo comparar dos creatividades sin engañarte?

Con un test que cambie una sola cosa. La [guía de split testing de Meta](https://developers.facebook.com/documentation/ads-commerce/marketing-api/guides/split-testing) lo pide expresamente ("Select only one variable per test") y documenta un tipo específico para creatividades, con entre 2 y 7 celdas y un anuncio por celda. La misma guía advierte que los tests con más alcance, más tiempo o más presupuesto dan resultados más significativos.

El problema en B2B es el volumen: dos variantes con diez leads cada una no demuestran nada. Antes de lanzar, calcula cuántos eventos necesitas por variante. La skill de [diseño de test A/B en paid social](/skills/diseno-test-ab-anuncios-b2b) hace esa cuenta y escribe la regla de parada, y si el número no sale, la de [cálculo de muestra](/skills/calculo-muestra-test-ab) te dice qué métrica intermedia puedes usar. Y no declares ganador por coste por lead: en ciclos largos [el CPL te engaña](/blog/cpl-enganoso-ciclos-largos).

## ¿Qué cambió en las creatividades de Meta en 2026?

Solo lo confirmado en la [página de cambios de 2026 de la Marketing API](https://developers.facebook.com/documentation/ads-commerce/marketing-api/out-of-cycle-changes/occ-2026) y en las notas oficiales de Meta.

| Fecha | Cambio | Qué implica |
|---|---|---|
| 1 de junio de 2026 | Cambio de audio en anuncios de Reels de Instagram | Sustituye música con derechos por audio libre |
| 28 de junio de 2026 | `image_animation`, `video_filtering` y `video_uncrop` como mejoras de Advantage+ creative por API | Más mejoras generativas que revisar antes de activar |
| 6 de octubre de 2026 | Anuncios de vídeo en los resultados de búsqueda de Instagram, en despliegue gradual | Una ubicación más para tus vídeos |
| 19 de octubre de 2026 | Emparejamiento de creatividad y público | Edad y sexo se pueden fijar en la creatividad en lugar de en el conjunto |
| 28 de octubre de 2026 | [Andromeda con modelos expertos y GenRecs](https://www.facebook.com/business/news/three-new-ai-innovations-in-ads-ranking) | Las creatividades nuevas entran antes en juego |

El del 19 de octubre es el más interesante para B2B: permite asignar un perfil de edad y sexo a cada imagen o vídeo dentro del mismo conjunto, algo que puede ahorrarte partir la campaña en conjuntos por perfil.

Si prefieres que otro revise la cuenta, eso es lo que hacemos en [paid media](/servicios/paid).

## Preguntas frecuentes

**¿Cada cuánto hay que cambiar las creatividades en Meta Ads?**
Cuando aparezca fatiga, no por calendario. Confírmala con CTR a la baja y coste por acción al alza en los últimos siete días, y cambia varias piezas a la vez para no reiniciar el aprendizaje cada semana.

**¿Cuántas creatividades poner por conjunto de anuncios?**
Las páginas de Meta citadas aquí no dan un número para anuncios normales. Con Dynamic Creative el máximo es 10 imágenes, 10 vídeos y 5 textos de cada tipo. En B2B, tres o cuatro ángulos distintos en dos formatos son un punto de partida razonable.

**¿Qué es la fatiga creativa en Meta Ads?**
Es la caída de rendimiento cuando el público ve la misma creatividad demasiadas veces. Por API, Meta la notifica con niveles `LOW`, `MEDIUM` y `HIGH`, y la incluye entre sus recomendaciones de rendimiento.

**¿Conviene activar Advantage+ creative en B2B?**
Las mejoras de encaje visual, sí. Las que generan texto, fondos o traducciones, solo revisando la vista previa, porque cambian lo que el anuncio dice de tu producto.

**¿Funciona el formato flexible en campañas de leads?**
Según la documentación de la Marketing API, el formato flexible solo admite los objetivos de ventas y de promoción de apps. Para leads, usa Dynamic Creative o varios anuncios en el mismo conjunto.
