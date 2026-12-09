---
title: "Cómo analizar los motivos de pérdida de ventas: skill de CRM"
description: "Skill que agrupa los motivos de pérdida y las notas de tus oportunidades cerradas en categorías reales, cuantifica el importe perdido y propone el catálogo del CRM."
nombre: "Análisis de motivos de pérdida y no decisión"
tema: crm
pubDate: 2026-12-09
necesita:
  - "Export de oportunidades cerradas perdidas"
  - "Las notas libres de esas operaciones"
  - "Periodo del export y etapas del pipeline"
  - "Opcional: sector, tamaño y origen de cada cuenta"
  - "Opcional: catálogo de motivos actual del CRM"
entrega: "Un análisis de por qué pierdes operaciones, con cada pérdida clasificada y su cita de apoyo, el importe perdido por categoría y el catálogo de motivos listo para configurar en el CRM, con el mapeo del histórico."
herramientas: ["Export de oportunidades perdidas", "Notas del CRM", "Hoja de cálculo"]
preguntas:
  - p: "¿Sirve si el campo de motivo de pérdida de mi CRM está casi vacío?"
    r: "Sí, y es justo el caso para el que está pensada. El motivo real se saca de las notas libres y de la última conversación registrada; el campo actual, cuando existe, se usa solo para contrastar."
  - p: "¿Cuántas oportunidades perdidas hacen falta?"
    r: "Con menos de 30 no hace porcentajes: trabaja caso a caso y te avisa de que la muestra no permite generalizar. En los cruces por segmento, solo reporta un grupo si tiene al menos cinco operaciones."
  - p: "¿Qué diferencia hay entre perder y que el cliente no decida?"
    r: "Perder es que el cliente eligió otra cosa. No decidir es que se quedó como estaba. La skill las separa desde el principio porque se arreglan de formas distintas y suelen contarse juntas."
  - p: "¿Puede clasificar motivos sin inventarse nada?"
    r: "Cada clasificación lleva la cita literal que la justifica y un nivel de confianza. Cuando la nota no explica nada, la operación queda como sin evidencia, no se reparte entre las demás categorías."
---

Si quieres analizar los motivos de pérdida de ventas, el trabajo no es mirar el gráfico de tarta del CRM: es leer lo que de verdad pasó en cada operación y comprobar si coincide con lo que el comercial marcó al cerrarla. Esta skill hace eso con tu export de oportunidades perdidas y sus notas, agrupa los motivos reales en categorías consistentes, calcula cuánto dinero se va por cada una y te deja el catálogo de motivos listo para configurar.

Funciona con un CSV y texto pegado. No necesita acceso a tu CRM ni cambia nada: lee, clasifica con la cita que lo justifica y propone.

## Para qué sirve

El campo de motivo de pérdida es uno de los datos peor cuidados de cualquier CRM. Se rellena el último día, con prisa, eligiendo el valor menos incómodo de una lista que alguien configuró hace tres años. El resultado es siempre el mismo: "precio" se come la mitad de las pérdidas y nadie sabe si significa que eres caro, que no había presupuesto, que la oferta del competidor era mejor o que el comercial no supo defender el valor.

Hecho a mano, el análisis se cae por dos sitios. Uno, nadie se lee ciento cincuenta fichas de operaciones muertas. Dos, cuando alguien lo hace, cada persona agrupa a su manera, así que el análisis del trimestre siguiente no es comparable con este.

Con un prompt suelto pasa algo peor: el modelo te devuelve la lista genérica de motivos de pérdida de cualquier manual de ventas, en vez de las categorías que salen de tus propias notas. Y mete en el mismo saco los leads descalificados, las pérdidas frente a un competidor y las operaciones donde el cliente simplemente no decidió nada. Es el mismo patrón que contamos en [las señales de que tu CRM está frenando las ventas](/blog/senales-crm-frena-ventas): el dato está registrado, pero no sirve para decidir.

## Cómo trabaja

Primero separa tres poblaciones que en el CRM se registran igual y no son lo mismo: el contacto que nunca fue una oportunidad, la operación que perdiste frente a una alternativa, y la que murió porque el cliente se quedó como estaba. Este orden importa, porque los porcentajes de todo lo demás cambian según cómo se repartan esas tres.

Después lee las notas antes de decidir las categorías, no al revés. Las etiquetas salen de las palabras reales que aparecen en las conversaciones, agrupando lo que es lo mismo dicho de dos formas y separando lo que suena igual pero lleva a arreglos distintos: no tener partida presupuestaria no es lo mismo que verte caro.

Luego clasifica cada operación con su cita literal y un nivel de confianza, contrasta lo clasificado con lo que el comercial declaró en su día, y cuantifica por recuento y por importe. Casi nunca coinciden los dos órdenes, y la skill dice cuál manda. Al final monta el catálogo para el CRM: entre 8 y 12 valores, cada uno con definición y ejemplo, los campos que lo acompañan y el mapeo de los valores antiguos.

Lo que sale de aquí alimenta dos cosas más: afinar a quién te diriges con [definir el ICP y buyer persona B2B](/skills/definir-icp-b2b), y entender dónde se rompe el embudo con el [análisis de conversión y fugas por etapa](/skills/analisis-conversion-por-etapa).

## Un ejemplo

```text
Usa la skill de análisis de motivos de pérdida. Te adjunto el export de
las 142 oportunidades cerradas perdidas de 2026, con columnas: id,
empresa, sector, importe, fecha de creación, fecha de cierre, etapa de
pérdida, comercial y motivo registrado. En la última columna va el campo
de notas de cada una. Las etapas, en orden: Contacto, Discovery,
Propuesta, Negociación. Nuestros competidores habituales son A, B y C.
```

Lo que recibes: el resumen con el importe perdido y la tasa de no decisión, el reparto en las tres poblaciones, la tabla de categorías con operaciones e importe de cada una, la clasificación operación por operación con su cita, el porcentaje de casos en que el motivo declarado no coincide con las notas, las acciones por categoría prioritaria y el catálogo propuesto con su mapeo.

## Cuándo no usarla

No la uses si no tienes notas ni ningún texto de las conversaciones: sin material que leer, el análisis se queda en auditar un campo que ya sabes que está mal. Tampoco si lo que quieres es recuperar operaciones concretas, porque aquí no se escriben mensajes de reactivación.

Con menos de treinta pérdidas, una conversación de una hora con los dos comerciales te dará lo mismo. Y si tu problema es que entran pocas oportunidades, no que se pierdan, esto te dirá por qué mueren las que hay, no cómo conseguir más.
