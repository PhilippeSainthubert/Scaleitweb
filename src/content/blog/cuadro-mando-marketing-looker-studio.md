---
title: "Cuadros de mando de marketing en Looker Studio: qué incluir en B2B"
description: "Qué páginas y métricas lleva un cuadro de mando de marketing B2B en Looker Studio, y cuándo te sirven mejor GA4, Google Ads, HubSpot o Power BI."
pubDate: 2026-12-23
author: "Philippe Saint-Hubert"
cluster: "revops"
tags: ["looker studio", "cuadro de mando", "ga4", "google ads", "reporting"]
---

Un cuadro de mando de marketing B2B en Looker Studio (desde abril de 2026, Data Studio) lleva cinco páginas: definiciones y fuentes, embudo hasta oportunidad, canales, campañas de pago y salud de los datos. Lo que lo hace útil no es el diseño, sino que el último bloque venga del CRM: sin leads cualificados y oportunidades por canal, el panel solo cuenta visitas y formularios.

Abajo tienes qué va en cada página, de dónde sale cada dato y en qué casos te conviene más montar el panel en GA4, en Google Ads, en HubSpot o en Power BI. Los precios los saqué hoy, 23 de diciembre de 2026, de las páginas oficiales.

## ¿Looker Studio y Data Studio son lo mismo?

