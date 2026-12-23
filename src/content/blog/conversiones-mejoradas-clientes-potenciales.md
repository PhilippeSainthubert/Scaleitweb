---
title: "Conversiones mejoradas para clientes potenciales en Google Ads B2B"
description: "Cómo configurar y revisar las conversiones mejoradas para clientes potenciales con Google Tag Manager y el CRM: orden, ajustes, diagnóstico y errores en B2B."
pubDate: 2026-12-23
author: "Philippe Saint-Hubert"
cluster: "paid"
tags: ["google ads", "conversiones mejoradas", "google tag manager", "medición", "B2B"]
---

Las conversiones mejoradas para clientes potenciales sirven para que Google Ads sepa qué leads de tu web acabaron siendo cualificados o clientes. La etiqueta recoge el correo o el teléfono del formulario cifrado con hash, y después tú subes desde el CRM los leads que avanzaron. En B2B se revisan en este orden: requisitos de la cuenta, etiqueta en Google Tag Manager, acciones de conversión, subida desde el CRM, diagnóstico y, por último, pujas.

Google la define como [una versión actualizada de la importación de conversiones offline](https://support.google.com/google-ads/answer/15713840?hl=es) que usa datos proporcionados por los usuarios para complementar los datos de conversiones offline importados y mejorar la precisión y el rendimiento de la puja. En sus propias páginas de ayuda la misma función aparece también como "Conversiones mejoradas de oportunidades de venta". Si buscas en la ayuda y no encuentras uno de los dos nombres, busca el otro.

## ¿Qué hay que tener antes de activar las conversiones mejoradas para clientes potenciales?

Cuatro cosas, y la última es la que más se olvida en B2B. La [guía de configuración con Google Tag Manager](https://support.google.com/google-ads/answer/11347292?hl=es) pide lo siguiente:

1. **Etiquetado automático activado** en Google Ads.
2. **Un campo del formulario que identifique cada lead**, normalmente el correo. Google recomienda recoger también el teléfono, con código de país, para casar más conversiones.
3. **Cumplir las políticas de datos de clientes** y aceptar sus términos en la cuenta. Si no ves los términos porque el seguimiento de conversiones se gestiona desde una cuenta de administrador, hay que aceptarlos en esa cuenta.
4. **El GCLID guardado en el CRM.** La misma guía dice que el GCLID "es obligatorio si no usas una etiqueta para recoger datos proporcionados por los usuarios". Con la etiqueta, los GCLID se recogen solos, pero la [ayuda general de la función](https://support.google.com/google-ads/answer/15713840?hl=es) pide seguir importando los que ya tengas.

**Dónde se activa.** Las rutas cambian según la página de ayuda, porque Google ha ido fusionando ajustes. La ayuda sobre [cambios en la configuración de Conversiones mejoradas](https://support.google.com/google-ads/answer/16884284?hl=es) indica: menú **Objetivos**, **Configuración**, panel **Uso de datos de clientes**, casilla "Activar Conversiones mejoradas" y **Aceptar y guardar**. En ese mismo panel aparece la opción "Activar listas de clientes basadas en conversiones". Esa página también dice que, si ya usabas la función, no tienes que hacer nada para seguir usándola.

Un aviso legal: cifrar el correo con hash no sustituye a la base jurídica para cederlo. Eso está explicado en [conversiones desde servidor en B2B](/blog/conversiones-desde-servidor-b2b).

## ¿Cómo se configura la etiqueta en Google Tag Manager?

Con dos etiquetas. En los dos pasos, la señal de que algo falla es la misma: el lead llega al CRM, pero la etiqueta no se dispara o se dispara sin el correo.

**Etiqueta de vinculación de conversiones.** En Tag Manager: Etiquetas, Nueva, Configuración de la etiqueta, **Vinculación de conversiones**. Google indica que en la mayoría de los casos el activador debe dispararse en todas las vistas de página.

**Evento de datos proporcionados por los usuarios.** Etiquetas, **Nuevo**, tipo **Evento de datos proporcionados por los usuarios de Google Ads**. En "ID de conversión" va tu ID de cliente de Google Ads, y en "Datos proporcionados por los usuarios" creas una variable. Su tipo admite tres opciones:

| Tipo de variable | Cómo recoge el dato | Cuándo elegirlo en B2B |
|---|---|---|
| Automático | Google detecta los campos del formulario | Para probar rápido. La guía avisa: "No podrás recoger números de teléfono con este método" |
| Manual | Selectores CSS o ID de cada campo, con una variable Elemento DOM | Formularios estables de tu web. Google aconseja añadir un ID de HTML si tus clases CSS cambian a menudo |
| Código | El desarrollador envía los datos con `dataLayer.push()` | Google lo llama "la mejor opción para maximizar la precisión" |

El activador tiene que dispararse cuando se envía el formulario. Si el formulario es de una herramienta externa incrustada en un iframe, la [lista de comprobación de Google](https://support.google.com/google-ads/answer/16782203?hl=es) indica que hay que modificar el iframe o usar `postMessage()`. Es el caso del formulario del CRM incrustado en la landing.

Antes de publicar, prueba con formularios de prueba en Tag Assistant o en las herramientas de desarrollo de Chrome, como pide esa misma lista. Si va a tocar el contenedor alguien de fuera, decide antes quién puede publicar: lo contamos en [cómo dar acceso a Google Tag Manager](/blog/dar-acceso-google-tag-manager).

Si en lugar de enviar el correo en claro lo cifras tú, la [lista de comprobación](https://support.google.com/google-ads/answer/16782203?hl=es) exige SHA-256 y normalizar antes: correo en minúsculas, sin espacios al principio ni al final, y teléfono en formato E.164. País, ciudad y código postal van sin cifrar.

## ¿Cómo se estructuran las acciones de conversión?

Una acción por cada evento offline que quieras medir. La [lista de comprobación](https://support.google.com/google-ads/answer/16782203?hl=es) pone como ejemplos "Cliente potencial interesado" y "Cliente potencial convertido", y pide estos ajustes:

- La fuente de cada acción es "Importar desde los clics".
- La acción nueva se marca como **secundaria** durante las primeras 2 o 3 semanas.
- Si vienes de la importación offline clásica, confirma el tipo de atribución.

**La señal de problema en B2B** es tener como principal el formulario web y, a la vez, la etapa importada del CRM, de forma que Smart Bidding cuente dos veces al mismo lead. Elige una sola principal por objetivo. Si heredas una cuenta con diez acciones sin dueño, la skill [Auditoría de acciones de conversión](/skills/auditoria-acciones-conversion) revisa el listado exportado y propone cuál queda como principal y cuál como secundaria.

¿Qué etapa subir? La que tu equipo comercial registre con fecha fiable y llegue pocos días después del clic. Con ciclos de seis meses, "contrato firmado" llega tarde para que el algoritmo aprenda nada. La skill [Mapa de conversiones offline](/skills/mapa-conversiones-offline) mide ese desfase con un export de oportunidades y propone etapa, valor e identificador.

## ¿Cómo se suben las conversiones desde el CRM?

A diario, y todas. Son las dos reglas de la [lista de comprobación](https://support.google.com/google-ads/answer/16782203?hl=es) que más se incumplen:

- **Frecuencia:** recomienda subir a diario.
- **Todas las conversiones del evento,** también las que no vienen de Google Ads. Google dice que es necesario para que funcione. Filtrar el export por "origen = Google Ads" lo rompe.
- **No subir conversiones con valor 0,** salvo que uses ajustes de conversión.
- **Incluir el GCLID cuando lo tengas,** con `conversion_time` correcto y el nombre o ID de la acción en cada evento.

Como métodos de importación, la misma lista da el Gestor de Datos (que marca como recomendado), la conexión directa con un CRM, con HubSpot como ejemplo, y la API de Google Ads. La [ayuda general](https://support.google.com/google-ads/answer/15713840?hl=es) añade Zapier.

**Ojo con la ventana de cada fuente.** En la ayuda de [conversiones offline con GCLID](https://support.google.com/google-ads/answer/7012522?hl=es), el Gestor de Datos lee los últimos 90 días en cada ejecución si la fuente es una hoja de Google, Cloud Storage, S3, HTTP o SFTP. Con Salesforce y HubSpot lee los últimos 14 días en la primera ejecución y después los cambios desde la anterior. Con BigQuery, Redshift, Snowflake, MySQL o PostgreSQL lee los últimos 14 días en cada ejecución. Esa página pide como requisito un ciclo de clic a conversión "inferior a 14 o 90 días, en función de la fuente de datos". Si tu oportunidad tarda dos meses en crearse y la fuente lee 14 días, sube una etapa anterior.

Cómo hacer que el CRM y Google Ads se hablen sin perder el origen del lead está en [cómo conectar tu CRM con las plataformas de anuncios](/blog/conectar-crm-con-plataformas).

## ¿Dónde se ve si funciona?

En el informe de diagnóstico. La [ayuda del diagnóstico](https://support.google.com/google-ads/answer/15249267?hl=es) lo sitúa en **Objetivos**, **Resumen**, pestaña **Diagnóstico** en la parte superior, y **Ver diagnósticos**. Clasifica la configuración en cuatro estados:

| Estado | Qué significa según Google | Qué haces |
|---|---|---|
| Excelente | Activa y totalmente optimizada | Nada, revisarlo cada mes |
| Buena | Activa, con aspectos que optimizar | Leer la alerta y decidir si compensa |
| Requiere atención | Hay errores, por ejemplo, falta información | Arreglarlo esa semana |
| Urgente | No está activa: etiquetas que no se activan o falta información de identificación personal | Arreglarlo antes de tocar pujas |

Las alertas que vas a ver son concretas: la etiqueta no se activa en los formularios, a la etiqueta le faltan datos proporcionados por los usuarios, no se ha intentado ninguna importación o no hay correlación de datos proporcionados por los usuarios. Se calculan con los datos del último día y, si no bastan, con los de los últimos 7 días.

Esa misma página indica que la función está especialmente indicada para anunciantes con al menos 20 conversiones a la semana, sumando las orgánicas y las de anuncios. Si tu cuenta no llega, puedes activarla igual, pero no esperes que Smart Bidding cambie en semanas. El diagnóstico entra en el informe del mes: lo tienes en [qué incluir en el informe mensual de Google Ads](/blog/informe-mensual-google-ads-b2b).

## ¿Cuándo se cambian las pujas al nuevo objetivo?

Cuando haya datos acumulados, no antes. Si migras desde la importación offline clásica, la [guía de migración](https://support.google.com/google-ads/answer/14274408?hl=es) pide esperar "uno o dos ciclos de conversión o cuatro semanas", el periodo más largo de los dos. Después, la nueva acción pasa a principal, la antigua a secundaria y se desmarca la importación desde fuentes externas en la acción antigua. Si el volumen de conversiones sube tras la migración, Google sugiere replantear el objetivo de CPA o ROAS.

El resto del orden de optimización de la cuenta, con estructura, términos de búsqueda e IA Max, está en [cómo optimizar campañas de Google Ads en B2B](/blog/optimizar-campanas-google-ads-b2b).

## ¿Y la segmentación, los anuncios y la landing?

Aquí el trabajo es más corto, porque las conversiones mejoradas cambian sobre todo lo que aprende la puja. Hay tres puntos que sí dependen de ellas:

- **Segmentación:** la opción de listas de clientes basadas en conversiones se activa en el mismo panel que la función. Decide si la quieres, en lugar de marcarla porque estaba ahí.
- **Anuncios:** si la conversión principal pasa a ser el lead cualificado, deja de comparar anuncios por coste por formulario. El motivo está en [por qué el CPL engaña en ciclos largos](/blog/cpl-enganoso-ciclos-largos).
- **Landing:** el formulario tiene que pedir el correo en un campo que la etiqueta pueda leer. Cuantos más formularios distintos tengas, más fugas habrá. La skill [Conversiones mejoradas y consentimiento](/skills/etiquetado-conversiones-mejoradas) recorre formulario por formulario dónde se pierde el dato antes de llegar a la etiqueta o al CRM.

Las tres skills se instalan como cualquier otra: lo explicamos en [skills en ChatGPT](/blog/skills-en-chatgpt) y en [skills en Gemini](/blog/skills-en-gemini).

## Errores típicos en B2B

**Activarlo en la etiqueta y no subir nada desde el CRM.** El diagnóstico lo marca con la alerta de que no se ha intentado ninguna importación. Sin la subida, la función se queda a medias.

**Subir solo los leads que el CRM atribuye a Google Ads.** Google pide todas las conversiones del evento.

**Usar la recogida automática con formularios que piden solo el teléfono.** Ese método no recoge teléfonos. Pasa a manual o a código.

**Dos principales para el mismo lead.** El formulario web y la etapa del CRM no pueden puntuar a la vez.

**Una integración por API que nadie revisa.** Ver la tabla siguiente.

## ¿Qué cambió en el último año?

| Cambio | Qué implica | Fuente |
|---|---|---|
| Conversiones mejoradas para web y para clientes potenciales se combinan en una sola opción | Ya no eliges entre métodos de implementación. Según la guía de GTM, la fusión es desde abril de 2026; la página de cambios habla de junio de 2026 | [Guía de GTM](https://support.google.com/google-ads/answer/11347292?hl=es) y [cambios en la configuración](https://support.google.com/google-ads/answer/16884284?hl=es) |
| Desde el 15 de junio de 2026, las implementaciones nuevas de importación offline y de conversiones mejoradas para clientes potenciales tienen que usar la API Data Manager | Las subidas fallan si el proyecto de Google Cloud o el token de desarrollador heredado no hizo ninguna subida offline entre el 17 de diciembre de 2025 y el 15 de junio de 2026. El token de desarrollador heredado dejó de funcionar el 9 de septiembre de 2026. Si tu CRM sube por API, comprueba que sigue funcionando | [Documentación de la API de Google Ads](https://developers.google.com/google-ads/api/docs/conversions/upload-clicks) |
| Las subidas fallan con `CUSTOMER_NOT_ALLOWLISTED_FOR_THIS_FEATURE` si el proyecto o el token no hizo subidas de conversiones offline entre el 17 de diciembre de 2025 y el 15 de junio de 2026 | Es el error que verás en el registro de la integración | [Documentación de la API de Google Ads](https://developers.google.com/google-ads/api/docs/conversions/upload-clicks?hl=es-419) |
| La importación de conversiones offline pasa a ser una función heredada | Google recomienda migrar a esta función con el Gestor de Datos | [Ayuda del Gestor de Datos (en inglés)](https://support.google.com/google-ads/answer/15707550?hl=en) |

Si esto lo prefieres delegar, montar y vigilar esta medición es parte de lo que hacemos en [paid](/servicios/paid), con el CRM conectado desde [RevOps y datos](/servicios/revops-crm).

## Preguntas frecuentes

**¿Qué son las conversiones mejoradas para clientes potenciales?**
Una versión actualizada de la importación de conversiones offline de Google Ads. Usa el correo o el teléfono del formulario, cifrados con hash, para casar los leads que avanzan en tu CRM con los clics que los originaron.

**¿Es obligatorio el GCLID para las conversiones mejoradas para clientes potenciales?**
Solo si no usas una etiqueta que recoja los datos proporcionados por los usuarios. Aun así, Google pide seguir importando los GCLID que ya tengas.

**¿Cómo configurar conversiones mejoradas para clientes potenciales con Google Tag Manager?**
Con una etiqueta de vinculación de conversiones en todas las páginas y otra de tipo Evento de datos proporcionados por los usuarios de Google Ads, que se dispare al enviar el formulario. La variable puede ser automática, manual o por código.

**¿Cada cuánto hay que subir las conversiones?**
Google recomienda subirlas a diario, incluidas las conversiones que no vienen de Google Ads.

**¿Cuántas conversiones hacen falta?**
Google indica que la función está especialmente indicada para anunciantes con al menos 20 conversiones a la semana, sumando orgánicas y de anuncios.
