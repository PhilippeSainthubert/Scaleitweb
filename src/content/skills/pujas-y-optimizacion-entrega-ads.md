---
title: "Puja manual o automática en LinkedIn Ads: skill para decidir"
description: "Skill que revisa tus campañas de LinkedIn Ads y decide puja manual, automática o coste objetivo, qué objetivo usar y qué ajustes de entrega cambiar."
nombre: "Ajuste de pujas y objetivos de campaña"
tema: paid-social
pubDate: 2026-12-18
necesita:
  - "Export de Campaign Manager por campaña, de 4 a 8 semanas"
  - "Qué cuenta como resultado bueno y si las conversiones están medidas"
  - "Coste por lead máximo o tasas de conversión del CRM"
  - "Tamaño de audiencia de cada campaña"
  - "Cambios hechos en el periodo, con fecha"
entrega: "Una tabla por campaña con objetivo, puja y ajustes de entrega recomendados, y una lista de cambios en orden de prioridad, cada uno con su valor nuevo, fecha de revisión y señal para revertirlo."
herramientas: ["LinkedIn Campaign Manager", "Hoja de cálculo", "CRM (opcional)"]
preguntas:
  - p: "¿Es mejor la puja manual o la automática en LinkedIn Ads?"
    r: "Depende de la campaña, no de la cuenta. La automática encaja en campañas nuevas que necesitan gastar y aprender; el coste objetivo, cuando ya hay histórico y sabes cuánto puedes pagar por resultado; la manual, en audiencias pequeñas o cuando la automática compra caro sin traer más resultados."
  - p: "¿Por qué mi campaña de LinkedIn no gasta el presupuesto?"
    r: "Las dos causas habituales son una puja que no gana subastas o una audiencia demasiado pequeña. Se distinguen comparando la puja con el rango que sugiere la plataforma y mirando el tamaño de audiencia: si la puja ya está en rango, subirla solo encarece cada impresión."
  - p: "¿Cuánto debo subir o bajar la puja cada vez?"
    r: "La skill propone movimientos de entre un 10 y un 20 % y esperar al menos una semana antes del siguiente. Es un criterio práctico para poder atribuir cada efecto a su cambio, no una regla de LinkedIn."
  - p: "¿Sirve sin datos del CRM?"
    r: "Sí, pero con un límite: sin el valor de un lead la skill compara cada campaña con la media de tu cuenta, no con lo que el negocio se puede permitir. Te lo indica al principio y marca el coste objetivo como pendiente."
---

Esta skill responde a la duda de si usar puja manual o automática en LinkedIn Ads, pero campaña por campaña y con tus datos: revisa el export de Campaign Manager y te dice qué estrategia de puja, qué importe y qué objetivo corresponde a cada campaña, y qué ajustes de entrega cambiar. Devuelve los cambios uno a uno y en orden, con el motivo, la fecha de revisión y la señal para dar marcha atrás.

Compensa cuando una campaña no gasta lo que le das, cuando el coste por lead sube sin que hayas tocado nada, cuando heredas una cuenta con estrategias de puja mezcladas sin criterio o cuando quieres pasar de la puja automática a algo más controlado sin perder entrega.

## Para qué sirve

La puja en LinkedIn Ads se suele decidir una vez, al crear la campaña, y no se vuelve a mirar. Meses después conviven campañas en automática que gastan todo a un coste que nadie ha validado, campañas en manual con una puja que se quedó corta y no entregan, y campañas con un objetivo de visitas que se evalúan por leads.

Hecho a mano, fallan siempre las mismas cosas. Se sube la puja a una campaña que no gasta porque su audiencia es mínima, y lo único que cambia es el precio de cada impresión. Se fija un coste objetivo con el coste deseado en vez del real y la campaña deja de entregar. Se cambian a la vez la puja, el objetivo y el tipo de cobro, y luego nadie sabe qué funcionó. Y se juzga el coste por lead de campañas con tres leads.

Un prompt suelto suele quedarse en la teoría: te explica las estrategias de puja de LinkedIn y te deja a ti la decisión. Esta skill decide con tus números y te dice también qué no tocar.

## Cómo trabaja

Primero normaliza el export: recalcula los ratios desde los absolutos, mide cuánto del presupuesto se está gastando de verdad y aparta las campañas sin volumen suficiente para juzgar su coste.

Después calcula el coste por resultado que te puedes permitir, a partir de tus tasas del CRM o del máximo que le des. Sin ese número no hay forma de decir si una campaña es cara para el negocio o solo más cara que otra. Si trabajas con ciclos largos, conviene leer antes [por qué el CPL te engaña](/blog/cpl-enganoso-ciclos-largos), porque condiciona qué resultado usar como referencia.

Con eso revisa el objetivo de cada campaña, porque es lo que decide a quién enseña LinkedIn el anuncio, y luego la entrega antes que la puja: una campaña que no gasta por falta de audiencia no se arregla pujando más. Solo entonces elige la estrategia de puja y el importe, revisa ajustes como la expansión de audiencia o la red de audiencia, y ordena los cambios por gasto en juego, con uno solo por campaña a la vez.

Si al revisar aparece que el problema no es la puja sino la audiencia, la creatividad o el formulario, la skill lo apunta y lo deja fuera. Para eso está la [skill de diagnóstico de campañas de LinkedIn Ads](/skills/diagnostico-campanas-linkedin-ads), que localiza en qué punto del embudo se rompe cada campaña.

## Un ejemplo

```text
Usa la skill de ajuste de pujas y objetivos de campaña.

Te paso el export de Campaign Manager por campaña de las últimas
6 semanas, con el desglose semanal. Son 5 campañas: 3 con
formulario de leads, 1 de visitas a la web y 1 de vídeo para
retargeting. Medimos como éxito los leads de formulario.

Datos del CRM: el 20 % de los leads pasa a oportunidad, ganamos
1 de cada 4 oportunidades y un cliente vale de media 9.000 euros.
Te copio también el tamaño de audiencia de cada campaña y el
rango de puja sugerido de las dos campañas en puja manual.

El día 10 cambiamos la campaña de visitas a puja automática.
```

Lo que devuelve es un veredicto corto, el cálculo del coste por lead que puedes asumir con esos datos, una tabla con el objetivo, la puja y la entrega actuales y recomendados de cada campaña, y la lista de cambios en orden: por ejemplo, duplicar la campaña de visitas con objetivo de leads antes de tocar ninguna puja, o no subir la puja de una campaña ABM porque su audiencia es la que limita. Cierra con las campañas que conviene dejar como están y lo que tienes que comprobar en tu cuenta antes de aplicar.

## Cuándo no usarla

Si las campañas llevan poco tiempo en marcha y casi ninguna tiene resultados, no hay histórico para decidir pujas: deja que gasten y vuelve en unas semanas. Si lo que falla es que los anuncios no consiguen clics o que el formulario no se rellena, la puja es un parche; mira antes [qué revisar y en qué orden en LinkedIn Ads](/blog/optimizar-campanas-linkedin-ads). Y si no sabes qué leads acaban en venta, la skill te dará un orden de cambios razonable, pero no podrá decirte si la cuenta es rentable.
