---
title: "Plan de retargeting B2B en LinkedIn y Meta: skill de IA"
description: "Cómo montar un plan de retargeting B2B en LinkedIn y Meta: una skill que ordena tus audiencias por intención con mensaje, ventana, frecuencia y salida."
nombre: "Plan de retargeting para ciclos largos B2B"
tema: paid-social
pubDate: 2026-12-03
necesita:
  - "Qué vendes, a quién y ticket medio"
  - "Ciclo de venta en días"
  - "Fuentes de audiencia activas: píxel, vídeo, formularios, CRM"
  - "Tamaño de cada fuente: visitas, páginas clave, formularios, contactos"
  - "Redes donde se ejecuta y presupuesto mensual"
  - "Mapa de páginas de decisión e informativas"
entrega: "Una escalera de retargeting por nivel de intención, escalón a escalón: audiencia y cómo se construye, tamaño estimado, ventana en días, exclusiones, mensaje, formato, destino, presupuesto semanal, frecuencia objetivo y criterio de salida. Incluye la tabla de exclusiones cruzada, el plan de medición y qué escalones no se encienden todavía por falta de volumen."
herramientas: ["Meta Ads Manager", "LinkedIn Campaign Manager", "Píxel y eventos web", "Listas del CRM", "Formularios nativos"]
preguntas:
  - p: "¿Cuánto tiempo debe durar la ventana de retargeting en B2B?"
    r: "Depende de tu ciclo de venta, no de la ventana que trae la plataforma por defecto. La skill calcula una ventana por escalón: corta para quien acaba de pedir una demo, cercana al ciclo de lead a oportunidad para quien solo leyó contenido. Los máximos que permite cada red los tienes que confirmar en tu cuenta."
  - p: "¿Cuántas audiencias de retargeting conviene montar?"
    r: "Las que tu tráfico pueda llenar. Si una audiencia no llega al tamaño mínimo que exige la red ni renueva gente cada mes, no es un escalón: es una campaña que no aprende. La skill descarta y fusiona antes de montar nada."
  - p: "¿Cómo evito quemar a la misma gente durante meses?"
    r: "Con tres cosas que la skill escribe para cada escalón: un techo de presupuesto calculado desde el tamaño real de la audiencia, una frecuencia objetivo con su señal de fatiga, y un criterio de salida que saca a quien acumula impresiones sin interactuar."
  - p: "¿Sirve si el píxel lleva poco tiempo instalado?"
    r: "Sí, pero el plan arranca distinto. Las ventanas largas estarán vacías los primeros meses, así que la skill separa los escalones en listos y pendientes de llenarse, con el plazo y el criterio para encender cada uno."
---

Esta skill convierte tus fuentes de audiencia disponibles (visitas web, vídeo, formularios, listas del CRM) en una escalera de retargeting ordenada por nivel de intención. Para montar un plan de retargeting B2B en LinkedIn o Meta no basta con crear una audiencia de "visitantes del sitio en 30 días": hay que separar a quien abandonó un formulario de quien leyó un artículo, darle a cada uno su ventana, su mensaje y su presupuesto, y decidir por qué puerta sale.

Compensa cuando el ciclo de venta se mide en meses, cuando ya tienes tráfico y contenido pero el retargeting es una sola campaña genérica, y cuando sospechas que estás enseñando el mismo anuncio a las mismas trescientas personas desde el verano.

## Para qué sirve

En B2B el retargeting es el sitio donde más fácil es gastar mal y más difícil es darse cuenta. La audiencia es pequeña, convierte mejor que el público frío por definición y se lleva el mérito del último clic, así que los informes siempre le dan la razón aunque esté comprando conversiones que iban a pasar igual.

Hecho a mano falla por los mismos sitios. Se mete todo el tráfico en una audiencia única, incluidas las visitas a empleo y al blog que no tiene nada que ver. Se usa la ventana por defecto, pensada para compras de días, con un ciclo de venta de cuatro meses. No se ponen exclusiones, así que la misma persona está en tres audiencias y recibe tres mensajes a la vez. Se montan seis audiencias sobre un tráfico que da para dos, y ninguna acumula volumen. Y nadie escribe el criterio de salida, así que la gente se queda dentro hasta que la ventana la expulsa.

Con un prompt suelto sale una lista de audiencias razonable y ninguna de las decisiones difíciles: cuántas caben, cuánto puede gastar cada una sin repetirse y qué pasa con quien no reacciona.

## Cómo trabaja

El orden importa porque cada paso elimina opciones del siguiente. Primero inventaría las fuentes con su tamaño real y descarta las que no llegan al mínimo. Solo después ordena los escalones por intención, usando la página o acción tocada, el esfuerzo que costó y la recencia.

Las ventanas se calculan desde el ciclo de venta, no desde la plataforma. El CPL inmediato no sirve de guía aquí, por lo mismo que explica [por qué el CPL te engaña en ciclos de venta largos](/blog/cpl-enganoso-ciclos-largos).

Luego vienen las exclusiones cruzadas, que es la parte que casi nadie escribe: cada persona recibe solo el mensaje del escalón más alto en el que está. Con eso resuelto se asigna mensaje por escalón, se calcula el techo de presupuesto desde el tamaño de la audiencia y se fija la frecuencia. Al final, criterio de salida y plan de medición, porque el retargeting es el canal al que más hay que exigirle pruebas: ahí entra [por qué el último clic te miente](/blog/atribucion-ultimo-clic-miente). Si además tienes que repartir el presupuesto total entre fases y redes, [el reparto de presupuesto en paid social B2B](/skills/plan-presupuesto-paid-social-b2b) va antes que esta skill.

## Un ejemplo

```text
Usa la skill de plan de retargeting para ciclos largos B2B.

Vendemos un software de control de obra a constructoras medianas
en España. Ticket medio 14.000 euros al año. Ciclo: 6 semanas de
lead a oportunidad y 5 meses a cierre.

Tenemos 3.200 visitas al mes, de las que unas 260 pasan por
precios y 90 por la página de demo. Se empiezan 40 formularios al
mes y se envían 22. El píxel lleva 8 meses y mide vista de página
y formulario enviado, no el inicio del formulario. En LinkedIn
tenemos 4 vídeos publicados y un formulario nativo de una guía.
En el CRM hay 1.900 contactos, 600 sin actividad en un año.

Redes: LinkedIn y Meta. Presupuesto para retargeting: 1.200
euros al mes.
```

Lo que devuelve es el inventario de fuentes con cuáles se descartan y por qué, la escalera en tabla con la ventana y el tamaño estimado de cada escalón, la tabla de exclusiones, el mensaje y el número de piezas que necesita cada uno, el techo de gasto semanal por escalón, y qué hace falta medir para saber si aporta algo. Las cifras de salida dependen de tus datos: no hay resultados garantizados.

## Cuándo no usarla

Si todavía no tienes tráfico ni base de contactos, no hay escalera que montar: el presupuesto rinde más en captación. Si el píxel no está midiendo las acciones clave, el plan sale cojo y lo primero es arreglar la medición. Y si el problema es que las creatividades no funcionan, cambiar la estructura de audiencias no lo arregla: el retargeting amplifica lo que ya tienes, no lo mejora.
