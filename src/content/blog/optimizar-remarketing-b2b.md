---
title: "Cómo optimizar el remarketing en B2B: listas, duración y orden"
description: "Qué revisar para optimizar tu remarketing B2B en Google, LinkedIn y Meta: listas que no se llenan, duración, exclusiones, pujas y página de destino."
pubDate: 2026-12-25
author: "Philippe Saint-Hubert"
cluster: "paid"
tags: ["paid", "remarketing", "retargeting", "optimización", "B2B"]
---

Para optimizar el remarketing en B2B, revisa primero si tus listas se llenan de verdad (consentimiento, tamaño mínimo y duración) y solo después toca pujas, mensajes y frecuencia. En B2B el remarketing falla menos por el anuncio que por la lista: duraciones de 30 días para ciclos de seis meses, clientes sin excluir y una sola audiencia que mezcla al que leyó un artículo con el que miró la página de precios.

El orden es el mismo que en cualquier campaña: medición, estructura, pujas, segmentación, creatividades y página de destino. Lo que cambia son las señales de problema, y cada plataforma tiene las suyas.

## ¿En qué orden se revisa una campaña de remarketing B2B?

| Orden | Qué revisas | Señal de que hay problema | Cada cuánto |
|---|---|---|---|
| 1 | Consentimiento, etiquetas y tamaño de las listas | Listas por debajo del mínimo de la plataforma o que no crecen | Mensual, y tras tocar la web o el banner de cookies |
| 2 | Estructura y exclusiones | Clientes y leads ya convertidos viendo anuncios de captación | Mensual |
| 3 | Pujas y uso de las listas | Listas de clientes con puja manual en Google | Cada 2 ciclos de conversión |
| 4 | Segmentación por intención y duración | Una sola lista de "todos los visitantes" | Trimestral |
| 5 | Creatividades y frecuencia | El mismo anuncio a la misma persona durante meses | Cada 2 a 4 semanas |
| 6 | Página de destino | El anuncio lleva a la home o a la misma página que ya visitó | Trimestral |

Si solo tienes una hora, gástala en los pasos 1 y 2: una lista vacía no se optimiza y una lista sin exclusiones gasta en quien ya te compró.

## ¿Por qué mis listas de remarketing no se llenan?

Por tres motivos, casi siempre en este orden: el consentimiento, el tamaño mínimo y el tiempo de construcción.

