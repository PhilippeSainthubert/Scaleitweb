---
title: "Cómo optimizar una campaña de Google Ads para B2B: orden y umbrales"
description: "El orden para revisar una campaña de Google Ads en B2B: conversiones, estructura, pujas, términos, anuncios y landing, con dónde mirar y la señal de problema."
pubDate: 2026-11-20
updatedDate: 2026-12-23
author: "Philippe Saint-Hubert"
cluster: "paid"
tags: ["paid", "google ads", "optimización", "B2B"]
---

Una campaña de Google Ads para B2B se optimiza en este orden: medición y conversiones, estructura, pujas, segmentación, anuncios y página de destino. Y el cambio que más mueve el resultado no es la puja, es **qué conversión le das de comer al algoritmo**: si cuentas formularios, consigues formularios; si cuentas oportunidades cualificadas, empiezas a conseguir clientes.

Casi todas las listas de "acciones para optimizar Google Ads" empiezan por el CTR y las pujas. Eso es optimizar el final de la cadena mientras el principio está roto. Aquí va el orden inverso, con el sitio exacto donde se mira cada cosa y la señal que avisa de que hay un problema.

## ¿Qué cambia en una campaña publicitaria de Google Ads para B2B?

Tres cosas, y las tres condicionan cada decisión de abajo. Hay pocas conversiones, así que cualquier periodo corto es ruido. El formulario no es la venta: entre el clic y el contrato pasan semanas o meses, y quien rellena el formulario puede no tener nada que comprar. Y la venta ocurre en el CRM, no en la web, así que si el CRM no devuelve lo que pasó, Google puja a ciegas.

Por eso una campaña B2B no se juzga por coste por lead sino por leads cualificados y oportunidades por campaña. Si estás decidiendo aún si Google es el canal, empieza por [Google, LinkedIn o Meta: dónde invertir en B2B](/blog/google-linkedin-o-meta-en-b2b).

## ¿En qué orden hay que revisar una campaña de Google Ads B2B?

| Orden | Qué revisas | Señal de que hay problema | Cada cuánto |
|---|---|---|---|
| 1 | Medición y acciones de conversión | Más de una conversión principal contando lo mismo, o el diagnóstico de Conversiones mejoradas en "Requiere atención" | Mensual, y siempre tras tocar la web |
| 2 | Estructura y presupuestos | Estado "Limitada" por presupuesto en campañas que convierten | Mensual |
| 3 | Pujas | Menos de 30 conversiones al mes por estrategia | Cada 2 ciclos de conversión |
| 4 | Segmentación y términos de búsqueda | Gasto en términos sin intención de compra | Semanal |
| 5 | Anuncios y recursos | Recursos fijados que no se publican, texto que no dices tú | Mensual |
| 6 | Página de destino y formulario | Anuncio y página prometen cosas distintas | Trimestral |

Si solo tienes una hora al mes, gástala en los pasos 1 y 4. Para dejar el resultado por escrito cada mes, el mismo orden sirve de índice: lo contamos en [qué métricas incluir en el informe mensual de Google Ads para B2B](/blog/informe-mensual-google-ads-b2b).

## ¿Por qué la medición va antes que las pujas?

Porque Smart Bidding puja con lo que ve, y si lo que ve son formularios de gente que no te va a comprar nunca, optimizará para conseguir más de eso. Es la única parte de la cuenta en la que equivocarse multiplica el error en todo lo demás.

