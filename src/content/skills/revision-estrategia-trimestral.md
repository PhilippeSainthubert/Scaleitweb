---
title: "Cómo hacer una revisión trimestral de marketing: skill para IA"
description: "Skill que cruza el plan del trimestre con sus resultados y devuelve qué funcionó, qué hipótesis cayeron y qué iniciativas continuar, ajustar o parar."
nombre: "Revisión de estrategia trimestral"
tema: estrategia
pubDate: 2026-12-13
necesita:
  - "Plan u OKR del trimestre tal como se aprobó"
  - "Resultados de cada objetivo"
  - "Qué iniciativas se ejecutaron y su gasto real"
  - "Duración media del ciclo de venta"
  - "Notas del equipo, si las hay"
entrega: "Un informe de revisión de dos a cuatro páginas con objetivos frente a meta, iniciativas separadas por ejecución y resultado, estado de cada hipótesis, causas con su nivel de certeza y una decisión de continuar, ajustar o parar por iniciativa."
herramientas: ["Informes de resultados", "Plan y OKR del trimestre", "Notas del equipo", "CRM", "Hoja de cálculo"]
preguntas:
  - p: "¿Qué debe incluir una revisión trimestral de marketing?"
    r: "Los objetivos frente a la meta aprobada, qué se ejecutó de verdad, qué hipótesis se confirmaron o se cayeron, las causas de las desviaciones y una decisión por iniciativa. Si termina sin decisiones, es un informe de resultados, no una revisión."
  - p: "¿En qué se diferencia del informe mensual?"
    r: "El informe mensual explica qué ha pasado y ajusta la táctica. La revisión trimestral compara contra el plan y decide qué apuestas siguen, cuáles cambian y cuáles se paran."
  - p: "¿Qué hago si nunca escribimos hipótesis?"
    r: "La skill las deduce de las iniciativas (por qué se lanzó cada una) y las marca como implícitas. Pesan menos en las conclusiones y no se pueden dar por falsadas del todo, pero sirven para escribir bien las del trimestre siguiente."
---

Esta skill hace la revisión trimestral de marketing por ti: cruza el plan con el que empezó el trimestre con lo que pasó y devuelve un informe con qué funcionó, qué no, qué hipótesis se han caído y qué hacer con cada iniciativa. La clave está en el orden: primero fija el plan original, después separa lo que no se ejecutó de lo que se ejecutó y no dio resultado, y solo entonces decide continuar, ajustar o parar.

Compensa al cerrar cada trimestre en una empresa B2B que trabaja con objetivos u OKR, cuando hay que presentar a dirección qué se mantiene y qué se corta, y la reunión suele acabar en un repaso de cifras sin ninguna decisión.

## Para qué sirve

La revisión trimestral falla casi siempre de las mismas maneras. Se evalúa contra lo que el equipo recuerda que era el objetivo, no contra lo que se aprobó. Se mezcla "no funcionó" con "no se llegó a hacer", y una idea que nunca se probó acaba descartada. Se dan por buenas las explicaciones de las notas del equipo, que tienden a culpar al mercado. Y en ciclos de venta largos se juzgan por oportunidades cerradas iniciativas que se lanzaron hace seis semanas, igual que pasa cuando [el CPL engaña en ciclos largos](/blog/cpl-enganoso-ciclos-largos).

El otro fallo es el final: todo sale "continuar" o "ajustar", porque parar algo en lo que ya se ha invertido cuesta. Con un prompt suelto pasa lo mismo, con mejor redacción: un resumen de lo que ya sabías y recomendaciones que valen para cualquier empresa.

## Cómo trabaja

La skill sigue ocho pasos, de lo que puede invalidar la revisión a lo que decide el trimestre siguiente.

1. Congela el plan: objetivos, metas, iniciativas e hipótesis tal como se aprobaron. Si las hipótesis no estaban escritas, las deduce y las marca como implícitas.
2. Comprueba que los datos sirven para comparar: definiciones que cambiaron, huecos de medición y lo que todavía es demasiado pronto para juzgar por la duración del ciclo.
3. Calcula el cumplimiento de cada objetivo con su tendencia mes a mes.
4. Cruza cada iniciativa por ejecución y resultado, con su coste real al lado.
5. Clasifica cada hipótesis como confirmada, falsada, no concluyente o no probada. Solo la da por falsada si había un umbral fijado de antemano, volumen suficiente y datos válidos.
6. Busca las causas de lo más fácil de comprobar a lo más difícil y etiqueta cada una como confirmada, probable o no comprobable.
7. Decide por iniciativa, con responsable, fecha de revisión y la señal que haría cambiar la decisión.
8. Deja escritas las hipótesis del trimestre siguiente con su umbral.

El orden importa porque cada paso evita un error del siguiente: sin el plan congelado no hay vara de medir, y sin separar ejecución de resultado las decisiones castigan ideas que nunca se probaron. Para convertir lo que sale del paso 8 en objetivos nuevos, sigue con la skill de [OKR de marketing para el trimestre](/skills/okr-marketing-trimestral).

## Un ejemplo

```text
Usa la skill de revisión de estrategia trimestral.

Trimestre: julio a septiembre. Adjunto el plan aprobado en junio
(3 OKR, 6 iniciativas, presupuesto por canal), el export del CRM
con leads y oportunidades por origen, el informe de gasto real y
las actas de las reuniones quincenales.

Cambios: en agosto se fue la persona de contenido y el webinar de
septiembre se canceló. En julio cambiamos la definición de lead
cualificado. Ciclo de venta de unos cinco meses. Lo presento al
comité de dirección.
```

La skill empezaría avisando de que el cambio de definición de julio impide comparar los leads cualificados con el trimestre anterior sin recalcularlos, y de que con un ciclo de cinco meses las oportunidades cerradas de este trimestre aún no se pueden ver. Después devuelve la tabla de objetivos, la de iniciativas (el webinar cancelado saldría como no ejecutado, no como fracaso), el estado de cada hipótesis, las causas etiquetadas por certeza y la tabla de decisiones, con lo que se libera de lo que se para.

## Cuándo no usarla

Si lo que necesitas es explicar las cifras de un mes, usa el [informe mensual de marketing B2B](/skills/informe-mensual-marketing): la revisión trimestral pierde sentido si se hace cada pocas semanas. Si no existía un plan con metas, la skill no tiene contra qué comparar; lo honesto es tratar este trimestre como línea base y empezar a fijar objetivos.

Tampoco sustituye el análisis a fondo de un canal. Si la revisión señala que una campaña concreta se ha hundido, el diagnóstico detallado se hace aparte. Y con muy poco volumen (pocas decenas de leads en el trimestre), la mayoría de hipótesis saldrán como no concluyentes: es la respuesta correcta, no un fallo de la skill.