**El consentimiento.** En Europa, el banner de cookies decide cuánta gente entra en tus listas de Google. La [documentación del modo de consentimiento](https://developers.google.com/tag-platform/security/concepts/consent-mode) dice que cuando `ad_personalization` está denegado, la publicidad personalizada se desactiva y el remarketing en Google Ads deja de recibir datos. Si tu banner tiene el rechazo más a mano que la aceptación, tus listas encogen aunque el tráfico crezca. Antes de culpar a la campaña, comprueba qué señal manda tu banner a cada etiqueta.

**El tamaño mínimo.** Cada plataforma pone un suelo distinto:

| Plataforma | Mínimo para servir | Tiempo hasta llenarse | Fuente |
|---|---|---|---|
| Google Ads | 100 usuarios activos en los últimos 30 días, en Display, búsqueda y YouTube | De 48 a 72 horas en una lista nueva | [Compatibilidad de segmentos](https://support.google.com/google-ads/answer/7476585?hl=en) y [cómo funcionan](https://support.google.com/google-ads/answer/2472738?hl=en) |
| LinkedIn | 300 cuentas de miembros | Hasta 48 horas, y en casos raros hasta 72 | [Almacenamiento de Matched Audiences](https://www.linkedin.com/help/lms/answer/81195) y [primeros pasos](https://www.linkedin.com/help/lms/answer/a420552) |
| Meta | No publica una cifra: solo dice que la audiencia se puede usar cuando alcanza cierto tamaño | Minutos para empezar a servir; las ediciones pueden tardar unas horas | [Públicos personalizados del sitio web](https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/guides/website-custom-audiences) |

Dos matices de Google que se olvidan. Las listas de clientes subidas antes del 1 de febrero de 2024 siguen necesitando 1.000 usuarios emparejados, según la misma [ayuda de compatibilidad](https://support.google.com/google-ads/answer/7476585?hl=en): si tu lista de CRM lleva años sin refrescarse, súbela de nuevo. Y en Meta, la [referencia de públicos personalizados](https://developers.facebook.com/documentation/ads-commerce/marketing-api/reference/custom-audience) devuelve el estado de entrega 300 cuando la audiencia es más pequeña de lo que debería y queda inactiva.

En LinkedIn, la [ayuda de primeros pasos](https://www.linkedin.com/help/lms/answer/a420552) avisa además de que el tamaño de las Matched Audiences puede estar limitado en el Espacio Económico Europeo y Suiza. Con tráfico B2B español, las listas segmentadas por página se quedan por debajo de 300 enseguida.

Para comprobar que los eventos que alimentan tus listas llegan bien, la skill [auditoria-eventos-ga4](/skills/auditoria-eventos-ga4) revisa qué eventos entran y cuáles cuentan. Si quieres devolver además las etapas del CRM a Google, el paso siguiente está en [conversiones mejoradas para clientes potenciales en Google Ads B2B](/blog/conversiones-mejoradas-clientes-potenciales).

## ¿Qué duración de lista conviene con ciclos de venta largos?

La que cubra tu ciclo, partida en tramos. La duración por defecto de Google es de 30 días, pensada para comercio electrónico, no para una compra que tarda dos trimestres.

| Plataforma y tipo de lista | Duración disponible | Fuente |
|---|---|---|
| Google, visitantes web en Display y búsqueda | 30 días por defecto, máximo 540 | [Cómo funcionan los segmentos de tus datos](https://support.google.com/google-ads/answer/2472738?hl=en) |
| Google, Customer Match | La pertenencia caduca a los 540 días | [Acerca de Customer Match](https://support.google.com/google-ads/answer/6379332?hl=en) |
| LinkedIn, visitantes web | Entre 30 y 180 días | [Almacenamiento de Matched Audiences](https://www.linkedin.com/help/lms/answer/81195) |
| LinkedIn, vídeo, página de empresa, eventos y Lead Gen Form | Entre 30 y 365 días | Misma fuente |
| Meta, visitantes web | Entre 1 y 180 días en `retention_days` | [Públicos personalizados del sitio web](https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/guides/website-custom-audiences) |
| Meta, anuncios de clientes potenciales | 90 días | [Públicos personalizados de interacción](https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/guides/engagement-custom-audiences) |
| Meta, página e Instagram de empresa | 730 días | Misma fuente |

Un aviso sobre Meta: la propia página de públicos del sitio web se contradice, porque su FAQ habla de una duración máxima de 365 días mientras el parámetro admite de 1 a 180. Fíate de lo que te deje guardar el Administrador de anuncios.

Y otro sobre Google: si no usas un segmento en ninguna campaña ni grupo de anuncios durante 540 días, Google Ads lo cierra automáticamente, según la [misma ayuda](https://support.google.com/google-ads/answer/2472738?hl=en).

Nuestra posición: no montes una lista de 540 días y ya. Monta tramos (0 a 30 días, 31 a 90, 91 a 180) y excluye el tramo anterior en cada uno. Así sabes si el remarketing rinde con quien acaba de visitarte o con quien lleva meses sin volver, y puedes repartir el presupuesto según eso.

## ¿Qué revisar en la estructura y las exclusiones?

Lo primero, que el remarketing no compita con la captación por la misma persona. Lo segundo, que no pagues por quien ya es cliente.

LinkedIn lo recomienda en sus [consejos de Matched Audiences](https://business.linkedin.com/advertise/ads/best-practices/matched-audiences-tips): excluir a los clientes actuales de las campañas de captación cambiando la acción de incluir a excluir al definir la audiencia. Haz lo mismo en las tres plataformas con tres listas que se actualizan solas: clientes, oportunidades abiertas y leads de los últimos 30 días. El que ya está en una oportunidad abierta lo trabaja tu comercial, no un banner.

Las exclusiones tienen un riesgo: si una lista excluida se cierra o se elimina, la campaña deja de servir. La [ayuda de Google](https://support.google.com/google-ads/answer/2472738?hl=en) lo dice para segmentos revocados, desactivados, eliminados o cerrados. Revisa el estado de tus listas de exclusión, no solo el de las de segmentación.

Cómo sincronizar esas listas desde el CRM sin exportar CSV a mano está en [cómo conectar tu CRM con las plataformas de anuncios](/blog/conectar-crm-con-plataformas).

## ¿Cómo se usan las listas en las pujas de Google Ads?

En búsqueda, como observación y no como segmentación. La [ayuda de segmentación y observación](https://support.google.com/google-ads/answer/7365594?hl=en) recomienda la opción de observación en todas las campañas de búsqueda: no cambia quién ve tus anuncios, y los segmentos propios añadidos así se usan como señales para las estrategias de Smart Bidding.

La ayuda en inglés llama a las dos opciones **Targeting** y **Observation**. Con Targeting en búsqueda, solo pujas por quien ya te conoce, que en B2B suele ser poca gente. Con Observation sigues captando y el sistema puja distinto cuando el que busca ya estuvo en tu web.

Una condición que pasa desapercibida: según la [ayuda de Customer Match](https://support.google.com/google-ads/answer/6379332?hl=en), las listas de clientes no se usan si la campaña tiene una estrategia de puja manual. Si subiste tu CRM a una campaña con CPC manual, esa lista no está haciendo nada.

El resto de la revisión de pujas en búsqueda está en [cómo optimizar una campaña de Google Ads para B2B](/blog/optimizar-campanas-google-ads-b2b).

## ¿Cómo segmentar el remarketing por intención?

Por lo que hizo la persona, no por cuándo llegó. Visitar la página de precios y leer un artículo del blog no son la misma señal, y mezclarlos en una lista diluye a los dos.

LinkedIn propone justo esa prueba en sus [consejos](https://business.linkedin.com/advertise/ads/best-practices/matched-audiences-tips): comparar audiencias de quien visitó la página de precios con las de quien visitó páginas de contenido. Las fuentes que admite para retargeting, según su [ayuda](https://www.linkedin.com/help/lms/answer/a420552), incluyen visitas a tu web, vídeo, anuncios de documento, Lead Gen Form, eventos, página de empresa, anuncios de conversación y la API de conversiones.

**El formulario abandonado es la lista más valiosa que no usas.** Meta separa tres eventos en sus [públicos de interacción](https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/guides/engagement-custom-audiences): `lead_generation_opened` (abrió el formulario), `lead_generation_submitted` (lo envió) y `lead_generation_dropoff` (lo cerró sin enviar). El tercero es alguien que llegó a dar el paso y se echó atrás. Retargetéalo con otra oferta y excluye a los que lo enviaron.

**Las listas de CRM, por etapa.** Customer Match en Google, contact targeting en LinkedIn y públicos de lista de clientes en Meta valen más si subes segmentos (leads fríos, oportunidades perdidas, clientes para venta cruzada) que una lista única. La skill [segmentacion-base-emails](/skills/segmentacion-base-emails) convierte el export del CRM en segmentos con su regla de filtro, que es lo que luego subes. Si prefieres trabajarla desde tu asistente, cómo se instalan las skills está en [skills en ChatGPT](/blog/skills-en-chatgpt), [skills en Gemini](/blog/skills-en-gemini) y [skills en Claude](/blog/skills-en-claude).

Si vendes a sectores sensibles, cuidado en Meta: desde el 2 de septiembre de 2025 marca (flagged) los públicos personalizados que puedan sugerir información no permitida por sus términos, como condiciones de salud o situación financiera, y son esos públicos marcados los que no se pueden usar en campañas nuevas, según la [referencia de públicos personalizados](https://developers.facebook.com/documentation/ads-commerce/marketing-api/reference/custom-audience). Un nombre de lista tipo "empresas con deudas" es mala idea.

## ¿Qué miro en las creatividades y la frecuencia?

Que el mensaje cambie con la intención y que la misma persona no vea el mismo anuncio durante meses.

**Frecuencia en Google.** Se limita en las campañas de Display y de vídeo. En Display la ruta es **Campaigns**, pestaña **Settings**, **Additional settings** y **Frequency management**, según la [ayuda de rotación y frecuencia](https://support.google.com/google-ads/answer/6034106?hl=en). Dos detalles de esa página: en Display no se puede ajustar al crear la campaña, solo después (en vídeo sí se puede poner al crearla), y en Display solo cuentan para el límite las impresiones visibles. Según la [definición oficial](https://support.google.com/google-ads/answer/117579?hl=en), en Display se fija por día, semana o mes, y en vídeo solo a nivel de campaña.

**El mensaje por tramo.** Al que vio precios no le enseñes el ebook que ya descargó: enséñale un caso de uso, una comparativa o la demo. Al que solo leyó el blog, contenido que le acerque a la siguiente página. Con duraciones largas necesitas más creatividades, no el mismo anuncio rotando seis meses.

Cómo se miden la frecuencia y el desgaste en LinkedIn y Meta está en [cómo optimizar campañas de LinkedIn Ads](/blog/optimizar-campanas-linkedin-ads) y [cómo optimizar campañas de Meta Ads en B2B](/blog/optimizar-campanas-meta-ads-b2b).

## ¿A qué página tiene que llevar un anuncio de remarketing?

A la siguiente en el camino de compra, nunca a la home ni a la misma página que ya visitó. Si alguien leyó una guía, llévalo a la página del servicio; si vio precios, a una página con la demo o el caso más parecido al suyo.

La página es la que convierte el clic. Para revisarla bloque a bloque antes de culpar al anuncio, la skill [auditoria-landing-b2b](/skills/auditoria-landing-b2b) devuelve hallazgos priorizados con la corrección concreta. Y mide el resultado contra el CRM, no contra el clic: el razonamiento está en [por qué el CPL te engaña en ciclos de venta largos](/blog/cpl-enganoso-ciclos-largos).

## ¿Qué ha cambiado y qué dicen hoy las ayudas oficiales?

| Qué | Qué implica | Fuente |
|---|---|---|
| Google llama ahora "your data" a lo que era remarketing, y en Audience manager las listas aparecen como "Your data segments" | Las guías antiguas no coinciden con tu pantalla. Ruta: icono **Tools**, desplegable **Shared library**, **Audience manager** | [Segmentos en Audience manager](https://support.google.com/google-ads/answer/7558048?hl=en) |
| El mínimo de Google es de 100 usuarios activos en búsqueda, Display y YouTube | Si tu checklist dice 1.000, está viejo, salvo para listas de clientes subidas antes del 1 de febrero de 2024. La ayuda no da la fecha del cambio general | [Compatibilidad de segmentos](https://support.google.com/google-ads/answer/7476585?hl=en) |
| Desde el 2 de septiembre de 2025, los públicos personalizados que Meta marca (flagged) por sugerir información no permitida no se pueden usar en campañas nuevas | Revisa nombres y reglas de tus listas en sectores sensibles | [Referencia de públicos personalizados](https://developers.facebook.com/documentation/ads-commerce/marketing-api/reference/custom-audience) |

## Los errores que más se repiten en B2B

**Dejar la duración por defecto.** Treinta días en Google para un ciclo de seis meses deja fuera a quien te visitó hace más de un mes.

**No excluir a clientes ni oportunidades abiertas.** Pagas por impactar a quien ya habla con tu comercial.

**Usar Targeting en búsqueda.** Te quedas sin volumen. Observation es la opción que Google recomienda en búsqueda.

**Subir el CRM una vez y olvidarte.** Customer Match caduca a los 540 días y Google pide refrescar las listas con sincronización continua o subidas manuales.

Si quieres que alguien revise tus listas, exclusiones y pujas contra lo que pasa en tu CRM, eso es lo que hacemos en [paid media](/servicios/paid).

## Preguntas frecuentes

**¿Cuántos usuarios necesita una lista de remarketing para funcionar?**
En Google Ads, 100 usuarios activos en los últimos 30 días en búsqueda, Display y YouTube. En LinkedIn, 300 cuentas de miembros. Meta no publica una cifra: marca la audiencia como inactiva si es demasiado pequeña.

**¿Cuánto tiempo deben estar los usuarios en una lista de remarketing B2B?**
Lo que dure tu ciclo de venta, partido en tramos. Los máximos son 540 días en Google, 180 días para visitantes web en LinkedIn y 365 días en LinkedIn para vídeo, eventos y formularios. En Meta, el parámetro `retention_days` va de 1 a 180 días, aunque su propia página menciona también 365.

**¿Por qué mi lista de remarketing no crece?**
Revisa primero el banner de cookies: con `ad_personalization` denegado, el remarketing de Google Ads no recibe datos. Después, que la etiqueta dispare en las páginas de la lista y que hayan pasado las 48 a 72 horas que tarda en llenarse una lista nueva.

**¿Remarketing en búsqueda con segmentación u observación?**
Observación, la opción Observation de la ayuda en inglés. Google la recomienda en todas las campañas de búsqueda porque no restringe el alcance y usa tus segmentos como señal para Smart Bidding.

**¿Qué es mejor para remarketing B2B, LinkedIn, Google o Meta?**
Depende de dónde esté tu volumen: LinkedIn exige 300 cuentas y Google 100 usuarios, así que con poco tráfico Google llena antes las listas. La comparación completa de canales está en [Google, LinkedIn o Meta: dónde invertir en B2B](/blog/google-linkedin-o-meta-en-b2b).
