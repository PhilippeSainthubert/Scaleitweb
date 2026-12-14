---
title: "Frecuencia ideal de anuncios en LinkedIn B2B: skill que la calcula"
description: "Skill que lee tu export de LinkedIn Ads o Meta, detecta audiencias B2B saturadas o pequeñas y propone ampliar, rotar o pausar con calendario."
nombre: "Análisis de frecuencia y agotamiento de audiencia"
tema: paid-social
pubDate: 2026-12-14
necesita:
  - "Export por campaña y semana de 8 a 12 semanas"
  - "Alcance acumulado del periodo por campaña"
  - "Tamaño estimado y definición de cada audiencia"
  - "Presupuesto previsto por campaña"
  - "Qué es un lead bueno, y datos del CRM si los tienes"
entrega: "El estado de cada audiencia con la señal que lo justifica, el umbral de frecuencia propio de tu cuenta, la acción para cada campaña (ampliar, rotar, fusionar, pausar o mantener) y un calendario de 6 a 8 semanas."
herramientas: ["LinkedIn Campaign Manager", "Meta Ads Manager", "hoja de cálculo", "CRM"]
preguntas:
  - p: "¿Cuál es la frecuencia ideal de los anuncios en LinkedIn para B2B?"
    r: "No hay una cifra que sirva para todas las cuentas: depende del tamaño de la audiencia, del formato y de si es tráfico frío o retargeting. La skill busca en tu histórico a qué frecuencia empezó a caer el CTR de tus campañas y usa ese nivel como umbral de aviso para tu cuenta."
  - p: "¿Cómo sé si mi audiencia está saturada o si el problema es el anuncio?"
    r: "Si el CTR cae también en las creatividades recién lanzadas y el alcance nuevo se frena, es la audiencia. Si los anuncios nuevos arrancan bien en la misma audiencia y solo caen los antiguos, es fatiga creativa."
  - p: "¿Por qué mi campaña de LinkedIn no gasta todo el presupuesto?"
    r: "Puede ser una audiencia demasiado pequeña o una puja demasiado baja, y la solución es distinta. La skill revisa las dos antes de recomendar ampliar, porque ampliar una audiencia con la puja corta no arregla nada."
  - p: "¿Puedo sumar el alcance de cada semana para saber a cuánta gente he llegado?"
    r: "No. Quien vio el anuncio en varias semanas cuenta una vez en cada una. Hay que sacar el alcance del periodo completo como un único rango de fechas, y la skill te lo pide así."
---

Esta skill responde a la pregunta de cuál es la frecuencia ideal de tus anuncios de LinkedIn en B2B con el único dato que vale: el histórico de tu propia cuenta. Lee el export de entrega por campaña (alcance, impresiones, frecuencia, gasto, CTR y leads), calcula cuánto de cada audiencia has cubierto ya, detecta las que están saturadas o son demasiado pequeñas y propone para cada una ampliar, rotar, fusionar o pausar, con un calendario semana a semana. Funciona igual con Meta Ads.

Compensa cuando el coste por lead sube sin que hayas cambiado nada, cuando una campaña no gasta lo que le asignas o cuando llevas meses enseñando los mismos anuncios a las mismas pocas miles de personas de tu ICP.

## Para qué sirve

En B2B las audiencias son pequeñas. Si vendes a directores financieros de empresas medianas de un país, el universo es limitado y el presupuesto lo recorre antes de lo que parece. Llega un momento en que casi todo el gasto va a gente que ya ha visto tus anuncios muchas veces, el CTR baja y el coste sube, pero el panel muestra totales acumulados y eso tarda en verse.

Hecho a mano o con un prompt suelto suelen salir tres errores. El primero, buscar en internet "frecuencia ideal" y aplicar un número que no tiene nada que ver con el tamaño de tu audiencia. El segundo, sumar el alcance semanal y creer que has llegado a mucha más gente de la real. El tercero, culpar a la audiencia de lo que es fatiga del anuncio o una subasta más cara, y ampliar la segmentación hasta meter perfiles que nunca van a comprar.

## Cómo trabaja

Primero limpia: fuera las semanas incompletas, marcadas las semanas con cambios de presupuesto o puja y un mínimo de volumen por debajo del cual no juzga. Después calcula cuatro cosas por campaña: penetración de la audiencia, frecuencia acumulada, alcance nuevo por semana y ritmo de entrega frente al presupuesto.

El paso clave es separar causas antes de clasificar. Si el CTR cae en todas las creatividades, incluidas las nuevas, es la audiencia. Si solo caen las antiguas, es el creativo. Si sube el CPM con el CTR estable, es la subasta. Ese orden evita ampliar audiencias para arreglar un anuncio quemado, que es el gasto más común en este trabajo.

Con eso fija el umbral de frecuencia de tu cuenta, buscando a qué nivel empezó a caer el CTR en las campañas que cayeron, y separando retargeting de tráfico frío. Si no hay histórico suficiente, lo dice y trabaja con un umbral provisional basado en la tendencia.

Por último decide audiencia a audiencia y monta el calendario: un cambio grande por campaña y semana, siempre una campaña sana sin tocar como referencia y una revisión a las dos semanas de cada cambio. Si dos audiencias pequeñas se van a fusionar, antes conviene [detectar el solapamiento entre audiencias](/skills/deteccion-solapamiento-audiencias).

## Un ejemplo

```text
Usa la skill de análisis de frecuencia y agotamiento de audiencia.

Te pego el export de LinkedIn Campaign Manager por campaña y
por semana de las últimas 10 semanas: gasto, impresiones,
alcance, frecuencia, clics, CTR y leads. Aparte, el alcance de
las 10 semanas sacado como un solo rango.

Tenemos cinco campañas: tres de tráfico frío (directores de
operaciones en logística, en distribución y en fabricación) y
dos de retargeting. Te paso el tamaño estimado de cada
audiencia. Vendemos software de planificación a empresas de
50 a 500 empleados. En la semana 6 subimos un 30 % el
presupuesto de logística. Te adjunto las oportunidades por
campaña del CRM.
```

Devuelve un veredicto de tres líneas, el umbral de frecuencia de la cuenta con cómo se ha calculado, la tabla de estado de cada audiencia con la señal que lo justifica, la tabla de acciones con su riesgo y su fecha de revisión, y el calendario de las siguientes semanas. Lo que no se pueda comprobar con los datos sale como estimación o suposición.

## Cuándo no usarla

No sirve para decidir qué anuncio retirar. Si el diagnóstico apunta al creativo y no a la audiencia, el paso siguiente es la [auditoría de fatiga creativa](/skills/auditoria-fatiga-creatividades).

No rediseña tu segmentación desde cero. Propone ampliaciones cercanas a lo que ya tienes; si la audiencia de partida está mal planteada, conviene empezar por la [segmentación de audiencias en LinkedIn Ads](/skills/segmentacion-linkedin-ads-b2b).

Y con menos de cuatro semanas de datos o campañas con muy poco gasto, no hay tendencia que leer. La skill lo dirá y te pedirá esperar o juntar campañas antes de decidir nada.
