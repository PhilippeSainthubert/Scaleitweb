---
title: "Reporting de LinkedIn Ads en B2B: qué métricas mirar y cómo leerlas"
description: "Qué métricas de LinkedIn Ads llevar al informe, en qué orden revisarlas, cuáles son modeladas o aproximadas y cómo montarlo en Data Studio con su conector."
pubDate: 2026-12-18
author: "Philippe Saint-Hubert"
cluster: "paid"
tags: ["paid", "linkedin ads", "reporting", "data studio", "B2B"]
---

Un buen reporting de LinkedIn Ads en B2B lleva pocas métricas y en este orden: conversiones con su ventana de atribución, coste por resultado, quién vio el anuncio (datos demográficos profesionales), rendimiento por anuncio, tasa de envío del formulario y, al final, lo que pasó en el CRM. Lo difícil no es encontrar los números, es saber cuáles son exactos, cuáles son modelados y cuáles llegan con dos días de retraso.

Abajo tienes dónde está cada métrica en Campaign Manager, la señal que indica un problema y cómo llevarlo a Data Studio, que es como se llama otra vez Looker Studio desde abril de 2026.

## ¿En qué orden se revisa un informe de LinkedIn Ads?

| Orden | Qué revisas | Dónde está | Señal de problema |
|---|---|---|---|
| 1 | Conversiones y ventana de atribución | **Measure**, **Conversion tracking** | Nadie sabe qué ventana se usa, o casi todo son conversiones por vista |
| 2 | Estructura y niveles del informe | **Advertise**, pestañas de campañas, conjuntos y anuncios | Comparas niveles distintos o sumas días sueltos |
| 3 | Coste: clics, CPC, CPM y coste por resultado | **Columns**, vista Performance | Juzgas por CTR un conjunto que optimiza a leads |
| 4 | A quién llegas | **Professional Demographics** | Cargos y empresas que no compran |
| 5 | Creatividades y frecuencia | **Columns**, vista Delivery, y **Compare** | Comparas frecuencia entre meses como si fuera un dato exacto |
| 6 | Formulario y CRM | Vista Conversions & leads, **Measure**, **Insights** | Hay leads pero no sabes cuántos llegan a oportunidad |

Si solo puedes mirar dos cosas, mira la 1 y la 4: te dicen qué cuentas como resultado y a quién le estás pagando.

## ¿Qué ventana de atribución usa LinkedIn y por qué cambia el informe?

