---
title: "Auditoría de landing page B2B: qué revisar y con qué herramientas"
description: "El orden para auditar una landing B2B y qué herramienta usar en cada paso: Clarity, PageSpeed Insights, Hotjar, GA4, PostHog y Crazy Egg, con precios."
pubDate: 2027-01-01
author: "Philippe Saint-Hubert"
cluster: "paid"
tags: ["landing page", "CRO", "paid media", "herramientas", "analítica"]
---

Para auditar una landing page B2B necesitas tres herramientas, no seis: Google Analytics 4 para saber si la página convierte y dónde se pierde la gente, PageSpeed Insights para la velocidad y Microsoft Clarity para ver qué hacen los visitantes. GA4 y Clarity son gratis, y Hotjar, PostHog o Crazy Egg solo entran cuando necesitas algo que Clarity no da.

Lo que falla en casi todas las auditorías no es la herramienta, es el orden. Si empiezas por el mapa de calor sin haber comprobado que la conversión se mide bien, acabas rediseñando una página que quizá convertía. Abajo tienes el orden de revisión, qué herramienta sirve en cada paso y la comparativa con precios sacados hoy, 1 de enero de 2027, de las páginas oficiales.

## ¿En qué orden se audita una landing page B2B?

Este es el orden que evita trabajar sobre datos falsos. Cada paso depende del anterior.

1. **Medición.** ¿Se registra el envío del formulario como evento clave en GA4 y llega al CRM? Si no, todo lo demás es opinión.
2. **Coherencia con el tráfico.** ¿La página promete lo mismo que el anuncio o el email que la trae? Se revisa por fuente, no en global.
3. **Velocidad y estabilidad.** Core Web Vitals en PageSpeed Insights, primero en móvil.
4. **Comportamiento.** Mapas de calor, grabaciones y clics de frustración en Clarity o Hotjar.
5. **Formulario.** Campos, errores y qué pasa después del envío.
6. **Mensaje y objeciones.** Titular, prueba social, precio, plazos de implantación.

Los pasos 2 y 6 no los hace ninguna herramienta. Para hacerlos con método tienes la skill [auditoria-landing-b2b](/skills/auditoria-landing-b2b), que revisa la página bloque a bloque contra la audiencia y la promesa del anuncio y devuelve los hallazgos ordenados por impacto. Se instala en tu asistente como cualquier otra: [skills en ChatGPT](/blog/skills-en-chatgpt), [skills en Claude](/blog/skills-en-claude) o [skills en Gemini](/blog/skills-en-gemini).

## ¿Qué herramientas sirven para auditar una landing page y cuánto cuestan?

