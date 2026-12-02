---
title: "Nomenclatura de campañas en Google Ads: plantilla y skill"
description: "Cómo nombrar campañas, grupos y anuncios en Google Ads o LinkedIn: una skill que fija el patrón, lo conecta con las UTM y renombra tu export actual."
nombre: "Nomenclatura de campañas y UTM"
tema: google-ads
pubDate: 2026-12-02
necesita:
  - "Export de campañas con estado, tipo y gasto"
  - "Export de grupos de anuncios y, si quieres, de anuncios"
  - "Qué plataformas usáis y quién lleva cada una"
  - "Mercados, idiomas y líneas de producto"
  - "La convención de UTM actual, si existe"
entrega: "El patrón de nombres para campañas, grupos y anuncios con el vocabulario cerrado de cada bloque, el esquema de UTM enganchado a ese patrón y la tabla de renombrado del export actual, con las dependencias que hay que revisar antes de tocar nada y el plan por tandas."
herramientas: ["Google Ads", "LinkedIn Ads", "Meta Ads", "Hoja de cálculo", "GA4"]
preguntas:
  - p: "¿Cómo se nombran las campañas en Google Ads?"
    r: "Con un patrón de cuatro o cinco bloques separados siempre igual, poniendo delante lo que más vas a usar para filtrar (normalmente mercado y etapa) y dejando fuera lo que la plataforma ya te deja filtrar con un campo nativo. Cada bloque necesita una lista cerrada de valores permitidos, si no el patrón se degrada en dos meses."
  - p: "¿Es peligroso renombrar campañas que ya están activas?"
    r: "El riesgo está en lo que cuelga del nombre: reglas automáticas, scripts, informes guardados, paneles y parámetros dinámicos que insertan el nombre de campaña en las UTM. La skill te lista esas dependencias y te ordena el renombrado por tandas, empezando por lo pausado. Cómo se comporta cada plataforma al renombrar lo tienes que comprobar tú con una prueba."
  - p: "¿El nombre de la campaña debe ser igual que el utm_campaign?"
    r: "No. El nombre de plataforma lleva bloques de canal y tipo de campaña que en la UTM ya están en origen y medio. El utm_campaign es el nombre de la iniciativa de negocio y tiene que ser idéntico en todas las plataformas para poder comparar canales."
  - p: "¿Sirve para LinkedIn Ads y Meta, o solo para Google?"
    r: "Sirve para las plataformas que uses. El patrón es el mismo y lo que cambia es el eje de los grupos: tema de keywords en búsqueda, audiencia en social. Lo que une todo es el código de ángulo de las creatividades, igual en todas partes."
---

Esta skill convierte el export de tus campañas en una convención de nombres para campañas, grupos de anuncios y anuncios, la engancha al esquema de UTM y te devuelve la tabla con el nombre nuevo de cada cosa que hay hoy en la cuenta. Nombrar campañas bien consiste en decidir qué bloques de información entran en el nombre, en qué orden y con qué lista cerrada de valores, y luego no volver a discutirlo.

Compensa cuando heredas una cuenta con nombres de tres épocas distintas, cuando hay varios equipos o una agencia creando campañas a la vez, o cuando te piden el gasto por mercado o por línea de producto y descubres que no hay forma de sacarlo sin ir campaña por campaña a mano.

## Para qué sirve

El síntoma es siempre el mismo: la lista de campañas tiene nombres como "Search Genéricas", "ES_leads_v2", "Campaña nueva marzo (copia)" y "Brand". Ninguno está mal escrito. Lo que pasa es que no puedes filtrar por nada: ni sumar el gasto de un mercado, ni separar marca de genéricas, ni comparar un ángulo creativo entre plataformas. Y cuando llega la pregunta de dirección sobre cuánto se ha invertido en una línea de producto, la respuesta tarda media mañana y sale de una hoja hecha a ojo.

Hecho a mano, el ejercicio se cae por dos sitios. Se diseña un patrón de ocho bloques tan completo que nadie lo usa al lanzar una campaña con prisa, o se escribe una convención que solo contempla lo que viene a partir de ahora y deja la cuenta vieja intacta, que es justo donde está el gasto. El trabajo real no es inventar el patrón, es renombrar lo que ya existe sin romper las reglas automáticas, los paneles y los informes que filtran por nombre.

Con un prompt suelto sale un patrón genérico plausible que no ha mirado tus campañas, sin vocabulario de mercados ni de etapas, y sin decirte qué hacer con las cuarenta campañas que ya tienes. Si lo que necesitas antes es entender qué hay dentro de la cuenta, empieza por [auditar una cuenta de Google Ads heredada](/blog/auditar-cuenta-google-ads-heredada).

## Cómo trabaja

Primero lee el export ordenado por gasto y saca el inventario: cuántos patrones conviven, qué información lleva el nombre que ya podrías filtrar con un campo nativo de la plataforma, y qué falta para poder agrupar el gasto como lo pide negocio.

Después decide los bloques con un filtro de dos condiciones: entra solo lo que alguien va a usar para filtrar y no se puede sacar ya de la plataforma. Y los ordena de más estable a más variable, porque cuando buscas una campaña escribes el principio del nombre y el primer bloque es el que agrupa la lista al ordenarla por nombre. Luego baja a grupos de anuncios, donde el nombre describe el eje por el que está partida la campaña, y a anuncios, donde lo que importa es que el código de ángulo sea idéntico en todas las plataformas para poder compararlos.

Solo entonces engancha las UTM, porque el utm_campaign no es una copia del nombre de plataforma sino el nombre de la iniciativa de negocio. Y cierra con lo que de verdad cuesta: la tabla de renombrado por tandas, empezando por lo pausado, con la lista de dependencias que hay que revisar el mismo día. Si ya tienes una convención de UTM montada con la [skill de nomenclatura de UTMs](/skills/nomenclatura-utm-b2b), esta no la rehace: la respeta y la conecta.

## Un ejemplo

```text
Usa la skill de nomenclatura de campañas y UTM.

Te paso el export de campañas de Google Ads y de LinkedIn Ads de
los últimos 90 días con estado, tipo, gasto y conversiones, y el
export de grupos de anuncios de Google.

Vendemos software de mantenimiento a empresas industriales en
España, Portugal e Italia. Dos líneas de producto. La conversión
es la demo solicitada. Google lo lleva una agencia y LinkedIn lo
llevamos internamente. No tenemos convención de UTM.
```

Lo que devuelve es el diagnóstico de los nombres actuales, el patrón con sus bloques y el vocabulario cerrado de mercados, etapas y temas, los patrones de grupos y de creatividades, el esquema de UTM con URLs de ejemplo montadas con tus campañas, la tabla de renombrado fila a fila con su riesgo y su tanda, y la lista de reglas automáticas, paneles e informes que hay que revisar antes de empezar.

## Cuándo no usarla

No reestructura la cuenta. Si el problema es que las campañas están mal montadas (una campaña mezclando marca y genéricas, grupos con cincuenta keywords sin relación), renombrarlas solo le pone una etiqueta ordenada a un desorden. Para eso está la [reestructura de cuenta de Google Ads](/skills/reestructura-cuenta-google-ads), y conviene hacerla antes.

No mejora el rendimiento. Ordena cómo se lee la cuenta y hace posibles informes que hoy no lo son, nada más.

Y no decide por ti cómo se comporta tu plataforma al renombrar. Te dice qué comprobar y en qué orden, pero la prueba piloto con una campaña pausada la tienes que hacer tú.
