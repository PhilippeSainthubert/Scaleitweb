---
title: "Cómo optimizar campañas de Microsoft Ads (Bing) en B2B"
description: "Qué revisar en Microsoft Ads y en qué orden: UET y conversiones offline, la importación de Google, pujas, segmentación por LinkedIn, anuncios y landing."
pubDate: 2026-12-29
author: "Philippe Saint-Hubert"
cluster: "paid"
tags: ["paid", "microsoft ads", "bing ads", "optimización", "B2B"]
---

Una campaña de Microsoft Ads se optimiza en este orden: medición y conversiones, estructura (y lo que dejó mal la importación desde Google), pujas, segmentación, anuncios y página de destino. En B2B, lo que más cambia el resultado es que la plataforma reciba los leads cualificados desde tu CRM y que entiendas qué hace de verdad la segmentación por perfil de LinkedIn, porque en búsqueda solo ajusta la puja y no deja fuera a nadie.

Muchas cuentas de Microsoft Ads nacen como copia de Google Ads, y eso arrastra errores. Los menús van en inglés, como en la ayuda oficial.

## ¿En qué orden hay que revisar una cuenta de Microsoft Ads?

| Orden | Qué revisas | Señal de que hay problema | Cada cuánto |
|---|---|---|---|
| 1 | UET, objetivos de conversión y conversiones offline | Etiqueta en **Tag inactive**, o la conversión principal es "formulario enviado" | Mensual, y tras tocar la web |
| 2 | Estructura e importación desde Google | Importación programada que sobrescribe pujas y presupuestos sin que nadie lo sepa | Mensual |
| 3 | Pujas | Menos de 30 conversiones en los últimos 30 días con puja por conversiones | Cada 2 a 4 semanas |
| 4 | Segmentación: términos de búsqueda, ubicación y LinkedIn | Gasto en términos sin intención, o ajustes de LinkedIn que se multiplican sin control | Semanal |
| 5 | Anuncios y AI Max | Títulos fijados en todas las posiciones, o AI Max activado sin revisar | Mensual |
| 6 | Página de destino | AI Max manda tráfico a URL que no elegiste | Trimestral |

Si solo tienes una hora al mes, gástala en los pasos 1 y 4.

## ¿Cómo compruebo que la etiqueta UET y las conversiones funcionan?

**Dónde mirar.** Según la [ayuda de configuración de UET](https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_setup_master), en el menú de la izquierda, **Conversions** y luego **UET**. La etiqueta tiene tres estados: **Unverified** (Microsoft aún no ha recibido datos; la verificación puede tardar hasta 24 horas), **Tag active** y **Tag inactive**, que significa que no ha llegado ningún dato en las últimas 24 horas. Esa misma página avisa de que el estado no comprueba si la etiqueta está en todas las páginas ni si los eventos personalizados se disparan: para eso recomienda la extensión UET Tag Helper.

**El ajuste que casi nadie activa: Enhanced conversions.** Permite usar el email o el teléfono del formulario para casar la conversión con usuarios de Microsoft que vieron o pulsaron el anuncio. Se activa por objetivo en **Conversions**, **Conversion goals**, con la opción **Turn on Enhanced conversions**, y la [ayuda de Enhanced conversions](https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_enhancedconversions) aclara que solo se aplica al objetivo que estás editando. Los datos van cifrados con SHA-256 y el teléfono en formato E.164. En la web, si no cifras el email, Microsoft lo hace por ti; en las subidas offline, cifrar es obligatorio y manual.

### El cambio que mueve la cuenta: devolver el lead cualificado

Mientras optimices a "formulario enviado", la puja automática buscará gente que rellena formularios, no gente que compra. La alternativa es subir como conversión offline la etapa del CRM que te importa (lead cualificado, reunión celebrada, oportunidad). Las reglas, de la [ayuda de conversiones offline](https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uetv2offlineconversion):

- Se sube en **Conversions**, **Offline uploads**, con la plantilla de importación, o por API.
- Tras crear un objetivo offline nuevo hay que esperar 2 horas antes de subir conversiones para él.
- La ventana es de 90 días: una conversión subida más de 90 días después del último clic no se importa. Con ciclos de seis meses, la firma no cabe; devuelve una etapa intermedia.
- Microsoft recomienda subir a diario, porque si no el rendimiento de la puja automática puede verse perjudicado.
- Hay que dar a los usuarios un aviso de transparencia y obtener su consentimiento cuando la ley lo exija.

