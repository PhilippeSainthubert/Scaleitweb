---
title: "Cómo medir el ROI del contenido B2B: skill de pipeline"
description: "Skill que cruza GA4 y tu CRM para medir el pipeline que origina e influye cada pieza de contenido B2B y decidir qué publicar, actualizar o retirar."
nombre: "Contribución del contenido al pipeline"
tema: analitica
pubDate: 2026-12-18
necesita:
  - "Export de páginas con sesiones por mes"
  - "Export de oportunidades del CRM con importe y estado"
  - "Páginas vistas por contacto u oportunidad, con fecha"
  - "Duración aproximada del ciclo de venta"
  - "Opcional: Search Console por página, tema de cada pieza y coste de producción"
entrega: "Una tabla con el pipeline originado, influido y repartido de cada pieza y de cada tema, y un ranking de qué publicar más, qué actualizar y qué retirar o fusionar, con el nivel de evidencia de cada decisión."
herramientas: ["GA4", "Search Console", "CRM", "Hoja de cálculo"]
preguntas:
  - p: "¿Qué diferencia hay entre pipeline originado e influido?"
    r: "Originado es el importe de las oportunidades en las que la pieza fue la entrada del contacto. Influido es el de todas las oportunidades en las que la pieza aparece antes de crearse la oportunidad. El influido no se puede sumar entre piezas, por eso la skill añade una tercera cifra, el reparto, que divide cada oportunidad entre las piezas que tocó."
  - p: "¿Se puede medir el ROI del contenido solo con GA4?"
    r: "No. GA4 te da sesiones y conversiones de formulario, pero no qué oportunidades salieron ni por cuánto. Hace falta cruzarlo con el CRM, y para hablar de ROI, además, el coste de cada pieza."
  - p: "¿Qué pasa si mi CRM no guarda las páginas que vio cada contacto?"
    r: "La skill trabaja con la página de conversión o la primera página registrada y entrega solo pipeline originado, avisándolo en el título. Si la cobertura baja del 20% de las oportunidades, no hace ranking y te dice qué empezar a registrar."
---

Para medir el ROI del contenido B2B tienes que unir lo que lee la gente en tu web con las oportunidades que acaban en el CRM, porque las sesiones solas no dicen nada de ventas. Esta skill hace ese cruce pieza a pieza, calcula el pipeline que cada artículo originó y en el que influyó sin contar dos veces el mismo importe, y te devuelve un ranking de qué temas publicar más, qué piezas actualizar y cuáles retirar o fusionar.

Compensa cuando tienes un blog o una biblioteca de recursos con al menos unas decenas de piezas, un CRM con oportunidades registradas y alguien que pregunta si el contenido trae negocio o solo visitas. También cuando vas a planificar el siguiente trimestre editorial y quieres decidir con algo más que tráfico.

## Para qué sirve

El informe de páginas de GA4 te dice qué artículos tienen más sesiones. El CRM te dice qué oportunidades hay. La pregunta que importa, qué piezas leyeron las personas que luego compraron, no está en ninguno de los dos.

Hecho a mano suele fallar de tres formas. La primera es mirar solo el último clic: en B2B la última página antes del lead es casi siempre la de demo o contacto, y el contenido aparece a cero aunque haya hecho el trabajo. Es el mismo problema que explica por qué [el último clic te miente](/blog/atribucion-ultimo-clic-miente). La segunda es la contraria: sumar el importe de cada oportunidad en todas las piezas que tocó, de modo que el blog "influye" en tres veces el pipeline que existe. La tercera es premiar el volumen: el artículo con más tráfico gana siempre, aunque convierta peor que uno pequeño muy cercano a la compra.

Con un prompt suelto, el asistente suele rellenar los huecos con tasas de conversión de referencia y devuelve un ROI que no sale de tus datos.

## Cómo trabaja

Empieza por las reglas: qué ventana de días cuenta una visita antes de crear la oportunidad, qué páginas son contenido y cuáles son comerciales (home, precios, demo), y si las ampliaciones de clientes entran o van aparte. Sin esto, cada mes se mide distinto.

Después limpia las URLs, une variantes y redirecciones y calcula la cobertura: qué parte de las oportunidades tiene páginas vistas registradas. Si es baja, el informe se presenta como un suelo, y si es muy baja, no hay ranking.

El centro del método son tres cifras por pieza. Originado, cuando la pieza fue la entrada del contacto. Influido, cuando aparece en el recorrido antes de la oportunidad, que no se suma. Y reparto, que divide cada oportunidad a partes iguales entre las piezas que tocó y sí suma el total. Esa última, dividida por cada 1.000 sesiones, es la que permite comparar un artículo grande con uno pequeño.

Solo entonces clasifica, con umbrales mínimos: una pieza necesita al menos tres oportunidades tocadas para entrar en el ranking, "publicar más" se decide por tema y no por pieza suelta, y nada publicado hace menos de un ciclo de venta se marca para retirar. Para lo que toca podar, recomienda fusionar y redirigir antes que borrar; si quieres revisar todo el blog con ese criterio, la [auditoría de contenido para podar o fusionar](/skills/auditoria-contenido-podar) va más a fondo en esa parte.

## Un ejemplo

```text
Usa la skill de contribución del contenido al pipeline.

Te paso:
- Export de GA4 de páginas de destino, enero a noviembre,
  con sesiones por mes.
- Export de oportunidades del CRM del mismo periodo, con
  importe, etapa, estado y si es cuenta nueva o ampliación.
- Export de páginas vistas por contacto con fecha, de la
  herramienta de marketing.
- Export de Search Console por página, comparando
  mayo-julio con agosto-octubre.

Vendemos software de gestión de flotas a empresas de
logística. El ciclo suele ir de dos a cuatro meses. Tengo
una hoja con el tema de cada artículo.
```

Lo que devuelve es la ficha con las reglas usadas y la cobertura, un resumen con qué parte del pipeline tocó algún contenido, la tabla por pieza con originado, influido, reparto y reparto por 1.000 sesiones, la tabla por tema, las tres listas de acciones ordenadas por importe en juego con su motivo, el pipeline de las páginas comerciales aparte y hasta tres mejoras de registro. Si no le das el coste de cada pieza, no calcula ROI y lo dice.

## Cuándo no usarla

Si tu CRM no registra ni la página de conversión ni las páginas vistas, el resultado será casi vacío: lo útil es montar ese registro primero y volver en un trimestre. Con muy pocas oportunidades al año, los umbrales dejarán casi todo en "sin señal suficiente", y es la respuesta honesta.

Tampoco demuestra causa: dice en qué piezas está la evidencia de influencia, no que publicar más sobre un tema vaya a subir el pipeline. Y no mide lo que pasa fuera de tu web, como quien lee un post en LinkedIn o te cita una IA sin hacer clic. Para el contenido en LinkedIn, mira la skill de [aportación de LinkedIn al pipeline](/skills/linkedin-a-pipeline).
