---
title: "Cómo nombrar las UTM: plantilla y skill de nomenclatura"
description: "Cómo nombrar las UTM con una plantilla única para todo el equipo: una skill que fija los valores permitidos de cada parámetro y da ejemplos de URL por canal."
nombre: "Sistema de nomenclatura de UTMs"
tema: analitica
pubDate: 2026-12-02
necesita:
  - "Los canales y plataformas que usáis de verdad"
  - "La hoja de campañas o el calendario del trimestre"
  - "Un export de origen, medio, campaña y sesiones de los últimos 90 días"
  - "Qué vende la empresa y qué cuenta como lead"
  - "Quién crea enlaces: equipos, agencias, partners, comerciales"
entrega: "La convención completa de UTMs: reglas de escritura, lista cerrada de valores de medio y origen, patrón por bloques para el nombre de campaña, ejemplos de URL por canal, tabla de migración de los valores antiguos y la lista de comprobación antes de publicar un enlace."
herramientas: ["Hoja de campañas", "GA4", "Generador de enlaces", "CRM"]
preguntas:
  - p: "¿Cómo se nombran las UTM correctamente?"
    r: "Todo en minúsculas, sin acentos ni espacios, con el medio sacado de una lista cerrada (qué tipo de tráfico es) y el origen indicando la plataforma concreta. El nombre de campaña se monta por bloques separados siempre igual, para poder partirlo en una hoja y recuperar los campos."
  - p: "¿Cuál es la diferencia entre utm_source y utm_medium?"
    r: "El origen es de dónde viene el clic (la plataforma o el sitio) y el medio es qué tipo de tráfico es (pago, email, referencia). Intercambiarlos es el error más frecuente y descoloca el canal en todos los informes."
  - p: "¿Puedo renombrar las UTM antiguas para unificar los informes?"
    r: "No se puede reescribir lo ya recogido. Lo que hace la skill es fijar una fecha de corte y dejarte la tabla de equivalencias entre los valores viejos con volumen y los nuevos, para agruparlos a mano en los informes."
  - p: "¿Hay que etiquetar los enlaces internos de mi propia web?"
    r: "No. Reinician la sesión y hacen que tu sitio se atribuya a sí mismo el tráfico que había traído otro canal. Si en el export aparece tu dominio como origen de referencia, casi siempre es eso."
---

Esta skill convierte tu lista de canales y campañas en una convención de UTMs que puede seguir todo el equipo, con la tabla de valores permitidos, el patrón de nombre de campaña y ejemplos de URL montados con tus campañas reales. Nombrar las UTM bien consiste en decidir tres cosas y no volver a discutirlas: qué valores existen para el medio, cómo se escribe el origen de cada plataforma y qué bloques lleva el nombre de campaña.

Compensa cuando hay varias manos creando enlaces (marketing, ventas, una agencia, un partner) y los informes de adquisición ya no cuadran con la realidad, o cuando estás montando la medición desde cero y quieres no tener que limpiar esto dentro de un año.

## Para qué sirve

El cuadro típico es siempre el mismo: en el informe de adquisición conviven `LinkedIn`, `linkedin` y `linkedin.com` como tres orígenes distintos, hay un `medium=linkedin` que alguien puso al revés, la campaña del webinar de marzo está escrita de cuatro formas según quién montó el enlace, y una fila de tu propio dominio como sitio de referencia se está comiendo tráfico que había traído el email. Nada de eso da error. Los informes siguen saliendo, solo que repartidos entre filas que deberían ser una.

Hecho a mano, el ejercicio se cae por dos sitios. Se escribe un documento de buenas prácticas de cuatro páginas que nadie vuelve a abrir, porque no incluye la lista concreta de valores que puede usar alguien que está montando un anuncio con prisa. Y se diseña una convención con siete bloques y cuarenta medios, tan completa que se abandona al segundo mes.

Con un prompt suelto sale la explicación genérica de para qué sirve cada parámetro, que ya sabes, sin mirar lo que de verdad está llegando a tu cuenta. Y mientras el etiquetado siga roto, cualquier intento de entender qué canal trae negocio parte de datos partidos en trozos, que es el problema de fondo cuando [el último clic te miente](/blog/atribucion-ultimo-clic-miente) incluso con las UTM bien puestas.

## Cómo trabaja

Primero lee el export de origen, medio y campaña ordenado por sesiones y saca el inventario del desorden actual: variantes del mismo valor, medio y origen intercambiados, campañas con nombre libre, tu dominio apareciendo como referencia, tráfico sin origen con volumen. Ese diagnóstico es lo que justifica la convención ante el equipo. Sin él, la propuesta suena a manía personal.

Después va campo por campo, de lo más cerrado a lo más libre. El medio, con una lista corta y cerrada, porque es lo que determina en qué canal agrupa la herramienta el tráfico. El origen, con la regla del dominio raíz para que los enlaces etiquetados y los que llegan sin etiquetar caigan en la misma fila. La campaña, con un patrón por bloques y vocabulario cerrado para cada bloque, y la regla que más se incumple: la misma campaña de negocio lleva el mismo nombre en todos los canales, porque si no, no hay forma de compararlos. Y al final el contenido y el término, que son los campos donde se acumula la basura cuando no se define qué va en cada uno.

Cierra con los casos límite por canal (enlaces internos, acortadores, QR, plataformas que añaden su propio identificador de clic, captura en el CRM), la fecha de corte con la tabla de equivalencias de los valores antiguos, y el gobierno mínimo: una hoja, una persona que aprueba valores nuevos y una revisión mensual.

## Un ejemplo

```text
Usa la skill de nomenclatura de UTMs.

Te paso el export de origen, medio y campaña de los últimos 90
días con sesiones, y la hoja de campañas del trimestre.

Canales: búsqueda de pago, LinkedIn Ads, newsletter propia,
patrocinios en dos newsletters del sector, orgánico en LinkedIn,
webinars y una agencia que nos lleva paid.

Vendemos software de gestión a empresas industriales en España y
Portugal. El lead es la reunión reservada. Los UTM se guardan en
el CRM en campos ocultos del formulario.
```

Lo que devuelve es el diagnóstico de lo que hay hoy, la tabla de medios permitidos con el error típico de cada uno, el par origen y medio correcto para cada uno de tus canales, el patrón de campaña con el vocabulario de cada bloque, una decena de URLs completas montadas con tus campañas reales, la tabla de migración de los valores viejos que mueven volumen y la lista de comprobación de seis puntos para antes de publicar un enlace.

## Cuándo no usarla

No arregla la atribución. Ordena el etiquetado, que es la condición previa para que cualquier análisis de canales signifique algo, pero no resuelve ciclos de venta largos ni el reparto entre varios toques.

No toca tu cuenta ni reescribe el histórico. Los datos ya recogidos no cambian de nombre: lo máximo que puedes hacer es agrupar los valores antiguos y los nuevos en el informe, y para eso está la tabla de equivalencias.

Si el problema no son los nombres sino que lo que se mide no tiene sentido (conversiones infladas, eventos duplicados), empieza por la [auditoría de eventos de GA4](/skills/auditoria-eventos-ga4). Y si todavía no hay nada montado, lo que necesitas antes es el [plan de medición GA4 para B2B](/skills/plan-medicion-ga4-b2b): decidir qué eventos existen y luego cómo se nombran las fuentes, en ese orden.