LinkedIn cuenta dos tipos de conversión: por clic, cuando alguien hizo clic en el anuncio, y por vista, cuando solo lo vio. Según la [ayuda de la ventana de conversión](https://www.linkedin.com/help/lms/answer/a426359), recomienda "a 90-day click, 90-day view window, which is the default in Campaign Manager", y puedes fijar la ventana en 1, 7, 30 o 90 días. Con la API de conversiones o subida por CSV, algunas categorías (entre ellas Lead, Qualified Lead, Marketing Qualified Lead y Sales Qualified Lead) admiten 180 o 365 días.

Tres cosas que cambian la lectura:

- **El recuento depende de la fuente.** Con el Insight Tag, si una persona convierte varias veces dentro de la ventana, cuenta como una, salvo en Purchase y Add to Cart, donde se cuenta cada conversión. Con API de conversiones, CRM o CSV, "Every conversion event is counted for all conversion types, including repeat conversions from the same member."
- **El modelo es de último toque** para la mayoría de tipos de conversión, según la [ayuda de atribución](https://www.linkedin.com/help/lms/answer/a426349).
- **Los cambios no son retroactivos.** Cambiar la ventana solo afecta a lo que se cuenta después; el histórico se queda como estaba. Si la cambias a mitad de trimestre, anótalo en el informe o compararás meses que no se miden igual.

En la pantalla, la vista **Conversions & leads** del desplegable **Columns** separa Click conversions y View conversions ([ayuda de métricas de conversión](https://www.linkedin.com/help/lms/answer/a420212)). Muestra siempre las dos columnas. Con una ventana de vista de 90 días en B2B, una parte de lo que el informe llama conversión es gente que vio un anuncio y llegó a tu web semanas después por otro camino. No es falso, pero no es lo mismo que un clic, y eso se discute con [por qué el último clic te miente](/blog/atribucion-ultimo-clic-miente).

Dos avisos más de la [ayuda de reporting de conversiones](https://www.linkedin.com/help/linkedin/answer/a422513): las conversiones subidas por CSV tardan normalmente entre 24 y 48 horas en aparecer, "In some instances, it can take up to one week", y para proteger la privacidad LinkedIn puede medir parte de las conversiones con modelos en lugar de con datos individuales. Si cierras el informe el día 1, las conversiones offline del final de mes todavía no están.

## ¿Cómo se lee la estructura sin mezclar niveles?

El panel está en **Advertise**, con pestañas para campañas, conjuntos de anuncios y anuncios ([ayuda del panel de reporting](https://www.linkedin.com/help/lms/answer/95189)). Ojo con los nombres: lo que era grupo de campañas es ahora campaña, y lo que era campaña es conjunto de anuncios, como contamos en [cómo optimizar campañas de LinkedIn Ads](/blog/optimizar-campanas-linkedin-ads). Si tu cuadro de mando usa los nombres viejos, actualízalo.

Para exportar: **Advertise**, confirmas el **Time range**, botón **Export**, eliges **Report Type** y después **Time breakdown**: **Daily**, **Monthly** o **All** ([pasos de exportación](https://www.linkedin.com/help/lms/answer/a441785)). Un detalle que rompe informes: según la [lista de informes exportables](https://www.linkedin.com/help/linkedin/answer/107773), el informe de Leads solo sale a nivel de conjunto de anuncios.

La regla para no descuadrar: pide el periodo entero, no sumes días. La [documentación de la API de reporting](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/ads-reporting) avisa de "minor inconsistencies" al sumar métricas diarias frente al total del periodo, y la ayuda de datos demográficos recomienda lo mismo.

## ¿Qué significan los clics y el coste en LinkedIn Ads?

Según la [ayuda de métricas de rendimiento](https://www.linkedin.com/help/lms/answer/80921), Clicks son "Total chargeable clicks based on your ad set's objective", el CTR medio es el porcentaje de esos clics sobre impresiones y el CPM es el gasto dividido entre cada 1.000 impresiones. La métrica que manda es Key results, el número de veces que el conjunto logró el resultado de su objetivo, con su coste por resultado.

La señal de problema es mezclar objetivos en una misma fila del informe. Un conjunto de notoriedad y uno de generación de contactos no tienen el mismo resultado clave, y sumar sus CTR no dice nada. Agrupa el informe por objetivo antes que por fecha.

Y no conviertas el coste por lead en el titular. En ciclos largos, un CPL bajo con leads que no avanzan sale más caro que uno alto que llega a oportunidad: el razonamiento está en [por qué el CPL te engaña en ciclos de venta largos](/blog/cpl-enganoso-ciclos-largos).

## ¿Cómo saber a quién le estás pagando?

Con el informe de datos demográficos profesionales: en **Advertise**, botón **Professional Demographics**, y el desplegable **Display** para elegir cargo, función, empresa, sector, antigüedad, tamaño de empresa o ubicación ([ayuda del informe](https://www.linkedin.com/help/lms/answer/a424171)). Es la única parte del informe que te dice si llegas al comité de compra o a perfiles que nunca van a firmar.

Léelo sabiendo cuatro límites que da la propia ayuda:

- Los datos tardan entre 24 y 48 horas en aparecer.
- Son aproximados: "within three units (impressions, clicks, or conversions)" del resultado real en casi todos los casos. Con volúmenes pequeños, tres unidades es mucho.
- Los totales pueden no coincidir con el resto del informe, porque una persona puede aparecer en varias categorías.
- El histórico llega hasta dos años atrás.

Por API hay más filtros: la [documentación de reporting](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/ads-reporting) indica que los pivotes demográficos tienen "a minimum threshold of 3 events" y solo devuelven los 100 valores principales por creatividad y día. Si un cargo no aparece en tu cuadro de mando, puede que haya quedado por debajo del umbral, no que no esté.

La señal de problema es que entre los cinco cargos con más impresiones haya alguno que no compra. Eso se arregla en segmentación, no en el informe.

## ¿Qué miro de las creatividades y la frecuencia?

Compara anuncios dentro del mismo conjunto con el desplegable **Compare**: **Previous period** para todos los niveles, e **Industry benchmark** o **Self benchmark** solo en conjuntos de anuncios ([ayuda del panel](https://www.linkedin.com/help/lms/answer/95189)).

Para el desgaste, la vista **Delivery** trae alcance y frecuencia media. La [ayuda de métricas de entrega](https://www.linkedin.com/help/lms/answer/118907) es clara: "Delivery metrics for an ad set are modeled, not exact numbers", tardan normalmente entre 24 y 36 horas y LinkedIn recomienda "using these metrics only directionally, and not for historical performance comparisons". Un gráfico de frecuencia mes a mes en el informe de dirección es justo lo que esa ayuda desaconseja.

## ¿Cómo se lleva el formulario y el CRM al informe?

En la vista Conversions & leads, mira Lead form opens y Lead form completion rate. Si usas el campo de correo de trabajo, aparecen variantes "(Work email)" de leads, tasa de envío y coste por lead que excluyen dominios gratuitos o personales ([ayuda de métricas](https://www.linkedin.com/help/lms/answer/a420212)). Ponlas en el informe: la diferencia entre leads totales y leads con correo de empresa es tu primer indicador de calidad. Cómo subir esa calidad está en [cómo optimizar los Lead Gen Forms de LinkedIn](/blog/optimizar-lead-gen-forms-linkedin).

Después, el CRM. LinkedIn tiene tres sitios para cruzarlo:

- **Insights**, en **Measure**: embudo completo del ad account. Para ver oportunidades y cierres necesitas conectar el CRM en Business Manager, y los resultados cubren, en Opportunities won, las oportunidades influidas en los 180 días previos al cierre, y en Pipeline amount, los 180 días previos a la creación de la oportunidad ([ayuda de Measurement Insights](https://www.linkedin.com/help/lms/answer/a7136241)).
- **Companies**, en **Plan**: interacción y, con CRM Sync, ingresos por empresa, exportable a CSV ([ayuda de Companies Hub](https://www.linkedin.com/help/lms/answer/a6884751)). Es el informe para ABM.
- **Revenue Attribution Report**: dentro de Business Manager, con integraciones de HubSpot, Microsoft Dynamics y Salesforce según la [página del producto](https://business.linkedin.com/marketing-solutions/revenue-attribution-report).

En Scale It usamos HubSpot como CRM. Si tus leads no llevan el origen hasta el CRM, ninguno de estos informes sirve: empieza por [conectar tu CRM con las plataformas de anuncios](/blog/conectar-crm-con-plataformas).

## ¿Campaign Manager o Data Studio para el informe?

Campaign Manager para trabajar la cuenta; Data Studio para el informe que lee dirección junto a otros canales. Los conectores de la tabla son de terceros. Precios en diciembre de 2026, sacados hoy de cada página oficial:

| Herramienta | Para qué sirve | Precio de entrada | Punto fuerte | Punto débil |
|---|---|---|---|---|
| [LinkedIn Campaign Manager](https://www.linkedin.com/help/lms/answer/95189) | Panel nativo y exportación CSV | Incluido con la cuenta de anuncios | Demográficos, benchmarks e Insights con CRM | Solo LinkedIn |
| [Data Studio](https://docs.cloud.google.com/data-studio/welcome) | Cuadros de mando con varias fuentes | "no-cost"; la versión Pro remite a su [página comercial](https://docs.cloud.google.com/data-studio/pro-subscription-overview) | Gratis y compartible | Depende de un conector para LinkedIn |
| [Porter Metrics](https://portermetrics.com/en/pricing/) | Conector | Free, 0 USD, 3 cuentas | Plan gratis con LinkedIn Ads | El plan gratis da 30 días de histórico |
| [Windsor.ai](https://windsor.ai/pricing/) | Conector | Free tras 30 días de prueba; Basic, 19 USD al mes pagando al año | 75 cuentas en Basic | El gratis se queda en 1 fuente y 1 cuenta |
| [Supermetrics](https://supermetrics.com/pricing) | Conector | Starter, 44 USD al mes pagando al año o 59 USD en mensual | 14 días de prueba sin tarjeta | 2 fuentes y 2 cuentas por fuente en Starter |

Criterio: una sola cuenta y un informe mensual, Porter gratis vale si el informe es del mes en curso, pero con 30 días de histórico no hay comparación interanual. Varias cuentas de LinkedIn, Windsor Basic. Si ya mezclas cuatro o cinco plataformas, mira cuántas fuentes cubre cada plan antes de mirar el precio. Para diseñar el cuadro antes de conectar nada tienes la [skill de especificación de un dashboard en Looker Studio](/skills/especificacion-looker-studio), y la plantilla del documento mensual en la [skill de informe de paid social](/skills/informe-mensual-paid-social).

## ¿Qué ha cambiado en el reporting de LinkedIn Ads en el último año?

Solo lo confirmado por fuente oficial.

| Cambio | Qué implica | Fuente |
|---|---|---|
| Abril de 2026: Looker Studio vuelve a llamarse Data Studio | Las guías y menús con el nombre viejo describen el mismo producto | [Google](https://docs.cloud.google.com/data-studio/welcome) |
| Versión 202605 de la API: métrica `appointmentsScheduled` | Mide las citas reservadas desde campañas de generación de contactos; la ayuda de métricas también lista Appointments booked | [Cambios de la Marketing API](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/recent-changes) |
| Versión 202608: tipos `MARKETING_QUALIFIED_LEAD` y `SALES_QUALIFIED_LEAD` | Puedes devolver MQL y SQL por separado e informar de los dos | Misma fuente |
| Septiembre de 2026: ventana de 180 días además de la de 365 | Opción intermedia para ciclos largos en conversiones por API, disponible en todas las versiones activas | Misma fuente |

## Los errores de reporting que más se repiten en B2B

**Sumar días para sacar el mes.** Descuadra con la interfaz, sobre todo en demográficos. Pide el periodo entero.

**Mezclar conversiones por vista y por clic en una sola cifra** sin decir la ventana. Muestra las dos columnas y escribe la ventana en la cabecera.

**Cerrar el informe el día 1.** Las conversiones por CSV y los demográficos tardan días.

**Presentar la frecuencia como dato histórico.** LinkedIn la da como modelada y direccional.

**Parar el informe en el lead.** Sin CRM no sabes qué campaña trae negocio. Si quieres revisar una cuenta con un asistente de IA, la [skill de diagnóstico de campañas de LinkedIn Ads](/skills/diagnostico-campanas-linkedin-ads) sigue este orden, y se instala como explicamos en [skills en ChatGPT](/blog/skills-en-chatgpt), [skills en Gemini](/blog/skills-en-gemini) o [skills en Claude](/blog/skills-en-claude). Si lo quieres automatizado de punta a punta, mira [el agente de IA para el reporting de marketing](/blog/agente-ia-reporting-campanas). Y si prefieres que lo llevemos nosotros, eso es [paid](/servicios/paid).

## Preguntas frecuentes

**¿Qué métricas poner en un informe de LinkedIn Ads?**
Gasto, resultados clave y coste por resultado por objetivo, conversiones por clic y por vista con su ventana, leads con correo de empresa, tasa de envío del formulario, demográficos por cargo y empresa, y oportunidades del CRM.

**¿Cuál es la ventana de atribución por defecto de LinkedIn Ads?**
90 días por clic y 90 días por vista, según la ayuda de LinkedIn. Puedes cambiarla a 1, 7, 30 o 90 días, y el cambio solo afecta a las conversiones posteriores.

**¿Cómo conectar LinkedIn Ads con Looker Studio?**
Con un conector de terceros como Porter Metrics, Windsor.ai o Supermetrics. Looker Studio se llama Data Studio desde abril de 2026 y sigue siendo gratis.

**¿Por qué no coinciden los datos de LinkedIn Ads con mi informe?**
Normalmente por sumar días, por los demográficos aproximados, por conversiones offline que tardan hasta una semana o por una ventana de atribución distinta.

**¿Cómo exportar un informe de LinkedIn Ads?**
En Advertise, confirma el Time range, pulsa Export, elige el Report Type y el Time breakdown (Daily, Monthly o All) y exporta a CSV.
