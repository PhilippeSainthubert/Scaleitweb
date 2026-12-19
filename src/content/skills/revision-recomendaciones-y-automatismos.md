---
title: "Recomendaciones de Google Ads: skill para decidir cuáles aplicar"
description: "Skill que revisa las recomendaciones, la aplicación automática y la puntuación de optimización de Google Ads y decide qué aceptar o desactivar en B2B."
nombre: "Revisión de recomendaciones y aplicación automática"
tema: google-ads
pubDate: 2026-12-19
necesita:
  - "Lista de recomendaciones pendientes con su impacto estimado"
  - "Qué tipos tienen la aplicación automática activada"
  - "Datos por campaña de 90 días: coste, conversiones, puja y presupuesto"
  - "Qué cuenta cada acción de conversión principal"
  - "Qué es un lead bueno y cuánto puedes pagar por él"
  - "Opcional: historial de cambios y leads cualificados del CRM"
entrega: "Una tabla con la decisión y el motivo de cada recomendación y de cada automatismo, los bloqueos de medición que hay que arreglar antes y el orden en que aplicar los cambios."
herramientas: ["Google Ads", "Panel de recomendaciones", "Puntuación de optimización", "Historial de cambios"]
preguntas:
  - p: "¿Hay que hacer caso a las recomendaciones de Google Ads?"
    r: "A algunas sí y a otras no. Las de medición y limpieza suelen merecer la pena; las que suben presupuesto, cambian la puja o amplían keywords solo tienen sentido si la conversión que optimizas es un lead real y la campaña ya cumple tu coste objetivo."
  - p: "¿Conviene desactivar la aplicación automática de recomendaciones?"
    r: "En B2B, la skill propone desactivar por defecto todo lo que amplía alcance, sube gasto, cambia la puja o reescribe anuncios, y mantener solo el mantenimiento que el responsable de la cuenta acepte. Antes revisa qué cambios ha aplicado ya el sistema."
  - p: "¿Una puntuación de optimización baja es un problema?"
    r: "No por sí misma. Es una estimación de Google basada en sus propias recomendaciones, no una métrica de negocio. Una cuenta rentable con puntuación baja puede estar perfectamente gestionada."
---

Si te preguntas si hay que hacer caso a las recomendaciones de Google Ads, la respuesta corta es: a unas sí y a otras no, y la diferencia la marcan tus datos, no la puntuación de optimización. Esta skill revisa el panel de recomendaciones, los ajustes de aplicación automática y la puntuación de una cuenta B2B y devuelve una decisión para cada elemento (aceptar, aceptar con cambios, rechazar, aplazar o desactivar) con el motivo y el dato que la respalda.

Compensa cuando el panel acumula decenas de recomendaciones sin revisar, cuando has notado cambios en la cuenta que nadie recuerda haber hecho o cuando alguien te pide subir la puntuación y no tienes claro qué implica.

## Para qué sirve

Las recomendaciones de Google Ads mezclan cosas muy distintas en la misma lista. Algunas arreglan problemas reales, como una medición incompleta o keywords que no sirven para nada. Otras empujan hacia más alcance y más gasto: subir presupuesto, pasar a concordancia amplia, cambiar la estrategia de puja. Todas aparecen con un impacto estimado y una subida de puntuación, lo que invita a aplicarlas sin mirar.

Hecho a mano, se suele fallar de dos formas opuestas. O se acepta casi todo para que la puntuación suba y se descubre semanas después que el coste ha crecido y los leads buenos no. O se rechaza todo por desconfianza y se pierden las pocas recomendaciones que de verdad ayudan. A eso se suma la aplicación automática: hay cuentas donde el sistema lleva meses cambiando keywords o textos sin que nadie lo haya decidido.

Un prompt suelto con capturas del panel no resuelve el problema de fondo. Juzga cada recomendación por cómo suena, no contra los datos de su campaña, y no se pregunta si la conversión que Google intenta maximizar es un lead que ventas aceptaría.

## Cómo trabaja

Empieza por la medición. Casi todas las recomendaciones de puja, presupuesto y concordancia buscan más conversiones de la acción principal, así que si esa acción cuenta cosas que no son leads, aceptarlas multiplica el error. En ese caso las aparca hasta que la medición esté arreglada, y para eso conviene pasar antes por la [auditoría de acciones de conversión](/skills/auditoria-acciones-conversion).

Después revisa la aplicación automática, porque son cambios que ya están ocurriendo. Separa los automatismos que amplían alcance o gasto, los que cambian el mensaje y los de mantenimiento, y busca en el historial los cambios que no hizo una persona para decidir cuáles revertir.

Luego agrupa las recomendaciones pendientes por familia y evalúa cada una con un criterio explícito. Por ejemplo, una subida de presupuesto solo se acepta si la campaña pierde impresiones por presupuesto y además su coste por lead cualificado está dentro del objetivo. Una recomendación de puja solo se acepta si la conversión es fiable y estable; si el objetivo propuesto no encaja con lo que puedes pagar, la skill lo rechaza y propone el número correcto, en la línea de lo que hace el [plan de pujas y CPA objetivo](/skills/plan-pujas-cpa-objetivo).

Por último pone la puntuación de optimización en su sitio y ordena los cambios: medición, automatismos, limpieza y, al final, puja y presupuesto, de uno en uno por campaña para poder saber qué efecto ha tenido cada cambio.

## Un ejemplo

```text
Usa la skill de revisión de recomendaciones y aplicación
automática.

Te pego la lista de recomendaciones pendientes y la de
tipos con aplicación automática activada. Adjunto el
informe de campañas de los últimos 90 días y el historial
de cambios. Vendemos software de gestión de mantenimiento
a plantas industriales. La conversión principal es
"formulario de demo" y en el CRM ventas marca los leads
como cualificados o no. Podemos pagar hasta [CPA objetivo]
por lead cualificado.
```

Lo que devuelve es un resumen de cinco líneas, una tabla de automatismos con la decisión de mantener o desactivar cada uno y los cambios ya aplicados que conviene revertir, una tabla de recomendaciones con su decisión, el motivo y la condición o prueba de cada una, los bloqueos de medición, una nota sobre la puntuación y el orden en que aplicar todo. Lo que la skill no puede comprobar con tus datos aparece al final como pendiente de verificar.

## Cuándo no usarla

Si la cuenta necesita una revisión completa (estructura, keywords, anuncios, landing), esta skill se queda corta: mira solo lo que propone Google y lo que el sistema cambia por su cuenta. Para el enfoque general, el artículo sobre [cómo optimizar campañas de Google Ads en B2B](/blog/optimizar-campanas-google-ads-b2b) explica el orden que conviene seguir. Tampoco sirve para decidir si migrar a otro tipo de campaña: la skill aplaza esas recomendaciones porque merecen su propio análisis. Y si la cuenta tiene muy pocas conversiones, muchas decisiones quedarán en aplazar, porque no hay datos suficientes para juzgarlas.