El identificador de clic (MSCLKID) ya no es imprescindible: la [referencia de la API](https://learn.microsoft.com/en-us/advertising/campaign-management-service/offlineconversion?view=bingads-13) indica que es opcional si envías el email o el teléfono cifrados para Enhanced conversions. Y desde el 28 de octubre de 2026 tienes otra vía: la [Conversions API, ya disponible para todos](https://about.ads.microsoft.com/en/blog/post/october-2026/build-steer-and-measure-your-campaigns-with-ai-whats-new-in-microsoft-advertising-this-october), conecta CRM y web con Microsoft de servidor a servidor y funciona junto a la etiqueta UET. Por qué esto importa en B2B está en [por qué hacen falta las conversiones desde servidor](/blog/conversiones-desde-servidor-b2b), y la operativa con el CRM en [cómo conectar tu CRM con las plataformas de anuncios](/blog/conectar-crm-con-plataformas).

## ¿Qué deja mal la importación desde Google Ads?

Tres cosas que se ven en la [ayuda sobre qué se importa](https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_importwhatinfo):

- **Las conversiones.** Solo se importan si marcas **Import conversion goals**, y solo las de etiqueta y URL de destino creadas en Google Ads, no las de Google Analytics ni Search Ads 360. La atribución basada en datos llega como último clic. Si tu conversión buena vivía en GA4, en Microsoft no existe hasta que la crees.
- **Las negativas de concordancia amplia.** La ayuda indica que se importan como concordancia de frase ("Broad match will be imported as phase match"). Revisa que sigan bloqueando lo que bloqueaban.
- **Las estrategias de puja.** Las que Microsoft no admite se sustituyen por otra al importar. Compara campaña a campaña con lo que tenías.

Y la trampa de mantenimiento: en la [ayuda de importaciones programadas](https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_importschedulehistory), **Updates to existing items** solo trae los cambios de estado (pausada o activa); las pujas, estrategias y presupuestos se igualan a los de Google si están activados **Update bids**, **Update bid strategies** y **Update existing campaign budgets**, en **Bids and budgets**. Si optimizas en Microsoft y la importación diaria lo pisa, cada mañana vuelves a empezar. Decide qué cuenta manda y apaga esos tres ajustes si manda Microsoft.

## ¿Cuándo hay que cambiar la estrategia de puja?

Las reglas de la [ayuda de estrategias de puja](https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_bidstrategy):

| Regla | Qué implica |
|---|---|
| Recomienda al menos 30 conversiones en los 30 días anteriores | Con menos, la puja por conversiones adivina. En B2B, consolida campañas antes de cambiar de estrategia |
| Aprendizaje de 1 a 2 semanas, y luego 2 a 4 semanas de campaña antes de evaluar | No juzgues nada en la primera semana |
| Cambiar presupuesto u objetivo de conversión durante el aprendizaje puede reiniciarlo | Agrupa los cambios en un solo día |
| Desde el 4 de agosto de 2025, el CPA objetivo independiente no se puede crear en campañas nuevas | Se usa **Maximize conversions** con un valor de Target CPA |
| Desde el 1 de octubre de 2026, el CPC máximo no está disponible en campañas nuevas fuera de cartera con CPA objetivo, ROAS objetivo, maximizar conversiones, valor o clics | El tope de CPC que usabas como freno ya no existe en esas campañas nuevas |
| **Enhanced CPC** sigue disponible para búsqueda | Opción razonable mientras no llegues a 30 conversiones al mes |

Si la conversión que alimenta la puja es el lead cualificado, tendrás menos volumen y mejor señal. Pagarás más por lead y menos por lead bueno: el razonamiento está en [por qué el CPL te engaña en ciclos de venta largos](/blog/cpl-enganoso-ciclos-largos).

## ¿Dónde está el desperdicio en segmentación?

**Términos de búsqueda.** En **Campaigns**, **Keywords**, **Search terms**, según la [ayuda del informe de términos](https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_proc_searchterm). Desde ahí seleccionas términos y pulsas **Add as negative keywords**, a nivel de campaña o de grupo. Para clasificar el export y decidir negativas con criterio B2B, la skill para [montar listas de palabras clave negativas B2B](/skills/lista-negativas-compartidas) funciona igual con los datos de Microsoft; se instala como contamos en [skills en ChatGPT](/blog/skills-en-chatgpt) o en [skills en Microsoft 365 Copilot](/blog/skills-en-copilot-microsoft-365).

**Ubicación.** La [ayuda de segmentación](https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_targeting) ofrece dos opciones: personas en tus ubicaciones, o personas en ellas, que las buscan o que ven páginas sobre ellas. Esa ayuda no dice cuál viene por defecto, así que míralo en cada campaña. Si vendes solo en España, la primera recorta tráfico a propósito.

**Distribución.** En los ajustes avanzados del grupo, **Ad distribution** ofrece **The entire Microsoft Advertising Network** o **Microsoft sites and select traffic**, que incluye Bing, MSN y Outlook.com más tráfico de socios con rendimiento parecido al de Bing ([ayuda de distribución](https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_aboutaddistributionhidden)). En búsqueda no puedes bloquear Yahoo, Bing ni AOL, pero sí el tráfico de audiencia (MSN, Edge, Outlook.com), y puedes excluir hasta 2.500 URL tras revisar el informe **Website URL (publisher)**, según la [ayuda de exclusiones](https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_proc_addexclusions).

### La segmentación por LinkedIn no filtra en búsqueda

Es el argumento con el que se vende Microsoft Ads en B2B y se entiende mal. La [ayuda de segmentación por perfil de LinkedIn](https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_linkedintargeting) ofrece tres dimensiones: **Company**, **Industry** y **Job function**. Y dice que en campañas de búsqueda, de anuncios dinámicos de búsqueda y de Shopping es siempre **Bid only**: "Your ads can still show to everyone, but the bid adjustment applies to people who match your selections". Solo en campañas de audiencia puedes elegir **Target and bid**, que muestra el anuncio únicamente a quien encaja.

Tres consecuencias para optimizar:

- **Sirve para pujar más por tu ICP, no para dejar fuera al resto.** Los ajustes van de -90 % a +900 % ([ayuda de ajustes de puja](https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_aboutadvancedbidding)). Para quitar peso a un sector, ajuste negativo; para quitarlo de verdad, palabras negativas.
- **Los ajustes se multiplican.** Esa misma ayuda pone el ejemplo: +10 % por sector y +20 % por función dan +32 %. Si ajustas a la vez empresa, sector y función, puedes pagar mucho más de lo que crees por la misma persona. Elige una dimensión principal.
- **Hay límites.** No puedes segmentar más de 1.000 empresas en un grupo o campaña; las listas de empresas admiten hasta 10.000 nombres, 100 listas por cuenta, y no se pueden editar después de crearlas. Si ya tienes una [lista de empresas objetivo para prospección](/skills/lista-cuentas-objetivo), es el punto de partida de esa lista.

Si tu sector es financiero, seguros, educación, empleo y carreras profesionales o vivienda, la ayuda de ajustes de puja prohíbe usar datos demográficos como edad, género o ubicación para personalizar o segmentar. Compruébalo antes de montar ajustes.

## ¿Qué hago con los anuncios ahora que AI Max viene activado?

Los anuncios de búsqueda adaptables admiten hasta 15 títulos y cuatro descripciones. La [ayuda de anuncios adaptables](https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_responsivesearchads) avisa de que fijar títulos reduce las combinaciones y de que no puedes fijarlos todos en la misma posición. La eficacia (**Poor**, **Average**, **Good**, **Excellent**) aparece en la columna **Ad strength** de **Campaigns**, **Ads & extensions**, **Ads**, y el informe de combinaciones está en **View assets details**, **Combinations**. Para generar variantes de títulos con ángulo B2B, la skill de [titulares para anuncios RSA](/skills/variantes-rsa-b2b) sirve igual en Microsoft.

AI Max es una capa dentro de la campaña de búsqueda, no un tipo de campaña, con tres piezas: **Search term matching**, **Text customization** y **Final URL expansion**. La [ayuda de AI Max](https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_aboutaimax) dice que viene activado por defecto para la mayoría de anunciantes al crear una campaña, y pide asegurarse de que la campaña usa una estrategia de puja por conversiones. Se revisa en **Settings** de la campaña, sección **AI Max**, donde están **Brand exclusions**, **Exclude specific URLs** y **Term exclusions**.

## ¿Qué revisar en la página de destino?

Con **Final URL expansion** activado, la página de destino ya no la decides solo tú. Desde noviembre de 2026, las [inclusiones de URL](https://about.ads.microsoft.com/en/blog/post/november-2026/put-ai-to-work-engaging-customers-in-more-places-whats-new-in-microsoft-advertising-this-november) te dejan indicar qué partes de la web puede usar AI Max como destino y como fuente para el texto. En B2B, limítalo a páginas de servicio y de producto: el blog convierte poco. Para ver qué hace la gente en esas páginas usamos [Microsoft Clarity](https://clarity.microsoft.com), y para priorizar arreglos tienes la skill de [auditoría de landing B2B](/skills/auditoria-landing-b2b).

## ¿Qué ha cambiado en Microsoft Ads en el último año?

Solo lo confirmado por fuente oficial:

| Cambio | Qué implica | Fuente |
|---|---|---|
| CPC máximo retirado en campañas nuevas fuera de cartera con puja automática, desde el 1 de octubre de 2026 | Ya no puedes poner techo de CPC en esas campañas | [Ayuda de estrategias de puja](https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_bidstrategy) |
| Conversions API disponible para todos (28 de octubre de 2026) | Puedes mandar leads cualificados del CRM de servidor a servidor | [Blog de Microsoft, octubre de 2026](https://about.ads.microsoft.com/en/blog/post/october-2026/build-steer-and-measure-your-campaigns-with-ai-whats-new-in-microsoft-advertising-this-october) |
| Directrices de mensaje para el texto generado, hasta 40, en piloto abierto | Controlas qué no puede decir AI Max en tus anuncios | Misma fuente |
| Inclusiones de URL en AI Max (noviembre de 2026) | Acotas a qué páginas manda tráfico | [Blog de Microsoft, noviembre de 2026](https://about.ads.microsoft.com/en/blog/post/november-2026/put-ai-to-work-engaging-customers-in-more-places-whats-new-in-microsoft-advertising-this-november) |
| Anuncios en AI Overviews de Bing, en todos los mercados salvo China | Corren con tus campañas actuales, incluidas Performance Max y AI Max, sin configuración aparte | Misma fuente |

## Errores típicos en Microsoft Ads B2B

**Optimizar al formulario.** Es el error raíz. Sube la etapa cualificada del CRM como conversión offline o por la Conversions API.

**Dejar que Google mande.** Una importación programada con **Update bids**, **Update bid strategies** o **Update existing campaign budgets** activados deshace lo que optimices en Microsoft.

**Creer que LinkedIn filtra.** En búsqueda solo ajusta la puja; el filtro de verdad siguen siendo las palabras clave y las negativas.

**Copiar los umbrales de Google.** El recorrido equivalente en Google está en [cómo optimizar una campaña de Google Ads para B2B](/blog/optimizar-campanas-google-ads-b2b), y para volver a impactar a quien ya visitó la web, [cómo optimizar el remarketing en B2B](/blog/optimizar-remarketing-b2b). Si estás decidiendo si este canal merece presupuesto, empieza por [Google, LinkedIn o Meta: dónde invertir en B2B](/blog/google-linkedin-o-meta-en-b2b). Y si quieres que alguien lo revise contigo, eso hacemos en [paid media](/servicios/paid).

## Preguntas frecuentes

**¿Cómo optimizar campañas de Microsoft Ads con pocas conversiones?**
Microsoft recomienda al menos 30 conversiones en 30 días para pujar por conversiones. Por debajo, consolida campañas y usa Enhanced CPC mientras acumulas datos.

**¿La segmentación por LinkedIn de Microsoft Ads excluye a quien no encaja?**
En búsqueda no: es siempre Bid only, así que el anuncio puede mostrarse a todos y solo cambia la puja para quien encaja. Target and bid solo existe en campañas de audiencia.

**¿Se pueden importar conversiones offline a Microsoft Ads sin MSCLKID?**
Sí, si envías el email o el teléfono cifrados con SHA-256 para Enhanced conversions. La conversión tiene que llegar en los 90 días siguientes al último clic.

**¿Conviene desactivar AI Max en Microsoft Ads?**
No por norma, pero sí revisarlo: viene activado por defecto para la mayoría de anunciantes. Usa exclusiones de términos, de marca y de URL, y las inclusiones de URL para acotar el destino.

**¿Cada cuánto hay que revisar una campaña de Microsoft Ads?**
Términos de búsqueda, semanal. Pujas, cada 2 a 4 semanas y nunca durante el aprendizaje. Medición e importación desde Google, mensual y siempre tras tocar la web.
