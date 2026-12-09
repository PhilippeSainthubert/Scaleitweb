---
title: "Modelos de atribución: cuál usar, con una skill y tus rutas"
description: "Skill que compara el peso de cada canal bajo varios modelos de atribución con tu export de rutas y recomienda cuál usar para repartir presupuesto."
nombre: "Atribución multicanal pragmática"
tema: analitica
pubDate: 2026-12-09
necesita:
  - "Export de rutas de conversión con los toques en orden"
  - "Qué evento cuenta como conversión y en qué sistema"
  - "Ventana de atribución y periodo del export"
  - "Opcional: gasto por canal del mismo periodo"
  - "Opcional: oportunidades e importe del CRM"
entrega: "Una tabla con el peso de cada canal bajo seis modelos calculados sobre tus propias rutas, el rol de cada canal (abre o cierra) y una recomendación de qué modelo usar para repartir presupuesto, con el motivo y la prueba que confirmaría cada movimiento."
herramientas: ["GA4", "Export de rutas de conversión", "CRM", "Hoja de cálculo"]
preguntas:
  - p: "¿Qué modelo de atribución debería usar?"
    r: "Depende de cómo sean tus rutas, no de la moda. Con rutas de uno o dos toques y ciclo corto, último clic no directo es suficiente. Con tres o más toques y ciclo largo, un modelo basado en posición reparte mejor el presupuesto, y el último clic se queda para optimizar dentro de la campaña."
  - p: "¿Necesito que mi herramienta ofrezca todos esos modelos?"
    r: "No. La skill calcula los modelos desde la secuencia de toques de tu export, así que no depende de qué informes prefabricados tenga tu plataforma ese mes."
  - p: "¿Esto demuestra qué canal funciona?"
    r: "No. La atribución reparte el crédito de contactos registrados antes de una conversión; no dice qué habría pasado sin ese canal. Por eso cada recomendación de presupuesto sale con la prueba que la confirmaría."
  - p: "¿Y si casi todas mis conversiones tienen un solo toque?"
    r: "Entonces la skill te lo dice y para ahí. Con un único punto de contacto todos los modelos dan el mismo resultado, y el trabajo pendiente es de medición, no de elección de modelo."
---

La pregunta de qué modelo de atribución usar no se responde en abstracto: se responde mirando cómo son tus rutas de conversión. Esta skill coge tu export de rutas, calcula el peso de cada canal bajo último clic, último clic no directo, primer clic, lineal, basado en posición y decaimiento temporal, y te dice cuál de esos modelos tiene sentido para repartir presupuesto en tu caso concreto, con el motivo.

Los modelos los calcula ella desde la secuencia de toques, no los copia de un informe de la herramienta. Eso evita el problema habitual: discutir sobre modelos que la plataforma ha quitado, renombrado o calcula de forma que nadie puede inspeccionar.

## Para qué sirve

El escenario típico es una reunión en la que paid dice que trae el 60% de los leads, orgánico dice que es el primer toque de casi todo y nadie puede demostrar nada porque cada uno mira un informe distinto. La discusión no es sobre canales, es sobre el modelo implícito que usa cada informe, y casi nunca está encima de la mesa.

Hecho a mano, salen tres errores. El primero es dejar que el tráfico directo se lleve crédito dentro de una ruta, cuando casi siempre es la misma persona volviendo gracias a otro canal. El segundo es no quitar los autorreferidos (tu propio dominio, la herramienta de reservar reunión, la pasarela de pago), que aparecen justo antes de la conversión y se comen el último clic. El tercero es comparar modelos sin comprobar antes si la ventana de atribución llega siquiera a cubrir el ciclo de venta.

Con un prompt suelto suele pasar algo peor: el modelo devuelve el reparto "típico del sector" y una recomendación genérica de usar atribución basada en datos. La parte de por qué el último clic te engaña está contada en [atribución en B2B: por qué el último clic te miente](/blog/atribucion-ultimo-clic-miente); esta skill es la ejecución de esa idea sobre tus propios datos.

## Cómo trabaja

Primero comprueba si hay algo que comparar: reparto de longitud de ruta, peso del directo y del sin asignar, y ventana frente a ciclo de venta. Si la mayoría de las conversiones tienen un solo toque registrado, lo dice y se detiene ahí, porque con un toque todos los modelos coinciden y el trabajo real es arreglar la medición.

Después normaliza canales y limpia las rutas, antes de calcular nada. Este orden importa: si agrupas mal las fuentes o dejas dentro los autorreferidos, los seis modelos salen mal a la vez y la comparación no sirve. Si tus UTM vienen sucias, el paso previo es [limpiar las UTM mal etiquetadas](/skills/limpieza-utms-sucias).

Solo entonces calcula los modelos y, con ellos, el índice de asistencia de cada canal: crédito en primer clic dividido entre crédito en último clic. Ahí se ve quién abre conversaciones y quién las cierra. Y añade la oscilación de cada canal entre modelos, para separar los canales donde la elección de modelo cambia la decisión de aquellos donde la discusión es puro ruido. Al final traduce a bandas de presupuesto, cada una con la prueba que la confirmaría.

## Un ejemplo

```text
Usa la skill de atribución multicanal pragmática. Te adjunto el export de
rutas de conversión de los últimos 12 meses: una fila por conversión, con
la secuencia de canales en orden y la fecha de cada toque. La conversión es
"solicitud de demo". Ventana de atribución: 90 días. Nuestro ciclo de venta
mediano es de unos 4 meses. Te paso también el gasto por canal del mismo
periodo y el export del CRM con las oportunidades creadas y su importe.
```

Lo que recibes: el diagnóstico de calidad del dato, la tabla de canales por modelo (en número de conversiones y ponderada por importe), la tabla de rol por canal con su índice de asistencia y su oscilación, el modelo recomendado con su motivo, los candidatos a subir, mantener o revisar con su prueba pendiente, y los puntos ciegos.

## Cuándo no usarla

No la uses si tu herramienta solo exporta el canal de la última interacción: sin la secuencia completa no hay modelos que comparar. Tampoco si lo que buscas es saber cuánto negocio genera de verdad un canal, porque eso lo responde un test de incrementalidad o un modelo de mezcla, no un reparto de crédito.

Con pocas conversiones en el periodo, los porcentajes por canal no se sostienen y la skill lo dirá en vez de dibujar una tabla convincente. Y si lo que necesitas no es repartir crédito sino saber qué te cuesta un cliente en cada canal, el trabajo es [el cálculo de CAC por canal](/skills/modelo-cac-por-canal).