| Herramienta | Para qué sirve en la auditoría | Precio de entrada (enero de 2027) | Punto fuerte | Punto débil |
|---|---|---|---|---|
| [Google Analytics 4](https://marketingplatform.google.com/about/analytics/) | Conversión, fuentes y embudo | Gratis; Analytics 360 sin precio publicado | Cruza conversión con fuente y campaña | No te enseña qué hace el visitante en la página |
| [PageSpeed Insights](https://pagespeed.web.dev/) | Velocidad y Core Web Vitals | La documentación no menciona precio | Datos de usuarios reales de Chrome, no solo de laboratorio | Una landing nueva o con poco tráfico no tiene datos reales propios |
| [Microsoft Clarity](https://clarity.microsoft.com) | Mapas de calor, grabaciones, clics de frustración | Gratis | Sin límite de tráfico ni plan de pago | Grabaciones solo 30 días; en la UE depende del consentimiento |
| [Hotjar (ahora Contentsquare)](https://contentsquare.com/pricing/) | Mapas de calor, grabaciones y encuestas | Plan Free; Growth desde 39 $/mes | Encuestas en la página en la misma plataforma | Ya no se crean cuentas nuevas de Hotjar |
| [PostHog](https://posthog.com/pricing) | Analítica de producto, grabaciones y mapas de calor | Gratis hasta 5.000 grabaciones al mes | Une web y producto en la misma herramienta | Los mapas de calor en el plan gratis se quedan cortos |
| [Crazy Egg](https://www.crazyegg.com/pricing) | Mapas de calor, grabaciones y tests A/B | 29 $/mes en anual | Encuestas y embudos ilimitados en todos los planes | Sin plan gratis; Starter graba 50 sesiones al mes |

Si solo vas a elegir una herramienta de comportamiento, empieza por Clarity. Pasa a otra cuando te falten encuestas, tests A/B o el cruce con el uso del producto.

## ¿Cómo sé si la landing mide bien las conversiones?

Mira en GA4 si el envío del formulario está marcado como evento clave. Google lo define así: "A key event is an event that measures an action that's particularly important to the success of your business" ([ayuda de GA4](https://support.google.com/analytics/answer/9267568)). Si solo tienes marcada la visita a la página de gracias, comprueba que no se pueda llegar a ella sin enviar el formulario.

Después mira la tasa de interacción por fuente. Una sesión con interacción es la que dura más de 10 segundos, tiene un evento clave o tiene 2 o más páginas vistas ([ayuda de GA4](https://support.google.com/analytics/answer/12195621)). Una fuente con mucho tráfico y casi ninguna sesión con interacción suele indicar que el anuncio promete otra cosa, no que la página esté mal.

El último control es el CRM. Si GA4 cuenta cien formularios y el CRM tiene setenta contactos, el problema está en la integración, y ninguna herramienta de comportamiento lo va a detectar. Cómo cerrar ese hueco lo explicamos en [conversiones desde servidor en B2B](/blog/conversiones-desde-servidor-b2b) y en [conectar el CRM con las plataformas de anuncios](/blog/conectar-crm-con-plataformas).

## ¿Qué es un buen resultado en PageSpeed Insights?

Los umbrales de "bueno" en Core Web Vitals son LCP de 2,5 segundos o menos, INP de 200 milisegundos o menos y CLS de 0,1 o menos, medidos en el percentil 75 de las cargas ([web.dev](https://web.dev/articles/vitals)). La nota de 0 a 100 es otra cosa: es del test de laboratorio, donde "A score of 90 or above is considered good" ([documentación de PageSpeed Insights](https://developers.google.com/speed/docs/insights/v5/about)).

Distingue siempre los dos bloques del informe. Los datos de campo salen del Chrome User Experience Report y cubren "the previous 28-day collection period". Los de laboratorio son Lighthouse simulando en móvil un dispositivo de gama media, un Moto G4, con red móvil ([documentación de PageSpeed Insights](https://developers.google.com/speed/docs/insights/v5/about)). Y el laboratorio no mide INP: "Tools like Lighthouse that load pages in a simulated environment without a user cannot measure INP" ([web.dev](https://web.dev/articles/vitals)).

Esto importa en B2B porque muchas landings de campaña tienen poco tráfico. Si la URL no tiene datos suficientes, PageSpeed Insights usa los de todo el dominio, y si el dominio tampoco los tiene no muestra datos reales ([documentación](https://developers.google.com/speed/docs/insights/v5/about)). En ese caso solo tienes el laboratorio, y un 95 en laboratorio no garantiza que tus visitantes tengan buena experiencia.

## Microsoft Clarity: para quién sí y para quién no

Microsoft lo dice sin rodeos: "Clarity is a free service forever. You never encounter traffic limits or are compelled to upgrade to a paid version" ([FAQ de Clarity](https://learn.microsoft.com/en-us/clarity/faq)). Las grabaciones se guardan "up to 30 days from the time of recording" y los mapas de calor, "up to 9 months". Se integra con GA4, aunque "you can integrate only one web property".

Lo más útil para una auditoría son sus métricas de frustración. Un clic de rabia se marca cuando el usuario "clicks multiple times in a clustered area in rapid succession", y un clic muerto cuando hace clic en un elemento y no recibe respuesta en un tiempo razonable ([métricas de Clarity](https://learn.microsoft.com/en-us/clarity/insights/semantic-metrics)). Filtra las grabaciones por esas dos señales y verás en diez minutos qué parte de la landing confunde.

El punto débil en Europa es el consentimiento: "Starting October 31, 2025, Clarity begins enforcing consent signal requirements for page visits originating from the European Economic Area (EEA), United Kingdom (UK), and Switzerland (CH)" ([modo de consentimiento](https://learn.microsoft.com/en-us/clarity/setup-and-installation/consent-mode)). Si tu banner no envía la señal, la FAQ avisa de que las grabaciones pueden verse afectadas, y solo verás a quien acepta cookies. Tenlo en cuenta al leer los mapas: es una muestra, no todo tu tráfico.

**Para ti si** quieres mapas de calor y grabaciones sin presupuesto. Es la que usamos en Scale It. **No para ti si** necesitas encuestas en la página o tests A/B: Clarity no es eso.

## Hotjar: para quién sí y para quién no

Hotjar ya no se vende como producto propio. Su página de precios redirige a Contentsquare, y la página de Hotjar dice que "Hotjar is now part of Contentsquare" y que "It's no longer possible to create a new account on Hotjar" ([Contentsquare](https://contentsquare.com/hotjar/)). Si buscas Hotjar hoy, lo que contratas es Experience Analytics de Contentsquare.

El plan Free da hasta 200.000 sesiones al mes, mapas de calor y 1 mes de datos, pero las grabaciones capturan "5% sessions captured (max. 10k)". Growth figura "From $39/ month", junto a una cifra de 49 $ y un selector de pago anual que indica "Save 20%"; sube a 13 meses de datos y al 15 % de sesiones grabadas. Las encuestas van en otro producto, Voice of Customer, con plan gratis de 100 respuestas al mes ([precios de Contentsquare](https://contentsquare.com/pricing/)).

**Para ti si** ya tenías Hotjar o quieres mapas de calor y encuestas en el mismo proveedor. **No para ti si** solo necesitas grabaciones: en el plan Free se graba el 5 % de las sesiones, y Clarity da grabaciones sin pagar.

## PostHog: para quién sí y para quién no

El plan gratis incluye 5.000 grabaciones al mes y 1.000.000 de eventos, sin tarjeta; a partir de ahí cada grabación cuesta 0,005 $ en el siguiente tramo ([precios de PostHog](https://posthog.com/pricing)). Sus mapas de calor recogen clics muertos y clics de rabia, que define como tres clics en el mismo punto (30 píxeles) en un segundo. Pero "On the free plan, PostHog collects heatmap data for up to 3 pages", y para verlos en la barra de herramientas hay que pasar a pago por uso ([mapas de calor](https://posthog.com/docs/toolbar/heatmaps)).

**Para ti si** vendes software y quieres seguir al mismo usuario desde la landing hasta el uso del producto. También la usamos en Scale It. **No para ti si** solo quieres auditar una landing de captación: es más herramienta de la que necesitas.

## Crazy Egg: para quién sí y para quién no

No tiene plan gratis: "All plans are billed annually and start with a free trial". Starter cuesta 29 $ al mes en anual, con 5.000 páginas vistas y 50 grabaciones al mes; Plus, 99 $, con 150.000 páginas vistas y 1.000 grabaciones ([precios de Crazy Egg](https://www.crazyegg.com/pricing)). Los tests A/B aparecen en la lista de Plus y superiores, aunque la misma página dice en la entradilla que van en todos los planes. Confírmalo antes de pagar Starter.

**Para ti si** quieres mapas de calor y tests A/B en la misma herramienta. **No para ti si** tienes poco presupuesto: 50 grabaciones al mes dan para poco.

## ¿Qué herramienta elijo según mi caso?

- **Landing de campaña con poco presupuesto:** GA4, PageSpeed Insights y Clarity. No necesitas más.
- **Quieres preguntar al visitante por qué no convierte:** Contentsquare (antes Hotjar) por las encuestas, o una encuesta en tu propia página.
- **SaaS con prueba gratis:** PostHog, porque la landing es solo el principio del embudo que te interesa.
- **Quieres probar variantes sin desarrollador:** Crazy Egg desde el plan Plus.

Para leer lo que salga de Clarity o Hotjar sin sacar conclusiones de cuatro sesiones, la skill [lectura-mapa-de-calor](/skills/lectura-mapa-de-calor) separa móvil y escritorio y marca cada interpretación como hipótesis. Si el problema está en el formulario, [optimizar-formulario-captacion](/skills/optimizar-formulario-captacion) lo revisa campo a campo.

## ¿Por qué la auditoría de la landing también afecta a lo que pagas por clic?

Porque la "Experiencia en la página de destino" es uno de los tres componentes con los que Google Ads calcula el nivel de calidad, junto al CTR esperado y la relevancia del anuncio ([ayuda de Google Ads](https://support.google.com/google-ads/answer/6167118?hl=es)). Cómo se trabaja lo explicamos en [cómo mejorar el nivel de calidad en Google Ads](/blog/mejorar-nivel-calidad-google-ads). En Meta pasa algo parecido con el mensaje: si la creatividad y la página no cuentan lo mismo, cualquier ajuste se pierde, como vimos al [optimizar creatividades en Meta Ads](/blog/optimizar-creatividades-meta-ads).

## Preguntas frecuentes

**¿Microsoft Clarity es gratis?**
Sí. Su FAQ dice que es "a free service forever", sin límites de tráfico ni plan de pago.

**¿Hotjar sigue siendo gratis?**
Hotjar ya forma parte de Contentsquare y no admite cuentas nuevas. Contentsquare tiene un plan Free con hasta 200.000 sesiones al mes, pero graba solo el 5 % de ellas.

**¿Clarity o Hotjar?**
Para grabaciones y mapas de calor sin pagar, Clarity. Contentsquare (antes Hotjar) compensa si quieres encuestas en la misma plataforma.

**¿Qué es un buen resultado en PageSpeed Insights?**
En datos reales, LCP de 2,5 segundos o menos, INP de 200 ms o menos y CLS de 0,1 o menos. En la nota de laboratorio, 90 o más.

**¿Cada cuánto hay que auditar una landing page?**
Antes de meterle presupuesto y cada vez que cambies el anuncio, la oferta o el formulario. Lo que sale de una revisión cambia cuando cambia el tráfico que llega.

## Cómo lo hacemos

Primero comprobamos que el formulario llega al CRM y que cada lead trae su fuente; después velocidad y comportamiento con PageSpeed Insights, Clarity y GA4, y al final el mensaje. La parte de medición y CRM es parte de [RevOps y CRM](/servicios/revops-crm). Si quieres, [media hora y miramos tu landing](/#contacto).
