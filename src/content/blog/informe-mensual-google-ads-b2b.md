---
title: "Informe mensual de Google Ads para B2B: qué métricas incluir"
description: "Qué métricas lleva un informe de Google Ads mensual en B2B, en qué orden se leen, cuándo cerrarlo y cómo montarlo con Google Ads, Data Studio y GA4."
pubDate: 2026-12-22
author: "Philippe Saint-Hubert"
cluster: "paid"
tags: ["paid", "google ads", "reporting", "ga4", "B2B"]
---

Un informe mensual de Google Ads en B2B lleva, en este orden: qué conversiones se cuentan y si cambiaron, gasto y cuota de impresiones perdida, coste por conversión con los cambios hechos en la cuenta, términos de búsqueda, anuncios y página de destino, y al final cuántos leads llegaron a oportunidad en el CRM. Si el informe empieza por clics y CTR, está contando lo que pasó, no por qué pasó.

Abajo tienes dónde está cada dato en Google Ads, la señal que indica un problema, cuándo se puede cerrar el mes sin que los números se muevan y qué pieza monta cada herramienta: Google Ads, Data Studio (el antiguo Looker Studio) y Google Analytics 4.

## ¿Qué métricas lleva un informe mensual de Google Ads?

| Orden | Qué revisas | Dónde está | Señal de problema |
|---|---|---|---|
| 1 | Medición: columna Conversiones y acciones principales | Columna Conversiones ([ayuda](https://support.google.com/google-ads/answer/6270625?hl=es)) | Alguien añadió o cambió una acción principal a mitad de mes |
| 2 | Estructura y presupuesto: gasto y cuota de impresiones perdida | Columnas de cuota de impresiones ([ayuda](https://support.google.com/google-ads/answer/7103314?hl=es)) | Campaña que convierte con cuota perdida por presupuesto alta |
| 3 | Pujas: coste por conversión y cambios del mes | Campañas, Historial de cambios | El coste se movió y nadie sabe qué se tocó |
| 4 | Segmentación: términos de búsqueda | Campañas, Estadísticas e informes, Términos de búsqueda | Gasto en búsquedas sin intención de compra |
| 5 | Anuncios: rendimiento por anuncio | Nivel de anuncio de cada grupo | Comparas anuncios de grupos distintos |
| 6 | Página de destino: tasa de conversión | GA4, sección Publicidad | Más clics y menos conversiones tras un cambio en la web |
| 7 | CRM: leads cualificados y oportunidades por campaña | Tu CRM | El informe termina en el formulario |

Es el mismo orden que usamos para [optimizar campañas de Google Ads en B2B](/blog/optimizar-campanas-google-ads-b2b), aplicado a leer un mes cerrado. Si solo tienes espacio para dos bloques, quédate con el 1 y el 7: qué cuentas como resultado y si ese resultado vende.

## ¿Qué columna de conversiones va en el informe?

La columna Conversiones, no Todas las conversiones. Según la [ayuda de seguimiento de conversiones](https://support.google.com/google-ads/answer/6270625?hl=es), Conversiones recoge las acciones de conversión principales y es la que usan las pujas; Todas las conversiones suma también las secundarias y fuentes especiales como las conversiones post-impresión.

En la cabecera del informe escribe qué acciones son principales ese mes. Si alguien convirtió en principal una descarga de PDF el día 12, la columna sube y no ha mejorado nada. Para revisar las acciones antes de cerrar el mes, la skill de [auditoría de eventos de GA4](/skills/auditoria-eventos-ga4) comprueba qué eventos llegan y cuáles cuentan como clave.

## ¿Cuándo se puede cerrar el informe del mes?

Unos días después de que acabe, no el día 1. Hay tres motivos, todos en la ayuda oficial:

- **Las conversiones se asignan a la fecha del clic.** Las columnas principales "se calculan en función de cuándo se hace clic, no de cuándo tiene lugar la conversión" ([ayuda de conversiones](https://support.google.com/google-ads/answer/6270625?hl=es)). Un clic del 29 de noviembre que convierte el 4 de diciembre suma a noviembre, así que noviembre sigue subiendo en diciembre. En B2B, con decisiones lentas, esto pesa.
- **La cuota de impresiones llega tarde.** "Todas las métricas de cuota de impresiones se actualizan en 1 o 2 días" ([ayuda de cuota de impresiones](https://support.google.com/google-ads/answer/7103314?hl=es)).
- **Los datos de Google Ads en GA4** aparecen "en un plazo de 48 horas" tras vincular las cuentas ([ayuda de vinculación](https://support.google.com/analytics/answer/9379420?hl=es)).

Si dirección quiere el informe el primer día hábil, entrégalo y marca las conversiones de los últimos días como provisionales. Para comparar con el CRM, que registra cuándo entró el lead, usa las columnas "(por momento de conv.)", como Conversiones (por momento de conv.), que cuentan cada conversión en la fecha en que ocurrió. La misma ayuda indica que tienen datos "desde marzo del 2019" y que no incluyen visitas ni ventas en tienda.

## ¿Por qué no cuadran Google Ads y GA4 en el informe?

Porque miden con reglas distintas, y la diferencia es normal. La [ayuda de conversiones de Google Ads](https://support.google.com/google-ads/answer/6270625?hl=es) habla de discrepancias "a menudo de hasta el 20 %" frente a otras herramientas de analítica, por modelos de atribución distintos y porque Google Ads asigna la conversión a la fecha del clic.

En GA4, la [ayuda sobre conversiones y eventos clave](https://support.google.com/analytics/answer/13965727?hl=es) atribuye las diferencias a los ajustes de la propiedad (canales que pueden recibir contribuciones, modelo de atribución, ventana de conversión, método de recuento), a los ajustes del informe (como el momento de atribución) y a las señales de identidad.

Qué hacer en el informe:

- Elige **una** fuente para el número de conversiones de Google Ads y dilo en la cabecera. Para el informe de paid, la de Google Ads; GA4 para comparar canales.
- Si tienes el informe "Rendimiento de las conversiones" de GA4 (en **Publicidad**), con la fuente Google Ads seleccionada, "Todas las conversiones" "coincidirá con el número que se muestra en Google Ads" ([ayuda del informe](https://support.google.com/analytics/answer/14715749?hl=es)). Está en beta, con lanzamiento gradual, y solo cubre conversiones compartidas con Google Ads.
- Busca coherencia de tendencia, no el mismo número.

Si lo que no cuadra es GA4 contra el CRM, la skill de [cuadre entre GA4 y el CRM](/skills/cuadre-ga4-vs-crm) recorre las causas una a una.

## ¿Cómo se lee la cuota de impresiones en el informe mensual?

Separando lo que perdiste por presupuesto de lo que perdiste por ranking, porque se arreglan al revés. Las columnas son "Cuota de impresiones de búsqueda", "Cuota de impresiones perdidas de búsqueda (presupuesto)" y "Cuota de impresiones perdidas de búsqueda (ranking)" ([ayuda de cuota de impresiones](https://support.google.com/google-ads/answer/7103314?hl=es)).

Dos límites que cambian cómo lo presentas:

- De la pérdida por presupuesto, la ayuda dice: "Estos datos solo se ofrecen a nivel de campaña". No la busques por grupo de anuncios.
- Estas métricas salen solo de la Red de Búsqueda, "no de la Red de Display ni de la red de partners de búsqueda" ([ayuda de la métrica](https://support.google.com/google-ads/answer/2497703?hl=es)).

La señal de problema es una campaña con buen coste por lead cualificado que pierde impresiones por presupuesto: es el dinero más fácil del mes siguiente. Si la pérdida es por ranking, la conversación va de calidad y pujas, y para eso tienes la skill de [diagnóstico de cuota de impresiones](/skills/diagnostico-cuota-impresiones).

## ¿Cómo explico qué cambió en la cuenta durante el mes?

Con el historial de cambios, que es lo que convierte un informe descriptivo en uno que explica. Está en el menú **Campañas**, **Historial de cambios**, y muestra "cuándo has pausado una campaña, quién ha añadido una palabra clave y los importes de los presupuestos anteriores", con columna de usuario y filtro por tipo de cambio. Guarda los últimos dos años ([ayuda del historial](https://support.google.com/google-ads/answer/19888?hl=es)).

Pon en el informe una tabla corta: fecha, cambio, quién y qué métrica esperabas que moviera. Cuando el coste por conversión salta, lo primero es cruzarlo con esa tabla y con los cambios en la web, antes de culpar a la competencia.

## ¿Qué miro de términos de búsqueda, anuncios y página de destino?

**Términos de búsqueda.** En **Campañas**, **Estadísticas e informes**, **Términos de búsqueda** ([ayuda del informe](https://support.google.com/google-ads/answer/2472708?hl=es)). En el mensual basta con los que más gasto movieron y los que se excluyeron. Recuerda que los términos con poca actividad se omiten por privacidad, así que el informe no muestra todo el gasto.

**Anuncios.** Compara anuncios dentro del mismo grupo. Un anuncio de la campaña de marca suele ganar a cualquiera de la genérica, y no dice nada de ninguno de los dos.

**Página de destino.** Si la tasa de conversión cayó y el historial no muestra cambios en la cuenta, pregunta qué se tocó en la web. En GA4, con las cuentas vinculadas, el informe en **Publicidad**, **Rendimiento**, **Google Ads** cruza campaña, palabra clave y consulta con clics, coste y conversiones ([ayuda del informe](https://support.google.com/analytics/answer/14617038?hl=es)).

## ¿Google Ads, Data Studio o GA4 para montar el informe?

Las tres, cada una para una cosa:

| Herramienta | Para qué sirve en el informe | Punto fuerte | Punto débil |
|---|---|---|---|
| [Google Ads](https://support.google.com/google-ads/answer/6201327?hl=es) (Editor de informes) | Tablas del mes y envío programado | Los datos son los de la cuenta, sin conector | Solo Google Ads; esta ayuda solo pone como ejemplo de frecuencia "diaria o semanal" y no menciona una opción mensual |
| [Data Studio](https://docs.cloud.google.com/data-studio/welcome) | Cuadro de mando para dirección | "no-cost" y con conector nativo de Google Ads | Desde una cuenta de administrador, "up to 50 sub-accounts per data source" ([conector](https://docs.cloud.google.com/data-studio/connect-to-google-ads)) |
| [Google Analytics 4](https://support.google.com/analytics/answer/14617038?hl=es) | Qué pasa después del clic y comparar canales | Mismo informe para Google Ads y el resto del tráfico | Sus conversiones no cuadran con las de Google Ads; la sección Publicidad solo está en ordenador |

En Scale It usamos Google Analytics 4 para la analítica web y HubSpot como CRM. El reparto práctico: las tablas de trabajo salen de Google Ads, la página de una hoja para dirección vive en Data Studio y GA4 aporta el comportamiento en la web. El Editor de informes está en **Campañas**, **Editor de informes**, y los informes guardados que nadie abre en 18 meses se borran solos ([ayuda del editor](https://support.google.com/google-ads/answer/6201327?hl=es)).

Si vas a meter también LinkedIn o Meta en el mismo panel, lo más práctico suele ser un conector de pago: los comparamos con precios en [herramientas de informes de Google Ads con IA](/blog/mejores-herramientas-informes-marketing-ia), y qué métricas leer en LinkedIn está en [reporting de LinkedIn Ads en B2B](/blog/metricas-reporting-linkedin-ads).

## ¿Qué ha cambiado en el último año para el informe de Google Ads?

Solo lo confirmado por fuente oficial:

| Cambio | Qué implica | Fuente |
|---|---|---|
| Abril de 2026: Looker Studio vuelve a llamarse Data Studio | Las guías con el nombre viejo describen el mismo producto | [Google Cloud](https://docs.cloud.google.com/data-studio/welcome) |
| 4 de mayo de 2026: el conector de Google Ads en Data Studio retira los campos de extensiones de ubicación | Revisa los paneles que los usaban | [Conector de Google Ads](https://docs.cloud.google.com/data-studio/connect-to-google-ads) |
| 15 de junio de 2026: GA4 usa el modo de consentimiento como único control de las cookies e IDs de Google Ads | Antes también dependía de Google Signals; si comparas con meses anteriores, anota el cambio de control | [Ayuda de GA4](https://support.google.com/analytics/answer/13965727?hl=es) |

## Errores típicos en el informe mensual de Google Ads en B2B

**Titular con el coste por lead.** En ciclos largos no sabe nada de ingresos; el razonamiento está en [por qué el CPL te engaña](/blog/cpl-enganoso-ciclos-largos). Titula con leads cualificados u oportunidades por campaña.

**Comparar meses con acciones de conversión distintas.** Anota los cambios de acciones principales en la cabecera.

**Cerrar el día 1 y dar por mala una caída** que solo es conversión pendiente.

**Mezclar marca y genérica en la misma fila.** La marca maquilla cualquier media.

**Parar en el formulario.** Sin el origen del lead en el CRM no hay forma de decir qué campaña vende: empieza por [conectar el CRM con las plataformas](/blog/conectar-crm-con-plataformas).

Para redactar la lectura del mes con un asistente, la skill de [informe mensual de Google Ads](/skills/informe-mensual-google-ads) cruza los exports con el CRM y separa causas confirmadas de supuestas; se instala como explicamos en [skills en ChatGPT](/blog/skills-en-chatgpt) o [skills en Gemini](/blog/skills-en-gemini), y si prefieres adaptarla, en [cómo crear una skill en ChatGPT](/blog/crear-una-skill-en-chatgpt). Si quieres el informe automatizado de punta a punta, mira [el agente de IA para el reporting de marketing](/blog/agente-ia-reporting-campanas). Y si prefieres que lo llevemos nosotros, es parte de [paid](/servicios/paid).

## Preguntas frecuentes

**¿Qué métricas debe tener un informe mensual de Google Ads?**
Conversiones con las acciones principales del mes, gasto, coste por conversión, cuota de impresiones perdida por presupuesto y por ranking, términos de búsqueda con más gasto, cambios hechos en la cuenta y, en B2B, leads cualificados y oportunidades por campaña según el CRM.

**¿Por qué cambian las conversiones del mes pasado en Google Ads?**
Porque las columnas principales asignan la conversión a la fecha del clic. Quien hizo clic a final de mes y convierte días después suma al mes anterior.

**¿Se puede programar un informe mensual en Google Ads?**
Sí, desde el [Editor de informes](https://support.google.com/google-ads/answer/6201327?hl=es). La ayuda solo pone como ejemplo la frecuencia "diaria o semanal"; comprueba en tu cuenta qué opciones te ofrece.

**¿Por qué no coinciden las conversiones de Google Ads y Google Analytics?**
Por la atribución, la fecha que usa cada una, las ventanas de conversión y el consentimiento. Google habla de diferencias "a menudo de hasta el 20 %".

**¿Looker Studio sigue sirviendo para el informe de Google Ads?**
Sí. Desde abril de 2026 se llama Data Studio, sigue siendo gratis y tiene conector nativo de Google Ads.