Sí. Google lo dice así: "In April 2026, the Looker Studio product name returned to its original name: Data Studio", y la dirección antigua redirige a la nueva ([documentación de Data Studio](https://docs.cloud.google.com/data-studio/welcome)). Sigue siendo "a no-cost tool". Las plantillas y guías con el nombre Looker Studio describen el mismo producto, así que en este artículo uso los dos nombres según convenga.

## ¿Qué páginas lleva un cuadro de mando de marketing B2B en Looker Studio?

| Página | Qué responde | Métricas | Fuente |
|---|---|---|---|
| 1. Definiciones | Qué significa cada número | Qué cuenta como lead, MQL y oportunidad; qué eventos clave de GA4 y qué acciones principales de Google Ads | Texto fijo en el informe |
| 2. Embudo | Cuánto negocio sale de marketing | Leads, leads cualificados, oportunidades e ingresos por mes y por canal | CRM (Hojas de cálculo o BigQuery) |
| 3. Canales | Qué canal trae el negocio | Sesiones, eventos clave y leads del CRM por grupo de canales | GA4 y CRM |
| 4. Paid | Dónde va el gasto | Coste, conversiones, coste por lead cualificado, cuota de impresiones perdida | Google Ads y CRM |
| 5. Salud de datos | Si te puedes fiar del resto | Leads sin origen, eventos clave que dejan de llegar, diferencias GA4 frente a CRM | GA4 y CRM |

El orden importa. Si la primera página es un gráfico de sesiones, la reunión se queda ahí. Empieza por el embudo hasta oportunidad y deja el tráfico para cuando haya que explicar por qué cambió.

### Página 1: definiciones

Una caja de texto con qué cuenta como lead, qué es un lead cualificado en tu empresa y qué eventos y conversiones se suman. Parece burocracia y es lo que más discusiones ahorra: GA4 cuenta eventos en la web y el CRM guarda registros, con duplicados y altas manuales. Si no tienes escrito qué fuente manda en cada métrica, la skill [especificacion-looker-studio](/skills/especificacion-looker-studio) te deja la especificación del informe con fuentes, campos calculados y filtros antes de tocar un gráfico.

### Página 2: embudo hasta oportunidad

Leads, leads cualificados, oportunidades e ingresos por mes de creación y por canal de origen. Sale del CRM, no de GA4. Antes de dibujarla, comprueba que tu CRM tiene los campos para calcularlo: la skill [panel-metricas-revops-definicion](/skills/panel-metricas-revops-definicion) cruza cada métrica con tus propiedades y dice cuáles se pueden calcular y qué campo falta. Por qué el coste por lead no basta en ciclos largos lo tienes en [por qué el CPL te engaña](/blog/cpl-enganoso-ciclos-largos), y qué métricas de ventas merecen estar, en [KPIs de ventas B2B](/blog/kpis-ventas-b2b).

### Página 3: canales

Sesiones y eventos clave de GA4 por grupo de canales, al lado de los leads del CRM por origen. No esperes que cuadren: GA4 atribuye con sus propias reglas y el CRM guarda el origen que registró. Antes de fiarte de los eventos clave, la skill [auditoria-eventos-ga4](/skills/auditoria-eventos-ga4) revisa qué eventos llegan y cuáles cuentan. El porqué de las diferencias entre canales está en [atribución en B2B: por qué el último clic te miente](/blog/atribucion-ultimo-clic-miente).

### Página 4: paid

Coste, conversiones y cuota de impresiones perdida de Google Ads, más el coste por lead cualificado cruzando con el CRM. El detalle de qué columnas usar y cuándo cerrar el mes está en el [informe mensual de Google Ads para B2B](/blog/informe-mensual-google-ads-b2b), y si también tienes LinkedIn, en [reporting de LinkedIn Ads](/blog/metricas-reporting-linkedin-ads).

### Página 5: salud de los datos

Leads sin origen, semanas en que un evento clave cae a cero y diferencia entre leads de GA4 y del CRM. Es la página que nadie pide y la que avisa de que las demás están mal.

## ¿Looker Studio, GA4, Google Ads, HubSpot o Power BI para el cuadro de mando?

| Herramienta | Para qué sirve en el panel | Precio de entrada (dic. 2026) | Punto fuerte | Punto débil |
|---|---|---|---|---|
| [Data Studio (Looker Studio)](https://cloud.google.com/looker-studio) | Panel que junta varias fuentes | Gratis; Pro, 9 $ por usuario y proyecto al mes | Conectores gratis de Google Ads, GA4 y Hojas de cálculo | GA4 consume cuota de API; su página de fuentes no nombra LinkedIn ni Meta entre los conectores de Google |
| [GA4](https://marketingplatform.google.com/about/analytics/) | Comportamiento en la web y comparación de canales | Gratis | Colecciones y exploraciones sin conector | No ve el CRM ni el gasto de otras plataformas |
| [Google Ads](https://support.google.com/google-ads/answer/6379084?hl=es) | Panel de las campañas de Google | Esta ayuda no menciona coste; viene dentro de la cuenta | Datos de la cuenta tal cual, sin conector | Solo Google Ads |
| [HubSpot](https://www.hubspot.com/pricing/marketing) | Paneles sobre el CRM | Free: 0 $, hasta 2 usuarios | El embudo hasta ingresos vive ahí | Professional, desde 800 $ al mes más una incorporación obligatoria de pago único de 3.000 $ |
| [Power BI](https://www.microsoft.com/es-es/power-platform/products/power-bi/pricing) | Panel corporativo con muchas fuentes | Desktop gratis; compartir pide Pro, 12,10 € por usuario y mes en anual, sin IVA | Modelo de datos potente | Cada persona que comparte paga licencia |

Si te sobra con una regla: Data Studio para el panel de dirección, GA4 y Google Ads para el trabajo diario de cada canal, y HubSpot o Power BI solo si el CRM o la empresa ya viven ahí.

## Data Studio (Looker Studio): para quién sí y para quién no

Es gratis y Pro cuesta "$9 per user per project per month", con el aviso de que el precio "varies depending on the length of the customer's subscription"; Pro añade soporte y gestión de contenido en equipo ([precios](https://cloud.google.com/looker-studio)). Sus conectores de Google son gratis e incluyen "Google Sheets, Google Ads, Google Analytics, and other Google Marketing Platform products"; esa página no nombra LinkedIn ni Meta y avisa de que los conectores de la comunidad "may cost money to use" ([fuentes de datos](https://docs.cloud.google.com/looker/docs/studio/about-data-sources)).

Tres límites que deciden cómo montas el panel:

- **Combinaciones.** "You can blend up to five distinct data sources", y en los cruces solo admite igualdad entre campos ([cómo funcionan las combinaciones](https://docs.cloud.google.com/looker/docs/studio/how-blends-work-in-looker-studio)). Para unir Google Ads con el CRM necesitas una clave idéntica en los dos lados, normalmente el nombre de campaña o la UTM. Sin una nomenclatura fija, el cruce no casa; la skill [nomenclatura-utm-b2b](/skills/nomenclatura-utm-b2b) la deja definida.
- **Frescura.** Los productos de marketing de Google, como Google Ads o Search Console, se refrescan "every 12 hours" y, según la misma página, "That rate can't be changed"; Hojas de cálculo se refresca por defecto cada 15 minutos ([frescura de datos](https://docs.cloud.google.com/data-studio/manage-data-freshness)). Sirve para dirección, no para vigilar una campaña en directo.
- **Cuota de GA4.** Los informes con GA4 "are subject to Google Analytics Data API (GA4) quotas" y, si las superan, "may display an error message" ([conector de GA4](https://docs.cloud.google.com/data-studio/connect-to-google-analytics)). Una propiedad estándar tiene 200.000 tokens al día y 40.000 por hora ([cuotas de la API de GA4](https://developers.google.com/analytics/devguides/reporting/data/v1/quotas)). La guía de Google propone usar credenciales del propietario, porque "Owner credentials allow multiple report viewers to share the same cached data without consuming new quota tokens", y "Reduce the number of charts across your report pages" ([guía de problemas](https://docs.cloud.google.com/data-studio/troubleshooting-guide)).

Con cuentas de administrador de Google Ads, el conector lee "up to 50 sub-accounts per data source" ([conector de Google Ads](https://docs.cloud.google.com/data-studio/connect-to-google-ads)).

**Para ti si** quieres un panel para dirección que junte Google Ads, GA4 y el CRM exportado a una hoja. **No para ti si** necesitas LinkedIn y Meta sin pagar un conector, o si el panel lo van a abrir decenas de personas sobre GA4 sin que nadie gestione la cuota.

## GA4: para quién sí y para quién no

Google dice que Analytics da sus herramientas "free of charge" ([Google Analytics](https://marketingplatform.google.com/about/analytics/)). Para paneles, tienes colecciones en la Biblioteca: "Cada propiedad puede tener hasta 7 colecciones", y personalizarlas pide rol de administrador o editor ([ayuda de colecciones](https://support.google.com/analytics/answer/10460557?hl=es)). Las exploraciones permiten "hasta 200 exploraciones individuales por usuario y por propiedad", y quien tiene rol de lector puede verlas compartidas, "pero no editarlas" ([ayuda de exploraciones](https://support.google.com/analytics/answer/7579450?hl=es)).

**Para ti si** quien lo mira es el equipo de marketing y la pregunta es qué hace la gente en la web. **No para ti si** el panel tiene que llegar a oportunidades: GA4 no ve el CRM, y para eso está la skill [cuadre-ga4-vs-crm](/skills/cuadre-ga4-vs-crm) cuando los números no casan.

## Google Ads: para quién sí y para quién no

Google Ads tiene paneles de control con "tarjetas de resultados, informes y notas", que puede ver cualquier usuario con acceso a la cuenta, salvo los que tienen acceso solo de correo, y se envían por correo programado ([ayuda de paneles](https://support.google.com/google-ads/answer/6379084?hl=es)). Hay además una versión nueva con IA, pero su ayuda dice que se aplica a anunciantes "que participan en una beta cerrada" ([Paneles de Google Ads](https://support.google.com/google-ads/answer/17000140?hl=es)). Para tablas de trabajo está el Editor de informes, en el menú Campañas ([ayuda del editor](https://support.google.com/google-ads/answer/6201327?hl=es)).

**Para ti si** quien lo mira gestiona las campañas. **No para ti si** el panel es para dirección: no cruza con GA4 ni con el CRM.

## HubSpot: para quién sí y para quién no

El plan Free de Marketing Hub cuesta 0 $, "Free for up to 2 users", e incluye paneles de informes. Professional cuesta desde 800 $ al mes con 3 licencias incluidas, y exige una incorporación de pago único: "required, one-time Professional Onboarding for a fee of $3,000" ([precios de Marketing Hub](https://www.hubspot.com/pricing/marketing)). En Scale It usamos HubSpot como CRM.

**Para ti si** el embudo hasta ingresos ya vive en HubSpot y quieres el panel donde está el dato. **No para ti si** necesitas cruzar con detalle el gasto de Google Ads y GA4: ahí Data Studio con el CRM exportado da más libertad. Cómo llevar el dato del CRM a las plataformas lo explicamos en [conectar tu CRM con las plataformas](/blog/conectar-crm-con-plataformas).

## Power BI: para quién sí y para quién no

Power BI Desktop es gratis. La cuenta gratuita no comparte: hay que "Actualizar a Pro o Premium para compartir informes". Pro cuesta 12,10 € por usuario al mes, pagado anualmente, y "El precio no incluye IVA" ([precios de Power BI](https://www.microsoft.com/es-es/power-platform/products/power-bi/pricing)).

**Para ti si** la empresa ya trabaja con Microsoft y el panel de marketing es una pestaña más del de finanzas y ventas. **No para ti si** sois un equipo pequeño que solo usa Google Ads y GA4: pagas licencia por cada persona que comparte, y Data Studio hace lo mismo gratis.

## ¿Cuál elijo según mi caso?

- **Pyme B2B con Google Ads, GA4 y un CRM:** Data Studio, con el CRM exportado a una hoja y una UTM fija como clave de cruce.
- **El CRM es HubSpot y dirección solo quiere el embudo:** los paneles de HubSpot, y Data Studio solo si hace falta cruzar con el gasto.
- **Varias plataformas de pago:** Data Studio más un conector; los comparamos con precios en [herramientas de informes con IA](/blog/mejores-herramientas-informes-marketing-ia).
- **Empresa en Microsoft con BI propio:** Power BI.

Si quieres que un asistente te prepare la especificación del panel, la skill [especificacion-looker-studio](/skills/especificacion-looker-studio) se instala como explicamos en [skills en ChatGPT](/blog/skills-en-chatgpt) o en [skills en Gemini](/blog/skills-en-gemini). Y si prefieres que el informe lo redacte un sistema propio, mira [el agente de IA para el reporting de marketing](/blog/agente-ia-reporting-campanas).

## Preguntas frecuentes

**¿Qué debe incluir un dashboard de marketing B2B?**
Definiciones, embudo hasta oportunidad con datos del CRM, canales, campañas de pago y una página de salud de los datos. Sin el CRM, el panel se queda en tráfico y formularios.

**¿Looker Studio es gratis?**
Sí. Desde abril de 2026 se llama Data Studio y Google lo describe como "a no-cost tool". Pro cuesta 9 $ por usuario y proyecto al mes.

**¿Cómo conectar LinkedIn Ads a Looker Studio?**
La página de fuentes de datos de Google no nombra LinkedIn entre sus conectores gratuitos, así que tendrás que buscar uno de la comunidad (la misma página avisa de que pueden costar dinero) o pasar los datos por una hoja de cálculo.

**¿Por qué mi informe de Looker Studio con GA4 da error de cuota?**
Porque usa la cuota de la API de GA4: 200.000 tokens al día por propiedad estándar. Google recomienda credenciales del propietario y menos gráficos por página.

**¿Cuántas fuentes se pueden combinar en Looker Studio?**
Hasta cinco por combinación, y solo con cruces por igualdad entre campos.

## Cómo lo hacemos

Primero se escriben las definiciones y se comprueba que el CRM guarda el origen de cada lead; después el panel. En Scale It usamos Google Analytics 4 para la analítica web y HubSpot como CRM, y la página del embudo se revisa contra el CRM antes de enseñarla.

Es parte de [RevOps y CRM](/servicios/revops-crm). Si quieres, [media hora y miramos tu cuadro de mando](/#contacto).
