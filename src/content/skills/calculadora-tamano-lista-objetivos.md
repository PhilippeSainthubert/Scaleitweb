---
title: "Cómo calcular objetivos de email marketing B2B: skill"
description: "Skill que calcula si tu lista de email da para tu objetivo de pipeline, qué envíos y tasas hacen falta y cómo queda la previsión mes a mes."
nombre: "Objetivos de email según tamaño de lista"
tema: email
pubDate: 2026-12-13
necesita:
  - "Objetivo de pipeline u oportunidades y periodo"
  - "Contactos enviables y activos de la lista"
  - "Números absolutos de 3 a 6 meses por mes"
  - "Ticket medio de las oportunidades de email"
  - "Frecuencia actual de envío por contacto"
  - "Altas y bajas mensuales, si las tienes"
entrega: "Un veredicto de viabilidad, el embudo invertido desde el objetivo, la proyección de la lista y un modelo mes a mes en tres escenarios, con las tasas necesarias, las palancas ordenadas y las fórmulas para tu hoja de cálculo."
herramientas: ["Export de contactos", "Métricas históricas de la plataforma de email", "Hoja de cálculo"]
preguntas:
  - p: "¿Cómo se calcula un objetivo de email marketing B2B?"
    r: "Se parte del pipeline que quieres y se va hacia atrás con tus tasas reales: oportunidades, leads, clics y contactos entregados. Luego se compara lo que sale con los contactos enviables que tendrás cada mes y con la frecuencia que aceptas."
  - p: "¿Por qué la skill no usa la tasa de apertura?"
    r: "Porque algunos clientes de correo cargan las imágenes de forma automática y la apertura deja de reflejar a una persona leyendo. El clic único es una señal más fiable para construir el embudo."
  - p: "¿Qué pasa si no sé cuántas oportunidades vienen de email?"
    r: "La skill calcula hasta clics o leads y te dice que el resto queda sin medir. Si quieres llegar a pipeline, puedes fijar tú el paso a oportunidad como supuesto, y queda marcado así en todas las tablas."
---

Para calcular objetivos de email marketing B2B se empieza por el pipeline y se va hacia atrás con tus propias tasas hasta saber cuántos contactos tienen que recibir y pulsar tus emails cada mes. Esta skill hace esa cuenta, la compara con los contactos enviables que tendrás de verdad mes a mes y te devuelve un modelo de previsión con escenarios, las tasas que harían falta y si la lista da o no da para la meta.

Compensa cuando te piden una cifra de pipeline para el canal email y tienes que decidir si la aceptas, o cuando el canal no llega y quieres saber qué palanca mover primero.

## Para qué sirve

En email la lista es un techo. En outbound puedes comprar más contactos; en email, los que pueden recibir tus mensajes son los que se han apuntado y no se han ido. Por eso un objetivo de pipeline mal planteado se descubre tarde: a mitad de trimestre, cuando ya has subido la frecuencia y las bajas se han comido parte de la base.

Cuando se calcula a mano, los fallos se repiten. Se usan tasas por email enviado y no por contacto, así que añadir envíos parece que no rinde. Se cuenta como enviable a gente que no pulsa nada desde hace un año. Se usa la tasa de apertura como paso del embudo, con lo poco fiable que se ha vuelto. Y se toma la lista como si fuera estable, sin restar bajas ni rebotes mes a mes.

Con un prompt suelto el problema es otro: el modelo completa los huecos con tasas de clic "típicas" del sector y devuelve una previsión precisa construida sobre números que nadie ha medido en tu base. Esta skill solo calcula con tus datos y marca cada supuesto.

## Cómo trabaja

Primero convierte el objetivo en oportunidades al mes con tu ticket medio y fija la regla de atribución que ya usa tu CRM, porque cambiarla a mitad cambia todos los números. Después valida las tasas desde las cifras absolutas: clic por contacto entregado, lead por clic, oportunidad por lead con su desfase temporal, y bajas y rebotes. Si un segmento convierte muy distinto, lo separa.

Con eso proyecta la lista mes a mes, con altas y salidas, separando activos e inactivos. Luego invierte el embudo y lo compara con esa lista: o cabe con tu frecuencia actual, o cabe solo enviando más, o no cabe y la lista es el límite. Por último despeja qué tasa haría falta en cada etapa, la compara con tu mejor mes real y monta tres escenarios en los que ninguna tasa supera algo que ya hayas conseguido.

El orden importa porque cada límite tumba el plan por un motivo distinto. Si sabes cuál manda (lista, frecuencia o conversión), sabes en qué gastar el esfuerzo.

## Un ejemplo

```text
Usa la skill de objetivos de email según tamaño de lista. Dirección
pide [importe] de pipeline atribuido a email entre enero y junio.
Te pego el export mensual de los últimos 6 meses: envíos, entregados,
clics únicos, bajas, quejas y rebotes duros, más los leads de email y
las oportunidades que salieron de ellos según el CRM (fuente original
email). Ticket medio de esas oportunidades: [importe]. Tenemos [n]
contactos enviables, de los que [n] han hecho clic en el último año.
Enviamos una newsletter quincenal y una campaña al mes. No queremos
pasar de un email por semana por contacto.
```

Lo que recibes: un veredicto en tres líneas, la tabla de tasas con su numerador y denominador, la evolución de la lista mes a mes, el modelo de enero a junio en escenario bajo, base y alto con el acumulado frente al objetivo, la tasa que haría falta en cada etapa frente a la mejor que has tenido, hasta cinco palancas ordenadas y las fórmulas para pasarlo a tu hoja. Si quieres ver de dónde salen los números de cada mes con más detalle, el [informe mensual de email](/skills/informe-mensual-email) es el complemento natural.

## Cuándo no usarla

No te dice cuánto pipeline necesitas para tu objetivo de ventas: si partes de facturación, empieza por el [modelo de crecimiento de pipeline](/skills/modelo-crecimiento-pipeline) y trae aquí la parte que le toca a email. Tampoco sirve para email en frío, donde la lista se compra y los límites son de buzones y dominios.

No arregla una base sucia. Si no sabes cuántos de tus contactos son enviables de verdad, antes conviene una [limpieza de la lista de contactos](/skills/limpieza-lista-contactos); calcular sobre duplicados y direcciones muertas da un techo falso.

Y si tu CRM no relaciona leads con oportunidades, la skill llega hasta leads y se para ahí. Una previsión de pipeline sin ese dato sería una suposición con formato de tabla.