**Dónde mirar.** En Google Ads, icono de Objetivos, luego Resumen, y la pestaña Diagnóstico. Google dice que está lanzando esa vista a nivel de cuenta, así que puede que aún no aparezca en la tuya; la otra vía es por acción: en la tabla de Resumen, pasa el cursor sobre el estado de la acción de conversión y entra en "Diagnóstico". El [informe de diagnóstico de Conversiones mejoradas de oportunidades de venta](https://support.google.com/google-ads/answer/15249267?hl=es) muestra las acciones de conversión aptas, se puede filtrar para ver las que reciben datos de Conversiones mejoradas y clasifica la configuración en cuatro niveles: Excelente, Buena, Requiere atención y Urgente. "Urgente" significa que la configuración no está activa, por ejemplo porque las etiquetas no se disparan. Google indica en esa misma página que la función está especialmente indicada para anunciantes con al menos 20 conversiones a la semana, contando las orgánicas.

**El cambio que de verdad importa en B2B.** Dejar de mandar solo el formulario web y empezar a devolver lo que pasó después. Con [Conversiones mejoradas de clientes potenciales](https://support.google.com/google-ads/answer/15713840?hl=es) subes la conversión offline con el identificador de clic y, además, el correo o el teléfono cifrados con hash, para que Google case esa venta con el clic aunque el rastro del navegador se haya perdido. Los GCLID son obligatorios si no usas una etiqueta para recoger los datos que aportan los usuarios, y aunque la etiqueta los recoja, Google pide seguir importando los que ya tengas. La configuración paso a paso con Tag Manager y el CRM está en [conversiones mejoradas para clientes potenciales en Google Ads B2B](/blog/conversiones-mejoradas-clientes-potenciales).

Dos avisos de la propia documentación:

- Desde el **15 de junio de 2026**, la importación de conversiones offline y las subidas de Conversiones mejoradas de oportunidades de venta pasan a la API Data Manager y se bloquean en la API de Google Ads para los tokens de desarrollador que no enviaron solicitudes de enero a junio de 2026 ([ayuda de migración](https://support.google.com/google-ads/answer/14274408?hl=es)). Si tu integración con el CRM la montó alguien hace años, comprueba por dónde sube hoy.
- Si migras de la importación offline clásica, esa misma ayuda pide dejar que se acumulen datos durante uno o dos ciclos de conversión o cuatro semanas antes de desactivar la importación antigua, el periodo más largo de los dos.

## ¿Qué revisar en la estructura antes de tocar una puja?

Dos cosas, y las dos se ven en el mismo sitio: menú Herramientas, Estrategias de puja.

**Los estados de la estrategia.** [Google documenta](https://support.google.com/google-ads/answer/6263057?hl=es) un estado "Limitada" con cuatro factores posibles (inventario, límites de puja, presupuesto y estrategia de puja) y, aparte, el más caro de ignorar: "Configuración errónea (definición de conversiones)". Una campaña que convierte bien y aparece limitada por presupuesto es el dinero más fácil de la cuenta.

**La fragmentación.** En las recomendaciones del [estado Aprendiendo](https://support.google.com/google-ads/answer/13020501?hl=es), Google pide consolidar grupos de anuncios y campañas para agrupar los datos de conversión. Por eso, en B2B, tres campañas con ocho conversiones al mes cada una suelen aprender peor que una con veinticuatro. Separar a la vez por producto, sector y región es casi siempre un error de aritmética. Para rehacer la estructura por intención, con presupuesto y nomenclatura, tienes la skill para [estructurar una cuenta de Google Ads B2B](/skills/reestructura-cuenta-google-ads).

## ¿Cuándo hay que cambiar la estrategia de puja y cuándo no?

No evalúes nada en periodos con pocas conversiones. Google recomienda medir en ventanas de [un mes o más con al menos 30 conversiones](https://support.google.com/google-ads/answer/7065882?hl=es), o 50 con ROAS objetivo. Por debajo de eso estás mirando ruido.

Sobre el periodo de aprendizaje, los datos oficiales son estos:

- El estado Aprendiendo **nunca dura más de 7 días**.
- Lo activan una estrategia nueva o reactivada, añadir o quitar campañas, grupos de anuncios o palabras clave, y un cambio significativo de objetivo de conversión.
- **No** lo activan los cambios de presupuesto, de objetivo de CPA o ROAS ni de segmentación. El ejemplo de Google: pasar el ROAS objetivo del 500 % al 400 % se aplica en la siguiente subasta sin estado Aprendiendo.
- Para juzgar un cambio, espera 2 ciclos de conversión o 2 semanas, lo que sea más largo.

Si quieres pujar por valor, que es lo correcto cuando no todos los leads valen lo mismo, los requisitos son concretos: [dos o más valores de conversión distintos](https://support.google.com/google-ads/answer/15099424?hl=es), al menos 15 conversiones en los últimos 30 días para ROAS objetivo, latencia recomendada de menos de siete días entre el clic y el registro, y tres semanas o uno o dos ciclos subiendo valores antes de activar la estrategia, el periodo más largo. Nada de reponer valores históricos. Con ciclos de venta de seis meses, esa latencia es el verdadero cuello de botella: optimiza a una fase intermedia del embudo, no al contrato firmado.

## ¿Dónde está el desperdicio en segmentación?

**El informe de términos de búsqueda.** Está en Campañas, Estadísticas e informes, Términos de búsqueda. La columna "Palabra clave", que dice qué keyword activó cada búsqueda, [no aparece por defecto](https://support.google.com/google-ads/answer/2472708?hl=es) y se añade desde el icono de columnas, en Atributos. Y los términos con poca actividad se omiten por privacidad, así que no ves todo el gasto; parte de lo que falta aparece por subtemas en las estadísticas de términos de búsqueda, con los datos de los últimos 56 días. Para clasificar el export y sacar las negativas con su nivel, usa la skill para [limpiar los términos de búsqueda de Google Ads con IA](/skills/limpieza-terminos-busqueda-b2b); se instala como explicamos en [skills en ChatGPT](/blog/skills-en-chatgpt) o [skills en Gemini](/blog/skills-en-gemini).

**La segmentación geográfica.** [Google migró las campañas](https://support.google.com/google-ads/answer/1722038?hl=es) a "Presencia o interés" y esa migración no se revierte, pero "Presencia" sigue siendo seleccionable. El dato con que Google defiende la opción por defecto es un 5 % más de conversiones en Viajes, Mercado inmobiliario y Educación, con datos internos del 21 de mayo al 1 de junio de 2022. Nada de B2B. Si vendes solo en España y tu producto no se investiga desde fuera, cambiar a "Presencia" reduce impresiones a propósito, y eso es lo que quieres.

## ¿Qué hago con los anuncios ahora que IA Max viene activado?

IA Max no es un tipo de campaña, es una capa dentro de las campañas de búsqueda con tres ajustes: optimización de términos de búsqueda, personalización de texto y expansión de URL final. [Las nuevas campañas de búsqueda lo tienen activado de forma predeterminada](https://support.google.com/google-ads/answer/15909989?hl=es). Tres consecuencias:

- **Tus recursos fijados dejan de respetarse.** Con la expansión de URL final, los recursos fijados de los anuncios adaptables no se usan si Google elige una URL más relevante. Si fijaste un título por motivos legales o de marca, revísalo.
- **Los controles son desiguales.** Para excluir URLs hay que tener activadas personalización de texto y URL final, y las reglas "La URL contiene" buscan palabras exactas, no subcadenas.
- **Si apagas la personalización de texto**, la expansión de URL final se inhabilita automáticamente.

Si la cuenta empezó a traer tráfico raro sin que nadie cambiara palabras clave, mira primero términos de búsqueda y páginas de destino. Para decidir qué titular fijar, sustituir o quitar, la skill para [mejorar la eficacia de los anuncios RSA](/skills/auditoria-eficacia-rsa) lee el informe de recursos.

## ¿Qué ha cambiado en Google Ads en el último año?

Solo lo confirmado por fuente oficial:

| Cambio | Qué implica | Fuente |
|---|---|---|
| IA Max sale de beta | Hay que auditar los tres ajustes en cada campaña nueva | [Blog de Google](https://blog.google/products/ads-commerce/dsa-upgrade-to-ai-max-2026/) |
| Los anuncios dinámicos de búsqueda pasan a IA Max | La migración automática empieza en febrero de 2027; los recursos creados automáticamente y la concordancia amplia a nivel de campaña, desde septiembre de 2026 | Misma fuente, actualizada el 11 de junio de 2026 |
| Abril de 2026: Conversiones mejoradas para web y para oportunidades de venta se unifican en una opción | Las guías antiguas que las separan describen dos ajustes que ya son uno | [Ayuda de Google Ads](https://support.google.com/google-ads/answer/14274408?hl=es) |
| Junio de 2026: nueva nomenclatura de pujas | "Maximizar conversiones con un CPA objetivo" pasa a "CPA objetivo", sin cambio de comportamiento | [Ayuda de Google Ads](https://support.google.com/google-ads/answer/7065882?hl=es) |
| 17 de agosto de 2026: actualización de los sistemas de puja | Afecta a campañas limitadas por presupuesto que usan CPA objetivo o ROAS objetivo, no a todas; puede provocar fluctuaciones temporales en el rendimiento y el tráfico | [Ayuda de Google Ads](https://support.google.com/google-ads/answer/6268632?hl=es) |
| Exploración de Smart Bidding, en beta | Exige ROAS objetivo, tolerancia del 5 % al 30 % y campañas no limitadas por presupuesto | [Ayuda de Google Ads](https://support.google.com/google-ads/answer/18743168?hl=es) |

El 7 % de IA Max que cita el blog de Google compara el paquete completo frente a usar solo la optimización de términos de búsqueda, con datos internos de 2026 de anunciantes no minoristas. No es una promesa para tu cuenta.

## Errores típicos en campañas de Google Ads B2B

**Optimizar al formulario.** Es el error raíz. Mientras la conversión principal sea "formulario enviado", la cuenta tenderá a los leads más baratos: estudiantes, curiosos y gente buscando trabajo. Devuelve el lead cualificado desde el CRM.

**Juzgar por coste por lead.** Con ciclos largos, el CPL no sabe nada de ingresos: lo explicamos en [por qué el CPL te engaña en ciclos de venta largos](/blog/cpl-enganoso-ciclos-largos).

**Tocar la cuenta cada día.** Con poco volumen, las variaciones diarias son ruido.

**Dejar la marca mezclada con el resto.** Las campañas de marca tienen métricas magníficas y contaminan cualquier decisión de presupuesto.

**Usar Maximizar conversiones con presupuesto holgado.** Esa estrategia [intenta gastar todo tu presupuesto diario medio](https://support.google.com/google-ads/answer/7381968?hl=es), y si gastabas muy por debajo, el gasto puede aumentar de forma significativa.

Si la cuenta llevaba años sin mantenimiento, el recorrido es otro: [dónde mirar al auditar una cuenta de Google Ads heredada](/blog/auditar-cuenta-google-ads-heredada). Si la medición depende de que el CRM y la plataforma se hablen, eso es trabajo de [RevOps y datos](/servicios/revops-crm) antes que de [paid](/servicios/paid).

## Preguntas frecuentes

**¿Cada cuánto hay que optimizar una campaña de Google Ads B2B?**
Términos de búsqueda, semanal. Pujas, cada dos ciclos de conversión; estructura, mensual. Medición, mensual y siempre después de cualquier cambio en la web. Más frecuencia que eso, con volumen B2B, es optimizar sobre ruido.

**¿Cuántas conversiones necesito para que Smart Bidding funcione?**
Para juzgarlo, Google recomienda medir el rendimiento en ventanas con al menos 30 conversiones, o 50 con ROAS objetivo. Si no llegas, el problema es de volumen, no de estrategia de puja.

**¿Conviene desactivar IA Max en campañas B2B?**
No por norma. Lo que no conviene es tenerlo activado sin saberlo, con la expansión de URL final llevando tráfico a páginas que no elegiste. Revisa los tres ajustes, usa las exclusiones de marca y de URL, y pruébalo con un experimento antes de decidir.

**¿Puedo optimizar a la venta firmada en lugar de al lead?**
Solo si la latencia lo permite. Google recomienda menos de siete días entre el clic y el registro para pujar por valor, y avisa de que con más retraso la adaptación puede durar varios meses. Con ciclos largos, optimiza a oportunidad creada y usa la venta para informar.

**¿Y si Google Ads y mi CRM no cuadran?**
No van a cuadrar del todo, porque miden cosas distintas con ventanas distintas. Busca coherencia de tendencia. Si la diferencia es estructural, revisa el diagnóstico de conversiones y si el origen del lead se sobrescribe en el CRM.
